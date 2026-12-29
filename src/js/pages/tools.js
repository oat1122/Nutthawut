// The rows of the tools I use most: opening one closes the others.
import { find, findAll } from '../core/dom.js';

const rows = findAll('.tool-usage__row', find('[data-tool-usage]'));

for (const row of rows) {
  find('button', row).addEventListener('click', () => {
    const wasOpen = row.classList.contains('is-open');
    for (const item of rows) {
      const isOpen = item === row && !wasOpen;
      item.classList.toggle('is-open', isOpen);
      find('button', item).setAttribute('aria-expanded', isOpen);
    }
  });
}
