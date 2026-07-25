import { copyFile, mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, "dist");
const client = join(dist, "client");
const server = join(dist, "server");

await rm(dist, { recursive: true, force: true });
await mkdir(client, { recursive: true });
await mkdir(server, { recursive: true });

const staticFiles = [
  "index.html",
  "base.css",
  "components.css",
  "responsive.css",
  "script.js",
  "cv/resumeV3.pdf"
];

const workRoot = join(root, "work");
const workEntries = await readdir(workRoot, { withFileTypes: true });

for (const entry of workEntries) {
  if (!entry.isDirectory()) continue;

  const project = entry.name;
  const projectEntries = await readdir(join(workRoot, project), { withFileTypes: true });
  if (!projectEntries.some((item) => item.isFile() && item.name === "index.html")) continue;

  staticFiles.push(`work/${project}/index.html`);

  const imageRoot = join(workRoot, project, "images", "sanitized");
  try {
    const images = await readdir(imageRoot, { withFileTypes: true });
    for (const image of images) {
      if (image.isFile()) {
        staticFiles.push(`work/${project}/images/sanitized/${image.name}`);
      }
    }
  } catch {
    // A case study may be text-only.
  }
}

for (const relativePath of staticFiles) {
  const source = join(root, relativePath);
  const destination = join(client, relativePath);
  await mkdir(dirname(destination), { recursive: true });
  await copyFile(source, destination);
}

const worker = `export default {
  async fetch(request, env) {
    if (!env.ASSETS) {
      return new Response("Static asset binding is unavailable.", { status: 500 });
    }

    const incoming = new URL(request.url);
    const pathname = incoming.pathname === "/"
      ? "/index.html"
      : incoming.pathname.endsWith("/")
        ? incoming.pathname + "index.html"
        : incoming.pathname;
    const assetUrl = new URL(pathname + incoming.search, incoming);
    const assetRequest = new Request(assetUrl, request);
    const response = await env.ASSETS.fetch(assetRequest);

    if (response.status === 404 && pathname !== "/index.html") {
      return new Response("Not found", {
        status: 404,
        headers: { "content-type": "text/plain; charset=utf-8" }
      });
    }

    return response;
  }
};
`;

await writeFile(join(server, "index.js"), worker, "utf8");

console.log(`Built ${staticFiles.length} static files.`);
