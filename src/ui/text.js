// Every sentence of the site is written twice in the HTML, Thai and English, and CSS shows one of them.
// Words are objects of the form { th, en }. In them, | marks where a short line may break.
import { wholeThaiWords } from '../content/whole-words.js';
import { escapeHtml } from './html.js';

const keepWhole = new RegExp(wholeThaiWords.join('|'), 'g');

function sentence(value) {
  const html = escapeHtml(value).replace(keepWhole, (word) => `<span class="nowrap">${word}</span>`);
  if (!html.includes('|')) return html;
  return html
    .split('|')
    .map((part) => `<span class="phrase">${part.trim()}</span>`)
    .join(' ');
}

/** Both languages of a sentence, as HTML. */
export const text = ({ th, en }) =>
  `<span lang="th">${sentence(th)}</span><span lang="en">${sentence(en)}</span>`;

/** An attribute in both languages. It starts in Thai; src/js/core/language.js changes it with the page. */
export const translated = (attribute, { th, en }) => {
  const name = attribute.replace(/^data-/, '');
  return `${attribute}="${escapeHtml(th)}" data-${name}-th="${escapeHtml(th)}" data-${name}-en="${escapeHtml(en)}"`;
};

/** The address of a link. One that is not the same in both languages is { th, en }. */
export const hrefTo = (address) =>
  typeof address === 'string' ? `href="${escapeHtml(address)}"` : translated('href', address);

/** The same sentence without marks, for places that take no HTML. */
export const plain = (value) => String(value ?? '').replace(/\|/g, ' ');

/** Both languages without marks, for a line that never breaks. */
export const withoutMarks = ({ th, en }) => ({ th: plain(th), en: plain(en) });

/** A name whose words may wrap but not split. */
export const wholeWords = (name) =>
  name
    .split(' ')
    .map((word) => `<span class="nowrap">${escapeHtml(word)}</span>`)
    .join(' ');
