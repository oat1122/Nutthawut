import { briefOptions, deskLanes, freelanceServices, workSteps } from '../../content/pages/freelance.js';
import { html } from '../html.js';
import { repeat, sk, skBlock, skBreadcrumb, skButton, skButtonRow, skClosing } from './primitives.js';

export const freelanceSkeleton = () => html`
  ${skBreadcrumb(2)}
  <section class="freelance-hero">
    <div class="freelance-hero__copy">
      ${skBlock('sk-line--sm sk-freelance-kicker', 'width: 148px')}
      <div class="sk-lines">
        ${skBlock('sk-h1 sk-freelance-h1 sk--strong', 'width: 94%')}
        ${skBlock('sk-h1 sk-freelance-h1 sk--strong', 'width: 68%')}
      </div>
      <div class="sk-lines sk-freelance-lead">
        ${skBlock('sk-line', 'width: 98%')}
        ${skBlock('sk-line', 'width: 82%')}
      </div>
      ${skButtonRow([
        { width: 144, variant: 'accent' },
        { width: 132 },
      ])}
    </div>
    <div class="freelance-board">
      <div class="freelance-board__head">
        ${sk('sk-line--sm sk--strong', 'width: 172px')}
        ${sk('sk-square--md')}
      </div>
      <div class="freelance-board__canvas">
        <div class="sk sk--flat sk-freelance-canvas"></div>
      </div>
      <div class="freelance-board__flow sk-lines">
        ${skBlock('sk-line--sm', 'width: 96%')}
        ${skBlock('sk-line--sm', 'width: 64%')}
      </div>
      <div class="freelance-board__lanes">
        ${repeat(
          deskLanes.length,
          (index) => html`
            <div class="freelance-board__lane sk-freelance-lane${index ? '' : ' is-active'}">
              ${sk('sk-line--xs', 'width: 64%')}
            </div>
          `,
        )}
      </div>
    </div>
  </section>
  <section class="section">
    ${skBlock('sk-h2 sk--strong sk-section-title', 'width: 220px')}
    ${skBlock('sk-line sk-section-note', 'width: min(540px, 88%)')}
    <div class="freelance-services">
      ${repeat(
        freelanceServices.length,
        (index) => html`
          <div class="freelance-card">
            <div class="freelance-card__top">
              ${skBlock('sk-h3 sk--strong', `width: ${index % 2 === 0 ? '58%' : '66%'}`)}
              <div class="sk-lines sk-card-summary">
                ${skBlock('sk-line--sm', 'width: 96%')}
                ${skBlock('sk-line--sm', 'width: 74%')}
              </div>
            </div>
            <div class="freelance-card__body">
              ${skBlock('sk-line--xs sk-card-label', 'width: 96px')}
              <div class="sk-lines sk-card-list">
                ${repeat(3, (line) => skBlock('sk-line--sm', `width: ${line === 2 ? '72%' : line === 1 ? '88%' : '92%'}`))}
              </div>
              <div class="sk-ability-tools">
                ${repeat(3, (chip) => sk('sk-mini-chip', `width: ${chip === 1 ? '72px' : '58px'}`))}
              </div>
            </div>
            <div class="freelance-card__foot">
              <div class="sk-card-proof">
                ${skBlock('sk-line--xs', 'width: 82px')}
                ${skBlock('sk-line--sm', 'width: 138px')}
              </div>
              ${skBlock('sk-card-pick', 'width: 132px')}
            </div>
          </div>
        `,
      )}
    </div>
  </section>
  <section class="section">
    ${skBlock('sk-h2 sk--strong sk-section-title', 'width: 240px')}
    ${skBlock('sk-line sk-section-note', 'width: min(560px, 90%)')}
    <div class="brief-builder">
      <div class="brief-builder__controls">
        ${repeat(
          3,
          (group) => html`
            <div>
              ${skBlock('sk-line--sm sk--strong sk-card-label', `width: ${group === 0 ? '148px' : '124px'}`)}
              <div class="brief-builder__chips">
                ${repeat(
                  group === 0 ? freelanceServices.length : group === 1 ? briefOptions.stages.length : briefOptions.timelines.length,
                  (chip) => sk('sk-brief-chip', `width: ${chip % 2 === 0 ? '122px' : '104px'}`),
                )}
              </div>
            </div>
          `,
        )}
      </div>
      <div class="brief-builder__output">
        ${skBlock('sk-line--sm sk--strong', 'width: 144px')}
        <div class="brief-builder__preview sk-lines sk-brief-preview">
          ${repeat(6, (line) => skBlock('sk-line--sm', `width: ${line === 1 ? '44%' : line === 5 ? '58%' : line % 2 === 0 ? '86%' : '72%'}`))}
        </div>
        ${skBlock('sk-line--xs', 'width: 78%')}
        <div class="button-row">
          ${skButton(140, 'accent')}
          ${skButton(126)}
        </div>
      </div>
    </div>
  </section>
  <section class="section">
    ${skBlock('sk-h2 sk--strong sk-section-title', 'width: 210px')}
    <div class="freelance-process">
      ${repeat(
        workSteps.length,
        () => html`
          <div class="sk-process-step">
            ${skBlock('sk-line--xs', 'width: 26px')}
            ${skBlock('sk-h3 sk--strong', 'width: 68%')}
            ${skBlock('sk-line--sm', 'width: 96%')}
            ${skBlock('sk-line--sm', 'width: 78%')}
          </div>
        `,
      )}
    </div>
    ${skBlock('sk-ownership-bar')}
  </section>
  ${skClosing(2)}
`;
