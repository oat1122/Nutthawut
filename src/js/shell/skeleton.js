// Controls the 1:1 UI skeleton loader: keeps it visible until fonts and key images settle,
// then fades smoothly into the real page content. Append ?skeleton=1 to pin it for inspection.
import { find, findAll } from '../core/dom.js';

const MIN_SHOW_MS = 260;
const FONT_TIMEOUT_MS = 400;
const IMAGE_TIMEOUT_MS = 650;
const MAX_WAIT_MS = 950;
const REVEAL_MS = 240;

const waitTimeout = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const waitFonts = () =>
  document.fonts?.ready ? Promise.race([document.fonts.ready, waitTimeout(FONT_TIMEOUT_MS)]) : Promise.resolve();

function waitImages() {
  const container = find('[data-page-content]');
  if (!container) return Promise.resolve();

  const images = findAll('img:not([loading="lazy"])', container).filter(
    (img) => Boolean(img.getAttribute('src')) && img.getAttribute('aria-hidden') !== 'true' && !img.complete,
  );
  if (!images.length) return Promise.resolve();

  const pending = images.map(
    (img) =>
      new Promise((resolve) => {
        img.addEventListener('load', resolve, { once: true });
        img.addEventListener('error', resolve, { once: true });
      }),
  );
  return Promise.race([Promise.all(pending), waitTimeout(IMAGE_TIMEOUT_MS)]);
}

function clearFailsafe() {
  if (window.__skeletonFailsafe) {
    clearTimeout(window.__skeletonFailsafe);
    delete window.__skeletonFailsafe;
  }
}

export function startSkeleton() {
  const root = document.documentElement;
  const isPinned = new URLSearchParams(location.search).get('skeleton') === '1';

  if (isPinned) {
    clearFailsafe();
    root.dataset.skeleton = 'loading';
    return;
  }

  addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    clearFailsafe();
    root.dataset.skeleton = 'ready';
  });

  if (root.dataset.skeleton !== 'loading') return;

  const elapsed = performance.now() - (window.__skeletonStart ?? performance.now());
  const minDelay = Math.max(0, MIN_SHOW_MS - elapsed);
  const maxWait = Math.max(0, MAX_WAIT_MS - elapsed);

  Promise.race([Promise.all([waitFonts(), waitImages(), waitTimeout(minDelay)]), waitTimeout(maxWait)]).then(
    () => {
      clearFailsafe();
      if (root.dataset.skeleton !== 'loading') return;
      root.dataset.skeleton = 'revealing';
      setTimeout(() => {
        if (root.dataset.skeleton === 'revealing') root.dataset.skeleton = 'ready';
      }, REVEAL_MS);
    },
  );
}
