import { cssBundleNameFor } from '../../css/bundles.js';
import { enPath, site } from '../../content/site.js';
import { words } from '../../content/interface.js';
import { escapeHtml, jsonForScript } from '../html.js';
import { pageSkeleton } from '../skeletons/index.js';
import { currentBuildLanguage, plain, text, translated } from '../text.js';
import { dock, phoneNav, rail, sidebar, tabs } from './navigation.js';
import { searchDialog } from './search.js';
import { statusbar, toast } from './statusbar.js';
import { structuredDataFor } from './structured-data.js';
import { topbar } from './topbar.js';
import { viewer } from './viewer.js';

const ICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%231f1f1f'/%3E%3Cpath d='M9.5 23V9h3.3l6.4 8.6V9h3.3v14h-3.3l-6.4-8.6V23z' fill='%23f5b83d'/%3E%3C/svg%3E";

function resolveTitles(page) {
  if (typeof page.title === 'object' && page.title !== null) {
    return { th: plain(page.title.th), en: plain(page.title.en) };
  }
  const full = page.title === site.title ? site.title : `${page.title} · ${site.owner}`;
  return { th: full, en: full };
}

/** Keeps meta descriptions punchy for SERPs (<= 160 chars) without breaking words or dropping content. */
function trimDescription(value, max = 160) {
  const clean = plain(value);
  if (clean.length <= max) return clean;
  const slice = clean.slice(0, max - 1);
  const lastSpace = slice.lastIndexOf(' ');
  const cut = lastSpace >= max * 0.65 ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[.,;:\-–—]+$/, '').trim()}…`;
}

function resolveOgImage(page, lang) {
  if (page.ogImage) {
    const [width, height] = page.ogImageSize ?? [1200, 630];
    const url = page.ogImage.startsWith('/')
      ? `${site.url}${page.ogImage.slice(1)}`
      : `${site.url}images/${page.ogImage}`;
    return { url, width, height };
  }
  if (page.id === 'freelance') {
    const file = lang === 'en' ? 'og-freelance-en.png' : 'og-freelance.png';
    return { url: `${site.url}images/${file}`, width: 1200, height: 630 };
  }
  return { url: `${site.url}images/og-cover.png`, width: 1200, height: 630 };
}

const ogImageMime = (url) => {
  if (url.endsWith('.webp')) return 'image/webp';
  if (url.endsWith('.jpg') || url.endsWith('.jpeg')) return 'image/jpeg';
  return 'image/png';
};

/**
 * A complete HTML document. Addresses that start with "/" are changed to fit the page's place on the
 * server by scripts/build.mjs.
 *   bootScript, bootStyle   what must be there before the first paint (src/js/boot.js, src/css/boot.css)
 *   modules   every module of the page, so that the browser can fetch them all at once
 */
export function renderDocument(page, { bootScript, bootStyle, modules, assetVersions = new Map() }) {
  const versioned = (path) => {
    const v = assetVersions.get(path);
    return v ? `${path}?v=${v}` : path;
  };
  const isListed = page.isListed !== false;
  const buildLang = currentBuildLanguage();
  const lang = buildLang === 'en' ? 'en' : 'th';
  const titles = resolveTitles(page);
  const title = titles[lang];
  const description = trimDescription(page.description[lang]);
  const thPath = page.path;
  const thAddress = site.url + thPath.slice(1);
  const enAddress = site.url + enPath(thPath).slice(1);
  const address = lang === 'en' ? enAddress : thAddress;
  const ogImage = resolveOgImage(page, lang);
  const ogImageType = ogImageMime(ogImage.url);
  const ogType = page.isBlogPost ? 'article' : page.id === 'home' || page.id === 'about' ? 'profile' : 'website';
  const ogLocale = lang === 'en' ? 'en_US' : 'th_TH';
  const ogLocaleAlt = lang === 'en' ? 'th_TH' : 'en_US';
  const cssBundle = cssBundleNameFor(page);
  const extraStyles = [
    ...(cssBundle ? [`/assets/css/${cssBundle}.css`] : []),
    ...(page.extraStyles ?? []),
  ];
  const extraScripts = page.extraScripts ?? [];
  const preloadFonts =
    lang === 'en'
      ? [
          '/fonts/mona-sans-latin.woff2',
          '/fonts/ibm-plex-sans-thai-400-latin.woff2',
          '/fonts/ibm-plex-sans-thai-600-latin.woff2',
        ]
      : [
          '/fonts/mona-sans-latin.woff2',
          '/fonts/ibm-plex-sans-thai-400-thai.woff2',
          '/fonts/ibm-plex-sans-thai-600-thai.woff2',
        ];
  const articleMeta =
    page.isBlogPost && page.post
      ? [
          `<meta property="article:published_time" content="${page.post.date}">`,
          page.post.updated ? `<meta property="article:modified_time" content="${page.post.updated}">` : '',
        ]
          .filter(Boolean)
          .join('\n')
      : '';
  const jsonLd = isListed
    ? structuredDataFor(page, {
        lang,
        address,
        title,
        description,
        ogImage: ogImage.url,
      })
    : null;
  const htmlAttrs = isListed
    ? `lang="${lang}" data-theme="light" data-sidebar="shown"${page.skin ? ` data-skin="${page.skin}"` : ''}`
    : `lang="th" data-dynamic-lang="true" data-theme="light" data-sidebar="shown" ${translated('data-page-title', titles)}`;
  const rawBody = `
