// The heart. Its letters stay where they are, and the light that falls on them moves: every frame reads the model
// (images/drawings/blood-heart.svg) a little larger or smaller, and paints one colour behind each letter's cell.
import { find } from '../../core/dom.js';
import { prefersCalm } from '../../core/media.js';

const WIDTH = 600; // the size of the model, and the size that the letters are measured in
const HEIGHT = 640;
const CELL = { width: 5, height: 8 };
const COLUMNS = WIDTH / CELL.width;
const ROWS = HEIGHT / CELL.height;
const DETAIL = 3; // points of the model for each cell, across and down
const TINT = 0.2; // how much of a cell's colour is behind its letter
const CENTRE = { x: 0.54, y: 0.62 };
const START = { x: 0.3, y: 0.42 }; // the beat begins in the right atrium
const BEAT = 1900; // milliseconds
const FRAME = 1000 / 30;

// the colours from shade to light
const COLOURS = {
  light: [[58, 0, 14], [140, 8, 32], [205, 28, 54], [236, 110, 122]],
  dark: [[92, 14, 30], [172, 24, 48], [238, 74, 92], [255, 206, 204]],
};

/** How far the heart has drawn together at `part` of a beat: one strong squeeze, then a small one. */
const squeeze = (part) => Math.exp(-(((part - 0.16) / 0.07) ** 2)) + 0.45 * Math.exp(-(((part - 0.38) / 0.08) ** 2));

function makeCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

/** Red channel and coverage of the model, as one list of numbers from a small picture of it. */
async function readModel(svg) {
  const picture = new Image();
  picture.src = `data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
  await picture.decode();
  const canvas = makeCanvas(COLUMNS * DETAIL, ROWS * DETAIL);
  const context = canvas.getContext('2d');
  context.drawImage(picture, 0, 0, canvas.width, canvas.height);
  return context.getImageData(0, 0, canvas.width, canvas.height);
}

/** Every cell has one letter of the code, in reading order. */
function drawLetters(size, code) {
  const letters = code.replace(/\s+/g, '');
  const canvas = makeCanvas(size.width, size.height);
  const context = canvas.getContext('2d');
  context.scale(size.width / WIDTH, size.height / HEIGHT);
  context.font = `600 9px ${getComputedStyle(document.documentElement).getPropertyValue('--font-mono')}`;
  context.textBaseline = 'middle';
  // a line at a time, squeezed to the width of its cells: thousands of single letters do not all get drawn
  const text = letters.repeat(Math.ceil((ROWS * COLUMNS) / letters.length));
  for (let row = 0; row < ROWS; row += 1) {
    context.fillText(text.slice(row * COLUMNS, (row + 1) * COLUMNS), 0, (row + 0.5) * CELL.height, WIDTH);
  }
  return canvas;
}

export async function startHeart() {
  const heart = find('[data-blood-heart]');
  const canvas = find('canvas', heart);
  const context = canvas.getContext('2d');
  const code = find('.blood-code__text').textContent;
  const model = await readModel(find('svg', heart));
  await document.fonts.ready;

  const cells = makeCanvas(COLUMNS, ROWS);
  const cellContext = cells.getContext('2d');
  const colours = cellContext.createImageData(COLUMNS, ROWS);
  let letters;
  let isStill = false;
  let isSeen = false;
  let part = 0; // of the beat
  let last = 0;
  let frame;

  function paint() {
    const ramp = COLOURS[document.documentElement.dataset.theme] ?? COLOURS.light;
    const scale = 1 - 0.05 * squeeze(part);
    for (let row = 0; row < ROWS; row += 1) {
      for (let column = 0; column < COLUMNS; column += 1) {
        const x = (column + 0.5) / COLUMNS;
        const y = (row + 0.5) / ROWS;
        const fromX = Math.floor((CENTRE.x + (x - CENTRE.x) / scale) * model.width);
        const fromY = Math.floor((CENTRE.y + (y - CENTRE.y) / scale) * model.height);
        const isInside = fromX >= 0 && fromY >= 0 && fromX < model.width && fromY < model.height;
        const from = (fromY * model.width + fromX) * 4;
        // the wave of light that runs out from where the beat begins
        const wave = Math.exp(-(((Math.hypot(x - START.x, y - START.y) - part * 1.5 + 0.1) / 0.07) ** 2));
        const light = isInside ? Math.min(1, model.data[from] / 255 + 0.3 * wave * (1 - part)) * 2.999 : 0;
        const step = Math.floor(light);
        const to = (row * COLUMNS + column) * 4;
        for (let channel = 0; channel < 3; channel += 1) {
          colours.data[to + channel] = ramp[step][channel] + (ramp[step + 1][channel] - ramp[step][channel]) * (light - step);
        }
        colours.data[to + 3] = isInside ? model.data[from + 3] : 0;
      }
    }
    cellContext.putImageData(colours, 0, 0);
    context.globalCompositeOperation = 'copy';
    context.imageSmoothingEnabled = false;
    context.drawImage(cells, 0, 0, canvas.width, canvas.height);
    context.globalCompositeOperation = 'destination-in';
    context.drawImage(letters, 0, 0);
    context.globalCompositeOperation = 'destination-over';
    context.globalAlpha = TINT;
    context.drawImage(cells, 0, 0, canvas.width, canvas.height);
    context.globalAlpha = 1;
  }

  function play(now) {
    frame = requestAnimationFrame(play);
    const passed = now - last;
    if (passed < FRAME - 2) return;
    last = now;
    part = (part + Math.min(passed, 100) / BEAT) % 1;
    paint();
  }

  function update() {
    cancelAnimationFrame(frame);
    if (isSeen && !isStill && !prefersCalm()) frame = requestAnimationFrame(play);
  }

  new ResizeObserver(() => {
    const sharpness = Math.min(devicePixelRatio, 2);
    const width = Math.round(canvas.clientWidth * sharpness);
    if (!width || (letters && width === canvas.width)) return;
    canvas.width = width;
    canvas.height = Math.round((width * HEIGHT) / WIDTH);
    letters = drawLetters(canvas, code);
    paint();
  }).observe(canvas);

  new IntersectionObserver(([entry]) => {
    isSeen = entry.isIntersecting;
    update();
  }).observe(canvas);

  new MutationObserver(() => letters && paint()).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', update);

  find('[data-blood-pause]', heart).addEventListener('click', ({ currentTarget }) => {
    isStill = !isStill;
    currentTarget.setAttribute('aria-pressed', isStill);
    update();
  });
}
