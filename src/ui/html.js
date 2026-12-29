// Helpers for writing HTML in template strings.
export { html } from '../js/core/html.js';

export const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Joins a list of parts; `render` gets the same arguments as in Array.map. */
export const each = (list, render) => list.map(render).join('');

/** JSON that is safe inside a <script> element. */
export const jsonForScript = (value) => JSON.stringify(value).replace(/</g, '\\u003c');

/** `target` and `rel` for a link that leaves the site. */
export const newTab = 'target="_blank" rel="noopener"';
