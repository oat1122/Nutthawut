import { html } from '../html.js';
import { repeat, sk, skBlock, skBreadcrumb, skStage, skStats } from './primitives.js';

const folderIndents = [0, 1, 2, 2, 1, 2, 1];

export const projectSkeleton = (project) => {
  const screenCount = project.screens.length;
  const pointCount = project.screens[0]?.points?.length ?? 3;
  const isMany = screenCount > 3;

  return html`
    ${skBreadcrumb(3)}
    <header class="project-header">
      ${skBlock('sk-h1 sk--strong', 'width: min(440px, 78%)')}
      <div class="project-header__status">
        ${sk('sk-dot')}
        ${sk('sk-line--sm', 'width: 124px')}
        ${project.team ? sk('sk-line--sm', 'width: 156px') : ''}
      </div>
      <div class="project-header__question sk-lines">
        ${skBlock('sk-line--lg sk--strong', 'width: min(680px, 92%)')}
        ${skBlock('sk-line', 'width: min(560px, 84%)')}
      </div>
    </header>
    <section class="showcase">
      <div class="showcase__list${isMany ? ' showcase__list--many' : ''}">
        <div class="sk-showcase-screen is-open">
          ${sk('sk-showcase-thumb sk--flat')}
          ${sk('sk-line--sm sk--strong', 'width: 78%')}
        </div>
        ${repeat(
          pointCount,
          (index) => html`
            <div class="sk-showcase-point${index ? '' : ' is-active'}">
              ${sk('sk-showcase-num')}
              <div class="sk-lines">
                ${skBlock('sk-line--sm', `width: ${index === 0 ? '92%' : '82%'}`)}
                ${index % 2 === 0 ? skBlock('sk-line--sm', 'width: 58%') : ''}
              </div>
            </div>
          `,
        )}
        ${repeat(
          Math.max(0, screenCount - 1),
          (index) => html`
            <div class="sk-showcase-screen">
              ${sk('sk-showcase-thumb sk--flat')}
              ${sk('sk-line--sm', `width: ${index % 2 === 0 ? '72%' : '62%'}`)}
            </div>
          `,
        )}
      </div>
      ${skStage({ besideList: true })}
    </section>
    <section class="section project-story">
      <div>
        ${skBlock('sk-h2 sk--strong sk-section-title', 'width: 184px')}
        <div class="sk-lines">
          ${skBlock('sk-line', 'width: 96%')}
          ${skBlock('sk-line', 'width: 90%')}
          ${skBlock('sk-line', 'width: 66%')}
        </div>
        ${skBlock('sk-line--sm sk-story-note', 'width: 56%')}
      </div>
      <div>
        ${skBlock('sk-h2 sk--strong sk-section-title', 'width: 170px')}
        <div class="sk-lines">
          ${skBlock('sk-line', 'width: 94%')}
          ${skBlock('sk-line', 'width: 88%')}
          ${skBlock('sk-line', 'width: 72%')}
        </div>
      </div>
    </section>
    <section class="section two-columns">
      <div>
        ${skBlock('sk-h2 sk--strong sk-section-title', 'width: 196px')}
        <div class="sk-feature-list">
          ${repeat(
            5,
            (index) => html`
              <div class="sk-feature-item">
                ${sk('sk-square--xs')}
                ${sk('sk-line', `width: ${index % 2 === 0 ? '88%' : '76%'}`)}
              </div>
            `,
          )}
        </div>
      </div>
      <div>
        ${skBlock('sk-h2 sk--strong sk-section-title', 'width: 180px')}
        <div class="sk-tech-row">
          ${repeat(8, (chip) => sk('sk-chip', `width: ${chip % 3 === 0 ? '104px' : chip % 3 === 1 ? '82px' : '92px'}`))}
        </div>
      </div>
    </section>
    ${
      project.flow.length
        ? html`
          <section class="section">
            ${skBlock('sk-h2 sk--strong sk-section-title', 'width: 210px')}
            <div class="data-flow sk-data-flow" style="--columns: ${project.flow.length}">
              <div class="sk-data-flow__grid">
                ${repeat(
                  project.flow.length,
                  () => html`
                    <div class="sk-data-flow__item">
                      ${skBlock('sk-line--sm sk--strong', 'width: 64%')}
                      ${skBlock('sk-line--sm', 'width: 86%')}
                    </div>
                  `,
                )}
              </div>
            </div>
          </section>
        `
        : ''
    }
    ${
      project.facts.length
        ? html`
          <section class="section">
            ${skBlock('sk-h2 sk--strong sk-section-title', 'width: 170px')}
            ${
              project.facts.length > 2
                ? skStats(project.facts.length)
                : html`
                  <div class="sk-lines">
                    ${repeat(project.facts.length, () => skBlock('sk-line', 'width: min(460px, 84%)'))}
                  </div>
                `
            }
          </section>
        `
        : ''
    }
    <section class="section">
      ${skBlock('sk-h2 sk--strong sk-section-title', 'width: 224px')}
      <div class="folder-explorer">
        <div class="folder-explorer__tree">
          <header>
            ${sk('sk-square--xs')}
            ${sk('sk-line--sm sk--strong', 'width: 132px')}
            <span class="stage__gap"></span>
            ${sk('sk-line--xs', 'width: 68px')}
          </header>
          <div class="folder-explorer__rows">
            ${repeat(
              folderIndents.length,
              (index) => html`
                <div class="folder-row sk-folder-row${index === 0 ? ' is-active' : ''}">
                  <div class="folder-row__name" style="padding-left: ${folderIndents[index] * 18}px">
                    ${sk('sk-square--xs')}
                    ${sk('sk-line--sm', `width: ${index === 0 ? '110px' : index % 2 === 0 ? '96px' : '128px'}`)}
                  </div>
                  <div class="folder-row__note">
                    ${sk('sk-line--xs', `width: ${index % 2 === 0 ? '78%' : '64%'}`)}
                  </div>
                </div>
              `,
            )}
          </div>
        </div>
        <div class="folder-explorer__detail">
          <header>
            ${sk('sk-line--xs', 'width: 124px')}
          </header>
          <div class="folder-detail sk-lines">
            ${skBlock('sk-h2 sk--strong', 'width: 54%')}
            ${skBlock('sk-line', 'width: 92%')}
            ${skBlock('sk-line', 'width: 78%')}
            <div class="sk-folder-chips">
              ${repeat(3, (chip) => sk('sk-mini-chip', `width: ${chip === 1 ? '88px' : '72px'}`))}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
};
