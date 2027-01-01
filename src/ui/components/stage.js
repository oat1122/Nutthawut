// A stage shows redrawn screens of a project. A camera moves to the part that is being talked about,
// and the screen then plays a short scene. The behaviour is in src/js/stage.
import { words } from '../../content/interface.js';
import { each, html } from '../html.js';
import { text, translated } from '../text.js';
import { icon } from './icons.js';

const picturePath = (screen) => `/images/screens/${screen}.webp`;
const smallPicturePath = (screen) => `/images/screens-sm/${screen}.webp`;
const pictureSrcset = (screen) => `${smallPicturePath(screen)} 800w, ${picturePath(screen)} 1600w`;

/** One still picture of a screen, 1600 by 1000 (with 800w WebP thumbnail). The name stands beside it. */
export const screenPicture = (screen, { className, lazy, priority, sizes = '(max-width: 899px) 100vw, 320px' } = {}) => html`
  <img ${className ? `class="${className}"` : ''} src="${picturePath(screen)}"
      srcset="${pictureSrcset(screen)}" sizes="${sizes}" alt=""
      ${lazy ? 'loading="lazy"' : ''}${priority ? ' fetchpriority="high"' : ''}
      decoding="async" width="1600" height="1000">
`;

/**
 * The moving part of a stage. `screens` are { id, title }; the title in both languages describes the picture.
 * With `loadLater: true`, only the first picture is fetched up front; with `loadLater: 'all'`, every picture
 * waits for Stage.show() (useful for desktop-only previews hidden on phones).
 */
export const stageView = (screens, { loadLater = false, lazy = false, priority = false } = {}) => html`
  <div class="stage__view">
    <div class="stage__camera">
      ${each(
        screens,
        ({ id, title }, index) => {
          const defer = loadLater === 'all' || (index && loadLater);
          const isFirst = index === 0;
          return html`
            <img class="stage__picture${index ? '' : ' is-active'}" data-screen="${id}"
                ${defer ? 'data-src' : 'src'}="${picturePath(id)}"
                ${defer ? 'data-srcset' : 'srcset'}="${pictureSrcset(id)}"
                sizes="(max-width: 899px) 100vw, 900px"
                ${isFirst && !defer && lazy ? 'loading="lazy"' : ''}
                ${isFirst && !defer && priority ? 'fetchpriority="high"' : ''}
                decoding="async"
                ${title ? translated('alt', title) : 'alt=""'}
                aria-hidden="${Boolean(index)}" width="1600" height="1000">
          `;
        },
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

const enlargeButton = () => html`
  <button type="button" class="stage__enlarge" data-enlarge ${translated('aria-label', words.fullPicture)}>
    ${icon('enlarge', 14)}
    <span>${text(words.viewFullSize)}</span>
  </button>
`;

/**
 * A stage with its title, its buttons and a line below it, beside a list that chooses what it shows.
 * The viewer says `note` too when it is not the usual one.
 */
export const stageBesideList = ({
  title,
  screens,
  note = words.screensAreRedrawn,
  loadLater,
  lazy,
  priority,
}) => html`
  <figure class="stage stage--beside-list"${note === words.screensAreRedrawn ? '' : ' data-has-own-note'}>
    <header>
      ${title}
      <span class="stage__gap"></span>
      ${replayButton()}
      ${enlargeButton()}
    </header>
    ${stageView(screens, { loadLater, lazy, priority })}
    <figcaption class="stage__caption">${text(note)}</figcaption>
  </figure>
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
