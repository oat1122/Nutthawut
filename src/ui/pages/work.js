import { workWords } from '../../content/pages/work.js';
import { projects } from '../../content/projects/index.js';
import { sections, statuses } from '../../content/site.js';
import { mainTools } from '../../content/tools.js';
import { websites } from '../../content/websites.js';
import { breadcrumb } from '../components/breadcrumb.js';
import { buttonLink } from '../components/buttons.js';
import { logo, logoKey, technology } from '../components/logos.js';
import { pointData, screenPicture, stageView } from '../components/stage.js';
import { inListOrder, statusDot } from '../components/status.js';
import { each, escapeHtml, html, newTab } from '../html.js';
import { text, translated } from '../text.js';

const [home, work] = sections;
const list = inListOrder(projects);

const filters = () => {
  const usedBy = (tool) => projects.filter((project) => project.tools.includes(tool.id)).length;
  return html`
    <div class="filters" role="group"
        ${translated('aria-label', workWords.filterByTool)} data-filters>
      <button type="button" data-tool="" aria-pressed="true">
        ${text(workWords.all)}
        <em>${projects.length}</em>
      </button>
      ${each(
        mainTools,
        (tool) => html`
          <button type="button" data-tool="${tool.id}" aria-pressed="false">
            ${logo(tool.id)}
            ${tool.shortName ?? tool.name.en}
            <em>${usedBy(tool)}</em>
          </button>
        `,
      )}
    </div>
  `;
};

const row = (project) => html`
  <a class="project-row${project === list[0] ? ' is-active' : ''}" href="/work/${project.id}/"
      data-project="${project.id}" data-tools="${project.tools.join(' ')}">
    ${screenPicture(project.screens[0].id, { className: 'project-row__picture', lazy: true })}
    ${logo(project.logo)}
    <b>${escapeHtml(project.name)}</b>
    <p>${text(project.tag)}</p>
  </a>
`;

const group = (status) => html`
  <div data-status-group>
    <h2 class="project-browser__group">${statusDot(status.id)}<b>${text(status.name)}</b></h2>
    ${each(
      list.filter((project) => project.status === status.id),
      row,
    )}
  </div>
`;

/** What the panel beside the list says about one project. The first point of the project is on the stage. */
const preview = (project) => html`
  <div class="project-preview__text" data-preview="${project.id}"
      ${pointData({ screen: project.screens[0].id, scene: 0, ...project.screens[0].points[0] })}
      ${project === list[0] ? '' : ' hidden'}>
    <p class="small">${escapeHtml(project.name)}</p>
    <h2 class="heading-2">${text(project.question)}</h2>
    <p>${text(project.answer)}</p>
    <ul class="tech-list">
      ${each(project.stack.filter(logoKey).slice(0, 6), (name) => `<li>${technology(name)}</li>`)}
    </ul>
    <div class="button-row">
      ${buttonLink(`/work/${project.id}/`, text(workWords.openProject), { style: 'accent', isSkippedByTab: true })}
    </div>
  </div>
`;

const publicWebsites = () => html`
  <section class="section">
    <h2 class="heading-2">${text(workWords.websites)}</h2>
    <table class="websites">
      <thead>
        <tr>
          <th scope="col">${text(workWords.website)}</th>
          <th scope="col">${text(workWords.purpose)}</th>
          <th scope="col">${text(workWords.madeWith)}</th>
        </tr>
      </thead>
      <tbody>
        ${each(
          websites,
          (website) => html`
            <tr>
              <th scope="row"><a class="link" href="https://${website.host}" ${newTab}>${website.host}</a></th>
              <td>${text(website.purpose)}</td>
              <td>${website.madeWith}</td>
            </tr>
          `,
        )}
      </tbody>
    </table>
  </section>
`;

export const workPage = () => ({
  id: work.id,
  path: work.path,
  title: 'Work',
  description: workWords.description(projects.length),
  script: 'work',
  body: html`
    ${breadcrumb([{ label: text(home.name), href: home.path }, { label: text(work.name) }])}
    <header class="page-header">
      <div>
        <h1 class="heading-1 heading-1--text">${text(work.name)}</h1>
        <p class="muted">
          ${text(workWords.note(projects.length))}
        </p>
      </div>
      ${filters()}
    </header>
    <div class="project-browser" data-project-browser>
      <div class="project-browser__list">${each(statuses, group)}</div>
      <aside class="project-preview" aria-hidden="true">
        <figure class="stage">
          ${stageView(
            list.map((project) => ({ id: project.screens[0].id })),
            { loadLater: true },
          )}
        </figure>
        ${each(list, preview)}
      </aside>
    </div>
    ${publicWebsites()}
  `,
});
