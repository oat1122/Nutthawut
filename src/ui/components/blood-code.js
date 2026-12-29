// Colours Blood code when the site is built, so that the browser only gets finished HTML.
import { each, escapeHtml } from '../html.js';

const KEYWORDS =
  'as|catch|const|continue|defer|else|errdefer|fail|fails|false|fn|for|fork|if|in|is|layer|let|linear|match|move|mut|namespace|needs|priv|provide|pub|return|scope|struct|test|true|try|while';

// The first group that matches gives the token its class, code-<name>.
const TOKENS = new RegExp(
  [
    '(?<comment>//.*)',
    '(?<string>"(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])\')',
    `(?<keyword>\\b(?:${KEYWORDS})\\b)`,
    '(?<number>\\b\\d[\\w]*\\b)',
    '(?<type>\\b[A-Z]\\w*\\b)',
    '(?<call>\\b[a-z_]\\w*(?=\\())',
    '(?<mark>@\\w+|\\?\\??)',
  ].join('|'),
  'g',
);

// a "${" on a page means that a template was not filled in, so npm test must not find one in the code
const escapeCode = (code) => escapeHtml(code).replace(/\$/g, '&#36;');

function colourLine(line) {
  let result = '';
  let end = 0;
  for (const match of line.matchAll(TOKENS)) {
    const [name] = Object.entries(match.groups).find(([, value]) => value !== undefined);
    result += `${escapeCode(line.slice(end, match.index))}<i class="code-${name}">${escapeCode(match[0])}</i>`;
    end = match.index + match[0].length;
  }
  return result + escapeCode(line.slice(end));
}

/** One <span> for each line; CSS writes the numbers, so that they are not copied with the code. */
export const bloodCode = (code) =>
  each(code.trimEnd().split('\n'), (line) => `<span class="code-line">${colourLine(line)}\n</span>`);
