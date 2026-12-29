// Search over every page and project. The results are in the HTML as a list of links; typing sorts and hides them.
import { onAction } from '../core/actions.js';
import { find, findAll } from '../core/dom.js';
import { onLanguageChange } from '../core/language.js';
import { closeOverlay, openOverlay } from './overlay.js';

const NOT_FOUND = 9;
const SHORT_LATIN_WORD = /^[a-z0-9#+]{1,3}$/;

let index = [];
let hasWholeIndex = false;
let isLoading = false;

/** Short words such as Go or AI count only as whole words, or in a name also as the beginning of one. */
function contains(text, word, { atStart = false } = {}) {
  const lower = text.toLowerCase();
  if (!SHORT_LATIN_WORD.test(word)) return lower.includes(word);
  const words = ` ${lower.replace(/[^a-z0-9#+]+/g, ' ')} `;
  return words.includes(` ${word}${atStart ? '' : ' '}`);
}

/** A match in the name is best, then in the tools, then in the summary, then in the text. */
function rank(entry, word) {
  if (contains(entry.name, word, { atStart: true })) return 0;
  if (contains(entry.tools, word)) return 1;
  if (contains(entry.summary, word)) return 2;
  if (contains(entry.text, word)) return 3;
  return NOT_FOUND;
}

/** Ids of the pages in which every word was found, best first. */
function search(query) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return null;
  return index
    .map((entry, order) => ({
      id: entry.id,
      order,
      rank: Math.max(...words.map((word) => rank(entry, word))),
    }))
    .filter((match) => match.rank < NOT_FOUND)
    .sort((a, b) => a.rank - b.rank || a.order - b.order)
    .map((match) => match.id);
}

export function startSearch() {
  const dialog = find('#search');
  const input = find('[data-search-input]');
  const count = find('[data-search-count]');
  const list = find('[data-search-results]');
  const results = findAll('[data-result]', list);
  let shown = results;

  // Until search.json has arrived, only the words in the list itself are searched.
  index = results.map((item) => ({
    id: item.dataset.result,
    name: item.textContent,
    tools: '',
    summary: '',
    text: '',
  }));

  /** The keyboard stays in the box; aria-activedescendant tells a screen reader which result is chosen. */
  const choose = (result) => {
    for (const item of results) {
      item.classList.toggle('is-active', item === result);
      find('a', item).setAttribute('aria-selected', item === result);
    }
    input.setAttribute('aria-expanded', Boolean(result));
    input.setAttribute('aria-activedescendant', result ? find('a', result).id : '');
    result?.scrollIntoView({ block: 'nearest' });
  };

  const tellCount = () => {
    const { found, nothing, everything } = count.dataset;
    if (!input.value.trim()) count.textContent = everything;
    else count.textContent = shown.length ? found.replace('#', shown.length) : nothing;
  };

  const update = () => {
    const ids = search(input.value);
    shown = ids ? ids.map((id) => results.find((item) => item.dataset.result === id)) : results;
    for (const item of results) item.hidden = !shown.includes(item);
    list.append(...shown);
    tellCount();
    choose(shown[0]);
  };

  const loadIndex = async () => {
    if (hasWholeIndex || isLoading) return;
    isLoading = true;
    try {
      const response = await fetch(new URL('../../search.json', import.meta.url));
      if (response.ok) {
        index = await response.json();
        hasWholeIndex = true;
      }
    } catch {
      // offline: the names can still be found, and the next opening tries again
    }
    isLoading = false;
    if (input.value) update();
  };

  const open = () => {
    loadIndex();
    input.value = '';
    update();
    openOverlay(dialog);
    list.scrollTop = 0; // the browser remembers where it was
    input.focus({ preventScroll: true });
  };

  onAction('open-search', open);
  onAction('close-search', closeOverlay);
  onLanguageChange(tellCount);
  input.addEventListener('input', update);

  // A press beside the box closes it, but not the end of a drag that began in the box.
  let isPressedBeside = false;
  dialog.addEventListener('pointerdown', (event) => {
    isPressedBeside = event.target === dialog;
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog && isPressedBeside) closeOverlay();
  });

  input.addEventListener('keydown', (event) => {
    if (event.isComposing) return;
    const active = shown.findIndex((item) => item.classList.contains('is-active'));
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      choose(shown.at((active + step) % shown.length));
    } else if (event.key === 'Enter' && shown[active]) {
      find('a', shown[active]).click();
    }
  });

  addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      open();
    }
  });
}
