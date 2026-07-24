import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outputDirectory = join(root, "dist", "server");

const sourceFiles = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/styles.css": ["styles.css", "text/css; charset=utf-8"],
  "/script.js": ["script.js", "text/javascript; charset=utf-8"],
  "/work/thanaplus/": ["work/thanaplus/index.html", "text/html; charset=utf-8"],
  "/work/thanaplus/index.html": ["work/thanaplus/index.html", "text/html; charset=utf-8"],
  "/work/rankpilot/": ["work/rankpilot/index.html", "text/html; charset=utf-8"],
  "/work/rankpilot/index.html": ["work/rankpilot/index.html", "text/html; charset=utf-8"],
  "/work/seoprime/": ["work/seoprime/index.html", "text/html; charset=utf-8"],
  "/work/seoprime/index.html": ["work/seoprime/index.html", "text/html; charset=utf-8"]
};

const routes = {};

for (const [route, [source, contentType]] of Object.entries(sourceFiles)) {
  routes[route] = {
    body: await readFile(join(root, source), "utf8"),
    contentType
  };
}

const worker = `const routes = ${JSON.stringify(routes)};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const route = routes[url.pathname];

    if (!route) {
      return new Response("Not found", {
        status: 404,
        headers: { "content-type": "text/plain; charset=utf-8" }
      });
    }

    const isAsset = url.pathname.endsWith(".css") || url.pathname.endsWith(".js");

    return new Response(request.method === "HEAD" ? null : route.body, {
      headers: {
        "content-type": route.contentType,
        "cache-control": isAsset
          ? "public, max-age=3600, must-revalidate"
          : "public, max-age=0, must-revalidate",
        "x-content-type-options": "nosniff"
      }
    });
  }
};
`;

await rm(join(root, "dist"), { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });
await writeFile(join(outputDirectory, "index.js"), worker, "utf8");

console.log(`Built ${Object.keys(routes).length} routes.`);
