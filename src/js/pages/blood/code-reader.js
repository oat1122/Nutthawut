// The files of the Blood server: choosing a file, going to the lines worth seeing, and copying.
import { copyText } from '../../core/clipboard.js';
import { find, findAll } from '../../core/dom.js';
import { isPhone, prefersCalm } from '../../core/media.js';
import { showMessage } from '../../core/message.js';

export function startCodeReader() {
  const reader = find('[data-blood-code]');
  const openers = findAll('[data-code-open]', reader);
  const files = findAll('[data-code-file]', reader);
  const behavior = () => (prefersCalm() ? 'instant' : 'smooth');

  for (const opener of openers) {
    opener.addEventListener('click', () => {
      for (const item of openers) item.setAttribute('aria-pressed', item === opener);
      for (const file of files) file.hidden = file.id !== opener.dataset.codeOpen;
      // on a phone the list is above the file
      if (isPhone()) find('.blood-code__files', reader).scrollIntoView({ block: 'start', behavior: behavior() });
    });
  }

  for (const file of files) {
    const text = find('pre', file);
    const lines = findAll('.code-line', text);
    const points = findAll('[data-from]', file);

    for (const point of points) {
      point.addEventListener('click', () => {
        const isChosen = point.getAttribute('aria-pressed') !== 'true';
        const from = Number(point.dataset.from);
        const to = Number(point.dataset.to);
        for (const item of points) item.setAttribute('aria-pressed', item === point && isChosen);
        text.classList.toggle('has-marks', isChosen);
        lines.forEach((line, index) =>
          line.classList.toggle('is-marked', isChosen && index + 1 >= from && index + 1 <= to),
        );
        if (!isChosen) return;
        text.scrollTo({ top: lines[from - 1].offsetTop - 40, left: 0, behavior: 'instant' });
        // on a phone the code may still be below the window
        if (isPhone()) text.scrollIntoView({ block: 'nearest', behavior: behavior() });
      });
    }

    find('[data-code-copy]', file).addEventListener('click', async ({ currentTarget }) => {
      const { done, failed } = currentTarget.dataset;
      showMessage((await copyText(text.textContent)) ? done : failed);
    });
  }
}
