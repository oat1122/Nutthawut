import { words } from '../../content/interface.js';
import { projectWords } from '../../content/pages/project.js';
import { projects } from '../../content/projects/index.js';
import { sections } from '../../content/site.js';
import { breadcrumb } from '../components/breadcrumb.js';
import { icon } from '../components/icons.js';
import { logo, technology } from '../components/logos.js';
import { pointData, replayButton, screenPicture, stageView } from '../components/stage.js';
import { stats } from '../components/stats.js';
import { inListOrder, statusDot, statusName } from '../components/status.js';
import { each, escapeHtml, html, newTab } from '../html.js';
import { text, translated, wholeWords, withoutMarks } from '../text.js';
import { folderExplorer } from './project/folder-explorer.js';

const work = sections.find((section) => section.id === 'work');
const list = inListOrder(projects);

const header = (project) => html`
  <header class="project-header">
    <h1 class="heading-1">${wholeWords(project.name)}</h1>
    <p class="project-header__status">
      <a class="project-header__back" href="${work.path}">${icon('chevron', 12)}${text(work.name)}</a>
      ${statusDot(project.status)}
      ${text(project.statusLabel)}
      ${project.team ? `<span class="muted">${text(project.team)}</span>` : ''}
    </p>
    <p class="project-header__question">${text(project.question)}<em>${text(project.answer)}</em></p>
  </header>
`;

/** The screens of the project. Choosing a point sends the camera there and plays its scene. */
function showcase(project) {
  const point = (screen, isFirstScreen) => (item, index) => html`
    <button type="button" class="showcase__point" ${pointData({ screen: screen.id, scene: index, ...item })}
        aria-pressed="${isFirstScreen && !index}"${isFirstScreen ? '' : ' hidden'}>
      <i>${index + 1}</i>
      <span>${text(item.text)}</span>
    </button>
  `;

  const screenWithPoints = (screen, index) => html`
    <button type="button" class="showcase__screen${index ? '' : ' is-open'}"
        ${pointData({ screen: screen.id })} aria-expanded="${!index}" aria-pressed="false">
      ${screenPicture(screen.id)}
      <span data-screen-title>${text(screen.title)}</span>
    </button>
    ${each(screen.points, point(screen, !index))}
  `;

  const note = project.screenNote ?? words.screensAreRedrawn;
  return html`
    <section class="showcase" data-showcase>
      <div class="showcase__list${project.screens.length > 3 ? ' showcase__list--many' : ''}" role="group"
          ${translated('aria-label', projectWords.screens)}>
        ${each(project.screens, screenWithPoints)}
      </div>
      <figure class="stage"${project.screenNote ? ' data-has-own-note' : ''}>
        <header>
          ${logo(project.logo)}
          <b data-stage-title-here>${text(project.screens[0].title)}</b>
          <span class="stage__gap"></span>
          ${replayButton()}
          <button type="button" class="stage__enlarge" data-enlarge
              ${translated('aria-label', words.fullPicture)}>
            ${icon('enlarge', 14)}
            ${text(words.viewFullSize)}
          </button>
        </header>
        ${stageView(project.screens)}
        <figcaption class="stage__caption">${text(note)}</figcaption>
      </figure>
    </section>
  `;
}

const story = (project) => html`
  <section class="section project-story">
    <div>
      <h2 class="heading-2">${text(projectWords.problem)}</h2>
      <p>${text(project.problem)}</p>
      <p class="note">${text(projectWords.audience)}${text(project.audience)}</p>
    </div>
    <div>
      <h2 class="heading-2">${text(projectWords.built)}</h2>
      <p>${text(project.built)}</p>
    </div>
  </section>
`;

const featuresAndTools = (project) => html`
  <section class="section two-columns">
    <div>
      <h2 class="heading-2">${text(projectWords.features)}</h2>
      <ul class="feature-list">
        ${each(project.features, (feature) => `<li><span>${text(feature)}</span></li>`)}
      </ul>
    </div>
    <div>
      <h2 class="heading-2">${text(projectWords.stack)}</h2>
      <ul class="tech-list">${each(project.stack, (name) => `<li>${technology(name)}</li>`)}</ul>
      ${
        project.credit
          ? html`
            <p class="note project-credit">
              <a class="link" href="${escapeHtml(project.credit.href)}" ${newTab}>${text(project.credit.text)}</a>
            </p>
          `
          : ''
      }
    </div>
  </section>
`;

const dataFlow = (project) => html`
  <section class="section">
    <h2 class="heading-2">${text(projectWords.flow)}</h2>
    <div class="data-flow" style="--columns: ${project.flow.length}" data-flow>
      <ol>
        ${each(
          project.flow,
          (part) => html`
            <li><b>${escapeHtml(part.label)}</b><span>${text(part.text)}</span></li>
          `,
        )}
      </ol>
      <i class="data-flow__runner" aria-hidden="true"></i>
    </div>
  </section>
`;

const numbers = (project) => html`
  <section class="section">
    <h2 class="heading-2">${text(projectWords.numbers)}</h2>
    ${
      project.facts.length > 2
        ? stats(project.facts)
        : each(
            project.facts,
            (fact) => html`
              <p><b>${escapeHtml(fact.value)}</b> ${text(fact.text)}</p>
            `,
          )
    }
  </section>
`;

function pager(project) {
  const at = list.indexOf(project);
  const previous = list.at(at - 1);
  const next = list[(at + 1) % list.length];
  const link = (target, label) =>
    `<a href="/work/${target.id}/"><i>${text(label)}</i><b>${wholeWords(target.name)}</b></a>`;
  return html`
    <nav class="project-pager"
        ${translated('aria-label', projectWords.otherProjects)}>
      ${link(previous, projectWords.previous)}
      ${link(next, projectWords.next)}
    </nav>
  `;
}

export const projectPage = (project) => ({
  id: project.id,
  isProject: true,
  path: `/work/${project.id}/`,
  title: project.name,
  description: withoutMarks(project.tag),
  script: 'project',
  body: [
    breadcrumb([
      { label: text(work.name), href: work.path },
      { label: text(statusName(project.status)) },
      { label: escapeHtml(project.name) },
    ]),
    header(project),
    showcase(project),
    story(project),
    featuresAndTools(project),
    project.flow.length ? dataFlow(project) : '',
    project.facts.length ? numbers(project) : '',
    folderExplorer(project.folders),
    pager(project),
  ].join('\n'),
});
