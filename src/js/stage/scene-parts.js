// Small parts that several scenes use. Nothing here needs the page: npm test loads the scenes without a browser.
import { html } from '../core/html.js';

// ---- text and numbers ----

/** The letters of a text, each with the marks above and below it. */
export function letters(text) {
  if (!Intl.Segmenter) return [...text];
  return [...new Intl.Segmenter('th', { granularity: 'grapheme' }).segment(text)].map(
    ({ segment }) => segment,
  );
}

/** 1,235 */
export const whole = (number) => Math.round(number).toLocaleString('en-US');

/** 1,234.50 */
export const money = (number) =>
  number.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** ฿1,234.50 */
export const baht = (number) => `฿${money(number)}`;

// ---- icons ----

/** An icon drawn with lines, 24 by 24. `drawing` is the `d` of one path, or the elements inside the <svg>. */
export const strokeIcon = (drawing, { size = 16, width = 2, style } = {}) => html`
  <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${style ? ` style="${style}"` : ''}>
    ${drawing.startsWith('<') ? drawing : `<path d="${drawing}" />`}
  </svg>
`;

// ---- movement, from 0 to 1 ----

export const clamp = (value) => Math.min(1, Math.max(0, value));
export const smooth = (t) => t * t * (3 - 2 * t);
export const smoother = (t) => t * t * t * (t * (t * 6 - 15) + 10);

const POINTER_CURVE = [0.45, 0.05, 0.2, 1];
export const POINTER_EASE = `cubic-bezier(${POINTER_CURVE})`;

/** How far the pointer has come at a moment of its way, so that what it drags stays under it. */
export function pointerCurve(time) {
  const [x1, y1, x2, y2] = POINTER_CURVE;
  const bezier = (t, a, b) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * b + t ** 3;
  let low = 0;
  let high = 1;
  for (let step = 0; step < 22; step++) {
    const middle = (low + high) / 2;
    if (bezier(middle, x1, x2) < time) low = middle;
    else high = middle;
  }
  return bezier(low, y1, y2);
}
