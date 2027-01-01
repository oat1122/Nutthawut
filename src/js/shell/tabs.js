// The pages opened in this browser tab, as tabs above the page. Home is always the first and stays open.
import { onAction } from '../core/actions.js';
import { find, findAll } from '../core/dom.js';
import { session } from '../core/storage.js';

const HOME = 'home';
const here = document.body.dataset.page;

const pageLink = (id) => find(`[data-page-link="${CSS.escape(id)}"]`);

/** A narrow window has room for fewer tabs. */
const mostTabs = () => Math.max(3, Math.min(7, Math.floor((innerWidth - 300) / 178)));

/** Adds the page to the list of the browser tab, and drops the oldest ones that do not fit. */
function rememberPage() {
  const stored = session.get('tabs');
  const before = (Array.isArray(stored) ? stored : []).filter((id) => id !== HOME && pageLink(id));
  const pages = [HOME, ...before];
  const isNew = !pages.includes(here) && Boolean(pageLink(here));
  if (isNew) pages.push(here);
  while (pages.length > mostTabs()) pages.splice(pages[1] === here ? 2 : 1, 1);
  session.set('tabs', pages);
  return { pages, isNew };
}

function createTab(id, { isNew }) {
  const isCurrent = id === here;
  const tab = document.createElement('div');
  tab.className = 'tabs__item';
  tab.classList.toggle('is-active', isCurrent);
  tab.classList.toggle('is-new', isCurrent && isNew);
  tab.dataset.tab = id;

  // The menu already has a link to every page, with its icon and its name.
  const link = pageLink(id).cloneNode(true);
  link.removeAttribute('data-page-link');
  link.removeAttribute('aria-current');
  if (isCurrent) link.setAttribute('aria-current', 'page');
  tab.append(link);

  if (id !== HOME) {
    const close = find('[data-tab-close]').content.firstElementChild.cloneNode(true);
    const name = link.textContent.trim();
    if (close.hasAttribute('data-aria-label-th')) {
      for (const language of ['th', 'en']) {
        const attribute = `data-aria-label-${language}`;
        const pageName = find(`[lang="${language}"]`, link)?.textContent ?? name;
        close.setAttribute(attribute, `${close.getAttribute(attribute)} ${pageName}`);
      }
      close.setAttribute('aria-label', close.getAttribute(`data-aria-label-${document.documentElement.lang}`));
    } else {
      close.setAttribute('aria-label', `${close.getAttribute('aria-label')} ${name}`);
    }
    tab.append(close);
  }
  return tab;
}

function render() {
  const { pages, isNew } = rememberPage();
  if (innerWidth < 900) return; // .tabs is display:none on phones and small tablets
  find('[data-tabs]').replaceChildren(...pages.map((id) => createTab(id, { isNew })));
}

function closeTab(button) {
  const tab = button.closest('[data-tab]');
  const id = tab.dataset.tab;
  session.set(
    'tabs',
    findAll('[data-tab]')
      .map((item) => item.dataset.tab)
      .filter((item) => item !== id),
  );
  const neighbour = tab.previousElementSibling; // home is the first tab and cannot be closed
  if (id === here) {
    find('a', neighbour).click();
  } else {
    tab.remove();
    find('a', neighbour).focus();
  }
}

export function startTabs() {
  // Defer reading innerWidth & building tab DOM one frame so initial paint avoids a forced reflow.
  requestAnimationFrame(render);
  onAction('close-tab', closeTab);
  addEventListener('pageshow', (event) => {
    if (event.persisted) render();
  });
}
