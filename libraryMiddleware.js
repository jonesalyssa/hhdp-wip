import { readFile } from "node:fs/promises";
import { loadEnv } from "vite";
import freeResource from "./netlify/functions/free-resource.mjs";

// Run the same server-only handler in Vite dev and preview as on Netlify.
export function serveLibrary(server) {
  const { mode, envDir } = server.config;
  const env = loadEnv(mode, envDir, ["RESOURCE_PASSWORD", "FREE_CANVA_LINKS"]);
  server.middlewares.use(async (req, res, next) => {
    const url = new URL(req.url, "http://localhost");
    if (url.pathname !== "/.netlify/functions/free-resource") return next();
    try {
      const request = new Request(url, {
        method: req.method,
        headers: req.headers,
        ...(req.method === "POST" && { body: req, duplex: "half" }),
      });
      const response = await freeResource(request, {
        libraryEnv: env,
        async localLinks() {
          try {
            return JSON.parse(await readFile("netlify/library/links.local.json", "utf8"));
          } catch (error) {
            if (error.code === "ENOENT") return {};
            throw error;
          }
        },
      });
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(Buffer.from(await response.arrayBuffer()));
    } catch {
      res.writeHead(500);
      res.end();
    }
  });
}
