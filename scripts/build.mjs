// npm run build: makes the whole site in dist/ from src/ and public/. Nothing in dist/ is written by hand.
// Listed pages are built twice with clean single-language URLs: Thai at "/" and English at "/en/".
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { blogPosts } from '../src/blog/index.js';
import { enPath, redirects, site } from '../src/content/site.js';
import { projects } from '../src/content/projects/index.js';
import { lazyCssBundles, pageCssBundles } from '../src/css/bundles.js';
import { buildLogoSprite } from '../src/ui/components/logos.js';
import { renderBlogIndexMarkdown, renderBlogPostMarkdown } from '../src/ui/layout/blog-markdown.js';
import { renderDocument, renderRedirect } from '../src/ui/layout/document.js';
import { renderLlmsFullTxt, renderLlmsTxt } from '../src/ui/layout/llms.js';
import { searchIndex } from '../src/ui/layout/search.js';
import { pages } from '../src/ui/pages/index.js';
import { withBuildLanguage } from '../src/ui/text.js';
import { rewriteAddresses, wayToRoot } from './lib/addresses.mjs';
import { filesIn, publicFolder, read, removeOldOutput, source, writeOutput } from './lib/files.mjs';
import { modulesFor } from './lib/modules.mjs';
import { buildScreen } from './lib/screens.mjs';
import { compact, joinStyleList, joinStyles } from './lib/styles.mjs';

const started = performance.now();
const hashOf = (content) => createHash('sha256').update(content).digest('hex').slice(0, 8);
const assetVersions = new Map();

// pictures, the CV and everything else that needs no work
for (const file of filesIn(publicFolder)) writeOutput(file, readFileSync(join(publicFolder, file)));

// CSS, external logo sprite, and JavaScript
const cssRoot = join(source, 'css');
const siteCss = compact(joinStyles(join(cssRoot, 'main.css')));
writeOutput('assets/site.css', siteCss);
assetVersions.set('/assets/site.css', hashOf(siteCss));

for (const [name, list] of Object.entries(pageCssBundles)) {
  const bundle = compact(joinStyleList(cssRoot, list));
  writeOutput(`assets/css/${name}.css`, bundle);
  assetVersions.set(`/assets/css/${name}.css`, hashOf(bundle));
}

for (const [name, list] of Object.entries(lazyCssBundles)) {
  const bundle = compact(joinStyleList(cssRoot, list));
  writeOutput(`assets/${name}.css`, bundle);
  assetVersions.set(`/assets/${name}.css`, hashOf(bundle));
}

const logosSprite = buildLogoSprite();
writeOutput('assets/logos.svg', logosSprite);
assetVersions.set('/assets/logos.svg', hashOf(logosSprite));

for (const file of filesIn(join(source, 'js'))) {
  if (file !== 'boot.js') {
    const content = read(join(source, 'js', file));
    writeOutput(`assets/js/${file}`, content);
    assetVersions.set(`/assets/js/${file}`, hashOf(content));
  }
}

// per-post assets for raw HTML/CSS/JS blog posts + AI-readable Markdown mirrors
writeOutput('blog.md', renderBlogIndexMarkdown('th'));
writeOutput('en/blog.md', renderBlogIndexMarkdown('en'));
for (const post of blogPosts) {
  writeOutput(`blog/${post.slug}.md`, renderBlogPostMarkdown(post, 'th'));
  writeOutput(`en/blog/${post.slug}.md`, renderBlogPostMarkdown(post, 'en'));
  for (const file of post.assetFiles) {
    const full = join(post.dir, file);
    const content = file.endsWith('.css') ? compact(read(full)) : readFileSync(full);
    writeOutput(`assets/blog/${post.slug}/${file}`, content);
    assetVersions.set(`/assets/blog/${post.slug}/${file}`, hashOf(content));
  }
}

// pages: Thai at "/", English at "/en/", and one dual-language 404.html
const bootStyle = compact(read(join(source, 'css/boot.css')));
const bootScript = read(join(source, 'js/boot.js'))
  .replace(/^\/\/.*\n/gm, '')
  .trim();

const writePage = (page, { outPath, lang }) => {
  const entries = ['main.js', page.script && `pages/${page.script}.js`].filter(Boolean);
  const html = renderDocument(page, { bootScript, bootStyle, modules: modulesFor(entries), assetVersions });
  // the page for wrong addresses is shown at any address, so its links must be complete
  const base = outPath === '/404.html' ? new URL(site.url).pathname : wayToRoot(outPath);
  const file = outPath.endsWith('/') ? `${outPath}index.html` : outPath;
  writeOutput(file, rewriteAddresses(html, base, { lang }));
};

const thaiPages = withBuildLanguage('th', () => {
  const list = pages().filter((page) => page.isListed !== false);
  for (const page of list) writePage(page, { outPath: page.path, lang: 'th' });
  return list;
});

const englishPages = withBuildLanguage('en', () => {
  const list = pages().filter((page) => page.isListed !== false);
  for (const page of list) writePage(page, { outPath: enPath(page.path), lang: 'en' });
  return list;
});

const unlistedPages = withBuildLanguage('both', () => {
  const list = pages().filter((page) => page.isListed === false);
  for (const page of list) writePage(page, { outPath: page.path, lang: 'both' });
  return list;
});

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

// for the search box, search engines and AI/GEO crawlers
writeOutput('assets/search.json', JSON.stringify(searchIndex()));
const today = new Date().toISOString().slice(0, 10);
const sitemapEntries = thaiPages.flatMap((page) => {
  const thUrl = site.url + page.path.slice(1);
  const enUrl = site.url + enPath(page.path).slice(1);
  const alternates = [
    `<xhtml:link rel="alternate" hreflang="th" href="${thUrl}"/>`,
    `<xhtml:link rel="alternate" hreflang="en" href="${enUrl}"/>`,
    `<xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}"/>`,
  ].join('');
  return [
    `<url><loc>${thUrl}</loc><lastmod>${today}</lastmod>${alternates}</url>`,
    `<url><loc>${enUrl}</loc><lastmod>${today}</lastmod>${alternates}</url>`,
  ];
});
writeOutput(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries.join('\n')}
</urlset>
`,
);
const aiBots = [
  'Googlebot',
  'Google-Extended',
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'ClaudeBot',
  'Claude-SearchBot',
  'PerplexityBot',
  'Applebot-Extended',
];
writeOutput(
  'robots.txt',
  [
    'User-agent: *',
    'Allow: /',
    '',
    ...aiBots.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
    `Sitemap: ${site.url}sitemap.xml`,
    '',
  ].join('\n'),
);
writeOutput('llms.txt', renderLlmsTxt());
writeOutput('llms-full.txt', renderLlmsFullTxt());

removeOldOutput();
const totalPages = thaiPages.length + englishPages.length + unlistedPages.length;
const time = Math.round(performance.now() - started);
console.log(`dist/: ${totalPages} pages (${thaiPages.length} TH + ${englishPages.length} EN + ${unlistedPages.length} 404), ${screens.length} screens, ${blogPosts.length} blog posts, ${time} ms`);
