import { blogCategories, blogPosts } from '../../blog/index.js';
import { html } from '../html.js';
import { repeat, sk, skBlock, skBreadcrumb, skPageHeader } from './primitives.js';

const codeLineWidths = ['72%', '54%', '86%', '62%', '78%', '44%'];

export const blogIndexSkeleton = () => html`
  ${skBreadcrumb(2)}
  ${skPageHeader({ titleWidth: 'min(220px, 52%)', noteLines: 2, noteClass: 'lead' })}
  <section class="blog-toolbar">
    <div class="blog-toolbar__top">
      <div class="filters sk-filters">
        ${repeat(
          blogCategories.length + 1,
          (index) => html`
            <div class="sk-filter${index ? '' : ' is-active'}">
              ${sk('sk-line--xs', `width: ${index === 0 ? '54px' : '74px'}`)}
            </div>
          `,
        )}
      </div>
      <div class="blog-search">
        ${skBlock('sk-blog-search')}
      </div>
    </div>
    <div class="blog-toolbar__topics sk-blog-topics">
      ${repeat(
        8,
        (index) => sk(`sk-topic${index ? '' : ' is-active'}`, `width: ${index === 0 ? '64px' : index % 2 === 0 ? '78px' : '62px'}`),
      )}
    </div>
    <div class="blog-toolbar__status">
      ${sk('sk-line--xs', 'width: 148px')}
    </div>
  </section>
  <section class="blog-list">
    ${repeat(
      Math.min(6, blogPosts.length),
      (index) => html`
        <div class="blog-card">
          <div class="blog-card__link">
            <div class="blog-card__meta">
              ${sk('sk-blog-badge', `width: ${index % 2 === 0 ? '68px' : '76px'}`)}
              ${sk('sk-line--xs', 'width: 84px')}
              ${sk('sk-line--xs', 'width: 58px')}
            </div>
            <div class="sk-lines">
              ${skBlock('sk-line--lg sk--strong', `width: ${index % 2 === 0 ? '92%' : '84%'}`)}
              ${skBlock('sk-line--lg sk--strong', 'width: 62%')}
            </div>
            <div class="sk-lines">
              ${skBlock('sk-line', 'width: 96%')}
              ${skBlock('sk-line', 'width: 78%')}
            </div>
            <div class="blog-card__foot">
              <div class="sk-blog-tags">
                ${repeat(3, (tag) => sk('sk-mini-chip', `width: ${tag === 1 ? '66px' : '54px'}`))}
              </div>
              ${sk('sk-line--xs sk--strong', 'width: 72px')}
            </div>
          </div>
        </div>
      `,
    )}
  </section>
`;

export const blogPostSkeleton = (post) => html`
  ${skBreadcrumb(3)}
  <div class="blog-layout">
    <div class="blog-post">
      <header class="blog-post__header">
        <div class="blog-post__kicker">
          ${sk('sk-blog-back')}
          ${sk('sk-blog-badge sk--accent', 'width: 94px')}
        </div>
        <div class="blog-post__title sk-lines">
          ${skBlock('sk-h1 sk-post-h1 sk--strong', 'width: 96%')}
          ${skBlock('sk-h1 sk-post-h1 sk--strong', 'width: 68%')}
        </div>
        <div class="blog-post__lead sk-lines">
          ${skBlock('sk-line', 'width: 96%')}
          ${skBlock('sk-line', 'width: 78%')}
        </div>
        <div class="blog-post__byline">
          <div class="blog-author">
            ${sk('sk-author-mark sk--strong')}
            <div class="blog-author__info sk-author-lines">
              ${skBlock('sk-line--xs sk--strong', 'width: 148px')}
              ${skBlock('sk-line--xs', 'width: 196px')}
            </div>
          </div>
          ${sk('sk-copy-pill')}
        </div>
        ${
          post.tags.length
            ? html`
              <div class="blog-post__tags">
                ${repeat(post.tags.length, (index) => sk('sk-mini-chip', `width: ${index % 2 === 0 ? '68px' : '56px'}`))}
              </div>
            `
            : ''
        }
      </header>
      <div class="sk-toc-mobile">
        ${sk('sk-line--sm sk--strong', 'width: 128px')}
        ${sk('sk-square--xs')}
      </div>
      <div class="blog-post__body sk-post-body">
        <div class="sk-lines">
          ${skBlock('sk-line', 'width: 98%')}
          ${skBlock('sk-line', 'width: 94%')}
          ${skBlock('sk-line', 'width: 72%')}
        </div>
        <div class="sk-post-h2">
          ${skBlock('sk-h2 sk--strong', 'width: 58%')}
        </div>
        <div class="sk-lines">
          ${skBlock('sk-line', 'width: 96%')}
          ${skBlock('sk-line', 'width: 84%')}
        </div>
        <div class="blog-code">
          <div class="blog-code__head">
            ${sk('sk-line--xs', 'width: 48px')}
            ${sk('sk-blog-code-copy')}
          </div>
          <div class="sk-blood-code-body sk-post-code-body">
            ${repeat(
              codeLineWidths.length,
              (index) => skBlock('sk-line--xs', `width: ${codeLineWidths[index]}; margin-left: ${(index % 3) * 18}px`),
            )}
          </div>
        </div>
        <div class="sk-lines">
          ${skBlock('sk-line', 'width: 96%')}
          ${skBlock('sk-line', 'width: 92%')}
          ${skBlock('sk-line', 'width: 68%')}
        </div>
        <div class="sk-post-h2">
          ${skBlock('sk-h2 sk--strong', 'width: 46%')}
        </div>
        <div class="sk-lines">
          ${skBlock('sk-line', 'width: 98%')}
          ${skBlock('sk-line', 'width: 88%')}
          ${skBlock('sk-line', 'width: 60%')}
        </div>
      </div>
    </div>
    <aside class="blog-rail">
      <div class="blog-rail__inner">
        <div class="blog-rail__progress">
          <div class="blog-rail__progress-head">
            ${sk('sk-line--xs', 'width: 86px')}
            ${sk('sk-line--xs sk--strong', 'width: 28px')}
          </div>
          <div class="blog-rail__bar">
            ${skBlock('sk-rail-fill sk--accent', 'width: 22%')}
          </div>
        </div>
        <div class="blog-toc">
          ${skBlock('sk-line--xs sk-rail-title', 'width: 84px')}
          <div class="sk-toc-list">
            ${repeat(
              5,
              (index) => html`
                <div class="sk-toc-item${index ? '' : ' is-active'}">
                  ${sk('sk-line--xs', `width: ${index % 2 === 0 ? '86%' : '70%'}`)}
                </div>
              `,
            )}
          </div>
        </div>
        <div class="blog-rail__top">
          ${sk('sk-line--xs', 'width: 78px')}
        </div>
      </div>
    </aside>
  </div>
`;
