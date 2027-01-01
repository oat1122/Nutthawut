import { projectWords } from '../../content/pages/project.js';
import { projects } from '../../content/projects/index.js';
import { sectionById } from '../../content/site.js';
import { breadcrumb } from '../components/breadcrumb.js';
import { icon } from '../components/icons.js';
import { logo, technology } from '../components/logos.js';
import { pointData, screenPicture, stageBesideList } from '../components/stage.js';
import { stats } from '../components/stats.js';
import { inListOrder, statusDot, statusName } from '../components/status.js';
import { each, escapeHtml, html, newTab } from '../html.js';
import { plain, text, translated, wholeWords } from '../text.js';
import { folderExplorer } from './project/folder-explorer.js';

const work = sectionById('work');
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

  const thumbSizes = project.screens.length > 3 ? '(max-width: 899px) 112px, 72px' : '(max-width: 899px) 112px, 96px';
  const screenWithPoints = (screen, index) => html`
    <button type="button" class="showcase__screen${index ? '' : ' is-open'}"
        ${pointData({ screen: screen.id })} aria-expanded="${!index}" aria-pressed="false">
      ${screenPicture(screen.id, { lazy: index > 0, priority: index === 0, sizes: thumbSizes })}
      <span data-screen-title>${text(screen.title)}</span>
    </button>
    ${each(screen.points, point(screen, !index))}
  `;

  return html`
    <section class="showcase" data-showcase>
      <div class="showcase__list${project.screens.length > 3 ? ' showcase__list--many' : ''}" role="group"
          ${translated('aria-label', projectWords.screens)}>
        ${each(project.screens, screenWithPoints)}
      </div>
      ${stageBesideList({
        title: `${logo(project.logo)}<b data-stage-title-here>${text(project.screens[0].title)}</b>`,
        screens: project.screens,
        note: project.screenNote,
        loadLater: true,
        priority: true,
      })}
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
  project,
  path: `/work/${project.id}/`,
  title: {
    th: `${project.name} — ${plain(project.tag.th)} · ณัฐวุฒิ`,
    en: `${project.name} — ${plain(project.tag.en)} · Nutthawut`,
  },
  description: {
    th: `${plain(project.tag.th)} ${plain(project.answer.th)} (${project.stack.slice(0, 4).join(', ')})`,
    en: `${plain(project.tag.en)}. ${plain(project.answer.en)} (${project.stack.slice(0, 4).join(', ')})`,
  },
  ogImage: `screens/${project.screens[0].id}.webp`,
  ogImageSize: [1600, 1000],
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
