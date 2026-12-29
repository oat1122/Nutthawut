// The camera of a stage: it moves and zooms so that one part of the screen fills the view.
// A part ("area") is [left, top, width, height] in percent of the screen, which is 1280 by 800.
import { find } from '../core/dom.js';

const SCREEN_WIDTH = 1280;
const HEIGHT_OF_WIDTH = 800 / 1280;
const SMALL_VIEW = 600;

const between = (low, value, high) => Math.min(high, Math.max(low, value));

/** Moves an area so that no part of it is outside the screen. */
function insideScreen([left, top, width, height]) {
  const w = Math.min(100, width);
  const h = Math.min(100, height);
  return [between(0, left, 100 - w), between(0, top, 100 - h), w, h];
}

export class Camera {
  area = null;
  phoneArea = null; // used instead of `area` when the view is small
  #position = { x: 0, y: 0, zoom: 1 };

  constructor(stageElement) {
    this.stage = stageElement;
    this.view = find('.stage__view', stageElement);
    this.element = find('.stage__camera', stageElement);
    this.frame = find('.stage__frame', stageElement);
  }

  get isSmall() {
    return this.view.clientWidth < SMALL_VIEW;
  }

  get #aim() {
    return (this.isSmall && this.phoneArea) || this.area;
  }

  set #aim(area) {
    if (this.isSmall && this.phoneArea) this.phoneArea = area;
    else this.area = area;
  }

  aimAt(area = null, phoneArea = null) {
    this.area = area;
    this.phoneArea = phoneArea;
  }

  /** Moves to the area, and puts the yellow frame and the shade around it. */
  update() {
    this.#drawFrame();
    this.move();
  }

  setFocused(isFocused) {
    this.stage.classList.toggle('is-focused', isFocused);
  }

  move(area = this.#aim) {
    const width = this.view.clientWidth;
    const height = this.view.clientHeight;
    if (!width) return;

    const { x, y, zoom } = area ? this.#closeUp(area, width, height) : this.#wholeScreen(width, height);
    this.#position = { x, y, zoom };
    this.element.style.setProperty('--zoom', zoom.toFixed(3));
    this.element.style.setProperty('--screen-scale', (width / SCREEN_WIDTH).toFixed(5));
    this.element.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${zoom.toFixed(4)})`;
  }

  #wholeScreen(width, height) {
    const screenHeight = width * HEIGHT_OF_WIDTH;
    const zoom = Math.min(1, height / screenHeight);
    return { zoom, x: (width - width * zoom) / 2, y: (height - screenHeight * zoom) / 2 };
  }

  #closeUp(area, width, height) {
    const screenHeight = width * HEIGHT_OF_WIDTH;
    const left = (area[0] / 100) * width;
    const top = (area[1] / 100) * screenHeight;
    const areaWidth = (area[2] / 100) * width;
    const areaHeight = (area[3] / 100) * screenHeight;

    // Close enough to read, not so close that the picture gets rough, and never with empty space around it.
    const most = this.isSmall ? 3.4 : between(1, 1840 / width, 2.1);
    const least = Math.min(height / screenHeight, (width * 0.97) / areaWidth);
    const zoom = Math.max(least, Math.min((width * 0.93) / areaWidth, (height * 0.9) / areaHeight, most));

    // The area goes to the middle. When it is bigger than the view, its beginning is shown.
    const x =
      areaWidth * zoom > width ? width * 0.03 - left * zoom : width / 2 - (left + areaWidth / 2) * zoom;
    const y =
      areaHeight * zoom > height ? height * 0.05 - top * zoom : height / 2 - (top + areaHeight / 2) * zoom;
    const keepFilled = (offset, view, content) =>
      content < view ? (view - content) / 2 : between(view - content, offset, 0);

    return { zoom, x: keepFilled(x, width, width * zoom), y: keepFilled(y, height, screenHeight * zoom) };
  }

  #drawFrame() {
    if (!this.#aim) return;
    const [left, top, width, height] = this.#aim;
    Object.assign(this.frame.style, {
      left: `${left}%`,
      top: `${top}%`,
      width: `${width}%`,
      height: `${height}%`,
    });
    const hole = { left, top, right: left + width, bottom: top + height };
    for (const side in hole) this.element.style.setProperty(`--hole-${side}`, `${hole[side]}%`);
  }

  /** For scenes: goes to another area, or back to the whole screen with null. `exact` is explained there. */
  look(area, { exact = false } = {}) {
    if (!area || exact) {
      this.aimAt(area && insideScreen(area));
    } else {
      const place = insideScreen(area);
      if (this.isSmall && this.phoneArea) {
        const [, , width, height] = this.phoneArea;
        const [left, top, newWidth, newHeight] = place;
        this.phoneArea = [
          left,
          top,
          Math.min(newWidth, Math.max(width, 26)),
          Math.min(newHeight, Math.max(height, 20)),
        ];
      }
      this.area = place;
    }
    this.setFocused(Boolean(area));
    this.update();
  }

  /** For scenes: goes along when the pointer is about to leave the view. Says whether it moved. */
  follow(left, top) {
    const area = this.#aim;
    if (!area) return false;
    const { x, y, zoom } = this.#position;
    const width = this.view.clientWidth;
    const height = this.view.clientHeight;
    const pointerX = x + (left / 100) * width * zoom;
    const pointerY = y + (top / 100) * width * HEIGHT_OF_WIDTH * zoom;
    const isInView =
      pointerX > width * 0.04 &&
      pointerX < width * 0.96 &&
      pointerY > height * 0.04 &&
      pointerY < height * 0.95;
    if (isInView) return false;

    this.#aim = insideScreen([left - area[2] / 2, top - area[3] / 2, area[2], area[3]]);
    this.update();
    return true;
  }
}
