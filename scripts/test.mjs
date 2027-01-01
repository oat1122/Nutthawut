// npm test: builds the site and then checks what is in dist/, page by page.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join, posix } from 'node:path';
import { describe, test } from 'node:test';
import { pathToFileURL } from 'node:url';
import { blogPosts } from '../src/blog/index.js';
import { projects } from '../src/content/projects/index.js';
import { profile } from '../src/content/profile.js';
import { enPath, redirects, site } from '../src/content/site.js';
import { coreCssFiles, lazyCssBundles, pageCssBundles } from '../src/css/bundles.js';
import { filesIn, output, publicFolder, read, source } from './lib/files.mjs';

const files = filesIn(output);
const isPage = (file) => file.endsWith('.html') && !file.startsWith('assets/');
const isRedirect = (file) => Object.keys(redirects).some((path) => file === `${path.slice(1)}index.html`);
const pages = files
  .filter((file) => isPage(file) && !isRedirect(file))
  .map((file) => ({ file, html: read(join(output, file)) }));

const all = (html, pattern) => [...html.matchAll(pattern)].map((match) => match[1]);
const count = (html, pattern) => [...html.matchAll(pattern)].length;
const idsOf = (html) => all(html, /\sid="([^"]+)"/g);
const THAI_TEXT = /[\u0E00-\u0E7F]/;

/** The file in dist/ that an address on a page leads to, or null for another site. */
function fileBehind(address, page) {
  const base = new URL(page, site.url);
  const { href, pathname } = new URL(address.replace(/&amp;/g, '&'), base);
  if (!href.startsWith(site.url)) return null;
  const file = decodeURIComponent(pathname.slice(new URL(site.url).pathname.length));
  return file === '' || file.endsWith('/') ? `${file}index.html` : file;
}

const listedPaths = [
  '/',
  '/work/',
  '/freelance/',
  '/blood/',
  '/blog/',
  '/tools/',
  '/about/',
  '/contact/',
  ...projects.map(({ id }) => `/work/${id}/`),
  ...blogPosts.map(({ slug }) => `/blog/${slug}/`),
];

