// Each listed page is built once per language: Thai at "/" and English at "/en/".
// Only 404.html renders with `buildLanguage === 'both'` so it can switch in place at any broken path.
// Words are objects of the form { th, en }. In them, | marks where a short line may break.
import { wholeThaiWords } from '../content/whole-words.js';
import { escapeHtml } from './html.js';

const keepWhole = new RegExp(wholeThaiWords.join('|'), 'g');
let buildLanguage = 'both';

export const currentBuildLanguage = () => buildLanguage;

/** Runs `fn` with the build-time language set to 'th', 'en' or 'both', restoring the previous value after. */
export function withBuildLanguage(language, fn) {
  const previous = buildLanguage;
  buildLanguage = language;
  try {
    return fn();
  } finally {
    buildLanguage = previous;
  }
}

function sentence(value) {
  const html = escapeHtml(value).replace(keepWhole, (word) => `<span class="nowrap">${word}</span>`);
  if (!html.includes('|')) return html;
  return html
    .split('|')
    .map((part) => `<span class="phrase">${part.trim()}</span>`)
    .join(' ');
}

/** A sentence in the current build language, or both languages wrapped in <span lang> for 404.html.
 *  Wrapped in a plain <span> for single-language builds so .nowrap/.phrase spans never split flex containers. */
export const text = ({ th, en }) => {
  if (buildLanguage === 'th') return `<span>${sentence(th)}</span>`;
  if (buildLanguage === 'en') return `<span>${sentence(en)}</span>`;
  return `<span lang="th">${sentence(th)}</span><span lang="en">${sentence(en)}</span>`;
};

/** An attribute in the current build language, or dual-language data attributes for 404.html. */
export const translated = (attribute, { th, en }) => {
  if (buildLanguage === 'th') return `${attribute}="${escapeHtml(th)}"`;
  if (buildLanguage === 'en') return `${attribute}="${escapeHtml(en)}"`;
  const name = attribute.replace(/^data-/, '');
  return `${attribute}="${escapeHtml(th)}" data-${name}-th="${escapeHtml(th)}" data-${name}-en="${escapeHtml(en)}"`;
};

/** The address of a link. One that is not the same in both languages is { th, en }. */
export const hrefTo = (address) => {
  if (typeof address === 'string') return `href="${escapeHtml(address)}"`;
  if (buildLanguage === 'th') return `href="${escapeHtml(address.th)}"`;
  if (buildLanguage === 'en') return `href="${escapeHtml(address.en)}"`;
  return translated('href', address);
};

/** The same sentence without marks, for places that take no HTML. */
export const plain = (value) =>
  String(value ?? '')
    .replace(/\|/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();

/** Both languages without marks, for a line that never breaks. */
export const withoutMarks = ({ th, en }) => ({ th: plain(th), en: plain(en) });

/** A name whose words may wrap but not split. */
export const wholeWords = (name) =>
  name
    .split(' ')
    .map((word) => `<span class="nowrap">${escapeHtml(word)}</span>`)
    .join(' ');
