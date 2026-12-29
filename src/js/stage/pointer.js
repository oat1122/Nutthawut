// The mouse pointer that a scene moves over the screen. On a phone app it looks like a finger.
import { find } from '../core/dom.js';

const MARKUP =
  '<svg viewBox="0 0 26 30" aria-hidden="true"><path d="M3 2v20.5l5.4-5 3.5 8.3 4-1.7-3.5-8.2h7.4z"/></svg><b></b><i></i>';

export class Pointer {
  /** Where it is now, in percent of the screen, or null when it is not on the screen. */
  position = null;

  constructor() {
    this.element = document.createElement('div');
    this.element.className = 'pointer';
    this.element.innerHTML = MARKUP;
  }

  show() {
    this.element.classList.add('is-active');
  }

  hide() {
    this.element.classList.remove('is-active');
  }

  moveTo([left, top], duration, easing) {
    const from = this.position;
    this.position = [left, top];
    return this.element.animate(
      { left: [`${from[0]}%`, `${left}%`], top: [`${from[1]}%`, `${top}%`] },
      { duration, easing, fill: 'forwards' },
    );
  }

  /** Keeps the place after an animation. */
  stay([left, top]) {
    this.element.style.left = `${left}%`;
    this.element.style.top = `${top}%`;
    for (const animation of this.element.getAnimations()) animation.cancel();
  }

  tap() {
    this.element.classList.remove('is-tapping');
    void this.element.offsetWidth; // so that a second tap plays again
    this.element.classList.add('is-tapping');
  }

  reset() {
    this.element.classList.remove('is-active', 'is-tapping', 'pointer--finger');
    for (const animation of this.element.getAnimations()) animation.cancel();
    this.position = null;
  }

  useFinger(isFinger) {
    this.element.classList.toggle('pointer--finger', isFinger);
  }

  remove() {
    this.element.remove();
  }
}
