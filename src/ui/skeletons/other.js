import { mailTopics } from '../../content/pages/contact.js';
import { projects } from '../../content/projects/index.js';
import { mainTools } from '../../content/tools.js';
import { html } from '../html.js';
import {
  repeat,
  sk,
  skBlock,
  skBreadcrumb,
  skButton,
  skButtonRow,
  skClosing,
  skJobs,
  skPageHeader,
  skSectionHeader,
} from './primitives.js';

export const toolsSkeleton = () => html`
  ${skBreadcrumb(2)}
  ${skPageHeader({ titleWidth: 'min(320px, 66%)', noteLines: 2 })}
  <div class="tool-usage">
    ${repeat(
      mainTools.length,
      (index) => {
        const used = Math.max(2, Math.round(((mainTools.length - index) / mainTools.length) * (projects.length * 0.72)));
        return html`
          <div class="tool-usage__row${index ? '' : ' is-open'}">
            <div class="sk-tool-head">
              <span class="tool-usage__name sk-tool-name">
                ${sk('sk-logo--lg')}
                ${sk('sk-line--md sk--strong', `width: ${index % 2 === 0 ? '96px' : '118px'}`)}
              </span>
              <span class="tool-usage__cells">
                ${repeat(
                  projects.length,
                  (cell) => html`
                    <i class="sk-cell${cell < used ? ' sk is-used' : ''}"></i>
                  `,
                )}
              </span>
              <span class="tool-usage__count">
                ${sk('sk-line--xs sk-tool-count', 'width: 58px')}
              </span>
            </div>
            ${
              index === 0
                ? html`
                  <div class="tool-usage__body sk-tool-body">
                    <div class="sk-lines">
                      ${skBlock('sk-line', 'width: 96%')}
                      ${skBlock('sk-line', 'width: 78%')}
                    </div>
                    <div class="sk-tool-projects">
                      ${repeat(
                        6,
                        (item) => html`
                          <div class="sk-tool-project">
                            ${sk('sk-logo')}
                            ${sk('sk-line--sm', `width: ${item % 2 === 0 ? '72%' : '58%'}`)}
                          </div>
                        `,
                      )}
                    </div>
                  </div>
                `
                : ''
            }
          </div>
        `;
      },
    )}
  </div>
  <section class="section">
    ${skBlock('sk-h2 sk--strong sk-section-title', 'width: 210px')}
    ${skBlock('sk-line sk-section-note', 'width: min(460px, 84%)')}
    <div class="other-tools sk-other-tools">
      ${repeat(
        12,
        (index) => html`
          <div class="sk-other-tool">
            <span class="sk-other-tool__name">
              ${sk('sk-square--xs')}
              ${sk('sk-line--sm', `width: ${index % 3 === 0 ? '88px' : index % 3 === 1 ? '68px' : '104px'}`)}
            </span>
            ${sk('sk-line--xs', 'width: 18px')}
          </div>
        `,
      )}
    </div>
  </section>
`;

export const aboutSkeleton = () => html`
  ${skBreadcrumb(2)}
  <section class="bio">
    <div class="sk-lines">
      ${skBlock('sk-h1 sk--strong', 'width: min(480px, 88%)')}
      ${skBlock('sk-h1 sk--strong', 'width: min(300px, 60%)')}
    </div>
    <div class="lead sk-lines sk-about-lead">
      ${skBlock('sk-line', 'width: 98%')}
      ${skBlock('sk-line', 'width: 92%')}
      ${skBlock('sk-line', 'width: 68%')}
    </div>
    ${skButtonRow([
      { width: 128, variant: 'accent' },
      { width: 108 },
      { width: 104 },
    ])}
  </section>
  <section class="section">
    ${skBlock('sk-h2 sk--strong sk-section-title', 'width: 196px')}
    ${skJobs(3, { withDetails: true })}
  </section>
  <section class="section">
    ${skBlock('sk-h2 sk--strong sk-section-title', 'width: 184px')}
    <div class="ways">
      ${repeat(
        4,
        (index) => html`
          <div class="sk-lines">
            ${skBlock('sk-h3 sk--strong', `width: ${index % 2 === 0 ? '58%' : '66%'}`)}
            ${skBlock('sk-line', 'width: 96%')}
            ${skBlock('sk-line', 'width: 76%')}
          </div>
        `,
      )}
    </div>
  </section>
  <section class="section">
    ${skSectionHeader('210px')}
    <div class="definitions">
      ${repeat(
        3,
        (index) => html`
          <div>
            ${skBlock('sk-line--md sk--strong', `width: ${index === 0 ? '148px' : '168px'}`)}
            <div class="sk-lines">
              ${skBlock('sk-line', 'width: 90%')}
              ${skBlock('sk-line', 'width: 62%')}
            </div>
          </div>
        `,
      )}
    </div>
  </section>
  ${skClosing(2)}
`;

export const contactSkeleton = () => html`
  ${skBreadcrumb(2)}
  ${skPageHeader({ titleWidth: 'min(260px, 58%)', noteLines: 1 })}
  <div class="mail">
    <div class="mail__form">
      <div class="mail__field">
        ${sk('sk-line--sm', 'width: 46px')}
        <div class="mail__address">
          ${sk('sk-line--md sk--strong', 'width: min(230px, 68%)')}
          ${sk('sk-mail-copy')}
        </div>
      </div>
      <div class="mail__field">
        ${sk('sk-line--sm', 'width: 56px')}
        <div class="mail__topics">
          ${repeat(
            mailTopics.length,
            (index) => sk(`sk-mail-topic${index ? '' : ' is-active'}`, `width: ${index === 0 ? '96px' : index % 2 === 0 ? '84px' : '112px'}`),
          )}
        </div>
      </div>
      <div class="sk-mail-textarea sk-lines">
        ${skBlock('sk-line', 'width: 44%')}
        ${skBlock('sk-line', 'width: 92%')}
        ${skBlock('sk-line', 'width: 84%')}
        ${skBlock('sk-line', 'width: 66%')}
      </div>
      <div class="mail__actions">
        ${skButton(156, 'accent')}
        ${skButton(142)}
        ${sk('sk-line--sm', 'width: 172px')}
      </div>
    </div>
    <div class="contact-links">
      ${repeat(
        3,
        (index) => html`
          <div class="sk-contact-link sk-lines">
            ${skBlock('sk-line--md sk--strong', `width: ${index === 0 ? '48px' : '84px'}`)}
            ${skBlock('sk-line--sm', `width: ${index === 1 ? '86%' : '74%'}`)}
          </div>
        `,
      )}
      <div class="sk-contact-invite sk-lines">
        ${skBlock('sk-line--sm', 'width: 92%')}
        ${skBlock('sk-line--sm', 'width: 68%')}
      </div>
    </div>
  </div>
`;

export const notFoundSkeleton = () => html`
  ${skPageHeader({ titleWidth: 'min(300px, 68%)', noteLines: 2 })}
  ${skButtonRow([
    { width: 136, variant: 'accent' },
    { width: 120 },
  ])}
`;
