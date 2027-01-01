// The templates write addresses from the root of the site, such as "/work/erp/". GitHub Pages serves the site
// from a folder, so the build changes them to addresses from the page itself, such as "../../work/erp/".
export { enPath } from '../../src/content/site.js';

/** How to get from a page back to the root of the site. */
export function wayToRoot(pagePath) {
  const depth = pagePath.split('/').length - 2;
  return depth ? '../'.repeat(depth) : './';
}

const NOT_EN_PAGE = /^\/(?:en|assets|images|cv)(?:\/|$)|^\/(?:404\.html|llms(?:-full)?\.txt|sitemap\.xml|robots\.txt)(?:[?#"]|$)/;

/** `base` takes the place of the first "/" in every address of the page. */
export function rewriteAddresses(html, base, { lang = 'th' } = {}) {
  let out = html.replace(/\shref="\/__th__/g, ` href="${base}`);
  if (lang === 'en') {
    out = out.replace(/(\shref=")(\/(?!\/)[^"]*)"/g, (match, prefix, path) => {
      if (NOT_EN_PAGE.test(path)) return match;
      return `${prefix}/en${path}"`;
    });
  }
  return out
    .replace(/(\s(?:href|data-href-th|data-href-en|src|data-src)=")\/(?!\/)/g, `$1${base}`)
    .replace(/(content="0; url=)\/(?!\/)/g, `$1${base}`);
}