describe('pages', () => {
  test('there is one Thai and one English page for every listed route, plus 404.html', () => {
    const expected = [
      '404.html',
      ...listedPaths.map((p) => `${p.slice(1)}index.html`),
      ...listedPaths.map((p) => `${enPath(p).slice(1)}index.html`),
    ];
    assert.deepEqual(pages.map(({ file }) => file).sort(), expected.sort());
  });

  for (const { file, html } of pages) {
    test(file, () => {
      assert.equal(count(html, /<h1[\s>]/g), 1, 'one main heading');
      assert.equal(count(html, /<title>[^<]{8,}<\/title>/g), 1, 'a title');
      assert.equal(count(html, /<meta name="description" content="[^"]{20,}">/g), 1, 'a description');
      const written = html.replace(/<script>[\s\S]*?<\/script>/, '');
      assert.deepEqual(
        written.match(/undefined|\[object |NaN|\{\{|\$\{/g),
        null,
        'something was not filled in',
      );

      if (file === '404.html') {
        assert.equal(count(html, /<span lang="th">/g), count(html, /<span lang="en">/g), 'Thai and English');
        assert.equal(count(html, /<span lang="(?:th|en)"><\/span>/g), 0, 'a sentence is empty');
      } else if (file.startsWith('en/')) {
        assert.match(html, /^<!doctype html>\s*<html lang="en"/, 'English html lang');
        assert.equal(count(html, /<span lang="th">/g), 0, 'no interleaved Thai spans on EN URL');
        const [title] = all(html, /<title>([^<]+)<\/title>/g);
        const [desc] = all(html, /<meta name="description" content="([^"]+)">/g);
        const [ogTitle] = all(html, /<meta property="og:title" content="([^"]+)">/g);
        const [ogDesc] = all(html, /<meta property="og:description" content="([^"]+)">/g);
        assert.ok(!THAI_TEXT.test(title), `EN title contains Thai: ${title}`);
        assert.ok(!THAI_TEXT.test(desc), `EN description contains Thai: ${desc}`);
        assert.ok(!THAI_TEXT.test(ogTitle), `EN og:title contains Thai: ${ogTitle}`);
        assert.ok(!THAI_TEXT.test(ogDesc), `EN og:description contains Thai: ${ogDesc}`);
      } else {
        assert.match(html, /^<!doctype html>\s*<html lang="th"/, 'Thai html lang');
        assert.equal(count(html, /<span lang="en">/g), 0, 'no interleaved English spans on TH URL');
      }

      const labels = /\s(?:aria-label|placeholder|data-[\w-]+-(?:th|en))="\s*"/g;
      assert.deepEqual(html.match(labels), null, 'a label is empty');

      const ids = idsOf(html);
      assert.equal(new Set(ids).size, ids.length, 'the same id twice');
      for (const id of all(html, /\s(?:aria-controls|aria-labelledby|aria-describedby|for)="([^"]+)"/g)) {
        assert.ok(ids.includes(id), `nothing has the id ${id}`);
      }
      for (const image of html.match(/<img\b[^>]*>/g) ?? []) {
        assert.match(image, /\salt="/, image);
        assert.match(image, /\swidth="\d+" height="\d+"/, image);
      }
      for (const button of html.match(/<button\b[^>]*>/g) ?? [])
        assert.match(button, /\stype="button"/, button);
    });
  }
});

describe('links', () => {
  const idsIn = new Map(pages.map(({ file, html }) => [file, new Set(idsOf(html))]));
  const logosSvgPath = join(output, 'assets/logos.svg');
  if (existsSync(logosSvgPath)) idsIn.set('assets/logos.svg', new Set(idsOf(read(logosSvgPath))));

  for (const { file, html } of pages) {
    test(file, () => {
      for (const address of all(
        html,
        /\s(?:href|data-href-th|data-href-en|data-skeleton-css|src|data-src)="([^"]+)"/g,
      )) {
        if (/^(data|mailto):/.test(address)) continue;
        const target = fileBehind(address, file);
        if (!target) continue;
        assert.ok(existsSync(join(output, target)), `${address} leads to nothing`);
        const id = address.split('#')[1];
        if (id) assert.ok(idsIn.get(target)?.has(id), `${address}: there is no #${id}`);
      }

      for (const srcset of all(html, /\s(?:srcset|data-srcset)="([^"]+)"/g)) {
        for (const candidate of srcset.split(',')) {
          const address = candidate.trim().split(/\s+/)[0];
          if (!address || /^(data|mailto):/.test(address)) continue;
          const target = fileBehind(address, file);
          if (!target) continue;
          assert.ok(existsSync(join(output, target)), `${address} in srcset leads to nothing`);
        }
      }

      // English pages must keep internal page navigation inside /en/ (except language switcher, assets and llms.txt)
      if (file.startsWith('en/')) {
        for (const match of html.matchAll(/<a\b([^>]*)\shref="([^"]+)"([^>]*)>/g)) {
          const attrs = `${match[1]} ${match[3]}`;
          const address = match[2];
          if (/data-language-link="th"/.test(attrs) || /^(mailto:|https?:|#)/.test(address)) continue;
          const target = fileBehind(address, file);
          if (!target) continue;
          if (/^(cv|images|assets|fonts)\//.test(target) || /^llms/.test(target)) continue;
          assert.ok(target.startsWith('en/'), `${file}: internal link dropped out of /en/: ${address} -> ${target}`);
        }
      }
    });
  }

  test('addresses of the previous site lead to a page', () => {
    for (const [from, to] of Object.entries(redirects)) {
      const page = `${from.slice(1)}index.html`;
      const [address] = all(read(join(output, page)), /content="0; url=([^"]+)"/g);
      assert.equal(fileBehind(address, page), `${to.slice(1)}index.html`);
    }
  });

  test('the sitemap has every Thai and English page with hreflang alternates', () => {
    const sitemap = read(join(output, 'sitemap.xml'));
    const listed = all(sitemap, /<loc>([^<]+)<\/loc>/g).map((address) => fileBehind(address, ''));
    const expected = pages
      .map(({ file }) => file)
      .filter((file) => file !== '404.html')
      .sort();
    assert.deepEqual(listed.sort(), expected);
    assert.equal(count(sitemap, /xhtml:link rel="alternate" hreflang="th"/g), expected.length);
    assert.equal(count(sitemap, /xhtml:link rel="alternate" hreflang="en"/g), expected.length);
    assert.equal(count(sitemap, /xhtml:link rel="alternate" hreflang="x-default"/g), expected.length);
  });
});

