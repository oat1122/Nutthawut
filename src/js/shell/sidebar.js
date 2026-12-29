// The project list: its groups fold, a computer can hide it, and a phone opens it over the page.
import { onAction } from '../core/actions.js';
import { find, findAll } from '../core/dom.js';
import { session } from '../core/storage.js';
import { closeOverlay, openOverlay } from './overlay.js';

const root = document.documentElement;

function setGroupOpen(toggle, isOpen) {
  toggle.classList.toggle('is-open', isOpen);
  toggle.setAttribute('aria-expanded', isOpen);
  toggle.nextElementSibling.classList.toggle('is-open', isOpen);
}

function restoreGroups() {
  const closed = session.get('closed-groups') ?? [];
  for (const toggle of findAll('[data-group]')) setGroupOpen(toggle, !closed.includes(toggle.dataset.group));
}

export function startSidebar() {
  restoreGroups();

  onAction('toggle-group', (toggle) => {
    setGroupOpen(toggle, !toggle.classList.contains('is-open'));
    const closed = findAll('[data-group]:not(.is-open)').map((group) => group.dataset.group);
    session.set('closed-groups', closed);
  });

  onAction('toggle-sidebar', () => {
    root.dataset.sidebar = root.dataset.sidebar === 'hidden' ? 'shown' : 'hidden';
    session.set('sidebar', root.dataset.sidebar);
  });

  onAction('open-sidebar', () => openOverlay(find('#sidebar')));
  onAction('close-sidebar', closeOverlay);

  addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    restoreGroups();
    root.dataset.sidebar = session.get('sidebar') ?? root.dataset.sidebar;
  });
}
