// The picture viewer: one screen over the whole window. It plays the same scene and can be zoomed.
import { onAction } from '../core/actions.js';
import { find } from '../core/dom.js';
import { Stage } from '../stage/stage.js';
import { closeOverlay, openOverlay } from './overlay.js';

let stage = null;

/**
 *   picture   the <img> of the screen on the page
 *   scene     which scene of the screen to play
 *   title     nodes for the heading
 *   note      nodes for the line below the picture; without it the usual note is shown
 */
export function openViewer({ picture, scene = 0, title, note }) {
  const viewer = find('#viewer');
  const stageElement = find('[data-viewer-stage]', viewer);
  const noteElement = find('[data-viewer-note]', viewer);
  const usualNote = [...noteElement.childNodes];

  const copy = picture.cloneNode();
  copy.src = picture.currentSrc || picture.src;
  copy.removeAttribute('loading');
  find('.stage__camera', stageElement).prepend(copy);
  find('[data-viewer-title]', viewer).replaceChildren(...title);
  if (note) noteElement.replaceChildren(...note);
  viewer.classList.remove('is-zoomed');

  openOverlay(viewer, {
    lockScroll: true,
    onClose() {
      stage?.destroy();
      stage = null;
      copy.remove();
      noteElement.replaceChildren(...usualNote);
    },
  });

  const { screen } = copy.dataset;
  stage = new Stage(stageElement, { controls: viewer });
  stage.show({ screen }, { instantly: true });
  const opened = stage;
  setTimeout(() => {
    if (stage === opened) opened.show({ screen, scene });
  }, 350);
}

/** Zooms in on the place that was pressed, or out again. */
function toggleZoom(button, event) {
  const viewer = find('#viewer');
  const { left, top, width, height } = button.getBoundingClientRect();
  const x = event.clientX ? (event.clientX - left) / width : 0.5;
  const y = event.clientY ? (event.clientY - top) / height : 0.5;

  if (!viewer.classList.toggle('is-zoomed')) return;
  const canvas = find('[data-viewer-canvas]', viewer);
  const goToPlace = () =>
    canvas.scrollTo(
      x * canvas.scrollWidth - canvas.clientWidth / 2,
      y * canvas.scrollHeight - canvas.clientHeight / 2,
    );
  // With less motion the picture still has its old size in the first frame.
  requestAnimationFrame(() => requestAnimationFrame(goToPlace));
}

export function startViewer() {
  onAction('close-viewer', closeOverlay);
  onAction('zoom-viewer', toggleZoom);
}
