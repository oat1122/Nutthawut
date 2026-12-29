// npm test: builds the site and then checks what is in dist/, page by page.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join, posix } from 'node:path';
import { describe, test } from 'node:test';
import { pathToFileURL } from 'node:url';
import { projects } from '../src/content/projects/index.js';
import { profile } from '../src/content/profile.js';
import { redirects, site } from '../src/content/site.js';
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

/** The file in dist/ that an address on a page leads to, or null for another site. */
function fileBehind(address, page) {
  const base = new URL(page, site.url);
  const { href, pathname } = new URL(address.replace(/&amp;/g, '&'), base);
  if (!href.startsWith(site.url)) return null;
  const file = decodeURIComponent(pathname.slice(new URL(site.url).pathname.length));
  return file === '' || file.endsWith('/') ? `${file}index.html` : file;
}

describe('pages', () => {
  test('there is one for every project, and one for each part of the menu', () => {
    const expected = [
      'index.html',
      '404.html',
      'work',
      'blood',
      'tools',
      'about',
      'contact',
      ...projects.map(({ id }) => `work/${id}`),
    ];
    assert.deepEqual(
      pages.map(({ file }) => file).sort(),
      expected.map((name) => (name.endsWith('.html') ? name : `${name}/index.html`)).sort(),
    );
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

      assert.equal(count(html, /<span lang="th">/g), count(html, /<span lang="en">/g), 'Thai and English');
      assert.equal(count(html, /<span lang="(?:th|en)"><\/span>/g), 0, 'a sentence is empty');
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

  for (const { file, html } of pages) {
    test(file, () => {
      for (const address of all(html, /\s(?:href|data-href-th|data-href-en|src|data-src)="([^"]+)"/g)) {
        if (/^(data|mailto):/.test(address)) continue;
        const target = fileBehind(address, file);
        if (!target) continue;
        assert.ok(existsSync(join(output, target)), `${address} leads to nothing`);
        const id = address.split('#')[1];
        if (id) assert.ok(idsIn.get(target)?.has(id), `${address}: there is no #${id}`);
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

  test('the sitemap has every page', () => {
    const listed = all(read(join(output, 'sitemap.xml')), /<loc>([^<]+)<\/loc>/g).map((address) =>
      fileBehind(address, ''),
    );
    assert.deepEqual(
      listed.sort(),
      pages
        .map(({ file }) => file)
        .filter((file) => file !== '404.html')
        .sort(),
    );
  });
});

describe('screens', () => {
  for (const project of projects) {
    test(project.id, async () => {
      const html = read(join(output, `work/${project.id}/index.html`));
      assert.ok(project.screens.length >= 2, 'a project shows two screens or more');
      for (const { id } of project.screens) {
        assert.ok(existsSync(join(publicFolder, `images/screens/${id}.webp`)), `${id} has no picture`);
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

describe('styles and scripts', () => {
  const styles = read(join(output, 'assets/site.css'));
  const scripts = filesIn(join(source, 'js')).map((file) => ({ file, code: read(join(source, 'js', file)) }));

  test('every CSS file is in main.css', () => {
    const listed = all(read(join(source, 'css/main.css')), /^@import '(.+?)';$/gm).map((path) =>
      posix.normalize(path),
    );
    const present = filesIn(join(source, 'css')).filter((file) => !['main.css', 'boot.css'].includes(file));
    assert.deepEqual(listed.sort(), present.sort());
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

test('the search box can find every page', () => {
  const index = JSON.parse(read(join(output, 'assets/search.json')));
  const results = all(pages.find(({ file }) => file === 'index.html').html, /data-result="([^"]+)"/g);
  assert.deepEqual(index.map(({ id }) => id).sort(), results.sort());
  assert.equal(index.length, pages.length - 1);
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
