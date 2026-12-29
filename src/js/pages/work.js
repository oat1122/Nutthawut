// The list of projects: a filter by tool, and beside it a preview of the project under the pointer.
import { find, findAll } from '../core/dom.js';
import { onLayoutChange, prefersCalm } from '../core/media.js';
import { Stage, readPoint } from '../stage/stage.js';

const POINTER_REST = 170; // the pointer must stay this long on a row before the preview changes

const browser = find('[data-project-browser]');
const rows = findAll('[data-project]', browser);
const previews = findAll('[data-preview]', browser);
const stageElement = find('.stage', browser);
const stage = new Stage(stageElement);
let current = null;
let onStage = null;
let timer;

/** A phone has no preview, so there the stage waits until the window is wide enough. */
function showOnStage() {
  if (onStage === current || !stageElement.offsetParent) return;
  onStage = current;
  stage.show(readPoint(previews.find((item) => !item.hidden)));
}

function preview(row) {
  clearTimeout(timer);
  if (row === current) return;
  current = row;
  for (const item of rows) item.classList.toggle('is-active', item === row);
  for (const item of previews) item.hidden = item.dataset.preview !== row.dataset.project;
  showOnStage();
}

for (const row of rows) {
  row.addEventListener('pointerenter', () => {
    clearTimeout(timer);
    timer = setTimeout(preview, POINTER_REST, row);
  });
  row.addEventListener('focus', () => preview(row));
}
find('.project-preview', browser).addEventListener('pointerenter', () => clearTimeout(timer));

function filterBy(tool) {
  const isShown = (row) => !tool || row.dataset.tools.split(' ').includes(tool);
  for (const row of rows) row.hidden = !isShown(row);
  for (const group of findAll('[data-status-group]', browser)) {
    group.hidden = !find('[data-project]:not([hidden])', group);
  }
  const shown = rows.filter(isShown);
  preview(shown[0]);
  if (prefersCalm()) return;
  shown
    .slice(0, 14)
    .forEach((row, index) =>
      row.animate(
        { opacity: [0, 1], transform: ['translateY(8px)', 'none'] },
        { duration: 260, delay: index * 18, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' },
      ),
    );
}

const filters = findAll('[data-tool]', find('[data-filters]'));
for (const button of filters) {
  button.addEventListener('click', () => {
    for (const item of filters) item.setAttribute('aria-pressed', item === button);
    filterBy(button.dataset.tool);
  });
}

onLayoutChange(showOnStage);
preview(rows[0]);
