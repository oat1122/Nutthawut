// A stage shows redrawn screens of a project. A camera moves to the part that is being talked about,
// and the screen then plays a short scene. The behaviour is in src/js/stage.
import { words } from '../../content/interface.js';
import { each, html } from '../html.js';
import { translated } from '../text.js';
import { icon } from './icons.js';

const picturePath = (screen) => `/images/screens/${screen}.webp`;

/** One still picture of a screen, 1600 by 1000. The name of the screen or the project stands beside it. */
export const screenPicture = (screen, { className, lazy } = {}) => html`
  <img ${className ? `class="${className}"` : ''} src="${picturePath(screen)}" alt=""
      ${lazy ? 'loading="lazy"' : ''} width="1600" height="1000">
`;

/**
 * The moving part of a stage. `screens` are { id, title }; the title in both languages describes the picture.
 * With `loadLater`, only the first picture is in the page and the others are fetched when they are needed.
 */
export const stageView = (screens, { loadLater = false } = {}) => html`
  <div class="stage__view">
    <div class="stage__camera">
      ${each(
        screens,
        ({ id, title }, index) =>
          html`
            <img class="stage__picture${index ? '' : ' is-active'}" data-screen="${id}"
                ${index && loadLater ? 'data-src' : 'src'}="${picturePath(id)}"
                ${title ? translated('alt', title) : 'alt=""'}
                aria-hidden="${Boolean(index)}" width="1600" height="1000">
          `,
      )}
      <div class="stage__frame"></div>
    </div>
  </div>
`;

export const replayButton = () => html`
  <button type="button" class="stage__replay" data-replay ${translated('aria-label', words.playOrStop)}>
    ${icon('play', 14)}
    ${icon('pause', 14)}
  </button>
`;

/** The place of a point as data attributes: left, top, width and height in percent of the screen. */
export const pointData = ({ screen, area, phoneArea, scene }) =>
  [
    `data-screen="${screen}"`,
    area && `data-area="${area.join(' ')}"`,
    phoneArea && `data-phone-area="${phoneArea.join(' ')}"`,
    scene !== undefined && `data-scene="${scene}"`,
  ]
    .filter(Boolean)
    .join(' ');
