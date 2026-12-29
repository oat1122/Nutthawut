// Loads a redrawn screen: its HTML and its scenes, assets/screens/<project>/<id>.html and .scene.js.
// A screen lives in a shadow root, so its CSS and the CSS of the site do not touch each other.
import { find, findAll } from '../core/dom.js';

const loads = new Map();

/** Fonts only work when they are linked in the page itself, not inside a shadow root. */
function moveFontsToPage(content) {
  for (const link of findAll('link', content)) {
    const isThere = findAll('link[rel="stylesheet"]').some((other) => other.href === link.href);
    if (isThere) link.remove();
    else document.head.append(link);
  }
}

async function fetchScreen(id) {
  const project = id.slice(0, id.lastIndexOf('-')); // crm-1 is a screen of crm
  const address = new URL(`../../screens/${project}/${id}`, import.meta.url).href;
  const [response, scenes] = await Promise.all([fetch(`${address}.html`), import(`${address}.scene.js`)]);
  if (!response.ok) throw new Error(`Screen ${id}: ${response.status}`);
  const template = document.createElement('template');
  template.innerHTML = await response.text();
  moveFontsToPage(template.content);
  return { id, content: template.content, scenes: scenes.default.points };
}

/** The screen { id, content, scenes }. It is fetched once; after a failure the next call tries again. */
export function loadScreen(id) {
  if (!loads.has(id)) {
    const load = fetchScreen(id);
    load.catch(() => loads.delete(id));
    loads.set(id, load);
  }
  return loads.get(id);
}

/** Puts the live screen over its picture, or puts it back to how it was before a scene. */
export function mountScreen(screen, picture) {
  const camera = picture.parentElement;
  let host = find(`.screen[data-screen="${screen.id}"]`, camera);
  if (!host) {
    host = document.createElement('div');
    host.className = 'screen';
    host.dataset.screen = screen.id;
    host.setAttribute('aria-hidden', 'true');
    host.inert = true;
    host.attachShadow({ mode: 'open' });
    picture.after(host);
  }
  host.shadowRoot.replaceChildren(screen.content.cloneNode(true));
  host.classList.add('is-active');
  return host;
}
