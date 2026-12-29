// The heart: which way the blood runs, and the button that stops everything that moves. CSS does the moving.
import { find, findAll } from '../../core/dom.js';

export function startHeart() {
  const heart = find('[data-blood-heart]');
  const buttons = findAll('[data-blood-path]', heart);

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const path = button.dataset.bloodPath;
      heart.dataset.path = path;
      for (const item of buttons) item.setAttribute('aria-pressed', item === button);
      for (const steps of findAll('[data-blood-steps]', heart)) steps.hidden = steps.dataset.bloodSteps !== path;
      // the heart and the steps start together again
      for (const animation of heart.getAnimations({ subtree: true })) animation.currentTime = 0;
    });
  }

  find('[data-blood-pause]', heart).addEventListener('click', ({ currentTarget }) => {
    const isStill = document.documentElement.classList.toggle('has-still-blood');
    currentTarget.setAttribute('aria-pressed', isStill);
  });
}
