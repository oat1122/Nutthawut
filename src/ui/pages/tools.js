import { toolsWords } from '../../content/pages/tools.js';
import { projects } from '../../content/projects/index.js';
import { sections } from '../../content/site.js';
import { mainTools } from '../../content/tools.js';
import { breadcrumb } from '../components/breadcrumb.js';
import { logo, logoKey } from '../components/logos.js';
import { each, escapeHtml, html } from '../html.js';
import { text } from '../text.js';

const page = sections.find((section) => section.id === 'tools');
const [home] = sections;

const usage = (tool, index) => {
  const usedIn = projects.filter((project) => project.tools.includes(tool.id));
  const isOpen = index === 0;
  return html`
    <div class="tool-usage__row${isOpen ? ' is-open' : ''}">
      <button type="button" aria-expanded="${isOpen}">
        <span class="tool-usage__name">${logo(tool.id)}${text(tool.name)}</span>
        <span class="tool-usage__cells" aria-hidden="true">
          ${each(
            projects,
            (_, cell) => html`
              <i${cell < usedIn.length ? ` class="is-used" style="--cell:${cell}"` : ''}></i>
            `,
          )}
        </span>
        <span class="tool-usage__count">
          ${text(toolsWords.projects(usedIn.length))}
        </span>
      </button>
      <div class="tool-usage__detail">
        <div>
          <div class="tool-usage__body">
            <p>${text(tool.text)}</p>
            <ul>
              ${each(
                usedIn,
                (project) => html`
                  <li><a href="/work/${project.id}/">${logo(project.logo)}${escapeHtml(project.name)}</a></li>
                `,
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  `;
};

/** "React 19" and "React 18" are one tool, and so are the different Claude models. */
const withoutVersion = (name) =>
  name
    .replace(/ \d+(\.\d+)?$/, '')
    .replace(/^socket\.io$/i, 'Socket.IO')
    .replace(/^Claude.*/, 'Claude');

/** Every other tool in the stacks of the projects, with the number of projects that use it. */
function otherTools() {
  const uses = new Map();
  for (const project of projects) {
    for (const name of new Set(project.stack.map(withoutVersion))) {
      if (!mainTools.some((tool) => tool.matches.test(name))) uses.set(name, (uses.get(name) ?? 0) + 1);
    }
  }
  const all = [...uses];
  return {
    shared: all.filter(([, count]) => count > 1).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])),
    single: all
      .filter(([, count]) => count === 1)
      .map(([name]) => name)
      .sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' })),
  };
}

export const toolsPage = () => {
  const { shared, single } = otherTools();
  return {
    id: page.id,
    path: page.path,
    title: 'Tools',
    description: toolsWords.description,
    script: 'tools',
    body: html`
      ${breadcrumb([{ label: text(home.name), href: home.path }, { label: text(page.name) }])}
      <header class="page-header">
        <div>
          <h1 class="heading-1 heading-1--text">
            ${text(toolsWords.title)}
          </h1>
          <p class="lead">
            ${text(toolsWords.note(projects.length))}
          </p>
        </div>
      </header>
      <div class="tool-usage" data-tool-usage>${each(mainTools, usage)}</div>
      <section class="section">
        <h2 class="heading-2">${text(toolsWords.others)}</h2>
        <p class="muted section__note">
          ${text(toolsWords.othersNote)}
        </p>
        <ul class="other-tools">
          ${each(
            shared,
            ([name, count]) =>
              html`
                <li>
                  <span>
                    ${logoKey(name) ? logo(logoKey(name)) : '<i class="other-tools__no-logo"></i>'}
                    ${escapeHtml(name)}
                  </span>
                  <em>${count}</em>
                </li>
              `,
          )}
        </ul>
        <p class="other-tools-single">
          <b>
            ${text(toolsWords.usedOnce)}
          </b> ${single.map(escapeHtml).join(', ')}
        </p>
      </section>
    `,
  };
};
