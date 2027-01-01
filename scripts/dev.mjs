// npm run dev: builds the site, shows it at http://localhost:4321/Nutthawut/ and builds again after every change.
import { spawn } from 'node:child_process';
import { existsSync, statSync, watch } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { site } from '../src/content/site.js';
import { output, publicFolder, root, source } from './lib/files.mjs';

const PORT = Number(process.env.PORT) || 4321;
const BASE = new URL(site.url).pathname; // the same folder as on GitHub Pages
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
};
// Added to every page that is served here. The stream is closed when a page is left: a browser opens six
// connections to one address at most, and pages that it keeps for the Back button would use them all.
const RELOAD = `<script>
  let changes;
  addEventListener('pageshow', () => {
    changes = new EventSource('${BASE}__reload');
    changes.onmessage = () => location.reload();
  });
  addEventListener('pagehide', () => changes.close());
</script>`;

const openPages = new Set();

/** In a process of its own, because Node keeps modules that it has loaded once. */
const build = () =>
  new Promise((resolve) => {
    spawn(process.execPath, [join(root, 'scripts/build.mjs')], { stdio: 'inherit' }).on('exit', resolve);
  });

let building = build(); // a request that comes during a build waits for its end
let isQueued = false; // the next build takes in everything that is saved until it begins
let timer;
function buildSoon() {
  clearTimeout(timer);
  timer = setTimeout(async () => {
    if (isQueued) return;
    isQueued = true;
    await building;
    isQueued = false;
    building = build();
    if ((await building) === 0) for (const page of openPages) page.write('data: changed\n\n');
  }, 150);
}

function fileFor(address) {
  const path = normalize(decodeURIComponent(address.slice(BASE.length)));
  if (path.startsWith('..')) return null;
  const file = join(output, path);
  if (existsSync(file) && statSync(file).isFile()) return file;
  const index = join(file, 'index.html');
  return existsSync(index) ? index : null;
}

async function answer(request, response) {
  const { pathname } = new URL(request.url, 'http://localhost');
  if (pathname === `${BASE}__reload`) {
    response.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store' });
    openPages.add(response);
    request.on('close', () => openPages.delete(response));
    return;
  }
  if (!pathname.startsWith(BASE)) {
    response.writeHead(302, { location: BASE }).end();
    return;
  }
  await building;
  const found = fileFor(pathname);
  if (!pathname.endsWith('/') && found?.endsWith('index.html') && !pathname.endsWith('.html')) {
    // as GitHub Pages does, because the addresses in a page start from its folder
    response.writeHead(301, { location: `${pathname}/` }).end();
    return;
  }
  const file = found ?? join(output, '404.html');
  const type = extname(file);
  const content = await readFile(file);
  response.writeHead(found ? 200 : 404, {
    'content-type': TYPES[type] ?? 'application/octet-stream',
    'cache-control': 'no-store',
  });
  response.end(type === '.html' && !pathname.includes('/assets/') ? content + RELOAD : content);
}

const server = createServer((request, response) => {
  answer(request, response).catch((error) => {
    console.error(error.message);
    if (!response.headersSent) response.writeHead(500);
    response.end();
  });
});

await building;
for (const folder of [source, publicFolder]) watch(folder, { recursive: true }, buildSoon);
server.listen(PORT, 'localhost', () => console.log(`http://localhost:${PORT}${BASE}`));
