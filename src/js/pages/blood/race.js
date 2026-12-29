// One second of answers from both servers. The result is in the HTML; this file plays how it came about.
import { find, findAll } from '../../core/dom.js';
import { prefersCalm } from '../../core/media.js';

const SECOND = 1000; // the race takes as long as what it shows
const format = new Intl.NumberFormat('en-US');

export function startRace() {
  const race = find('[data-blood-race]');
  const tasks = findAll('[data-python]', race);
  const times = find('[data-race-times]', race);
  const lanes = ['python', 'blood'].map((name) => ({
    name,
    bar: find(`[data-race-bar="${name}"]`, race),
    number: find(`[data-race-number="${name}"]`, race),
  }));
  let chosen = tasks[0];
  let frame;

  /** `part` is how much of the second has passed, from 0 to 1. */
  function show(part) {
    const most = Number(chosen.dataset.blood);
    for (const { name, bar, number } of lanes) {
      const answers = Number(chosen.dataset[name]) * part;
      bar.style.setProperty('--share', answers / most);
      number.textContent = format.format(Math.round(answers));
    }
    race.classList.toggle('is-running', part < 1);
  }

  function run() {
    cancelAnimationFrame(frame);
    times.textContent = chosen.dataset.times;
    if (prefersCalm()) return show(1);
    const start = performance.now();
    const step = (now) => {
      const part = Math.min(1, Math.max(0, (now - start) / SECOND));
      show(part);
      if (part < 1) frame = requestAnimationFrame(step);
    };
    show(0);
    frame = requestAnimationFrame(step);
  }

  for (const task of tasks) {
    task.addEventListener('click', () => {
      chosen = task;
      for (const item of tasks) item.setAttribute('aria-pressed', item === task);
      run();
    });
  }
  find('[data-race-again]', race).addEventListener('click', run);

  // the first race starts when it can be seen
  const watcher = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      watcher.disconnect();
      run();
    },
    { threshold: 0.6 },
  );
  watcher.observe(find('.blood-race__lanes', race));
}
