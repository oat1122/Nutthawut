import { words } from '../../content/interface.js';
import { sectionById } from '../../content/site.js';
import { each, html } from '../html.js';
import { text, translated } from '../text.js';

/** `steps` are { label, href }; a step without href is plain text. */
export const breadcrumb = (steps) => html`
  <nav class="breadcrumb" ${translated('aria-label', words.breadcrumb)}>
    ${each(
      steps,
      ({ label, href }, index) => html`
        ${index ? '<span aria-hidden="true">/</span>' : ''}
        ${href ? `<a href="${href}">${label}</a>` : `<b>${label}</b>`}
      `,
    )}
  </nav>
`;

/** The way from home to a page of the menu. */
export function sectionBreadcrumb(section) {
  const home = sectionById('home');
  return breadcrumb([{ label: text(home.name), href: home.path }, { label: text(section.name) }]);
}
