// The ways around the site: the rail and the project list on a computer, the menu and the dock on a phone.
import { words } from '../../content/interface.js';
import { profile } from '../../content/profile.js';
import { projects } from '../../content/projects/index.js';
import { sections, statuses } from '../../content/site.js';
import { icon } from '../components/icons.js';
import { logo } from '../components/logos.js';
import { each, escapeHtml, html, newTab } from '../html.js';
import { hrefTo, text, translated } from '../text.js';

/** A project page belongs to Work and a blog post belongs to Blog, so their parent stays marked there too. */
function currentMark(section, page) {
  if (section.id === page.id) return ' aria-current="page"';
  if (section.id === 'work' && page.isProject) return ' aria-current="true"';
  if (section.id === 'blog' && page.isBlogPost) return ' aria-current="true"';
  return '';
}

export const rail = (page) => html`
  <nav class="rail" ${translated('aria-label', words.mainMenu)}>
    ${each(
      sections,
      (section) => html`
        <a href="${section.path}" data-page-link="${section.id}"${currentMark(section, page)}>
          ${icon(section.id)}
          ${text(section.name)}
        </a>
      `,
    )}
    <button type="button" data-action="toggle-sidebar">
      ${icon('sidebar')}
      <span class="rail__hide">${text(words.hideList)}</span>
      <span class="rail__show">${text(words.showList)}</span>
    </button>
  </nav>
`;

export const sidebar = (page) => {
  const link = (project) => html`
    <li>
      <a href="/work/${project.id}/" data-page-link="${project.id}"
          ${project.id === page.id ? ' aria-current="page"' : ''}>
        ${logo(project.logo)}
        <span>${escapeHtml(project.name)}</span>
      </a>
    </li>
  `;
  const group = (status) => {
    const members = projects.filter((project) => project.status === status.id);
    return html`
      <button type="button" class="sidebar__toggle is-open" data-action="toggle-group"
          data-group="${status.id}" aria-expanded="true">
        ${icon('chevron', 12)}
        <span>${text(status.name)}</span>
        <em>${members.length}</em>
      </button>
      <div class="sidebar__group is-open"><ul>${each(members, link)}</ul></div>
    `;
  };
  const total = projects.length;

  return html`
    <aside class="sidebar" id="sidebar" ${translated('aria-label', words.allPagesAndProjects)}>
      <div class="sidebar__header">
        ${text(words.allProjects(total))}
        <button type="button" data-action="close-sidebar">${text(words.close)}</button>
      </div>
      <div class="sidebar__title">${text(words.projects)}<em>${total}</em></div>
      ${each(statuses, group)}
      <p class="sidebar__hint">${text(words.sidebarHint)}</p>
    </aside>
  `;
};

/** Filled by src/js/shell/tabs.js with the pages opened in this browser tab. */
export const tabs = () => html`
  <nav class="tabs" data-tabs ${translated('aria-label', words.openPages)}></nav>
  <template data-tab-close>
    <button type="button" data-action="close-tab" ${translated('aria-label', words.close)}>
      ${icon('close', 12)}
    </button>
  </template>
`;

export const phoneNav = (page) => html`
  <nav class="phone-nav" ${translated('aria-label', words.mainMenu)}>
    ${each(
      sections,
      (section) => html`
        <a href="${section.path}"${currentMark(section, page)}>${text(section.name)}</a>
      `,
    )}
  </nav>
`;

export const dock = () => html`
  <div class="dock">
    <button type="button" data-action="open-sidebar">${icon('list')}${text(words.projects)}</button>
    <button type="button" data-action="open-search">${icon('search')}${text(words.search)}</button>
    <a class="dock__cv" ${hrefTo(profile.cv)} ${newTab}>${text(words.openCv)}</a>
  </div>
`;
