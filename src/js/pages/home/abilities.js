// The drawings of what I can do: one moves at a time, and the one under the pointer goes first.
import { find, markActive } from '../../core/dom.js';
import { prefersCalm } from '../../core/media.js';
import { isStill, restOutOfView } from './stillness.js';

const TIME_ON_DRAWING = 4200;
const TIME_AFTER_POINTER = 2500;

export function startAbilities() {
  const list = find('[data-abilities]');
  const abilities = [...list.children];
  if (prefersCalm()) {
    // CSS shows the finished drawings
    for (const ability of abilities) ability.classList.add('is-active');
    return;
  }

  const visible = new Set();
  let current = -1;
  let isHeld = false;
  let timer;

  const activate = (index) => {
    current = index;
    markActive(abilities, abilities[index]);
  };
  const waitThen = (delay) => {
    clearTimeout(timer);
    timer = setTimeout(next, delay);
  };
  const next = () => {
    if (!isHeld && !isStill() && !document.hidden && visible.size) {
      const inOrder = [...visible].sort((a, b) => a - b);
      activate(inOrder.find((index) => index > current) ?? inOrder[0]);
    }
    waitThen(TIME_ON_DRAWING);
  };

  const release = () => {
    isHeld = false;
    waitThen(TIME_AFTER_POINTER);
  };
  abilities.forEach((ability, index) => {
    const hold = () => {
      isHeld = true;
      if (!isStill()) activate(index);
    };
    ability.addEventListener('pointerenter', hold);
    ability.addEventListener('focusin', hold);
  });
  list.addEventListener('pointerleave', release);
  list.addEventListener('focusout', release);

  const observer = new IntersectionObserver(
    (entries) => {
      const wereNoneVisible = !visible.size;
      for (const { target, isIntersecting } of entries) {
        const index = abilities.indexOf(target.closest('.ability'));
        if (isIntersecting) visible.add(index);
        else visible.delete(index);
      }
      if (wereNoneVisible || !visible.has(current)) next();
    },
    { threshold: 0.55 },
  );
  const pictures = abilities.map((ability) => find('.ability__picture', ability));
  for (const picture of pictures) observer.observe(picture);
  restOutOfView(pictures);
}
