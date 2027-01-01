// Shared non-interactive building blocks for 1:1 page skeletons.
// Never emit h1, img, button, a, input, textarea, id, data-action, data-screen, data-scene, data-result, or lang spans.
import { each, html } from '../html.js';

export const repeat = (count, render) => each(Array.from({ length: count }), (_, index) => render(index));

export const sk = (className = '', style = '') =>
  `<span class="sk${className ? ` ${className}` : ''}"${style ? ` style="${style}"` : ''}></span>`;

export const skBlock = (className = '', style = '') =>
  `<div class="sk${className ? ` ${className}` : ''}"${style ? ` style="${style}"` : ''}></div>`;

export const skBreadcrumb = (count = 2) => {
  const widths = [52, 76, 132];
  return html`
    <div class="breadcrumb sk-breadcrumb">
      ${repeat(
        count,
        (index) => html`
          ${index ? '<span class="sk-breadcrumb__sep">/</span>' : ''}
          ${sk('sk-line--xs', `width: ${widths[index] ?? 84}px`)}
        `,
      )}
    </div>
  `;
};

export const skButton = (width = 132, variant = '') =>
  skBlock(`sk-btn${variant ? ` sk-btn--${variant}` : ''}`, `width: ${width}px`);

export const skButtonRow = (buttons = [{ width: 132, variant: 'accent' }, { width: 120 }]) => html`
  <div class="button-row">
    ${each(buttons, ({ width, variant }) => skButton(width, variant))}
  </div>
`;

export const skPageHeader = ({ titleWidth = 'min(360px, 68%)', noteLines = 2, noteClass = 'lead', beside = '' } = {}) => html`
  <div class="page-header">
    <div class="sk-header-copy">
      ${skBlock('sk-h1 sk--strong', `width: ${titleWidth}`)}
      <div class="sk-lines sk-header-note${noteClass === 'lead' ? ' sk-lines--lead' : ''}">
        ${repeat(noteLines, (index) => skBlock('sk-line', `width: ${index === noteLines - 1 ? '62%' : '100%'}`))}
      </div>
    </div>
    ${beside}
  </div>
`;

export const skSectionHeader = (titleWidth = '210px', hasLink = true) => html`
  <div class="section__header">
    ${skBlock('sk-h2 sk--strong', `width: ${titleWidth}`)}
    ${hasLink ? sk('sk-line--sm', 'width: 112px') : ''}
  </div>
`;

export const skStats = (count = 4) => {
  const labelWidths = ['78%', '64%', '82%', '70%'];
  return html`
    <div class="stats" style="--columns: ${count}">
      ${repeat(
        count,
        (index) => html`
          <div>
            ${skBlock('sk-stat-value sk--strong', `width: ${index % 2 === 0 ? '62px' : '78px'}`)}
            ${skBlock('sk-line--sm sk-stat-label', `width: ${labelWidths[index % labelWidths.length]}`)}
          </div>
        `,
      )}
    </div>
  `;
};

export const skStage = ({ withHeader = true, withCaption = true, besideList = false } = {}) => html`
  <div class="stage${besideList ? ' stage--beside-list' : ''}">
    ${
      withHeader
        ? html`
          <header>
            <div class="stage__title sk-stage-title">
              ${sk('sk-square--sm')}
              ${sk('sk-line--sm sk--strong', 'width: 148px')}
            </div>
            <span class="stage__gap"></span>
            ${sk('sk-stage-action', 'width: 28px')}
            ${sk('sk-stage-action sk-stage-action--wide', 'width: 96px')}
          </header>
        `
        : ''
    }
    <div class="stage__view sk--flat sk"></div>
    ${
      withCaption
        ? html`
          <div class="stage__caption">
            ${skBlock('sk-line--xs', 'width: min(320px, 84%)')}
          </div>
        `
        : ''
    }
  </div>
`;

export const skJobs = (count = 3, { withDetails = false } = {}) => html`
  <ul class="jobs">
    ${repeat(
      count,
      (index) => html`
        <li>
          <div class="jobs__years sk-job-years">
            ${skBlock('sk-line--sm', `width: ${index === 0 ? '118px' : '106px'}`)}
            ${withDetails ? skBlock('sk-line--xs', 'width: 82px') : ''}
          </div>
          <div class="sk-job-body">
            ${skBlock('sk-line--md sk--strong', `width: ${index === 0 ? '42%' : index === 1 ? '48%' : '38%'}`)}
            ${skBlock('sk-line', `width: ${index === 1 ? '76%' : '86%'}`)}
            ${
              withDetails
                ? html`
                  <div class="sk-job-bullets">
                    ${repeat(3, (bullet) => skBlock('sk-line--sm', `width: ${bullet === 2 ? '68%' : bullet === 1 ? '88%' : '94%'}`))}
                  </div>
                `
                : ''
            }
          </div>
        </li>
      `,
    )}
  </ul>
`;

export const skClosing = (buttonCount = 2) => html`
  <section class="closing">
    <div class="sk-closing-copy">
      ${skBlock('sk-h2 sk--strong', 'width: min(440px, 90%)')}
      ${skBlock('sk-line sk-closing-sub', 'width: min(320px, 72%)')}
    </div>
    ${skButtonRow(
      Array.from({ length: buttonCount }, (_, index) => ({
        width: index === 0 ? 132 : 126,
        variant: index === 0 ? 'accent' : '',
      })),
    )}
  </section>
`;
