// Listed pages live at separate URLs: Thai at "/" and English at "/en/".
// On those pages, clicking the language switch saves preference and preserves query/hash while navigating.
// On 404.html (data-dynamic-lang="true"), both languages stay in the DOM and switch in place.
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
  'data-page-title',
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
  if (document.documentElement.dataset.pageTitle) document.title = document.documentElement.dataset.pageTitle;
}

/** On 404.html reached under /en/, rewrite its site links to stay inside /en/. */
function keepNotFoundInEnglish() {
  if (!location.pathname.includes('/en/')) return;
  for (const link of findAll('a[href]')) {
    const raw = link.getAttribute('href');
    if (!raw || /^(?:https?:|mailto:|#)/.test(raw)) continue;
    if (/\/(?:en|assets|images|cv)\//.test(raw) || /llms(?:-full)?\.txt$/.test(raw)) continue;
    const url = new URL(raw, location.href);
    if (url.origin !== location.origin) continue;
    const rootPath = new URL('/Nutthawut/', location.origin).pathname;
    if (url.pathname.startsWith(rootPath) && !url.pathname.startsWith(`${rootPath}en/`)) {
      link.setAttribute('href', `${rootPath}en/${url.pathname.slice(rootPath.length)}`);
    }
  }
}

/** The new words come in line by line, from the top of the window down. */
function animateWords() {
  if (prefersCalm()) return;
  const lines = findAll(
    '.page :is(h1, h2, h3, p, li, dt, dd, th, td, label), .sidebar a, .sidebar__toggle, .phone-nav a',
  );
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
  const isDynamic = document.documentElement.dataset.dynamicLang === 'true';

  for (const link of findAll('[data-language-link]')) {
    link.addEventListener('click', (event) => {
      saved.set('language', link.dataset.languageLink);
      if (location.search || location.hash) {
        event.preventDefault();
        location.href = `${link.getAttribute('href')}${location.search}${location.hash}`;
      }
    });
  }

  if (!isDynamic) return;

  if (currentLanguage() === 'en') {
    translateAttributes('en');
    keepNotFoundInEnglish();
  }

  onAction('set-language', (button) => {
    const { language } = button.dataset;
    if (language === currentLanguage()) return;
    setLanguage(language);
    saved.set('language', language);
    animateWords();
    if (!button.offsetWidth) find('[data-action="set-language"][aria-pressed="false"]')?.focus();
  });

  addEventListener('pageshow', (event) => {
    if (event.persisted) setLanguage(saved.get('language') === 'en' ? 'en' : 'th');
  });
}
