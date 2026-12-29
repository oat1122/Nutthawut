import { words } from '../../content/interface.js';
import { lookingFor, profile } from '../../content/profile.js';
import { html, newTab } from '../html.js';
import { text, translated, withoutMarks } from '../text.js';

export const statusbar = () => html`
  <footer class="statusbar">
    <a class="statusbar__looking" href="/contact/">${text(withoutMarks(lookingFor.full))}</a>
    <span class="statusbar__gap"></span>
    <span class="statusbar__message" role="status" data-message></span>
    <button type="button" data-action="copy-email" data-email="${profile.email}"
        ${translated('data-done', words.emailCopied)}>
      ${text(words.copyEmail)} ${profile.email}
    </button>
    <a href="${profile.linkedin}" ${newTab}>LinkedIn</a>
    <a href="${profile.github}" ${newTab}>GitHub</a>
  </footer>
`;

/** The same short message on a phone, where there is no status bar. */
export const toast = () => `<p class="toast" role="status" data-message></p>`;
