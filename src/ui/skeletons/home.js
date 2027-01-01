import { abilities, floors, introduction, strengths } from '../../content/pages/home.js';
import { html } from '../html.js';
import {
  repeat,
  sk,
  skBlock,
  skButtonRow,
  skClosing,
  skJobs,
  skSectionHeader,
  skStage,
  skStats,
} from './primitives.js';

const floorLabelWidths = [
  ['68%', '86%'],
  ['60%', '78%'],
  ['74%', '90%'],
  ['64%', '82%'],
  ['70%', '80%'],
  ['58%', '76%'],
];

export const homeSkeleton = () => html`
  <section class="hero">
    <div class="hero__intro">
      <div class="hero__who">
        ${skBlock('sk-hero-thai', 'width: 148px')}
        <div class="hero__name sk-hero-name">
          ${skBlock('sk-hero-name__line sk--strong', 'width: min(360px, 84%)')}
          ${skBlock('sk-hero-name__line sk--accent', 'width: min(420px, 96%)')}
        </div>
        ${skBlock('sk-hero-role', 'width: min(280px, 76%)')}
        <div class="hero__claim sk-lines">
          ${skBlock('sk-line--lg sk--strong', 'width: 92%')}
          ${skBlock('sk-line--lg sk--strong', 'width: 66%')}
        </div>
        <div class="hero__approach sk-lines">
          ${skBlock('sk-line', 'width: 96%')}
          ${skBlock('sk-line', 'width: 72%')}
        </div>
        <div class="hero__looking sk-hero-looking">
          ${sk('sk-line', 'width: min(310px, 86%)')}
        </div>
        ${skButtonRow([
          { width: 136, variant: 'dark' },
          { width: 148 },
          { width: 120 },
        ])}
      </div>
      ${skStats(introduction.numbers.length)}
    </div>
    <div class="factory">
      <div class="factory__title">
        ${sk('sk-line--md sk--strong', 'width: 196px')}
        ${sk('sk-square--md')}
      </div>
      <div class="factory__building">
        <div class="factory__roof sk sk--flat"></div>
        ${repeat(
          floors.length,
          (index) => html`
            <div class="factory__floor factory__floor--${index + 1}${index ? '' : ' is-active'} sk-factory-floor">
              <i></i>
              <span class="factory__scene sk-factory-scene">
                ${skBlock('sk-factory-art')}
              </span>
              <span class="factory__label sk-factory-label">
                ${skBlock('sk-line--sm sk--strong', `width: ${floorLabelWidths[index]?.[0] ?? '66%'}`)}
                ${skBlock('sk-line--xs', `width: ${floorLabelWidths[index]?.[1] ?? '82%'}`)}
              </span>
            </div>
          `,
        )}
      </div>
    </div>
  </section>
  <section class="section">
    ${skSectionHeader('210px')}
    <div class="abilities">
      ${repeat(
        abilities.length,
        (index) => html`
          <div class="ability">
            <div class="ability__picture sk sk--flat sk-ability-pic"></div>
            <div class="ability__text sk-ability-text">
              ${skBlock('sk-line--md sk--strong', `width: ${index % 2 === 0 ? '68%' : '76%'}`)}
              ${skBlock('sk-line--sm', 'width: 94%')}
              ${skBlock('sk-line--sm', 'width: 72%')}
              <div class="sk-ability-tools">
                ${repeat(3, (chip) => sk('sk-mini-chip', `width: ${chip === 1 ? '66px' : '54px'}`))}
              </div>
              ${skBlock('sk-line--sm sk-ability-link', 'width: 92px')}
            </div>
          </div>
        `,
      )}
    </div>
  </section>
  <section class="section">
    ${skSectionHeader('196px')}
    ${skJobs(3)}
  </section>
  <section class="section">
    ${skSectionHeader('230px')}
    <div class="strengths">
      ${skStage({ besideList: true })}
      <div class="strengths__list sk-strengths-list">
        ${repeat(
          strengths.length,
          (index) => html`
            <div class="sk-strengths-item${index ? '' : ' is-active'}">
              <div class="sk-strengths-head">
                ${sk('sk-square--xs')}
                ${sk('sk-line', `width: ${index === 0 ? '82%' : index % 2 === 0 ? '74%' : '88%'}`)}
              </div>
              <div class="strengths__proof sk-strengths-proof">
                ${skBlock('sk-line--sm', 'width: 95%')}
                ${skBlock('sk-line--sm', 'width: 68%')}
                ${skBlock('sk-line--sm sk-strengths-link', 'width: 108px')}
              </div>
            </div>
          `,
        )}
      </div>
    </div>
  </section>
  <section class="section">
    ${skSectionHeader('240px')}
    <div class="project-wall sk-project-wall">
      ${repeat(
        10,
        (index) => html`
          <div class="sk-wall-item">
            <div class="project-wall__picture sk sk--flat"></div>
            <div class="sk-wall-body">
              ${skBlock('sk-line--sm sk--strong', `width: ${index % 3 === 0 ? '72%' : index % 3 === 1 ? '58%' : '80%'}`)}
              <div class="sk-wall-status">
                ${sk('sk-dot')}
                ${sk('sk-line--xs', 'width: 64px')}
              </div>
            </div>
          </div>
        `,
      )}
    </div>
  </section>
  ${skClosing(3)}
`;
