// One yellow block travels along the parts of the system, once, when they come into view. At the end it belongs
// to the last part, so it stays there when the layout changes.
import { find } from '../../core/dom.js';
import { isPhone, prefersCalm } from '../../core/media.js';

export function startDataFlow() {
  const flow = find('[data-flow]');
  if (!flow || prefersCalm()) return;

  const run = async () => {
    const last = find('li:last-child', flow);
    const runner = find('.data-flow__runner', flow);
    const end = isPhone() ? `translateY(${last.offsetTop - 22}px)` : `translateX(${last.offsetLeft - 37}px)`;
    await runner.animate({ transform: ['none', end] }, { duration: 1700, easing: 'cubic-bezier(.6,0,.1,1)' })
      .finished;
    last.append(runner);
  };

  new IntersectionObserver(
    (entries, observer) => {
      if (!entries.at(-1).isIntersecting) return;
      observer.disconnect();
      run();
    },
    { threshold: 0.6 },
  ).observe(flow);
}
