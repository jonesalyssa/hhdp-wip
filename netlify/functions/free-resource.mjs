import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import { rejected } from "../library/rejected-links.js";
import { resources } from "../library/catalog.js";
import { featured } from "../../src/Resources/resourcesData.js";

const digest = value => createHash("sha256").update(value).digest();
const cookie = "hh_library";
const lifetime = 86400;
const sign = (secret, expiry) => createHmac("sha256", secret)
  .update("library:" + expiry).digest("base64url");

function templateUrl(item, links, local) {
  const value = local?.[item.name] ?? links?.[item.id] ?? links?.[item.name];
  if (!value || !URL.canParse(value)) return null;
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
  if (url.hostname === "canva.link") {
    if (!/^\/[a-zA-Z0-9_-]+\/?$/.test(url.pathname)) return null;
    const canonical = url.origin + url.pathname.replace(/\/$/, "");
    return digest(canonical).toString("hex") === rejected[item.id] ? null : canonical;
  }
  if (!["canva.com", "www.canva.com"].includes(url.hostname)) return null;
  if (!url.pathname.startsWith("/design/") || !url.pathname.endsWith("/view") ||
      url.searchParams.get("mode") !== "preview") return null;
  return url.href;
}

export default async function freeResource(request, context) {
  const env = context?.libraryEnv ?? process.env;
  const headers = new Headers({ "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" });
  const deny = status => new Response(null, { status, headers });
  const secret = env.RESOURCE_PASSWORD;
  if (!secret?.trim()) return deny(503);
  const params = new URL(request.url).searchParams;
  const now = Math.floor(Date.now() / 1000);
  const attributes = "Path=/.netlify/functions/free-resource; HttpOnly; Secure; SameSite=Strict";
  if (request.method === "POST") {
    if (request.headers.get("content-type") !== "application/json") return deny(415);
    const body = await request.json().catch(() => null);
    if (body?.logout) {
      headers.set("Set-Cookie", cookie + "=; Max-Age=0; " + attributes);
      return new Response(null, { status: 204, headers });
    }
    if (typeof body?.password !== "string" || !timingSafeEqual(digest(body.password), digest(secret))) return deny(403);
    const expiry = now + lifetime;
    headers.set("Set-Cookie", `${cookie}=${expiry}.${sign(secret, expiry)}; Max-Age=${lifetime}; ${attributes}`);
  } else if (request.method === "GET") {
    const token = request.headers.get("cookie")?.match(/(?:^|;\s*)hh_library=(\d+)\.([\w-]+)(?:;|$)/);
    if (!token || Number(token[1]) <= now ||
        !timingSafeEqual(digest(token[2]), digest(sign(secret, token[1])))) return deny(401);
  } else return deny(405);

  if (params.has("image")) {
    const item = resources.find(entry => entry.id === params.get("image"));
    const page = item?.previews.find(entry => entry.file === params.get("file"));
    if (!page || featured.includes(item)) return deny(404);
    try {
      const key = item.slug + "/" + page.file;
      const data = context?.readPreview
        ? await context.readPreview(key)
        : await readFile(new URL("../library/" + key, import.meta.url));
      headers.set("Content-Type", "image/webp");
      return new Response(data, { headers });
    } catch {
      return deny(404);
    }
  }
  try {
    const links = JSON.parse(env.FREE_CANVA_LINKS || "{}");
    const local = await context?.localLinks?.();
    return Response.json(resources.map(item => ({
      ...item, url: templateUrl(item, links, local),
      privatePreview: !featured.includes(item),
    })), { headers });
  } catch {
    return deny(503);
  }
}
