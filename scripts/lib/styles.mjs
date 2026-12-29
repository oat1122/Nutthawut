import { dirname, join } from 'node:path';
import { read } from './files.mjs';

/** Takes out comments and indentation. The names stay readable in the browser's tools. */
export const compact = (css) =>
  css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s+/gm, '')
    .replace(/\s*\n\s*/g, '\n')
    .trim();

/** Puts the files named with @import in the place of the @import. */
export const joinStyles = (file) =>
  read(file).replace(/^@import '(.+?)';$/gm, (_, path) => joinStyles(join(dirname(file), path)));
