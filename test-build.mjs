import { readFile } from "node:fs/promises";
import { extname } from "node:path";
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

const origin = "https://portfolio.test";
const routes = new Set([
  "/",
  "/base.css",
  "/components.css",
  "/responsive.css",
  "/script.js",
  "/cv/resumeV3.pdf",
  "/work/thanaplus/",
  "/work/worksheet/",
  "/work/crm/",
  "/work/notebook/"
]);

function fetchRoute(route) {
  return worker.fetch(new Request(new URL(route, origin)), env);
}

// Set iteration also visits newly discovered links, once per local path.
for (const route of routes) {
  const response = await fetchRoute(route);
  const body = await response.arrayBuffer();
  if (!response.ok || !body.byteLength) {
    throw new Error(`Route failed: ${route} (${response.status})`);
  }
  if (!response.headers.get("content-type")?.startsWith("text/html")) continue;

  const html = new TextDecoder().decode(body).replace(/<!--[\s\S]*?-->/g, "");
  for (const [, link] of html.matchAll(/\s(?:href|src)=["']([^"']+)["']/gi)) {
    const url = new URL(link, origin + route);
    if (url.origin === origin) routes.add(url.pathname);
  }
}

for (const removedRoute of ["/work/rankpilot/", "/work/seoprime/"]) {
  const response = await fetchRoute(removedRoute);
  if (response.status !== 404) {
    throw new Error(`Removed route still resolves: ${removedRoute}`);
  }
}

console.log(`Verified ${routes.size} live routes and 2 removed routes.`);
