// The factory: one floor works at a time, and the lift takes the order down to the next.
// Pressing a floor stops the round there. The button above stops everything that moves on the page, or starts it.
import { find, findAll, markActive } from '../../core/dom.js';
import { prefersCalm } from '../../core/media.js';
import { restOutOfView, setStill } from './stillness.js';

const TIME_ON_FLOOR = 4200;

export function startFactory() {
  const factory = find('[data-factory]');
  const building = find('[data-floor]', factory);
  const floors = findAll('.factory__floor', building);
  let current = 0;
  let isPaused = prefersCalm();
  let isVisible = false;
  let timer;

  const goTo = (floor) => {
    current = floor;
    building.dataset.floor = floor;
    markActive(floors, floors[floor]);
  };
  const goToNext = () => goTo((current + 1) % floors.length);

  const wait = () => {
    clearTimeout(timer);
    factory.classList.toggle('is-paused', isPaused);
    if (isPaused || !isVisible) return;
    timer = setTimeout(() => {
      if (!document.hidden) goToNext();
      wait();
    }, TIME_ON_FLOOR);
  };

  floors.forEach((button, floor) =>
    button.addEventListener('click', () => {
      isPaused = true;
      goTo(floor);
      wait();
    }),
  );
  find('[data-factory-pause]', factory).addEventListener('click', () => {
    isPaused = !isPaused;
    setStill(isPaused);
    if (!isPaused) goToNext();
    wait();
  });

  new IntersectionObserver(
    (entries) => {
      isVisible = entries.at(-1).isIntersecting;
      wait();
    },
    { threshold: 0.25 },
  ).observe(building);
  restOutOfView([building]);
}
