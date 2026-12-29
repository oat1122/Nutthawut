// What a scene can do with its screen. A scene (src/screens/*/*.scene.js) gets one of these as `ui`:
//
//   set(ui)   puts the screen in the state before the scene
//   run(ui)   plays the scene, one awaited step after another
//
// Elements are given as a selector, an element, or a list of them. When the visitor chooses something else,
// the next step throws STOPPED and the scene ends there. For visitors who want less motion every step is
// instant, and only the end of the scene is seen.
import { parseHtml } from '../core/html.js';
import { letters, POINTER_EASE, whole } from './scene-parts.js';

export const STOPPED = Symbol('scene stopped');

// A scene may start a step without waiting for it. When it is stopped, nobody is there to catch that step.
addEventListener('unhandledrejection', (event) => {
  if (event.reason === STOPPED) event.preventDefault();
});

const EASE = 'cubic-bezier(.22,.8,.24,1)';
const STARTS = {
  up: 'translateY(14px)',
  down: 'translateY(-14px)',
  left: 'translateX(-18px)',
  right: 'translateX(18px)',
  scale: 'scale(.92)',
  fade: 'none',
};

const SCREEN_WIDTH = 1280;
const SCREEN_HEIGHT = 800;

/** The last frame of an animation as plain styles. */
function lastFrame(frames) {
  if (Array.isArray(frames)) {
    const { offset, easing, ...styles } = frames.at(-1);
    return styles;
  }
  return Object.fromEntries(
    Object.entries(frames).map(([name, value]) => [name, Array.isArray(value) ? value.at(-1) : value]),
  );
}

export class SceneTools {
  #isStopped = false;
  #timers = new Map(); // timer: function that ends the wait

  constructor({ screen, host, camera, pointer, isInstant }) {
    this.screen = screen;
    this.host = host;
    this.root = host.shadowRoot;
    this.camera = camera;
    this.pointer = pointer;
    this.isInstant = isInstant;
  }

  // ---- finding ----

  $(target) {
    if (typeof target !== 'string') return target;
    const element = this.root.querySelector(target);
    if (!element) throw new Error(`Not found in ${this.screen.id}: ${target}`);
    return element;
  }

  $$(target) {
    if (Array.isArray(target)) return target.flatMap((item) => this.$$(item));
    if (typeof target !== 'string') return target instanceof Node ? [target] : [...target];
    const elements = [...this.root.querySelectorAll(target)];
    if (!elements.length) throw new Error(`Not found in ${this.screen.id}: ${target}`);
    return elements;
  }

  /** The words or numbers as they are in the finished screen, before set() changed them. */
  first(selector) {
    return [...this.screen.content.querySelectorAll(selector)].map((element) => {
      const words = element.textContent.trim();
      const number = parseFloat(words.replace(/[^\d.-]/g, ''));
      return Number.isNaN(number) ? words : number;
    });
  }

  /** Is the view as small as on a phone? */
  isSmall() {
    return this.camera.isSmall;
  }

  // ---- time ----

