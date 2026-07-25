import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import worker from "./dist/server/index.js";

const root = new URL("./dist/client/", import.meta.url);
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".pdf": "application/pdf",
  ".png": "image/png"
};

const env = {
  ASSETS: {
    async fetch(request) {
      const pathname = decodeURIComponent(new URL(request.url).pathname).replace(/^\/+/, "");
      try {
        const body = await readFile(new URL(pathname, root));
        return new Response(request.method === "HEAD" ? null : body, {
          headers: { "content-type": contentTypes[extname(pathname)] ?? "application/octet-stream" }
        });
      } catch {
        return new Response("Not found", { status: 404 });
      }
    }
  }
};

const routes = [
  "/",
  "/base.css",
  "/components.css",
  "/responsive.css",
  "/script.js",
  "/cv/resumeV3.pdf",
  "/work/thanaplus/",
  "/work/worksheet/",
  "/work/crm/",
  "/work/notebook/",
  "/work/notebook/images/sanitized/Screenshot%202026-07-24%20174350.png"
];

for (const route of routes) {
  const response = await worker.fetch(new Request(`https://portfolio.test${route}`), env);
  if (!response.ok || Number(response.headers.get("content-length") ?? 1) === 0) {
    throw new Error(`Route failed: ${route} (${response.status})`);
  }
}

for (const removedRoute of ["/work/rankpilot/", "/work/seoprime/"]) {
  const response = await worker.fetch(new Request(`https://portfolio.test${removedRoute}`), env);
  if (response.status !== 404) {
    throw new Error(`Removed route still resolves: ${removedRoute}`);
  }
}

console.log(`Verified ${routes.length} live routes and 2 removed routes.`);
