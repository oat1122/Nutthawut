import { each, escapeHtml, html } from '../html.js';
import { text } from '../text.js';

/** A row of numbers with a line of text under each. */
export const stats = (numbers) => html`
  <dl class="stats" style="--columns: ${numbers.length}">
    ${each(numbers, (item) => `<div><dt>${escapeHtml(item.value)}</dt><dd>${text(item.text)}</dd></div>`)}
  </dl>
`;
