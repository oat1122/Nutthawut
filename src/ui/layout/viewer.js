import { words } from '../../content/interface.js';
import { replayButton } from '../components/stage.js';
import { text } from '../text.js';
import { html } from '../html.js';

/** One screen over the whole window. src/js/shell/viewer.js puts the picture and the words in. */
export const viewer = () => html`
  <dialog class="viewer" id="viewer" aria-labelledby="viewer-title">
    <header>
      <b id="viewer-title" data-viewer-title></b>
      ${replayButton()}
      <button type="button" data-action="close-viewer" autofocus>${text(words.closePicture)}</button>
    </header>
    <div class="viewer__canvas" data-viewer-canvas>
      <button type="button" class="viewer__zoom" data-action="zoom-viewer"
          aria-labelledby="viewer-hint">
        <span class="stage viewer__stage" data-viewer-stage>
          <span class="stage__view">
            <span class="stage__camera"><span class="stage__frame"></span></span>
          </span>
        </span>
      </button>
    </div>
    <footer>
      <span data-viewer-note>${text(words.namesAreMadeUp)}</span>
      <b id="viewer-hint">
        <span class="viewer__when-whole">${text(words.zoomIn)}</span>
        <span class="viewer__when-zoomed">${text(words.zoomOut)}</span>
      </b>
    </footer>
  </dialog>
`;
