// Generates clean, AI-readable Markdown (.md) mirrors of /blog/ and every /blog/<slug>/
// directly from meta.js, th.html, and en.html so web pages and .md files never drift out of sync.
import { blogPosts, categoryById } from '../../blog/index.js';
import { profile } from '../../content/profile.js';
import { enPath, site } from '../../content/site.js';
import { plain } from '../text.js';

const decodeEntities = (value) =>
  value
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#36;/g, '$')
    .replace(/&#123;/g, '{')
    .replace(/&#125;/g, '}');

const cleanInline = (markup, { siteUrl = site.url } = {}) => {
  let out = markup
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, '')
    .replace(/<button\b[\s\S]*?<\/button>/gi, '')
    .replace(/<input\b[^>]*>/gi, '')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<a\b[^>]*\bhref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, label) => {
      const text = cleanInline(label, { siteUrl });
      if (!text) return '';
      if (/^#/.test(href)) return text;
      const url = href.startsWith('/') ? `${siteUrl}${href.slice(1)}` : href;
      return `[${text}](${url})`;
    })
    .replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_, inner) => {
      const code = decodeEntities(inner.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
      return code ? `\`${code}\`` : '';
    })
    .replace(/<(?:strong|b)\b[^>]*>([\s\S]*?)<\/(?:strong|b)>/gi, (_, inner) => {
      const text = cleanInline(inner, { siteUrl });
      return text ? `**${text}**` : '';
    })
    .replace(/<(?:em|i)\b[^>]*>([\s\S]*?)<\/(?:em|i)>/gi, (_, inner) => {
      const text = cleanInline(inner, { siteUrl });
      return text ? `*${text}*` : '';
    })
    .replace(/<[^>]+>/g, '');

  return decodeEntities(out).replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, ' ').trim();
};

