import { lookingFor } from '../../content/profile.js';
import { text } from '../text.js';
import { html } from '../html.js';

/** The last section of a page: what I am looking for, and two buttons. */
export const closing = (buttons) => html`
  <section class="closing">
    <h2 class="heading-2">${text(lookingFor.full)}</h2>
    <div class="button-row">${buttons}</div>
  </section>
`;
