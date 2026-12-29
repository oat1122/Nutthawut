import { html } from '../html.js';
import { text } from '../text.js';

/** The heading of a page and the sentence below it. `beside` is HTML for the right side. */
export const pageHeader = (title, note, { noteClass = 'lead', beside = '' } = {}) => html`
  <header class="page-header">
    <div>
      <h1 class="heading-1 heading-1--text">${text(title)}</h1>
      <p class="${noteClass}">${text(note)}</p>
    </div>
    ${beside}
  </header>
`;
