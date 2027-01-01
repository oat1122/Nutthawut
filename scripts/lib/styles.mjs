import { dirname, join } from 'node:path';
import { read } from './files.mjs';

/**
 * Safely minifies CSS without breaking descendant pseudo-classes (e.g. ".foo :is(...)"),
 * calc(), var(), media queries, or quoted strings.
 */
export function compact(css) {
  const strings = [];
  let out = css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(["'])(?:\\.|(?!\1)[^\\\r\n])*\1/g, (match) => {
      const token = `\0S${strings.length}\0`;
      strings.push(match);
      return token;
    })
    .replace(/\r?\n/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};,])\s*/g, '$1')
    // Only collapse whitespace after ":" universally; keep whitespace before ":" so descendant pseudo selectors stay valid.
    .replace(/:\s+/g, ':')
    .replace(/;\}/g, '}')
    .replace(/\band\(/gi, 'and (')
    .replace(/\bor\(/gi, 'or (')
    .replace(/\bnot\(/gi, 'not (')
    // Keep required space in media feature colon only? No, "(min-width:900px)" is valid CSS.
    // Restore space in ":not(" when preceded by word/bracket/closing-paren via original patterns isn't needed
    // because we never stripped space BEFORE ":"!
    .trim();

  out = out.replace(/\0S(\d+)\0/g, (_, idx) => strings[Number(idx)]);
  return out;
}

/** Puts the files named with @import in the place of the @import. */
export const joinStyles = (file) =>
  read(file).replace(/^@import '(.+?)';$/gm, (_, path) => joinStyles(join(dirname(file), path)));

/** Joins an explicit list of CSS files relative to src/css/. */
export const joinStyleList = (cssRoot, files) => files.map((file) => read(join(cssRoot, file))).join('\n');
