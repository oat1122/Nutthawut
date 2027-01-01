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

const tagFilters = () => {
  const tags = [...new Set(blogPosts.flatMap((post) => post.tags))].sort((a, b) => a.localeCompare(b));
  if (!tags.length) return '';
  return html`
    <div class="blog-tags" role="group" ${translated('aria-label', blogWords.filterByTag)} data-blog-tags>
      <button type="button" data-blog-tag="" aria-pressed="true">
        ${text(blogWords.allTags)}
      </button>
      ${each(
        tags,
        (tag) => html`
          <button type="button" data-blog-tag="${escapeHtml(tag.toLowerCase())}" aria-pressed="false">
            #${escapeHtml(tag)}
          </button>
        `,
      )}
    </div>
  `;
};

const blogCard = (post) => {
  const category = categoryById(post.category);
  const tagKeys = post.tags.map((tag) => tag.toLowerCase()).join('|');
  return html`
    <article class="blog-card" data-blog-card data-category="${post.category}"
        data-tags="${escapeHtml(tagKeys)}">
      <a class="blog-card__link" href="/blog/${post.slug}/">
        <div class="blog-card__meta">
          <span class="blog-badge blog-badge--${category.id}">${text(category.short)}</span>
          <time datetime="${post.date}">${dateLabel(post.date)}</time>
          <span class="blog-meta-sep" aria-hidden="true">·</span>
          <span>${text(blogWords.minutesRead(post.readingMinutes))}</span>
          ${
            post.interactive
              ? `<span class="blog-pill blog-pill--live"><i aria-hidden="true"></i>${text(blogWords.interactiveDemo)}</span>`
              : ''
          }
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

export const blogPage = () => ({
  id: blog.id,
  path: blog.path,
  title: blogWords.seoTitle,
  description: blogWords.description,
  script: 'blog',
  body: html`
    ${sectionBreadcrumb(blog)}
    ${pageHeader(blog.name, blogWords.note(blogPosts.length), {
      noteClass: 'lead',
      beside: categoryFilters(),
    })}
    ${tagFilters()}
    <div class="blog-index-ai">
      <a class="blog-index-md" href="/blog.md">
        ${text(blogWords.viewIndexMd)}
      </a>
    </div>
    <section class="blog-list" data-blog-list>
      ${each(blogPosts, blogCard)}
    </section>
    <section class="blog-empty" data-blog-empty${blogPosts.length ? ' hidden' : ''}>
      <h2 class="heading-2">${text(blogWords.emptyHeading)}</h2>
      <p class="muted">${text(blogPosts.length ? blogWords.emptyFiltered : blogWords.emptyText)}</p>
    </section>
    ${closing(
      `${buttonLink('/work/', text(blogWords.exploreWork), { style: 'accent' })}${buttonLink('/contact/', text(blogWords.contactAuthor))}`,
    )}
  `,
});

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
      th: `${plain(post.title.th)} | บล็อก — ${profile.thaiName}`,
      en: `${plain(post.title.en)} | Blog — ${profile.name}`,
    },
    description: {
      th: plain(post.summary.th),
      en: plain(post.summary.en),
    },
    ogImage: post.ogImage,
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
              ${
                post.interactive
                  ? `<span class="blog-pill blog-pill--live"><i aria-hidden="true"></i>${text(blogWords.interactiveDemo)}</span>`
                  : ''
              }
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
              <div class="blog-byline-actions">
                <button type="button" class="blog-copy-link" data-blog-copy-link
                    data-copied-label="${escapeHtml(blogWords.linkCopied[lang])}"
                    data-default-label="${escapeHtml(blogWords.copyLink[lang])}">
                  ${text(blogWords.copyLink)}
                </button>
                <button type="button" class="blog-copy-link blog-copy-link--md" data-blog-copy-md
                    data-copied-label="${escapeHtml(blogWords.mdLinkCopied[lang])}"
                    data-default-label="${escapeHtml(blogWords.copyMdLink[lang])}">
                  ${text(blogWords.copyMdLink)}
                </button>
                <a class="blog-md-link" href="/blog/${post.slug}.md" data-blog-md-link>
                  ${text(blogWords.viewMd)}
                </a>
              </div>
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
            <div class="blog-rail__ai">
              <p class="blog-rail__title">${text(blogWords.aiMarkdownNote)}</p>
              <button type="button" class="blog-copy-link blog-copy-link--md blog-rail__md-btn"
                  data-blog-copy-md
                  data-copied-label="${escapeHtml(blogWords.mdLinkCopied[lang])}"
                  data-default-label="${escapeHtml(blogWords.copyMdLink[lang])}">
                ${text(blogWords.copyMdLink)}
              </button>
            </div>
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
