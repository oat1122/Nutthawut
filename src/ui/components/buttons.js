import { escapeHtml, html, newTab } from '../html.js';

/** A link that looks like a button. `style` is 'accent', 'dark' or nothing. */
export const buttonLink = (href, label, { style, opensNewTab, isSkippedByTab } = {}) => html`
  <a class="button${style ? ` button--${style}` : ''}" href="${escapeHtml(href)}"
      ${opensNewTab ? newTab : ''} ${isSkippedByTab ? 'tabindex="-1"' : ''}>
    ${label}
  </a>
`;
