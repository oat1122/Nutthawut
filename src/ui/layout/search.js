import { blogPosts, categoryById } from '../../blog/index.js';
import { freelanceServices } from '../../content/pages/freelance.js';
import { words } from '../../content/interface.js';
import { projects } from '../../content/projects/index.js';
import { mainTools } from '../../content/tools.js';
import { sections } from '../../content/site.js';
import { icon } from '../components/icons.js';
import { logo } from '../components/logos.js';
import { each, escapeHtml, html } from '../html.js';
import { plain, text, translated, withoutMarks } from '../text.js';

const result = ({ id, href, mark, name, question }) => html`
  <li data-result="${id}" role="none">
    <a href="${href}" id="result-${id}" role="option" tabindex="-1">
      ${mark}
      <b>${name}</b>
      ${question ? `<i>${text(question)}</i>` : ''}
    </a>
  </li>
`;

export const searchDialog = () => html`
  <dialog class="search-overlay" id="search" ${translated('aria-label', words.search)}>
    <div class="search">
      <div class="search__box">
        ${icon('search')}
        <input type="text" data-search-input role="combobox" aria-controls="search-results"
            aria-expanded="true" aria-autocomplete="list" ${translated('aria-label', words.search)}
            ${translated('placeholder', words.searchExample)} autocomplete="off" spellcheck="false">
        <button type="button" data-action="close-search">${text(words.close)}</button>
      </div>
      <p class="search__count" role="status" data-search-count ${translated('data-found', words.searchFound)}
          ${translated('data-nothing', words.searchNothing)}
          ${translated('data-everything', words.allPagesAndProjects)}></p>
      <ul data-search-results id="search-results" role="listbox"
          ${translated('aria-label', words.allPagesAndProjects)}>
        ${each(sections, (section) =>
          result({ id: section.id, href: section.path, mark: icon(section.id), name: text(section.name) }),
        )}
        ${each(projects, (project) =>
          result({
            id: project.id,
            href: `/work/${project.id}/`,
            mark: logo(project.logo),
            name: escapeHtml(project.name),
            question: withoutMarks(project.question),
          }),
        )}
        ${each(blogPosts, (post) =>
          result({
            id: `blog-${post.slug}`,
            href: `/blog/${post.slug}/`,
            mark: icon('blog'),
            name: text(post.title),
            question: withoutMarks(post.summary),
          }),
        )}
      </ul>
    </div>
  </dialog>
`;

/**
 * What the search box looks through, best field first. It is a file of its own (assets/search.json)
 * and is fetched when somebody opens the search.
 */
export const searchIndex = () => [
  ...sections.map((section) => ({
    id: section.id,
    name: `${section.name.th} ${section.name.en}`,
    tools: section.keywords,
    summary:
      section.id === 'freelance'
        ? freelanceServices
            .flatMap((service) => [service.title.th, service.title.en])
            .map(plain)
            .join(' ')
        : '',
    text:
      section.id === 'freelance'
        ? freelanceServices
            .flatMap((service) => [service.summary.th, service.summary.en])
            .map(plain)
            .join(' ')
        : '',
  })),
  ...projects.map((project) => ({
    id: project.id,
    name: project.name,
    tools: [
      ...project.stack,
      project.folders.root,
      ...project.tools
        .map((id) => mainTools.find((tool) => tool.id === id))
        .map((tool) => tool.shortName ?? tool.name.en),
    ].join(' '),
    summary: [project.question.th, project.question.en, project.tag.th, project.tag.en].map(plain).join(' '),
    text: [project.problem, ...project.features]
      .flatMap((item) => [item.th, item.en])
      .map(plain)
      .join(' '),
  })),
  ...blogPosts.map((post) => {
    const category = categoryById(post.category);
    return {
      id: `blog-${post.slug}`,
      name: `${post.title.th} ${post.title.en}`,
      tools: [category.name.th, category.name.en, ...post.tags].join(' '),
      summary: `${post.summary.th} ${post.summary.en}`,
      text: `${post.plainText.th} ${post.plainText.en}`,
    };
  }),
];
