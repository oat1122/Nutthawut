// The templates write addresses from the root of the site, such as "/work/erp/". GitHub Pages serves the site
// from a folder, so the build changes them to addresses from the page itself, such as "../../work/erp/".

/** How to get from a page back to the root of the site. */
export function wayToRoot(pagePath) {
  const depth = pagePath.split('/').length - 2;
  return depth ? '../'.repeat(depth) : './';
}

/** `base` takes the place of the first "/" in every address of the page. */
export const rewriteAddresses = (html, base) =>
  html
    .replace(/(\s(?:href|data-href-th|data-href-en|src|data-src)=")\/(?!\/)/g, `$1${base}`)
    .replace(/(content="0; url=)\/(?!\/)/g, `$1${base}`);
