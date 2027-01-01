// Mounts the 1:1 UI skeleton loader ONLY when ?skeleton=1 is requested.
// On normal visits, SSR HTML paints immediately with zero skeleton DOM or LCP delay.
import { find } from '../core/dom.js';

export function startSkeleton() {
  const root = document.documentElement;
  const isPinned = new URLSearchParams(location.search).get('skeleton') === '1';

  addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    if (root.dataset.skeleton === 'loading' && !isPinned) root.dataset.skeleton = 'ready';
  });

  if (!isPinned) {
    delete root.dataset.skeleton;
    return;
  }

  const template = find('[data-page-skeleton]');
  if (!template) return;

  const cssUrl = template.dataset.skeletonCss;
  if (cssUrl && !find(`link[href="${cssUrl}"]`)) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = cssUrl;
    document.head.append(link);
  }

  if (!find('.page-skeleton')) {
    const content = find('[data-page-content]');
    content?.before(template.content.cloneNode(true));
  }
  root.dataset.skeleton = 'loading';
}
