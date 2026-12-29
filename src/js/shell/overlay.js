// Things that open over the page: the search box, the picture viewer, and the project list on a phone.
// Only one is open at a time. On a phone the Back button closes it.
import { find, findAll } from '../core/dom.js';
import { isPhone, onLayoutChange } from '../core/media.js';

let current = null; // { element, onClose, opener }
let isInHistory = false;

const isDialog = (element) => element instanceof HTMLDialogElement;

/** Keeps the keyboard inside an element that is not a <dialog>. */
function setRestOfPageInert(element, isInert) {
  for (const other of findAll('body > *')) if (other !== element) other.inert = isInert;
}

/**
 * Opens a <dialog>, or any other element by adding the class `is-open` to it.
 * `lockScroll` stops the page behind it from moving; on a phone it always stops.
 */
export function openOverlay(element, { lockScroll = false, onClose } = {}) {
  if (current?.element === element) return;
  const opener = current?.opener ?? document.activeElement;
  if (current) hide();

  current = { element, onClose, opener };
  if (isDialog(element)) {
    element.showModal();
  } else {
    element.classList.add('is-open');
    setRestOfPageInert(element, true);
    find('button, a', element)?.focus({ preventScroll: true });
  }
  document.documentElement.classList.toggle('has-overlay', lockScroll || isPhone());

  if (!isInHistory && isPhone()) {
    history.pushState({ overlay: true }, '');
    isInHistory = true;
  }
}

function hide() {
  const { element, onClose } = current;
  current = null;
  if (isDialog(element)) {
    element.close();
  } else {
    element.classList.remove('is-open');
    setRestOfPageInert(element, false);
  }
  document.documentElement.classList.remove('has-overlay');
  onClose?.();
}

export function closeOverlay() {
  if (!current) return;
  const { opener } = current;
  hide();
  if (opener?.isConnected) opener.focus({ preventScroll: true });
  if (isInHistory) {
    isInHistory = false;
    history.back();
  }
}

/** Leaves the entry in the history that openOverlay() added, when the visitor comes back to it. */
function leaveOldEntry() {
  if (history.state?.overlay && !current) history.back();
}

export function startOverlays() {
  addEventListener('popstate', () => {
    if (!isInHistory) return;
    isInHistory = false;
    closeOverlay();
  });
  addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && current && !isDialog(current.element)) closeOverlay();
  });
  // The browser closes a dialog by itself when Escape is pressed.
  for (const dialog of findAll('dialog')) {
    dialog.addEventListener('close', () => {
      if (current?.element === dialog) closeOverlay();
    });
  }
  // The project list is only an overlay on a phone.
  onLayoutChange(() => {
    if (!isPhone() && current && !isDialog(current.element)) closeOverlay();
  });
  addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    if (current) hide();
    isInHistory = false;
    leaveOldEntry();
  });
  leaveOldEntry();
}
