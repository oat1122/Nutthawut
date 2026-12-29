// My strengths: choosing one shows the screen that proves it. On a phone all of them are open,
// and the picture above follows the one that is being read.
import { copyOf, find, findAll, markActive } from '../../core/dom.js';
import { isPhone, prefersCalm } from '../../core/media.js';
import { openViewer } from '../../shell/viewer.js';
import { Stage, readPoint } from '../../stage/stage.js';

export function startStrengths() {
  const section = find('[data-strengths]');
  const stageElement = find('.stage', section);
  const items = findAll('.strengths__list > li', section);
  const stage = new Stage(stageElement);
  let current = items[0];

  const show = (item) => {
    if (item === current) return;
    current = item;
    markActive(items, item);
    find('[data-stage-title-here]', section).replaceChildren(...copyOf(find('[data-stage-title]', item)));
    stage.show(readPoint(item));
  };

  // The live screen and the other pictures are only fetched when the visitor comes near.
  new IntersectionObserver(
    (entries, observer) => {
      if (!entries.at(-1).isIntersecting) return;
      observer.disconnect();
      stage.introduce(readPoint(current), 900);
      setTimeout(() => stage.loadAll(), 1600);
    },
    { rootMargin: '100% 0px' },
  ).observe(section);

  /** On a phone held upright the picture stays at the top while the list goes by below it. */
  const isPictureHeld = () => isPhone() && getComputedStyle(stageElement).position === 'sticky';

  // There, pressing an item brings it below the picture. Meanwhile the scrolling does not choose.
  let ignoreScrollUntil = 0;
  for (const item of items) {
    find('button', item).addEventListener('click', () => {
      show(item);
      stage.bringIntoView();
      if (!isPictureHeld()) return;
      ignoreScrollUntil = performance.now() + 900;
      const menuHeight = parseFloat(getComputedStyle(stageElement).top); // it sticks below the menu
      const top = item.getBoundingClientRect().top - stageElement.offsetHeight - menuHeight;
      scrollBy({ top, behavior: prefersCalm() ? 'instant' : 'smooth' });
    });
  }

  const followReading = () => {
    if (performance.now() < ignoreScrollUntil) return;
    const line = stageElement.getBoundingClientRect().bottom + 48;
    show(items.find((item) => item.getBoundingClientRect().bottom > line) ?? items.at(-1));
  };
  let frame = 0;
  addEventListener(
    'scroll',
    () => {
      if (frame || !isPictureHeld()) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        followReading();
      });
    },
    { passive: true },
  );

  find('[data-enlarge]', section).addEventListener('click', () => {
    const { screen, scene } = readPoint(current);
    openViewer({
      picture: find(`img[data-screen="${screen}"]`, stageElement),
      scene,
      title: copyOf(find('[data-screen-title]', current)),
    });
  });
}
