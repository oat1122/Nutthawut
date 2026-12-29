import { findAll } from './dom.js';

const SHOWN_FOR = 2600;
let timer;

/** A short message in the status bar, or above the dock on a phone. */
export function showMessage(message) {
  const say = (value) => {
    for (const place of findAll('[data-message]')) place.textContent = value;
  };
  clearTimeout(timer);
  say(message);
  timer = setTimeout(say, SHOWN_FOR, '');
}
