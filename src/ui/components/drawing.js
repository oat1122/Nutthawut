// Drawings are written into the page, not linked, because CSS colours and moves their parts.
import { readFileSync } from 'node:fs';
import { joinLines } from '../../js/core/html.js';

const folder = new URL('../../images/drawings/', import.meta.url);

export const drawing = (name) => joinLines(readFileSync(new URL(`${name}.svg`, folder), 'utf8'));
