import { html, newTab } from '../html.js';
import { hrefTo } from '../text.js';

/** A link that looks like a button. `style` is 'accent', 'dark' or nothing. */
export const buttonLink = (href, label, { style, opensNewTab, isSkippedByTab } = {}) => html`
  <a class="button${style ? ` button--${style}` : ''}" ${hrefTo(href)}
      ${opensNewTab ? newTab : ''} ${isSkippedByTab ? 'tabindex="-1"' : ''}>
    ${label}
  </a>
`;
