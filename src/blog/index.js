// Node-only loader for raw HTML/CSS/JS blog posts stored in src/blog/<slug>/.
// Folders starting with "_" or "." (such as _template/) are ignored.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { blogCategories, categoryById } from './categories.js';

const blogRoot = fileURLToPath(new URL('./', import.meta.url));
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const CONTENT_FILES = new Set(['meta.js', 'th.html', 'en.html']);

const stripHtml = (markup) =>
  markup
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#36;/g, '$')
    .replace(/&#123;/g, '{')
    .replace(/&#125;/g, '}')
    .replace(/\s+/g, ' ')
    .trim();

const listAssetFiles = (dir) =>
  readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(dir, join(entry.parentPath, entry.name)).split(sep).join('/'))
    .filter((file) => !CONTENT_FILES.has(file))
    .sort();

const COVER_CANDIDATES = ['cover.webp', 'cover.png', 'cover.jpg', 'cover.jpeg'];

function readImageSize(filePath) {
  const buf = readFileSync(filePath);
  // PNG: signature + IHDR chunk (width @16, height @20, big-endian uint32)
  if (buf.length >= 24 && buf.readUInt32BE(0) === 0x89504e47 && buf.readUInt32BE(4) === 0x0d0a1a0a) {
    return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
  }
  // WebP: RIFF....WEBP
  if (buf.length >= 30 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
    const chunk = buf.toString('ascii', 12, 16);
    if (chunk === 'VP8X' && buf.length >= 30) {
      return [1 + buf.readUIntLE(24, 3), 1 + buf.readUIntLE(27, 3)];
    }
    if (chunk === 'VP8 ' && buf.length >= 30 && buf[23] === 0x9d && buf[24] === 0x01 && buf[25] === 0x2a) {
      return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
    }
    if (chunk === 'VP8L' && buf.length >= 25 && buf[20] === 0x2f) {
      const bits = buf.readUInt32LE(21);
      return [1 + (bits & 0x3fff), 1 + ((bits >> 14) & 0x3fff)];
    }
  }
  // JPEG: SOI (0xFFD8) followed by segments until SOF0..SOF15 (excluding DHT/JPG/DAC)
  if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < buf.length) {
      if (buf[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = buf[offset + 1];
      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
        offset += 2;
        continue;
      }
      if (marker === 0xd9 || marker === 0xda) break;
      const length = buf.readUInt16BE(offset + 2);
      if (
        marker >= 0xc0 &&
        marker <= 0xcf &&
        marker !== 0xc4 &&
        marker !== 0xc8 &&
        marker !== 0xcc
      ) {
        return [buf.readUInt16BE(offset + 7), buf.readUInt16BE(offset + 5)];
      }
      offset += 2 + length;
    }
  }
  return null;
}

const assertString = (value, label) => {
  if (typeof value !== 'string' || !value.trim()) throw new Error(`Blog post validation error: ${label} is required.`);
};

async function loadPost(slug) {
  const dir = join(blogRoot, slug);
  const metaPath = join(dir, 'meta.js');
  if (!existsSync(metaPath)) throw new Error(`Blog post "${slug}" is missing meta.js.`);

  const meta = (await import(pathToFileURL(metaPath).href)).default;
  if (!meta || typeof meta !== 'object') throw new Error(`Blog post "${slug}" meta.js must have a default export object.`);
  if (meta.draft === true) return null;

  assertString(meta.title?.th, `${slug}.meta.title.th`);
  assertString(meta.title?.en, `${slug}.meta.title.en`);
  assertString(meta.summary?.th, `${slug}.meta.summary.th`);
  assertString(meta.summary?.en, `${slug}.meta.summary.en`);
  assertString(meta.date, `${slug}.meta.date`);
  if (!DATE_PATTERN.test(meta.date)) {
    throw new Error(`Blog post "${slug}" meta.date must use YYYY-MM-DD format (got "${meta.date}").`);
  }
  if (meta.updated && !DATE_PATTERN.test(meta.updated)) {
    throw new Error(`Blog post "${slug}" meta.updated must use YYYY-MM-DD format (got "${meta.updated}").`);
  }
  categoryById(meta.category);

  const thPath = join(dir, 'th.html');
  const enPath = join(dir, 'en.html');
  if (!existsSync(thPath)) throw new Error(`Blog post "${slug}" is missing th.html.`);
  if (!existsSync(enPath)) throw new Error(`Blog post "${slug}" is missing en.html.`);

  const thHtml = readFileSync(thPath, 'utf8').trim();
  const enHtml = readFileSync(enPath, 'utf8').trim();
  if (!thHtml) throw new Error(`Blog post "${slug}" th.html is empty.`);
  if (!enHtml) throw new Error(`Blog post "${slug}" en.html is empty.`);

  const assetFiles = listAssetFiles(dir);
  const tags = Array.isArray(meta.tags) ? meta.tags.map((tag) => String(tag).trim()).filter(Boolean) : [];
  const title = { th: meta.title.th.trim(), en: meta.title.en.trim() };
  const coverFile =
    typeof meta.cover === 'string' && meta.cover.trim()
      ? meta.cover.trim()
      : (COVER_CANDIDATES.find((name) => assetFiles.includes(name)) ?? null);
  if (coverFile && !assetFiles.includes(coverFile)) {
    throw new Error(`Blog post "${slug}" cover image "${coverFile}" was not found in src/blog/${slug}/.`);
  }
  const cover = coverFile ? `/assets/blog/${slug}/${coverFile}` : null;
  const coverSize = coverFile ? readImageSize(join(dir, coverFile)) : null;
  const coverAlt = {
    th: meta.coverAlt?.th?.trim() || title.th,
    en: meta.coverAlt?.en?.trim() || title.en,
  };
  const ogImage = meta.ogImage ?? cover ?? null;
  const ogImageSize = meta.ogImage ? null : coverSize;

  return {
    slug,
    title,
    summary: { th: meta.summary.th.trim(), en: meta.summary.en.trim() },
    date: meta.date,
    updated: meta.updated ?? null,
    category: meta.category,
    tags,
    readingMinutes: Number(meta.readingMinutes) > 0 ? Number(meta.readingMinutes) : 3,
    cover,
    coverAlt,
    coverSize,
    ogImage,
    ogImageSize,
    interactive: Boolean(meta.interactive ?? assetFiles.includes('script.js')),
    body: { th: thHtml, en: enHtml },
    plainText: { th: stripHtml(thHtml), en: stripHtml(enHtml) },
    assetFiles,
    hasStyle: assetFiles.includes('style.css'),
    hasScript: assetFiles.includes('script.js'),
    dir,
  };
}

const slugs = existsSync(blogRoot)
  ? readdirSync(blogRoot, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && !entry.name.startsWith('_') && !entry.name.startsWith('.'))
      .map((entry) => entry.name)
      .sort()
  : [];

const loaded = await Promise.all(slugs.map(loadPost));

export const blogPosts = loaded
  .filter(Boolean)
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

export const blogPostBySlug = (slug) => {
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) throw new Error(`There is no blog post called "${slug}"`);
  return post;
};

export { blogCategories, categoryById };
