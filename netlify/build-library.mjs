// Keep subscriber images inside the function bundle, independent of the
// working directory used by Netlify. Only include catalogued WebP files.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { featured } from "../src/Resources/resourcesData.js";
import { resources } from "./library/catalog.js";

const images = {};
for (const item of resources) {
  if (featured.includes(item)) continue;
  for (const page of item.previews) {
    const key = item.slug + "/" + page.file;
    const bytes = await readFile(new URL("./library/" + key, import.meta.url));
    if (bytes.toString("ascii", 8, 12) !== "WEBP") throw new Error("Invalid WebP: " + key);
    images[key] = bytes.toString("base64");
  }
}

const output = new URL("./library/generated/", import.meta.url);
await mkdir(output, { recursive: true });
await writeFile(new URL("free-resource.mjs", output), `
import handler from "../../functions/free-resource.mjs";
const images = ${JSON.stringify(images)};
export default function library(request) {
  return handler(request, {
    readPreview: key => Buffer.from(images[key], "base64"),
  });
}
`);
console.log("Packaged", Object.keys(images).length, "private previews");
