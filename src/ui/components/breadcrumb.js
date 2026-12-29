import { words } from '../../content/interface.js';
import { each, html } from '../html.js';
import { translated } from '../text.js';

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
