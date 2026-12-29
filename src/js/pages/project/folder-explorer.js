// The folders of a project. All rows are in the HTML; this file opens and closes them, and shows the
// description of the chosen one: in the panel on a computer, below the row on a phone.
import { find, findAll } from '../../core/dom.js';
import { isPhone, prefersCalm } from '../../core/media.js';

export function startFolderExplorer() {
  const explorer = find('[data-folder-explorer]');
  const rows = findAll('.folder-row', explorer);
  const [root] = rows;
  const rowAt = new Map(rows.map((row) => [row.dataset.path, row]));
  const pathBar = find('[data-folder-path]', explorer);
  const panel = find('[data-folder-detail]', explorer);
  const rootName = pathBar.textContent;
  const rootDescription = [...panel.childNodes];

  const open = new Set(
    rows.filter((row) => row.getAttribute('aria-expanded') === 'true').map((row) => row.dataset.path),
  );
  let chosen = root;

  // Paths are "folder/folder/file", but the name of a folder can have a "/" too, so the row above is looked up.
  const parentOf = new Map();
  for (const { dataset } of rows) {
    let path = dataset.path;
    do path = path.slice(0, Math.max(0, path.lastIndexOf('/')));
    while (path && !rowAt.has(path));
    parentOf.set(dataset.path, path);
  }

  const canOpen = (row) => row.hasAttribute('aria-expanded');
  const isVisible = (row) => {
    for (let path = parentOf.get(row.dataset.path); path; path = parentOf.get(path)) {
      if (!open.has(path)) return false;
    }
    return true;
  };

  /** `opened` is the path of a folder that was opened just now; its rows come in from above. */
  const render = (opened = null) => {
    const partners = new Set(chosen.dataset.worksWith?.split('\n'));
    for (const row of rows) {
      const { path } = row.dataset;
      const isChosen = row === chosen;
      row.hidden = !isVisible(row);
      row.classList.toggle('is-active', isChosen);
      row.classList.toggle('is-paired', partners.has(path));
      row.classList.toggle('is-appearing', opened !== null && path.startsWith(`${opened}/`));
      row.setAttribute('aria-pressed', isChosen);
      if (canOpen(row)) row.setAttribute('aria-expanded', open.has(path));
      if (row === root) continue;

      const description = row.nextElementSibling;
      description.hidden = !isChosen;
      find('[data-guide-inside]', description).classList.toggle('guide--line', open.has(path));
    }
  };

  const showDescription = () => {
    pathBar.textContent = [rootName, ...chosen.dataset.path.split('/').filter(Boolean)].join(' / ');

    if (chosen === root) {
      panel.replaceChildren(...rootDescription);
    } else {
      const description = find('[data-description]', chosen.nextElementSibling);
      panel.replaceChildren(...description.cloneNode(true).childNodes);
    }
    if (prefersCalm()) return;
    panel.animate(
      { opacity: [0, 1], transform: ['translateX(-10px)', 'none'] },
      { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' },
    );
  };

  /** Choosing a folder opens it, and choosing it again closes it. */
  const choose = (row) => {
    const { path } = row.dataset;
    const wasChosen = row === chosen;
    let opened = null;
    chosen = row;
    if (canOpen(row)) {
      if (!open.has(path)) {
        open.add(path);
        opened = path;
      } else if (wasChosen) {
        open.delete(path);
      }
    }
    render(opened);
    if (!wasChosen) showDescription();
  };

  /** Goes to a folder that is named in a description, and opens every folder on the way. */
  const jumpTo = (path) => {
    chosen = rowAt.get(path);
    for (let step = path; step; step = parentOf.get(step)) if (canOpen(rowAt.get(step))) open.add(step);
    render();
    showDescription();
    // The pressed button is gone now, so the row takes the focus.
    chosen.focus({ preventScroll: true });
    // on a phone the description opens under the row, so the row goes to the top
    chosen.scrollIntoView({
      block: isPhone() ? 'start' : 'nearest',
      behavior: prefersCalm() ? 'instant' : 'smooth',
    });
  };

  explorer.addEventListener('click', ({ target }) => {
    const row = target.closest('.folder-row');
    const jump = target.closest('[data-jump]');
    if (row) choose(row);
    else if (jump) jumpTo(jump.dataset.jump);
  });

  find('[data-open-all]', explorer).addEventListener('click', () => {
    for (const row of rows) if (canOpen(row)) open.add(row.dataset.path);
    render();
  });
  find('[data-close-all]', explorer).addEventListener('click', () => {
    open.clear();
    const wasRoot = chosen === root;
    chosen = root;
    render();
    if (!wasRoot) showDescription();
  });

  // Arrow keys as in any folder tree: up and down move, right opens, left closes.
  find('.folder-explorer__rows', explorer).addEventListener('keydown', (event) => {
    const row = event.target.closest('.folder-row');
    if (!row) return;
    const visible = rows.filter((item) => !item.hidden);
    const at = visible.indexOf(row);
    const isOpen = open.has(row.dataset.path);
    if (event.key === 'ArrowDown') {
      visible[at + 1]?.focus();
    } else if (event.key === 'ArrowUp') {
      visible[at - 1]?.focus();
    } else if (event.key === 'ArrowRight' && canOpen(row) && !isOpen) {
      choose(row);
    } else if (event.key === 'ArrowLeft' && isOpen) {
      chosen = row;
      open.delete(row.dataset.path);
      render();
      showDescription();
    } else {
      return;
    }
    event.preventDefault();
  });
}
