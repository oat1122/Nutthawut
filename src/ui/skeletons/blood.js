import { bloodFiles } from '../../content/blood/files.js';
import { speeds } from '../../content/pages/blood.js';
import { html } from '../html.js';
import { repeat, sk, skBlock, skBreadcrumb, skButtonRow, skSectionHeader } from './primitives.js';

const most = Math.max(...speeds.map(({ times }) => times));
const codeWidths = ['64%', '82%', '48%', '76%', '58%', '90%', '42%', '74%', '66%', '84%', '52%', '68%'];

export const bloodSkeleton = () => html`
  ${skBreadcrumb(2)}
  <section class="blood-hero">
    <div>
      <div class="sk-lines">
        ${skBlock('sk-h1 sk--strong', 'width: 94%')}
        ${skBlock('sk-h1 sk--strong', 'width: 72%')}
      </div>
      <div class="lead sk-lines sk-blood-lead">
        ${skBlock('sk-line', 'width: 98%')}
        ${skBlock('sk-line', 'width: 92%')}
        ${skBlock('sk-line', 'width: 64%')}
      </div>
      ${skButtonRow([
        { width: 136, variant: 'accent' },
        { width: 148 },
      ])}
    </div>
    <div class="blood-heart">
      <div class="sk sk--flat sk-blood-canvas"></div>
      <div class="sk-blood-caption">
        ${sk('sk-line--xs', 'width: 176px')}
        ${sk('sk-square--md')}
      </div>
    </div>
  </section>
  <section class="section">
    ${skBlock('sk-h2 sk--strong sk-section-title', 'width: 224px')}
    ${skBlock('sk-line sk-section-note', 'width: min(520px, 86%)')}
    <div class="sk-blood-speed">
      <div class="sk-blood-speed__head">
        ${sk('sk-line--xs', 'width: 84px')}
        ${sk('sk-line--xs', 'width: 96px')}
        ${sk('sk-line--xs', 'width: 56px')}
        ${sk('sk-line--xs', 'width: 52px')}
      </div>
      ${repeat(
        speeds.length,
        (index) => {
          const share = Math.max(0.14, speeds[index].times / most);
          return html`
            <div class="sk-blood-speed__row">
              ${sk('sk-line--sm', `width: ${index % 2 === 0 ? '72%' : '60%'}`)}
              <div class="sk-blood-speed__times">
                ${sk('sk-blood-speed__bar sk--accent', `width: ${(share * 78).toFixed(1)}%`)}
                ${sk('sk-line--xs', 'width: 48px')}
              </div>
              ${sk('sk-line--xs sk-blood-speed__num', 'width: 54px')}
              ${sk('sk-line--xs sk-blood-speed__num', 'width: 44px')}
            </div>
          `;
        },
      )}
    </div>
  </section>
  <section class="section">
    ${skSectionHeader('196px')}
    ${skBlock('sk-line sk-section-note', 'width: min(540px, 88%)')}
    <div class="blood-code">
      <div class="blood-code__list">
        ${repeat(
          Math.min(6, bloodFiles.length),
          (index) => html`
            <div class="sk-blood-file${index ? '' : ' is-active'}">
              ${skBlock('sk-line--sm sk--strong', `width: ${index % 2 === 0 ? '68%' : '56%'}`)}
              ${skBlock('sk-line--xs', 'width: 88%')}
            </div>
          `,
        )}
      </div>
      <div class="blood-code__files">
        <div class="sk-blood-code-head">
          ${sk('sk-line--sm sk--strong', 'width: 148px')}
          <span class="stage__gap"></span>
          ${sk('sk-line--xs', 'width: 72px')}
          ${sk('sk-line--xs', 'width: 68px')}
        </div>
        <div class="blood-code__points sk-blood-points">
          ${repeat(
            3,
            (index) => html`
              <div class="sk-blood-point">
                ${sk('sk-line--xs sk--accent', 'width: 92px')}
                ${sk('sk-line--sm', `width: ${index === 0 ? '66%' : index === 1 ? '58%' : '74%'}`)}
              </div>
            `,
          )}
        </div>
        <div class="sk-blood-code-body">
          ${repeat(
            codeWidths.length,
            (index) => html`
              <div class="sk-code-line">
                ${sk('sk-code-num', 'width: 24px')}
                ${sk('sk-line--xs', `width: ${codeWidths[index]}; margin-left: ${(index % 3) * 18}px`)}
              </div>
            `,
          )}
        </div>
      </div>
    </div>
  </section>
`;
