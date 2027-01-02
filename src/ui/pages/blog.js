import { blogCategories, blogPosts, categoryById } from '../../blog/index.js';
import { blogWords } from '../../content/pages/blog.js';
import { profile } from '../../content/profile.js';
import { sectionById } from '../../content/site.js';
import { breadcrumb, sectionBreadcrumb } from '../components/breadcrumb.js';
import { buttonLink } from '../components/buttons.js';
import { closing } from '../components/closing.js';
import { icon } from '../components/icons.js';
import { pageHeader } from '../components/page-header.js';
import { each, escapeHtml, html } from '../html.js';
import { currentBuildLanguage, plain, text, translated } from '../text.js';

const blog = sectionById('blog');

function formatDate(iso, lang) {
  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'th-TH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

const dateLabel = (iso) =>
  text({
    th: formatDate(iso, 'th'),
    en: formatDate(iso, 'en'),
  });

const categoryFilters = () => {
  const countIn = (categoryId) => blogPosts.filter((post) => post.category === categoryId).length;
  return html`
    <div class="filters" role="group" ${translated('aria-label', blogWords.filterByCategory)} data-blog-filters>
      <button type="button" data-blog-category="" aria-pressed="true">
        ${text(blogWords.allCategories)}
        <em>${blogPosts.length}</em>
      </button>
      ${each(
        blogCategories,
        (category) => html`
          <button type="button" data-blog-category="${category.id}" aria-pressed="false">
            ${text(category.short)}
            <em>${countIn(category.id)}</em>
          </button>
        `,
      )}
    </div>
  `;
};

const buildTagGroups = () => {
  const counts = new Map();
  const primarySet = new Set();
  for (const post of blogPosts) {
    if (post.tags[0]) primarySet.add(post.tags[0]);
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  const byPopularity = (a, b) => (counts.get(b) ?? 0) - (counts.get(a) ?? 0) || a.localeCompare(b);
  const primary = [...primarySet].sort(byPopularity);
  const extra = [...counts.keys()].filter((tag) => !primarySet.has(tag)).sort(byPopularity);
  return { counts, primary, extra };
};

const filterToolbar = (lang) => {
  const { counts, primary, extra } = buildTagGroups();
  const countTemplate =
    lang === 'en' ? `Showing # of ${blogPosts.length} posts` : `แสดง # จาก ${blogPosts.length} บทความ`;

  return html`
    <section class="blog-toolbar" ${translated('aria-label', blogWords.filterByCategory)}>
      <div class="blog-toolbar__top">
        ${categoryFilters()}
        <div class="blog-search">
          ${icon('search', 14)}
          <input type="search" data-blog-search autocomplete="off" spellcheck="false"
              ${translated('aria-label', blogWords.filterInputLabel)}
              ${translated('placeholder', blogWords.filterPlaceholder)}>
        </div>
      </div>
      ${
        primary.length
          ? html`
            <div class="blog-toolbar__topics" role="group"
                ${translated('aria-label', blogWords.filterByTag)} data-blog-tags>
              <button type="button" data-blog-tag="" aria-pressed="true">
                ${text(blogWords.allTopics)}
              </button>
              ${each(
                primary,
                (tag) => html`
                  <button type="button" data-blog-tag="${escapeHtml(tag.toLowerCase())}" aria-pressed="false">
                    ${escapeHtml(tag)}
                    <em>${counts.get(tag)}</em>
                  </button>
                `,
              )}
              ${
                extra.length
                  ? html`
                    <button type="button" class="blog-tags__more-btn" data-blog-more-toggle
                        aria-expanded="false" aria-controls="blog-more-tags"
                        data-open-label="${escapeHtml(blogWords.hideMoreTags[lang])}"
                        data-closed-label="${escapeHtml(blogWords.moreTags(extra.length)[lang])}">
                      ${text(blogWords.moreTags(extra.length))}
                    </button>
                  `
                  : ''
              }
            </div>
          `
          : ''
      }
      ${
        extra.length
          ? html`
            <div id="blog-more-tags" class="blog-tags-more" data-blog-more-panel hidden>
              ${each(
                extra,
                (tag) => html`
                  <button type="button" data-blog-tag="${escapeHtml(tag.toLowerCase())}" aria-pressed="false">
                    #${escapeHtml(tag)}
                    <em>${counts.get(tag)}</em>
                  </button>
                `,
              )}
            </div>
          `
          : ''
      }
      <div class="blog-toolbar__status">
        <span data-blog-count data-count-template="${escapeHtml(countTemplate)}">
          ${text(blogWords.showingCount(blogPosts.length, blogPosts.length))}
        </span>
        <button type="button" class="blog-reset" data-blog-reset hidden>
          ${text(blogWords.clearFilters)}
        </button>
      </div>
    </section>
  `;
};

const blogCard = (post, lang) => {
  const category = categoryById(post.category);
  const tagKeys = post.tags.map((tag) => tag.toLowerCase()).join('|');
  const searchText = `${plain(post.title[lang])} ${plain(post.summary[lang])} ${post.tags.join(' ')}`.toLowerCase();
  return html`
    <article class="blog-card" data-blog-card data-category="${post.category}"
        data-tags="${escapeHtml(tagKeys)}" data-search="${escapeHtml(searchText)}">
      <a class="blog-card__link" href="/blog/${post.slug}/">
        ${
          post.cover && post.coverSize
            ? html`
              <figure class="blog-card__cover">
                <img src="${post.cover}" alt="${escapeHtml(plain(post.coverAlt[lang]))}"
                    width="${post.coverSize[0]}" height="${post.coverSize[1]}"
                    loading="lazy" decoding="async">
              </figure>
            `
            : ''
        }
        <div class="blog-card__meta">
          <span class="blog-badge blog-badge--${category.id}">${text(category.short)}</span>
          <time datetime="${post.date}">${dateLabel(post.date)}</time>
          <span class="blog-meta-sep" aria-hidden="true">·</span>
          <span>${text(blogWords.minutesRead(post.readingMinutes))}</span>
        </div>
        <h2 class="blog-card__title">${text(post.title)}</h2>
        <p class="blog-card__summary">${text(post.summary)}</p>
        <div class="blog-card__foot">
          <ul class="blog-card__tags">
            ${each(post.tags, (tag) => `<li>#${escapeHtml(tag)}</li>`)}
          </ul>
          <span class="blog-card__more">
            ${text(blogWords.readPost)}
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </a>
    </article>
  `;
};

function postPager(post) {
  if (blogPosts.length < 2) return '';
  const at = blogPosts.indexOf(post);
  const previous = blogPosts.at(at - 1);
  const next = blogPosts[(at + 1) % blogPosts.length];
  return html`
    <nav class="project-pager" ${translated('aria-label', blogWords.morePosts)}>
      <a href="/blog/${previous.slug}/">
        <i>${text(blogWords.previousPost)}</i>
        <b>${text(previous.title)}</b>
      </a>
      <a href="/blog/${next.slug}/">
        <i>${text(blogWords.nextPost)}</i>
        <b>${text(next.title)}</b>
      </a>
    </nav>
  `;
}

export const blogPage = () => {
  const lang = currentBuildLanguage() === 'en' ? 'en' : 'th';
  return {
    id: blog.id,
    path: blog.path,
    title: blogWords.seoTitle,
    description: blogWords.description,
    script: 'blog',
    body: html`
      ${sectionBreadcrumb(blog)}
      ${pageHeader(blog.name, blogWords.note(blogPosts.length), { noteClass: 'lead' })}
      ${filterToolbar(lang)}
      <section class="blog-list" data-blog-list>
        ${each(blogPosts, (post) => blogCard(post, lang))}
      </section>
      <section class="blog-empty" data-blog-empty${blogPosts.length ? ' hidden' : ''}>
        <h2 class="heading-2">${text(blogWords.emptyHeading)}</h2>
        <p class="muted">${text(blogPosts.length ? blogWords.emptyFiltered : blogWords.emptyText)}</p>
      </section>
      ${closing(
        `${buttonLink('/work/', text(blogWords.exploreWork), { style: 'accent' })}${buttonLink('/contact/', text(blogWords.contactAuthor))}`,
      )}
    `,
  };
};

export const blogPostPage = (post) => {
  const category = categoryById(post.category);
  const lang = currentBuildLanguage() === 'en' ? 'en' : 'th';
  const rawBody = post.body[lang];
  return {
    id: `blog-${post.slug}`,
    isBlogPost: true,
    post,
    path: `/blog/${post.slug}/`,
    title: {
      th: `${plain(post.title.th)} · ณัฐวุฒิ`,
      en: `${plain(post.title.en)} · Nutthawut`,
    },
    description: {
      th: plain(post.summary.th),
      en: plain(post.summary.en),
    },
    ogImage: post.ogImage,
    ogImageSize: post.ogImageSize,
    script: 'blog-post',
    extraStyles: post.hasStyle ? [`/assets/blog/${post.slug}/style.css`] : [],
    extraScripts: post.hasScript ? [`/assets/blog/${post.slug}/script.js`] : [],
    body: html`
      <div class="blog-progress" aria-hidden="true">
        <span data-blog-progress></span>
      </div>
      ${breadcrumb([
        { label: text(blog.name), href: blog.path },
        { label: text(category.short), href: `/blog/?category=${category.id}` },
        { label: text(post.title) },
      ])}
      <div class="blog-layout">
        <article class="blog-post" data-post="${post.slug}">
          <header class="blog-post__header">
            <div class="blog-post__kicker">
              <a class="blog-post__back" href="${blog.path}">
                ${icon('chevron', 12)}
                ${text(blog.name)}
              </a>
              <span class="blog-badge blog-badge--${category.id}">${text(category.name)}</span>
            </div>
            <h1 class="heading-1 heading-1--text blog-post__title">${text(post.title)}</h1>
            <p class="lead blog-post__lead">${text(post.summary)}</p>
            <div class="blog-post__byline">
              <div class="blog-author">
                <i class="blog-author__mark" aria-hidden="true">N</i>
                <div class="blog-author__info">
                  <b>${escapeHtml(profile.name)}</b>
                  <span class="blog-author__meta">
                    <time datetime="${post.date}">${dateLabel(post.date)}</time>
                    ${
                      post.updated
                        ? `<span class="blog-meta-sep" aria-hidden="true">·</span><time datetime="${post.updated}">${text(blogWords.updatedOn)} ${dateLabel(post.updated)}</time>`
                        : ''
                    }
                    <span class="blog-meta-sep" aria-hidden="true">·</span>
                    <span>${text(blogWords.minutesRead(post.readingMinutes))}</span>
                  </span>
                </div>
              </div>
              <button type="button" class="blog-copy-link" data-blog-copy-link
                  data-copied-label="${escapeHtml(blogWords.linkCopied[lang])}"
                  data-default-label="${escapeHtml(blogWords.copyLink[lang])}">
                ${text(blogWords.copyLink)}
              </button>
            </div>
            ${
              post.tags.length
                ? html`
                  <ul class="blog-post__tags">
                    ${each(post.tags, (tag) => `<li>#${escapeHtml(tag)}</li>`)}
                  </ul>
                `
                : ''
            }
          </header>
          ${
            post.cover && post.coverSize
              ? html`
                <figure class="blog-post__cover">
                  <img src="${post.cover}" alt="${escapeHtml(plain(post.coverAlt[lang]))}"
                      width="${post.coverSize[0]}" height="${post.coverSize[1]}"
                      fetchpriority="high" decoding="async">
                </figure>
              `
              : ''
          }
          <details class="blog-toc-mobile" data-blog-toc-mobile hidden>
            <summary>
              <span class="blog-toc-mobile__label">
                ${text(blogWords.onThisPage)}
                <em data-blog-toc-count>0</em>
              </span>
              ${icon('chevron', 12)}
            </summary>
            <ol data-blog-toc-list></ol>
          </details>
          <div class="blog-post__body" data-post-body>
            ${rawBody}
          </div>
          <footer class="blog-post__footer">
            <div class="blog-signoff">
              <div class="blog-author">
                <i class="blog-author__mark" aria-hidden="true">N</i>
                <div class="blog-author__info">
                  <span class="blog-author__role">${text(blogWords.writtenBy)}</span>
                  <b>${escapeHtml(profile.name)}</b>
                </div>
              </div>
              <div class="button-row">
                ${buttonLink(blog.path, text(blogWords.backToBlog))}
                ${buttonLink('/contact/', text(blogWords.contactAuthor), { style: 'accent' })}
              </div>
            </div>
          </footer>
        </article>
        <aside class="blog-rail" data-blog-rail ${translated('aria-label', blogWords.onThisPage)}>
          <div class="blog-rail__inner">
            <div class="blog-rail__progress">
              <div class="blog-rail__progress-head">
                <span>${text(blogWords.readingProgress)}</span>
                <b data-blog-progress-pct>0%</b>
              </div>
              <i class="blog-rail__bar" aria-hidden="true">
                <u data-blog-progress-bar></u>
              </i>
            </div>
            <nav class="blog-toc" data-blog-toc-desktop hidden
                ${translated('aria-label', blogWords.onThisPage)}>
              <p class="blog-rail__title">${text(blogWords.onThisPage)}</p>
              <ol data-blog-toc-list></ol>
            </nav>
            <a class="blog-rail__top" href="#content">
              <span aria-hidden="true">↑</span>
              ${text(blogWords.backToTop)}
            </a>
          </div>
        </aside>
      </div>
      ${postPager(post)}
    `,
  };
};
