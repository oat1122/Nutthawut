import { mainTools } from '../../content/tools.js';
import { html } from '../html.js';
import { repeat, sk, skBlock, skBreadcrumb, skButton, skPageHeader, skStage } from './primitives.js';

const groupCounts = [4, 3];

export const workSkeleton = () => html`
  ${skBreadcrumb(2)}
  ${skPageHeader({
    titleWidth: 'min(260px, 60%)',
    noteLines: 2,
    noteClass: 'muted',
    beside: html`
      <div class="filters sk-filters">
        ${repeat(
          mainTools.length + 1,
          (index) => html`
            <div class="sk-filter${index ? '' : ' is-active'}">
              ${sk('sk-line--xs', `width: ${index === 0 ? '48px' : index % 2 === 0 ? '60px' : '52px'}`)}
            </div>
          `,
        )}
      </div>
    `,
  })}
  <div class="project-browser">
    <div class="project-browser__list">
      ${repeat(
        groupCounts.length,
        (groupIndex) => html`
          <div>
            <div class="project-browser__group">
              ${sk('sk-dot')}
              ${sk('sk-line--sm sk--strong', `width: ${groupIndex === 0 ? '118px' : '142px'}`)}
            </div>
            ${repeat(
              groupCounts[groupIndex],
              (rowIndex) => html`
                <div class="project-row${groupIndex === 0 && rowIndex === 0 ? ' is-active' : ''}">
                  <div class="project-row__picture sk sk--flat"></div>
                  ${sk('sk-logo')}
                  ${skBlock('sk-line--md sk--strong', `width: ${rowIndex % 2 === 0 ? '48%' : '60%'}`)}
                  ${skBlock('sk-line--sm sk-row-desc', `width: ${rowIndex % 2 === 0 ? '84%' : '72%'}`)}
                </div>
              `,
            )}
          </div>
        `,
      )}
    </div>
    <aside class="project-preview">
      ${skStage({ withHeader: false, withCaption: false })}
      <div class="project-preview__text">
        ${skBlock('sk-h2 sk--strong', 'width: 88%')}
        ${skBlock('sk-h2 sk--strong sk-preview-line', 'width: 58%')}
        <div class="sk-tech-row">
          ${repeat(5, (chip) => sk('sk-chip', `width: ${chip % 2 === 0 ? '76px' : '92px'}`))}
        </div>
        <div class="button-row">
          ${skButton(148, 'accent')}
        </div>
      </div>
    </aside>
  </div>
  <section class="section">
    ${skBlock('sk-h2 sk--strong sk-section-title', 'width: 220px')}
    <div class="sk-websites">
      ${repeat(
        4,
        (index) => html`
          <div class="sk-websites__row">
            ${skBlock('sk-line--sm sk--strong', `width: ${index % 2 === 0 ? '68%' : '56%'}`)}
            ${skBlock('sk-line--sm', `width: ${index % 2 === 0 ? '84%' : '76%'}`)}
            ${skBlock('sk-line--sm', 'width: 62%')}
          </div>
        `,
      )}
    </div>
  </section>
`;
