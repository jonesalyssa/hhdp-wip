import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import handler from "../netlify/functions/free-resource.mjs";
import { resources } from "../netlify/library/catalog.js";

test("only an authenticated subscriber can read private templates and images", async () => {
  const endpoint = "https://localhost/.netlify/functions/free-resource";
  const request = (query = "", cookie = "", body) => handler(new Request(endpoint + query, {
    method: body ? "POST" : "GET",
    headers: { cookie, "content-type": "application/json" },
    body: JSON.stringify(body),
  }));
  delete process.env.RESOURCE_PASSWORD;
  delete process.env.FREE_CANVA_LINKS;
  assert.equal((await request()).status, 503);
  const password = process.env.RESOURCE_PASSWORD = randomUUID();
  assert.equal((await request()).status, 401);
  assert.equal((await request("", "", { password: "wrong" })).status, 403);
  const login = await request("", "", { password });
  const cookie = login.headers.get("set-cookie").split(";")[0];
  const items = await login.json();
  assert.equal(items.length, resources.length);
  assert.equal(items.filter(item => !item.privatePreview).length, 8);
  assert(items.every(item => !item.url));
  // Exercise Netlify's environment-only path without the Vite middleware.
  const templates = {
    [items[0].id]: "https://canva.link/test-id",
    [items[1].name]: "https://canva.link/test-name",
    [items[2].id]: "https://www.canva.com/design/example/edit",
  };
  process.env.FREE_CANVA_LINKS = JSON.stringify(templates);
  const released = await (await request("", cookie)).json();
  assert.deepEqual(released.filter(item => item.url).map(item => item.url),
    [templates[items[0].id], templates[items[1].name]]);
  delete process.env.FREE_CANVA_LINKS;
  assert.equal((await request("", cookie + "x")).status, 401);
  assert.equal((await request("", cookie)).status, 200);
  const item = items.find(entry => entry.privatePreview);
  const query = "?image=" + item.id + "&file=cover.webp";
  assert.equal((await request(query)).status, 401);
  assert.equal((await request("?image=" + item.id + "&file=../catalog.js", cookie)).status, 404);
  for (const entry of items.filter(entry => entry.privatePreview)) {
    for (const page of entry.previews) {
      const image = await request("?image=" + entry.id + "&file=" + page.file, cookie);
      assert.equal(image.headers.get("content-type"), "image/webp");
      assert.match(image.headers.get("cache-control"), /no-store/);
    }
  }
  const logout = await request("", cookie, { logout: true });
  assert.match(logout.headers.get("set-cookie"), /Max-Age=0/);
  const now = Date.now;
  try {
    Date.now = () => now() + 86401000;
    assert.equal((await request(query, cookie)).status, 401);
  } finally {
    Date.now = now;
  }
  process.env.RESOURCE_PASSWORD = randomUUID();
  assert.equal((await request("", cookie)).status, 401);
});
