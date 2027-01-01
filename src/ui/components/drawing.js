// Drawings are written into the page, not linked, because CSS colours and moves their parts.
// Compacted only at build time; source SVGs in src/images/drawings/ stay one tag per line.
import { readFileSync } from 'node:fs';

const folder = new URL('../../images/drawings/', import.meta.url);

function compactSvg(svg) {
  return svg
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\r?\n\s*/g, ' ')
    .replace(/>\s+</g, '><')
    .replace(/\s{2,}/g, ' ')
    .replace(/(\d+\.\d*?[1-9])0+\b/g, '$1')
    .replace(/(\d+)\.0+\b/g, '$1')
    .replace(/\s*\/>/g, '/>')
    .trim();
}

export const drawing = (name) => compactSvg(readFileSync(new URL(`${name}.svg`, folder), 'utf8'));