describe('screens', () => {
  for (const project of projects) {
    test(project.id, async () => {
      const html = read(join(output, `work/${project.id}/index.html`));
      assert.ok(project.screens.length >= 2, 'a project shows two screens or more');
      for (const { id } of project.screens) {
        assert.ok(existsSync(join(publicFolder, `images/screens/${id}.webp`)), `${id} has no picture`);
        assert.ok(
          existsSync(join(publicFolder, `images/screens-sm/${id}.webp`)),
          `${id} has no small thumbnail`,
        );
        const file = join(output, 'assets/screens', project.id, id);
        assert.ok(read(`${file}.html`).includes('<screen-root data-root'), id);

        const { points } = (await import(pathToFileURL(`${file}.scene.js`).href)).default;
        const used = all(
          html,
          new RegExp(`<button[^>]*showcase__point[^>]*data-screen="${id}"[^>]*data-scene="(\\d+)"`, 'g'),
        );
        assert.deepEqual(
          used.map(Number),
          [...points.keys()],
          `${id}: the points and the scenes are not the same`,
        );
        for (const point of points) assert.equal(typeof point.run, 'function');
      }
    });
  }
});

describe('blog', () => {
  const siteStyles = `${read(join(output, 'assets/site.css'))}\n${read(join(output, 'assets/css/blog.css'))}`;
  const siteDefined = new Set(all(siteStyles, /(--[\w-]+)['"]?\s*[:,]/g));
  const stripFences = (md) => md.replace(/```[\s\S]*?```/g, '');

  test('blog Markdown indexes exist and list every post', () => {
    const thIndex = read(join(output, 'blog.md'));
    const enIndex = read(join(output, 'en/blog.md'));
    assert.ok(thIndex.startsWith('# '), 'blog.md starts with H1');
    assert.ok(enIndex.startsWith('# '), 'en/blog.md starts with H1');
    assert.ok(!THAI_TEXT.test(enIndex), 'en/blog.md contains no Thai text');
    assert.match(read(join(output, 'blog/index.html')), /<link rel="alternate" type="text\/markdown"/);
    assert.match(read(join(output, 'en/blog/index.html')), /<link rel="alternate" type="text\/markdown"/);

    for (const post of blogPosts) {
      assert.ok(thIndex.includes(`${site.url}blog/${post.slug}.md`), `blog.md missing ${post.slug}.md`);
      assert.ok(enIndex.includes(`${site.url}en/blog/${post.slug}.md`), `en/blog.md missing ${post.slug}.md`);
    }
  });

  for (const post of blogPosts) {
    test(post.slug, () => {
      const thHtml = read(join(output, `blog/${post.slug}/index.html`));
      const enHtml = read(join(output, `en/blog/${post.slug}/index.html`));

      assert.match(thHtml, /<link rel="alternate" type="text\/markdown"/, 'TH links alternate markdown');
      assert.match(enHtml, /<link rel="alternate" type="text\/markdown"/, 'EN links alternate markdown');

      for (const [lang, mdPath, url] of [
        ['th', `blog/${post.slug}.md`, `${site.url}blog/${post.slug}/`],
        ['en', `en/blog/${post.slug}.md`, `${site.url}en/blog/${post.slug}/`],
      ]) {
        const md = read(join(output, mdPath));
        assert.ok(md.startsWith('# '), `${mdPath} starts with H1`);
        assert.ok(md.includes(url), `${mdPath} includes canonical URL`);
        assert.deepEqual(
          md.match(/undefined|\[object |NaN|\{\{|\$\{/g),
          null,
          `${mdPath}: unfilled placeholder`,
        );
        assert.equal(stripFences(md).match(/<[a-z][\s\S]*?>/i), null, `${mdPath}: stray raw HTML`);
        if (lang === 'en') {
          assert.ok(!THAI_TEXT.test(md), `${mdPath}: contains Thai text`);
        }
      }

      for (const file of post.assetFiles) {
        assert.ok(
          existsSync(join(output, `assets/blog/${post.slug}/${file}`)),
          `${post.slug}: missing built asset ${file}`,
        );
      }

      if (post.hasStyle) {
        assert.match(thHtml, new RegExp(`assets/blog/${post.slug}/style\\.css`), 'TH links post style.css');
        assert.match(enHtml, new RegExp(`assets/blog/${post.slug}/style\\.css`), 'EN links post style.css');

        const postCss = read(join(output, `assets/blog/${post.slug}/style.css`));
        const defined = new Set([...siteDefined, ...all(postCss, /(--[\w-]+)['"]?\s*[:,]/g)]);
        for (const name of new Set(all(postCss, /var\((--[\w-]+)\)/g))) {
          assert.ok(defined.has(name), `${post.slug}/style.css: ${name} has no value`);
        }
      }

      if (post.hasScript) {
        assert.match(thHtml, new RegExp(`assets/blog/${post.slug}/script\\.js`), 'TH loads post script.js');
        assert.match(enHtml, new RegExp(`assets/blog/${post.slug}/script\\.js`), 'EN loads post script.js');
      }
    });
  }
});

describe('styles and scripts', () => {
  const allBundleCssFiles = [
    'assets/site.css',
    ...Object.keys(pageCssBundles).map((name) => `assets/css/${name}.css`),
    ...Object.keys(lazyCssBundles).map((name) => `assets/${name}.css`),
  ];
  const styles = allBundleCssFiles.map((file) => read(join(output, file))).join('\n');
  const scripts = filesIn(join(source, 'js')).map((file) => ({ file, code: read(join(source, 'js', file)) }));

  test('every CSS file is in a bundle and main.css matches coreCssFiles', () => {
    const listedInMain = all(read(join(source, 'css/main.css')), /^@import '(.+?)';$/gm).map((path) =>
      posix.normalize(path),
    );
    assert.deepEqual(listedInMain.sort(), [...coreCssFiles].sort());

    const bundled = new Set([
      ...coreCssFiles,
      ...Object.values(pageCssBundles).flat(),
      ...Object.values(lazyCssBundles).flat(),
    ]);
    const present = filesIn(join(source, 'css')).filter(
      (file) => !['main.css', 'boot.css', 'bundles.js'].includes(file),
    );
    assert.deepEqual([...bundled].sort(), present.sort());
    assert.ok(!styles.includes('@import'));
  });

  test('every colour and size that is used has a value', () => {
    const everything = [styles, ...pages.map(({ html }) => html), ...scripts.map(({ code }) => code)].join(
      '\n',
    );
    const defined = new Set(all(everything, /(--[\w-]+)['"]?\s*[:,]/g));
    for (const name of new Set(all(styles, /var\((--[\w-]+)\)/g)))
      assert.ok(defined.has(name), `${name} has no value`);
  });

  test('every import leads to a file', () => {
    for (const { file, code } of scripts) {
      for (const path of all(code, /\bfrom '(\..+?)'/g)) {
        assert.ok(existsSync(join(output, 'assets/js', posix.dirname(file), path)), `${file}: ${path}`);
      }
    }
  });

  test('every button on a page has something to do', () => {
    const handled = new Set(scripts.flatMap(({ code }) => all(code, /onAction\('([^']+)'/g)));
    for (const { file, html } of pages) {
      for (const action of all(html, /data-action="([^"]+)"/g))
        assert.ok(handled.has(action), `${file}: ${action}`);
    }
  });

  test('labels change with the language', () => {
    const [list] = all(read(join(source, 'js/core/language.js')), /TRANSLATED_ATTRIBUTES = \[([^\]]+)\]/g);
    const known = all(list, /'(?:data-)?([^']+)'/g);
    for (const { file, html } of pages) {
      for (const name of new Set(all(html, /\sdata-([a-z-]+)-th="/g)))
        assert.ok(known.includes(name), `${file}: ${name}`);
    }
  });
});

test('SEO, AIO and GEO metadata with reciprocal hreflang', () => {
  for (const { file, html } of pages) {
    if (file === '404.html') continue;
    const [canonical] = all(html, /<link rel="canonical" href="([^"]+)">/g);
    assert.equal(fileBehind(canonical, file), file, `${file}: canonical must be self-referencing`);

    const [hrefTh] = all(html, /<link rel="alternate" hreflang="th" href="([^"]+)">/g);
    const [hrefEn] = all(html, /<link rel="alternate" hreflang="en" href="([^"]+)">/g);
    const [hrefX] = all(html, /<link rel="alternate" hreflang="x-default" href="([^"]+)">/g);
    assert.ok(hrefTh && hrefEn && hrefX, `${file}: missing hreflang links`);
    const thFile = fileBehind(hrefTh, file);
    const enFile = fileBehind(hrefEn, file);
    assert.equal(hrefX, hrefEn, `${file}: x-default should match English URL`);
    assert.ok(thFile && !thFile.startsWith('en/') && existsSync(join(output, thFile)), `${file}: bad hreflang th`);
    assert.ok(enFile && enFile.startsWith('en/') && existsSync(join(output, enFile)), `${file}: bad hreflang en`);

    const [jsonLd] = all(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g);
    assert.ok(jsonLd, `${file}: missing JSON-LD`);
    const parsed = JSON.parse(jsonLd);
    assert.ok(Array.isArray(parsed['@graph']) && parsed['@graph'].length >= 3, `${file}: invalid @graph`);

    const [ogImage] = all(html, /<meta property="og:image" content="([^"]+)">/g);
    assert.ok(ogImage, `${file}: missing og:image`);
    const ogTarget = fileBehind(ogImage, file);
    assert.ok(ogTarget && existsSync(join(output, ogTarget)), `${file}: og:image missing (${ogImage})`);
    assert.equal(count(html, /<meta name="twitter:card" content="summary_large_image">/g), 1, file);
    assert.equal(count(html, /<link rel="alternate" type="text\/plain" href="[^"]*llms\.txt"/g), 1, file);
    assert.equal(count(html, /<meta property="og:image:type" content="image\/(?:png|webp|jpeg)">/g), 1, file);
    assert.ok(count(html, /<meta name="theme-color" content="[^"]+"/g) >= 1, `${file}: missing theme-color`);
    const [pageTitle] = all(html, /<title>([^<]+)<\/title>/g);
    const [pageDesc] = all(html, /<meta name="description" content="([^"]+)">/g);
    assert.ok(!/\s{2,}/.test(pageTitle), `${file}: repeated spaces in title: ${pageTitle}`);
    assert.ok(!/\s{2,}/.test(pageDesc), `${file}: repeated spaces in description: ${pageDesc}`);
  }

  for (const name of ['robots.txt', 'llms.txt', 'llms-full.txt']) {
    const content = read(join(output, name));
    assert.ok(content.includes(site.url), `${name}: missing site URL`);
  }
});

test('the search box can find every page', () => {
  const index = JSON.parse(read(join(output, 'assets/search.json')));
  for (const file of ['index.html', 'en/index.html']) {
    const results = all(pages.find((page) => page.file === file).html, /data-result="([^"]+)"/g);
    assert.deepEqual(index.map(({ id }) => id).sort(), results.sort());
  }
  assert.equal(index.length, listedPaths.length);
});

test('no e-mail address but mine, unless it is a made-up one', () => {
  for (const file of files.filter((name) => /\.(html|js|json|css)$/.test(name))) {
    for (const address of all(read(join(output, file)), /([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g)) {
      assert.ok(
        address === profile.email || /\.example$|@example\.com$/.test(address),
        `${file}: ${address}`,
      );
    }
  }
});