/** Replaces any balanced element carrying `data-md-ignore` with its `data-md-summary` note (or nothing). */
function stripIgnoredBlocks(markup, lang) {
  const openPattern =
    /<([a-z][a-z0-9-]*)\b(?:[^>"']|"[^"]*"|'[^']*')*\bdata-md-ignore\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi;
  const label = lang === 'en' ? 'Interactive Demo (view live on the web page)' : 'ตัวอย่างโต้ตอบบนหน้าเว็บ';

  let result = '';
  let cursor = 0;

  while (cursor < markup.length) {
    openPattern.lastIndex = cursor;
    const match = openPattern.exec(markup);
    if (!match) {
      result += markup.slice(cursor);
      break;
    }

    const start = match.index;
    const tag = match[1].toLowerCase();
    const openTag = match[0];
    result += markup.slice(cursor, start);

    const isSelfClosing = /\/>$/.test(openTag) || ['img', 'input', 'br', 'hr'].includes(tag);
    let end = openPattern.lastIndex;

    if (!isSelfClosing) {
      const tokenPattern = new RegExp(`<(\\/?)${tag}\\b[^>]*>`, 'gi');
      tokenPattern.lastIndex = end;
      let depth = 1;
      let token;
      while ((token = tokenPattern.exec(markup)) !== null) {
        const raw = token[0];
        const closing = token[1] === '/';
        const selfClose = /\/>$/.test(raw);
        if (closing) depth -= 1;
        else if (!selfClose) depth += 1;
        if (depth === 0) {
          end = tokenPattern.lastIndex;
          break;
        }
      }
      if (depth !== 0) end = markup.length;
    }

    const summaryMatch = openTag.match(/\bdata-md-summary="([^"]*)"/i);
    if (summaryMatch) {
      const summary = decodeEntities(summaryMatch[1]).replace(/\s+/g, ' ').trim();
      if (summary) {
        result += `\n\n> **${label}:** ${summary}\n\n`;
      }
    }

    cursor = end;
  }

  return result;
}

/** Converts a blog HTML fragment into clean, AI-readable Markdown with zero stray HTML outside code fences. */
export function htmlToMarkdown(markup, { lang = 'th', siteUrl = site.url } = {}) {
  const placeholders = [];
  const stash = (content) => {
    const token = `__MD_BLOCK_${placeholders.length}__`;
    placeholders.push(content);
    return `\n\n${token}\n\n`;
  };

  let out = markup
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '');

  // Extract balanced data-md-ignore blocks first (converting summaries into stashed blockquotes)
  out = stripIgnoredBlocks(out, lang).replace(
    /> \*\*(?:Interactive Demo \(view live on the web page\)|ตัวอย่างโต้ตอบบนหน้าเว็บ):\*\* [^\n]+/g,
    (line) => stash(line),
  );

  // Convert <pre data-lang="CSS"><code>...</code></pre> into fenced Markdown blocks
  out = out.replace(/<pre\b([^>]*)>([\s\S]*?)<\/pre>/gi, (_, attrs, inner) => {
    const langMatch = attrs.match(/\bdata-lang="([^"]+)"/i);
    const fenceLang = langMatch ? langMatch[1].trim().toLowerCase() : '';
    const rawCode = inner
      .replace(/^<code\b[^>]*>/i, '')
      .replace(/<\/code>$/i, '')
      .replace(/<[^>]+>/g, '');
    const decoded = decodeEntities(rawCode).replace(/^\n+|\n+$/g, '');
    return stash(`\`\`\`${fenceLang}\n${decoded}\n\`\`\``);
  });

  // Convert figures and standalone images into clean Markdown image references
  const imgToMd = (attrs, captionHtml = '') => {
    const srcMatch = attrs.match(/\bsrc="([^"]+)"/i);
    if (!srcMatch) return '';
    const rawSrc = decodeEntities(srcMatch[1]).trim();
    const absSrc = rawSrc.startsWith('/') ? `${siteUrl}${rawSrc.slice(1)}` : rawSrc;
    const altMatch = attrs.match(/\balt="([^"]*)"/i);
    const alt = altMatch ? decodeEntities(altMatch[1]).replace(/\s+/g, ' ').trim() : '';
    const caption = captionHtml ? cleanInline(captionHtml, { siteUrl }) : '';
    return stash(caption ? `![${alt}](${absSrc})\n*${caption}*` : `![${alt}](${absSrc})`);
  };
  out = out.replace(/<figure\b[^>]*>([\s\S]*?)<\/figure>/gi, (whole, inner) => {
    const imgMatch = inner.match(/<img\b([^>]*)>/i);
    if (!imgMatch) return whole;
    const capMatch = inner.match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/i);
    return imgToMd(imgMatch[1], capMatch ? capMatch[1] : '');
  });
  out = out.replace(/<img\b([^>]*)>/gi, (_, attrs) => imgToMd(attrs));

  // Remove non-text visual tags
  out = out
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, '')
    .replace(/<button\b[\s\S]*?<\/button>/gi, '')
    .replace(/<input\b[^>]*>/gi, '');

  // Convert tables
  out = out.replace(/<table\b[^>]*>([\s\S]*?)<\/table>/gi, (_, inner) => {
    const rows = [...inner.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map((rowMatch) =>
      [...rowMatch[1].matchAll(/<(?:th|td)\b[^>]*>([\s\S]*?)<\/(?:th|td)>/gi)].map((cell) =>
        cleanInline(cell[1], { siteUrl }).replace(/\|/g, '\\|'),
      ),
    );
    if (!rows.length) return '';
    const head = rows[0];
    const separator = head.map(() => '---');
    const lines = [
      `| ${head.join(' | ')} |`,
      `| ${separator.join(' | ')} |`,
      ...rows.slice(1).map((cols) => `| ${cols.join(' | ')} |`),
    ];
    return stash(lines.join('\n'));
  });

  // Convert blockquotes and callout divs
  out = out.replace(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, inner) => {
    const text = cleanInline(inner, { siteUrl });
    return text ? stash(`> ${text}`) : '';
  });
  out = out.replace(/<div\b[^>]*class="[^"]*\bcallout\b[^"]*"[^>]*>([\s\S]*?)<\/div>/gi, (_, inner) => {
    const text = cleanInline(inner, { siteUrl });
    return text ? stash(`> ${text}`) : '';
  });

  // Convert headings
  out = out.replace(/<h([2-4])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_, level, inner) => {
    const text = cleanInline(inner, { siteUrl });
    return text ? `\n\n${'#'.repeat(Number(level))} ${text}\n\n` : '';
  });

  // Convert lists
  out = out.replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (_, inner) => {
    const text = cleanInline(inner, { siteUrl });
    return text ? `\n- ${text}` : '';
  });

  // Convert definition lists
  out = out.replace(/<dt\b[^>]*>([\s\S]*?)<\/dt>\s*<dd\b[^>]*>([\s\S]*?)<\/dd>/gi, (_, dt, dd) => {
    const term = cleanInline(dt, { siteUrl });
    const desc = cleanInline(dd, { siteUrl });
    return term && desc ? `\n- **${term}**: ${desc}` : '';
  });

  // Convert paragraphs and horizontal rules
  out = out
    .replace(/<hr\s*\/?>/gi, '\n\n---\n\n')
    .replace(/<p\b[^>]*>([\s\S]*?)<\/p>/gi, (_, inner) => {
      const text = cleanInline(inner, { siteUrl });
      return text ? `\n\n${text}\n\n` : '';
    });

  // Strip remaining structural tags outside stashed blocks
  out = out.replace(/<\/?[a-z][^>]*>/gi, '');
  out = decodeEntities(out)
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  // Restore fenced code blocks, tables, and callouts verbatim
  out = out.replace(/__MD_BLOCK_(\d+)__/g, (_, index) => placeholders[Number(index)] ?? '');

  return out.replace(/\n{3,}/g, '\n\n').trim();
}

