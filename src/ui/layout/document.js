import { site } from '../../content/site.js';
import { words } from '../../content/interface.js';
import { logoSprite } from '../components/logos.js';
import { escapeHtml } from '../html.js';
import { plain, text } from '../text.js';
import { dock, phoneNav, rail, sidebar, tabs } from './navigation.js';
import { searchDialog } from './search.js';
import { statusbar, toast } from './statusbar.js';
import { topbar } from './topbar.js';
import { viewer } from './viewer.js';

const FONTS =
  'https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@75..125,200..900&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap';
const ICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%231f1f1f'/%3E%3Cpath d='M9.5 23V9h3.3l6.4 8.6V9h3.3v14h-3.3l-6.4-8.6V23z' fill='%23f5b83d'/%3E%3C/svg%3E";

/**
 * A complete HTML document. Addresses that start with "/" are changed to fit the page's place on the
 * server by scripts/build.mjs.
 *   bootScript, bootStyle   what must be there before the first paint (src/js/boot.js, src/css/boot.css)
 *   modules   every module of the page, so that the browser can fetch them all at once
 */
export function renderDocument(page, { bootScript, bootStyle, modules }) {
  const title = page.title === site.title ? site.title : `${page.title} | ${site.owner}`;
  const description = plain(page.description.en);
  const isListed = page.id !== 'not-found';
  const address = site.url + page.path.slice(1);
  const body = `
<a class="skip-link" href="#content">${text(words.skipToContent)}</a>
${topbar()}
${rail(page)}
${sidebar(page)}
${tabs()}
${phoneNav(page)}
<main class="page page--${page.isProject ? 'project' : page.id}" id="content" tabindex="-1">
${page.body}
</main>
${statusbar()}
${dock()}
${toast()}
${searchDialog()}
${viewer()}`;

  return `<!doctype html>
<html lang="th" data-theme="light" data-sidebar="shown"${page.skin ? ` data-skin="${page.skin}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
${isListed ? `<link rel="canonical" href="${address}">` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="website">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description)}">
${isListed ? `<meta property="og:url" content="${address}">` : ''}
<link rel="icon" href="${ICON}">
<script>${bootScript}</script>
<style>${bootStyle}</style>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS.replace(/&/g, '&amp;')}">
<link rel="stylesheet" href="/assets/site.css">
${modules.map((file) => `<link rel="modulepreload" href="/assets/js/${file}">`).join('\n')}
<script type="module" src="/assets/js/main.js" blocking="render"></script>
${page.script ? `<script type="module" src="/assets/js/pages/${page.script}.js"></script>` : ''}
</head>
<body class="site" data-page="${page.id}">
${logoSprite(body)}${body}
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