  /** Throws when the scene was stopped. */
  live() {
    if (this.#isStopped) throw STOPPED;
  }

  wait(duration) {
    this.live();
    if (this.isInstant) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.#timers.delete(timer);
        resolve();
      }, duration);
      this.#timers.set(timer, () => reject(STOPPED));
    });
  }

  stop() {
    this.#isStopped = true;
    for (const [timer, end] of this.#timers) {
      clearTimeout(timer);
      end();
    }
    this.#timers.clear();
  }

  // ---- changing something at once ----

  text(target, value) {
    this.live();
    for (const element of this.$$(target)) element.textContent = value;
  }

  html(target, value) {
    this.live();
    this.$(target).innerHTML = value;
  }

  css(target, styles) {
    this.live();
    for (const element of this.$$(target)) {
      for (const name in styles) {
        if (name.startsWith('--')) element.style.setProperty(name, styles[name]);
        else element.style[name] = styles[name];
      }
    }
  }

  /** Adds and removes classes, each a list with spaces between. */
  cls(target, add, remove) {
    this.live();
    for (const element of this.$$(target)) {
      if (remove) element.classList.remove(...remove.split(' '));
      if (add) element.classList.add(...add.split(' '));
    }
  }

  add(parent, html, before) {
    this.live();
    const element = parseHtml(html);
    this.$(parent).insertBefore(element, before ? this.$(before) : null);
    return element;
  }

  del(target) {
    this.live();
    for (const element of this.$$(target)) element.remove();
  }

  /** Makes it invisible; its place stays empty. */
  hide(target) {
    this.css(target, { visibility: 'hidden' });
  }

  /** Takes it out of the layout. */
  gone(target) {
    this.css(target, { display: 'none' });
  }

  /** Makes every line of a <pre> an element of its own, so that they can come one by one. */
  lines(target) {
    const element = this.$(target);
    const parts = element.innerHTML.split(/(?<=\n)/);
    this.html(element, parts.map((line) => `<span>${line}</span>`).join(''));
    return [...element.children];
  }

  /** Leaves only a faint copy of lines of an SVG, until drawAlong() draws the lines themselves. */
  fadeLines(selectors) {
    for (const line of this.$$(selectors)) {
      const copy = line.cloneNode();
      copy.removeAttribute('id');
      copy.style.opacity = 0.22;
      line.before(copy);
      this.hide(line);
    }
  }

  // ---- moving something ----

  /** Waits as long as the animations last. On a slow device they begin late, so also until they have ended. */
  async #lasting(duration, animations) {
    await this.wait(duration);
    await Promise.allSettled(animations.map(({ finished }) => finished));
    this.live();
  }

  /** Plays `frames` on every element, `gap` after each other. With `keep` the last frame stays. */
  async run(elements, frames, { ms = 380, gap = 0, ease = EASE, keep } = {}) {
    this.live();
    const animations = [];
    elements.forEach((element, index) => {
      const own = typeof frames === 'function' ? frames(element, index) : frames;
      if (!this.isInstant) {
        const timing = { duration: ms, delay: index * gap, easing: ease, fill: 'backwards' };
        animations.push(element.animate(own, timing));
      }
      if (keep) Object.assign(element.style, lastFrame(own));
    });
    await this.#lasting(ms + gap * (elements.length - 1), animations);
  }

  show(target, { from = 'up', ...options } = {}) {
    this.live();
    const elements = this.$$(target);
    for (const { style } of elements) {
      style.visibility = '';
      if (style.display === 'none') style.display = '';
    }
    const start = STARTS[from] === 'none' ? '' : STARTS[from];
    return this.run(
      elements,
      (element) => {
        const { transform } = getComputedStyle(element);
        const own = transform && transform !== 'none' ? transform : '';
        return { opacity: [0, 1], transform: [`${start} ${own}`.trim() || 'none', own || 'none'] };
      },
      options,
    );
  }

  async leave(target, { to = 'fade', ms = 260, ...options } = {}) {
    const elements = this.$$(target);
    await this.run(elements, { opacity: [1, 0], transform: ['none', STARTS[to]] }, { ms, ...options });
    this.hide(elements);
  }

  /** Bars that rise from their foot. */
  grow(target, { ms = 620, gap = 60, ...options } = {}) {
    this.live();
    const elements = this.$$(target);
    for (const element of elements) {
      element.style.visibility = '';
      element.style.transformOrigin = 'bottom';
      if (element instanceof SVGElement) element.style.transformBox = 'fill-box';
    }
    return this.run(elements, { transform: ['scaleY(0)', 'none'] }, { ms, gap, ...options });
  }

  /** Draws lines of an SVG from their beginning to their end. A dashed line fades in. */
  async draw(target, { ms = 900, gap = 90 } = {}) {
    this.live();
    const lines = this.$$(target);
    lines.forEach((line, index) => {
      line.style.visibility = '';
      if (this.isInstant) return;
      const delay = index * gap;
      const dashes = getComputedStyle(line).strokeDasharray;
      if (dashes && dashes !== 'none') {
        line.animate({ opacity: [0, 1] }, { duration: ms / 2, delay, fill: 'backwards' });
        return;
      }
      const length = line.getTotalLength ? line.getTotalLength() : 600;
      const dash = `${length} ${length}`;
      line.animate(
        { strokeDasharray: [dash, dash], strokeDashoffset: [length, 0] },
        { duration: ms, delay, easing: 'ease-in-out', fill: 'backwards' },
      );
    });
    await this.wait(ms + gap * (lines.length - 1));
  }

  /** Draws one line from its beginning to its end behind a mask, so that a dashed line keeps its dashes. */
  async drawAlong(target, { ms = 400 } = {}) {
    const line = this.$(target);
    const create = (name) => document.createElementNS(line.namespaceURI, name);
    const mask = create('mask');
    const way = create('path');
    mask.id = `way-${line.id}`;
    mask.setAttribute('maskUnits', 'userSpaceOnUse');
    mask.setAttribute('width', SCREEN_WIDTH);
    mask.setAttribute('height', SCREEN_HEIGHT);
    way.setAttribute('d', line.getAttribute('d'));
    way.style.cssText = 'stroke:#fff;stroke-width:16;fill:none';
    mask.append(way);
    line.before(mask);
    line.setAttribute('mask', `url(#${mask.id})`);
    this.css(line, { visibility: '' });
    await this.draw(way, { ms });
    line.removeAttribute('mask');
    mask.remove();
  }

  /** From the styles it has now to `styles`, which stay. */
  tween(target, styles, { ms = 420, ease = EASE, gap = 0 } = {}) {
    this.live();
    const elements = this.$$(target);
    const now = elements.map((element) => {
      const computed = getComputedStyle(element);
      return Object.fromEntries(Object.keys(styles).map((name) => [name, computed[name]]));
    });
    return this.run(elements, (element, index) => [now[index], styles], { ms, ease, gap, keep: true });
  }

  /** `change` moves things in the page; every element of `target` glides from its old place to the new one. */
  async flip(target, change, { ms = 520 } = {}) {
    this.live();
    const elements = this.$$(target);
    const scale = this.unit();
    const before = elements.map((element) => element.getBoundingClientRect());
    change();
    const animations = [];
    elements.forEach((element, index) => {
      if (this.isInstant || !element.isConnected) return;
      const after = element.getBoundingClientRect();
      const x = (before[index].left - after.left) / scale;
      const y = (before[index].top - after.top) / scale;
      if (Math.abs(x) + Math.abs(y) < 0.5) return;
      const glide = { transform: [`translate(${x}px,${y}px)`, 'none'] };
      animations.push(element.animate(glide, { duration: ms, easing: EASE }));
    });
    await this.#lasting(ms, animations);
  }

  async count(target, to, { from = 0, ms = 900, fmt = whole } = {}) {
    this.live();
    const element = this.$(target);
    const steps = this.isInstant ? 0 : Math.max(1, Math.round(ms / 33));
    for (let step = 1; step <= steps; step++) {
      const progress = 1 - (1 - step / steps) ** 3;
      element.textContent = fmt(from + (to - from) * progress);
      await this.wait(33);
    }
    element.textContent = fmt(to);
  }

  /** Types letter by letter, with a cursor. With `keep` the text goes after what is there. */
  async type(target, value, { per = 42, keep = false } = {}) {
    this.live();
    const element = this.$(target);
    const before = keep ? element.textContent : '';
    if (this.isInstant) {
      element.textContent = before + value;
      return;
    }
    const typed = document.createTextNode(before);
    const cursor = document.createElement('i');
    cursor.style.cssText =
      'display:inline-block;width:1.5px;height:1.05em;margin-left:1px;vertical-align:-.16em;background:currentColor';
    element.replaceChildren(typed, cursor);
    try {
      for (const letter of letters(value)) {
        typed.data += letter;
        await this.wait(per);
      }
      await this.wait(260);
    } finally {
      cursor.remove();
    }
  }

  // ---- places ----

  /** Pixels in the window for one pixel of the screen. */
  unit() {
    return this.host.getBoundingClientRect().width / SCREEN_WIDTH || 1;
  }

  /** The place of an element in percent of the screen: { x, y, w, h }. */
  box(target) {
    const element = this.$(target).getBoundingClientRect();
    const screen = this.host.getBoundingClientRect();
    return {
      x: ((element.left - screen.left) / screen.width) * 100,
      y: ((element.top - screen.top) / screen.height) * 100,
      w: (element.width / screen.width) * 100,
      h: (element.height / screen.height) * 100,
    };
  }

  // ---- the pointer ----

  /** Moves the pointer to an element; `x` and `y` say where in it, from 0 to 1. */
  async to(target, { x = 0.5, y = 0.55, ms, stay = 160 } = {}) {
    this.live();
    const box = this.box(target);
    const place = [box.x + box.w * x, box.y + box.h * y];
    await this.#bringIntoView(place);
    if (this.isInstant) return;

    const { pointer } = this;
    if (!pointer.position) {
      pointer.position = place.map((value) => Math.min(97, value + 16));
      pointer.stay(pointer.position);
    }
    const [left, top] = pointer.position;
    const distance = Math.hypot((place[0] - left) * 1.6, place[1] - top);
    const duration = ms || Math.min(900, Math.max(320, 260 + distance * 11));
    pointer.show();
    pointer.moveTo(place, duration, POINTER_EASE);
    await this.wait(duration);
    pointer.stay(place);
    await this.wait(stay);
  }

  async tap() {
    this.live();
    if (this.isInstant) return;
    this.pointer.tap();
    await this.wait(190);
  }

  /** Goes there and presses. With `still` the element itself does not move. */
  async click(target, { after = 120, still = false, ...options } = {}) {
    await this.to(target, options);
    await this.tap();
    const element = this.$(target);
    if (!this.isInstant && !still) {
      element.animate({ transform: ['none', 'scale(.96)', 'none'] }, { duration: 200 });
    }
    await this.wait(after);
  }

  /**
   * Takes hold of an element and carries it to another place.
   * It stays there until the scene puts it into the page with flip().
   */
  async drag(target, to, { x = 0.5, y = 0.5, tx = 0.5, ty = 0.5, ms = 900 } = {}) {
    await this.to(target, { x, y });
    await this.tap();
    const element = this.$(target);
    const from = this.box(element);
    const goal = this.box(to);
    const place = [goal.x + goal.w * tx, goal.y + goal.h * ty];
    const moveX = ((place[0] - from.x - from.w * x) / 100) * SCREEN_WIDTH;
    const moveY = ((place[1] - from.y - from.h * y) / 100) * SCREEN_HEIGHT;
    const moved = `translate(${moveX}px,${moveY}px)`;
    element.style.zIndex = 50;
    if (getComputedStyle(element).position === 'static') element.style.position = 'relative';

    await this.#bringIntoView(place);
    if (!this.isInstant) {
      const easing = 'cubic-bezier(.5,.05,.2,1)';
      this.pointer.moveTo(place, ms, easing);
      const carry = element.animate(
        { transform: ['none', `${moved} rotate(1.5deg)`] },
        { duration: ms, easing, fill: 'forwards' },
      );
      await this.wait(ms);
      this.pointer.stay(place);
      carry.cancel();
    }
    element.style.transform = moved;
    await this.wait(120);
  }

  /** The pointer leaves the screen. */
  async rest() {
    this.live();
    this.pointer.hide();
    this.pointer.position = null;
    await this.wait(200);
  }

  // ---- showing where to look ----

  /** A yellow line around one small thing. */
  async ring(target, { pad = 5, hold = 900 } = {}) {
    this.live();
    if (this.isInstant) return;
    const box = this.box(target);
    const padX = (pad / SCREEN_WIDTH) * 100;
    const padY = (pad / SCREEN_HEIGHT) * 100;
    const highlight = document.createElement('div');
    highlight.className = 'highlight';
    Object.assign(highlight.style, {
      left: `${box.x - padX}%`,
      top: `${box.y - padY}%`,
      width: `${box.w + 2 * padX}%`,
      height: `${box.h + 2 * padY}%`,
    });
    await this.#bringIntoView([box.x + box.w / 2, box.y + box.h / 2]);
    this.pointer.element.before(highlight);
    try {
      await this.wait(hold);
    } finally {
      highlight.classList.add('is-leaving');
      setTimeout(() => highlight.remove(), 260);
    }
  }

  /**
   * Moves the camera to an element, or to [left, top, width, height] in percent, and waits until it is there.
   * On a phone it stays as far away as in the point's own phoneArea; with `exact` it goes as close as asked.
   */
  async look(target, { pad = 1.5, exact = false } = {}) {
    this.live();
    let area = target;
    if (typeof target === 'string' || target instanceof Node) {
      const box = this.box(target);
      area = [box.x - pad, box.y - pad * 1.6, box.w + pad * 2, box.h + pad * 3.2];
    }
    this.camera.look(area, { exact });
    await this.wait(780);
  }

  async #bringIntoView([left, top]) {
    if (!this.isInstant && this.camera.follow(left, top)) await this.wait(760);
    this.live();
  }
}
