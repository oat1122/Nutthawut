// npm run build: makes the whole site in dist/ from src/ and public/. Nothing in dist/ is written by hand.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { site, redirects } from '../src/content/site.js';
import { projects } from '../src/content/projects/index.js';
import { renderDocument, renderRedirect } from '../src/ui/layout/document.js';
import { searchIndex } from '../src/ui/layout/search.js';
import { pages } from '../src/ui/pages/index.js';
import { rewriteAddresses, wayToRoot } from './lib/addresses.mjs';
import { filesIn, publicFolder, read, removeOldOutput, source, writeOutput } from './lib/files.mjs';
import { modulesFor } from './lib/modules.mjs';
import { buildScreen } from './lib/screens.mjs';
import { compact, joinStyles } from './lib/styles.mjs';

const started = performance.now();

// pictures, the CV and everything else that needs no work
for (const file of filesIn(publicFolder)) writeOutput(file, readFileSync(join(publicFolder, file)));

// CSS and JavaScript
writeOutput('assets/site.css', compact(joinStyles(join(source, 'css/main.css'))));
for (const file of filesIn(join(source, 'js'))) {
  if (file !== 'boot.js') writeOutput(`assets/js/${file}`, read(join(source, 'js', file)));
}

// pages
const bootStyle = compact(read(join(source, 'css/boot.css')));
const bootScript = read(join(source, 'js/boot.js'))
  .replace(/^\/\/.*\n/gm, '')
  .trim();
const allPages = pages();
for (const page of allPages) {
  const entries = ['main.js', page.script && `pages/${page.script}.js`].filter(Boolean);
  const html = renderDocument(page, { bootScript, bootStyle, modules: modulesFor(entries) });
  // the page for wrong addresses is shown at any address, so its links must be complete
  const base = page.path === '/404.html' ? new URL(site.url).pathname : wayToRoot(page.path);
  writeOutput(page.path.endsWith('/') ? `${page.path}index.html` : page.path, rewriteAddresses(html, base));
}
for (const [from, to] of Object.entries(redirects)) {
  writeOutput(`${from}index.html`, rewriteAddresses(renderRedirect(to), wayToRoot(from)));
}

// the redrawn screens, each with its scenes, in the same folders as in src/ so that their imports stay right
const screens = projects.flatMap((project) =>
  project.screens.map((screen) => `screens/${project.id}/${screen.id}`),
);
for (const screen of screens) {
  const file = join(source, screen);
  writeOutput(`assets/${screen}.html`, buildScreen(file));
  writeOutput(`assets/${screen}.scene.js`, read(`${file}.scene.js`));
}

// for the search box and for search engines
writeOutput('assets/search.json', JSON.stringify(searchIndex()));
const addresses = allPages
  .filter((page) => page.isListed !== false)
  .map((page) => site.url + page.path.slice(1));
writeOutput(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${addresses.map((address) => `<url><loc>${address}</loc></url>`).join('\n')}
</urlset>
`,
);

removeOldOutput();
const time = Math.round(performance.now() - started);
console.log(`dist/: ${allPages.length} pages, ${screens.length} screens, ${time} ms`);
