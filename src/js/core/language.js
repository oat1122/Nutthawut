// Both languages are in the HTML. <html lang> decides which one CSS shows, and this file changes the rest:
// labels for screen readers, placeholders, the link to the CV and other attributes.
import { onAction } from './actions.js';
import { find, findAll } from './dom.js';
import { prefersCalm } from './media.js';
import { saved } from './storage.js';

/** Attributes that src/ui/text.js writes in both languages with translated(). */
export const TRANSLATED_ATTRIBUTES = [
  'alt',
  'href',
  'aria-label',
  'placeholder',
  'data-tip',
  'data-done',
  'data-failed',
  'data-found',
  'data-nothing',
  'data-everything',
];

const listeners = new Set();

export const currentLanguage = () => document.documentElement.lang;

/** `run` is called after every change of language. */
export const onLanguageChange = (run) => listeners.add(run);

function translateAttributes(language) {
  for (const attribute of TRANSLATED_ATTRIBUTES) {
    const translation = `data-${attribute.replace(/^data-/, '')}-${language}`;
    for (const element of findAll(`[${translation}]`)) {
      element.setAttribute(attribute, element.getAttribute(translation));
    }
  }
  for (const button of findAll('[data-action="set-language"]')) {
    button.setAttribute('aria-pressed', button.dataset.language === language);
  }
}

/** The new words come in line by line, from the top of the window down. */
function animateWords() {
  if (prefersCalm()) return;
  const lines = findAll(
    '.page :is(h1, h2, h3, p, li, dt, dd, th, td, label), .sidebar a, .sidebar__toggle, .phone-nav a',
  );
  // all places are read before anything moves, so that the browser works out the layout only once
  const places = lines.map((line) => line.getBoundingClientRect());
  for (const [index, line] of lines.entries()) {
    const { top, bottom, height } = places[index];
    if (!height || bottom < 0 || top > innerHeight) continue;
    line.animate(
      { opacity: [0, 1], transform: ['translateY(5px)', 'none'] },
      {
        duration: 240,
        delay: Math.max(0, top) * 0.22,
        easing: 'cubic-bezier(.2,.8,.2,1)',
        fill: 'backwards',
      },
    );
  }
}

function setLanguage(language) {
  if (language === currentLanguage()) return;
  document.documentElement.lang = language;
  translateAttributes(language);
  for (const run of listeners) run(language);
}

export function startLanguage() {
  if (currentLanguage() === 'en') translateAttributes('en');

  onAction('set-language', (button) => {
    const { language } = button.dataset;
    if (language === currentLanguage()) return;
    setLanguage(language);
    saved.set('language', language);
    animateWords();
    // On a phone the pressed button gives its place to the other one, which takes the focus.
    if (!button.offsetWidth) find('[data-action="set-language"][aria-pressed="false"]')?.focus();
  });

  // A page that comes back with the Back button may be older than the last choice.
  addEventListener('pageshow', (event) => {
    if (event.persisted) setLanguage(saved.get('language') === 'en' ? 'en' : 'th');
  });
}
