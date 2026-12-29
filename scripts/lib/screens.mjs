// A redrawn screen is a normal page in src/screens/<project>/, so it can be opened and changed by itself.
// On the site it lives in a shadow root of 1280 by 800, where <html>, <body> and the size of the window do not
// exist. This file changes such a page into a piece of HTML that looks the same there.
import { joinLines } from '../../src/js/core/html.js';
import { read } from './files.mjs';
import { compact } from './styles.mjs';

const WIDTH = 1280;
const HEIGHT = 800;

const FRAME = `
:host { all: initial; display: block }
screen-root, screen-body { display: block }
screen-root { position: relative; width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden }
`;

const round = (value) => Number(value.toFixed(3));

function scopeSelector(selector) {
  return selector
    .replace(/:root/g, '[data-root]')
    .replace(
      /(^|[\s,>+~(])(html|body)(?=[\s,.:#[>+~)]|$)/g,
      (_, before, name) => `${before}screen-${name === 'html' ? 'root' : 'body'}`,
    );
}

export function scopeStyles(css) {
  const fontSize = Number(css.match(/html\s*\{[^}]*font-size:\s*([\d.]+)px/)?.[1] ?? 16);
  const isKeyframes = []; // for every open block
  return css
    .replace(/([^{}]*)([{}])/g, (_, before, brace) => {
      if (brace === '}') {
        isKeyframes.pop();
        return before + brace;
      }
      // before "{" there can be the last declaration of the block around it, then the selector
      const start = before.lastIndexOf(';') + 1;
      const selector = before.slice(start);
      const keep = selector.trim().startsWith('@') || isKeyframes.includes(true);
      isKeyframes.push(/@(-webkit-)?keyframes/.test(selector));
      return before.slice(0, start) + (keep ? selector : scopeSelector(selector)) + brace;
    })
    .replace(/(\d*\.?\d+)rem\b/g, (_, value) => `${round(value * fontSize)}px`)
    .replace(/(\d*\.?\d+)vw\b/g, (_, value) => `${round((value * WIDTH) / 100)}px`)
    .replace(/(\d*\.?\d+)vh\b/g, (_, value) => `${round((value * HEIGHT) / 100)}px`);
}

/** In <pre> every line break is part of the text. */
const joinLinesOutsidePre = (html) =>
  html
    .split(/(<pre[\s>][\s\S]*?<\/pre>)/)
    .map((part, index) => (index % 2 ? part : joinLines(part)))
    .join('');

/** `file` is the page without its ending: src/screens/crm/crm-1 */
export function buildScreen(file) {
  const page = read(`${file}.html`);
  const styles = compact(FRAME + scopeStyles(compact(read(`${file}.css`))));
  const fonts = page.match(/<link href="https:\/\/fonts\.googleapis\.com\/css2[^>]+>/g) ?? [];
  const theme = page.match(/<html[^>]*class="([^"]*)"/)?.[1] ?? '';
  const [, attributes, content] = page.match(/<body([^>]*)>([\s\S]*)<\/body>/);

  return `${fonts.join('\n')}
<style>${styles}</style>
<screen-root data-root class="${theme}" lang="th"><screen-body${attributes}>${joinLinesOutsidePre(content)}</screen-body></screen-root>
`;
}