const urlFor = (path, lang) => `${site.url}${(lang === 'en' ? enPath(path) : path).slice(1)}`;
const mdUrlFor = (path, lang) => `${urlFor(path, lang).replace(/\/$/, '')}.md`;

/** Clean Markdown document for a single blog post in 'th' or 'en'. */
export function renderBlogPostMarkdown(post, lang = 'th') {
  const isEn = lang === 'en';
  const otherLang = isEn ? 'th' : 'en';
  const category = categoryById(post.category);
  const canonicalUrl = urlFor(`/blog/${post.slug}/`, lang);
  const mdUrl = mdUrlFor(`/blog/${post.slug}/`, lang);
  const otherUrl = urlFor(`/blog/${post.slug}/`, otherLang);
  const otherMdUrl = mdUrlFor(`/blog/${post.slug}/`, otherLang);
  const author = isEn ? profile.name : `${profile.name} (${profile.thaiName})`;

  const lines = [
    `# ${plain(post.title[lang])}`,
    '',
    `> ${plain(post.summary[lang])}`,
    '',
    `- URL: ${canonicalUrl}`,
    `- Markdown URL: ${mdUrl}`,
    `- ${isEn ? 'Thai version' : 'English version'}: ${otherUrl} (Markdown: ${otherMdUrl})`,
    `- Author: ${author}`,
    `- Published: ${post.date}`,
    post.updated ? `- Updated: ${post.updated}` : null,
    `- Category: ${plain(category.name[lang])}`,
    post.tags.length ? `- Tags: ${post.tags.join(', ')}` : null,
    `- Reading time: ${post.readingMinutes} min`,
    post.interactive
      ? isEn
        ? '- Note: This article includes live interactive demos on the web URL above; each demo is summarized below.'
        : '- หมายเหตุ: บทความนี้มีตัวอย่างโต้ตอบและ animation บนหน้าเว็บหลักด้านบน โดยสรุปสาระสำคัญของแต่ละตัวอย่างไว้ด้านล่าง'
      : null,
    '',
    '---',
    '',
    htmlToMarkdown(post.body[lang], { lang, siteUrl: site.url }),
    '',
  ].filter((line) => line !== null);

  return lines.join('\n');
}

/** Clean Markdown index of all published blog posts in 'th' or 'en'. */
export function renderBlogIndexMarkdown(lang = 'th') {
  const isEn = lang === 'en';
  const otherLang = isEn ? 'th' : 'en';
  const author = isEn ? profile.name : `${profile.name} (${profile.thaiName})`;

  const header = [
    isEn
      ? `# Blog — ${profile.name}`
      : `# บล็อก — ${profile.thaiName} (${profile.name})`,
    '',
    isEn
      ? '> Bilingual notes on tech news and practical engineering techniques, authored directly in HTML, CSS, and JavaScript per post. Each article also provides a clean `.md` URL for AI readers.'
      : '> รวมข่าว Tech และโค้ด & เทคนิค แบบสองภาษา เขียนด้วย HTML, CSS และ JavaScript แยกโฟลเดอร์ละบทความ พร้อมไฟล์ `.md` สำหรับให้ AI อ่านได้ทันที',
    '',
    `- URL: ${urlFor('/blog/', lang)}`,
    `- Markdown URL: ${mdUrlFor('/blog/', lang)}`,
    `- ${isEn ? 'Thai index' : 'English index'}: ${urlFor('/blog/', otherLang)} (Markdown: ${mdUrlFor('/blog/', otherLang)})`,
    `- Author: ${author}`,
    `- Total posts: ${blogPosts.length}`,
    '',
    '---',
    '',
    isEn ? '## Articles' : '## รายการบทความ',
    '',
  ];

  const entries = blogPosts.flatMap((post) => {
    const category = categoryById(post.category);
    return [
      `### ${plain(post.title[lang])}`,
      `- Date: ${post.date} | Category: ${plain(category.name[lang])} | Reading time: ${post.readingMinutes} min`,
      post.tags.length ? `- Tags: ${post.tags.join(', ')}` : null,
      `- Web URL: ${urlFor(`/blog/${post.slug}/`, lang)}`,
      `- Markdown URL: ${mdUrlFor(`/blog/${post.slug}/`, lang)}`,
      `- Summary: ${plain(post.summary[lang])}`,
      '',
    ].filter((line) => line !== null);
  });

  return [...header, ...entries].join('\n').trimEnd() + '\n';
}
