// Light and dark. The new colours open like a circle from the button that was pressed.
import { onAction } from '../core/actions.js';
import { prefersCalm } from '../core/media.js';
import { saved } from '../core/storage.js';

const root = document.documentElement;

async function sweepFrom(button, change) {
  if (!document.startViewTransition || prefersCalm()) return change();

  const { left, top, width, height } = button.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  root.classList.add('is-changing-theme');
  try {
    const transition = document.startViewTransition(change);
    await transition.ready;
    root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 520, easing: 'cubic-bezier(.6,0,.1,1)', pseudoElement: '::view-transition-new(root)' },
    );
    await transition.finished;
  } catch {
    // the browser skipped the animation; the colours have changed all the same
  } finally {
    root.classList.remove('is-changing-theme');
  }
}

export function startTheme() {
  onAction('switch-theme', (button) => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    saved.set('theme', theme);
    sweepFrom(button, () => {
      root.dataset.theme = theme;
    });
  });

  addEventListener('pageshow', (event) => {
    if (event.persisted) root.dataset.theme = saved.get('theme') === 'dark' ? 'dark' : 'light';
  });
}