<a class="skip-link" href="#content">${text(words.skipToContent)}</a>
${topbar(page)}
${rail(page)}
${sidebar(page)}
${tabs()}
${phoneNav(page)}
<main class="page page--${page.isProject ? 'project' : page.isBlogPost ? 'blog-post' : page.id}" id="content" tabindex="-1">
<template data-page-skeleton data-skeleton-css="${versioned('/assets/skeleton.css')}">${pageSkeleton(page)}</template>
<div class="page-content" data-page-content>
${page.body}
</div>
</main>
${statusbar()}
${dock()}
${toast()}
${searchDialog()}
${viewer()}`;
  const logoVersion = assetVersions.get('/assets/logos.svg');
  const body = logoVersion
    ? rawBody.replaceAll('/assets/logos.svg#', `/assets/logos.svg?v=${logoVersion}#`)
    : rawBody;

  return `<!doctype html>
<html ${htmlAttrs}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#1f1f1f" media="(prefers-color-scheme: dark)">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
<meta name="author" content="${escapeHtml(site.owner)}">
${
  isListed
    ? `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<link rel="canonical" href="${address}">
<link rel="alternate" hreflang="th" href="${thAddress}">
<link rel="alternate" hreflang="en" href="${enAddress}">
<link rel="alternate" hreflang="x-default" href="${enAddress}">
<link rel="sitemap" type="application/xml" href="/sitemap.xml">
<link rel="alternate" type="text/plain" href="/llms.txt" title="LLM summary">${
    page.isBlogPost && page.post
      ? `\n<link rel="alternate" type="text/markdown" href="/blog/${page.post.slug}.md" title="Markdown">`
      : page.id === 'blog'
        ? '\n<link rel="alternate" type="text/markdown" href="/blog.md" title="Markdown">'
        : ''
  }`
    : '<meta name="robots" content="noindex">'
}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${escapeHtml(site.owner)}">
<meta property="og:locale" content="${ogLocale}">
<meta property="og:locale:alternate" content="${ogLocaleAlt}">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description)}">
${isListed ? `<meta property="og:url" content="${address}">` : ''}
<meta property="og:image" content="${ogImage.url}">
<meta property="og:image:type" content="${ogImageType}">
<meta property="og:image:width" content="${ogImage.width}">
<meta property="og:image:height" content="${ogImage.height}">
<meta property="og:image:alt" content="${escapeHtml(title)}">
${articleMeta ? `${articleMeta}\n` : ''}<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escapeHtml(title)}">
<meta name="twitter:description" content="${escapeHtml(description)}">
<meta name="twitter:image" content="${ogImage.url}">
<meta name="twitter:image:alt" content="${escapeHtml(title)}">
${jsonLd ? `<script type="application/ld+json">${jsonForScript(jsonLd)}</script>` : ''}
<link rel="icon" href="${ICON}">
<script>${bootScript}</script>
<style>${bootStyle}</style>
${preloadFonts.map((file) => `<link rel="preload" as="font" type="font/woff2" href="${file}" crossorigin>`).join('\n')}
<link rel="stylesheet" href="${versioned('/assets/site.css')}">
${extraStyles.map((file) => `<link rel="stylesheet" href="${versioned(file)}">`).join('\n')}
${modules.map((file) => `<link rel="modulepreload" href="/assets/js/${file}">`).join('\n')}
<script type="module" src="/assets/js/main.js"></script>
${page.script ? `<script type="module" src="${versioned(`/assets/js/pages/${page.script}.js`)}"></script>` : ''}
${extraScripts.map((file) => `<script type="module" src="${versioned(file)}"></script>`).join('\n')}
</head>
<body class="site" data-page="${page.isBlogPost ? 'blog' : page.id}">
${body}
</body>
</html>
`;
}

/** A small page at an old address that sends the visitor to the new one. */
export const renderRedirect = (target) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${site.owner}</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${site.url}${target.slice(1)}">
<meta http-equiv="refresh" content="0; url=${target}">
</head>
<body><p>This page has moved to <a href="${target}">its new address</a>.</p></body>
</html>
`;
