// A stage shows one screen at a time. First a still picture is there and the camera moves to the part that is
// being talked about. When the live screen has loaded it takes the place of the picture and plays its scene once.
import { find, findAll, withoutTransition } from '../core/dom.js';
import { prefersCalm } from '../core/media.js';
import { Camera } from './camera.js';
import { Pointer } from './pointer.js';
import { SceneTools, STOPPED } from './scene-tools.js';
import { loadScreen, mountScreen } from './screens.js';

const FRAME_DELAY = 380; // from the frame around the part to the beginning of the scene
const PICTURE_TIMEOUT = 2500;

/** Reads what src/ui/components/stage.js wrote with pointData(). */
export function readPoint({ dataset }) {
  const area = (value) => value?.split(' ').map(Number);
  return {
    screen: dataset.screen,
    area: area(dataset.area),
    phoneArea: area(dataset.phoneArea),
    scene: dataset.scene === undefined ? undefined : Number(dataset.scene),
  };
}

export class Stage {
  #element;
  #controls;
  #replayButton;
  #camera;
  #pointer = new Pointer();
  #observers = [];
  #timer;
  #point = null; // what is shown now, with how far it has got
  #screen = null; // the live screen of #point, when it has loaded
  #tools = null;
  #isVisible = false;

  /** `controls` is the element around the replay button; it gets the classes is-playable and is-playing. */
  constructor(element, { controls = element } = {}) {
    this.#element = element;
    this.#controls = controls;
    this.#camera = new Camera(element);
    this.#camera.frame.after(this.#pointer.element);

    this.#replayButton = find('[data-replay]', controls);
    this.#replayButton?.addEventListener('click', this.replay);
    this.#observe();
  }

  #observe() {
    const { view } = this.#camera;
    const size = new ResizeObserver(() => {
      if (this.#point) withoutTransition(this.#element, () => this.#camera.update());
    });
    const visibility = new IntersectionObserver(
      (entries) => {
        this.#isVisible = entries.at(-1).isIntersecting;
        this.#playWhenReady();
      },
      { threshold: 0.45 },
    );
    size.observe(view);
    visibility.observe(view);
    this.#observers.push(size, visibility);
  }

  get #pictures() {
    return findAll('.stage__picture', this.#element);
  }

  #loadPicture(picture) {
    if (picture?.dataset.srcset) {
      picture.srcset = picture.dataset.srcset;
      delete picture.dataset.srcset;
    }
    if (picture?.dataset.src) {
      picture.src = picture.dataset.src;
      delete picture.dataset.src;
    }
    return picture;
  }

  /** Fetches the pictures that were left out of the page to make it load faster. */
  loadAll() {
    for (const picture of this.#pictures) this.#loadPicture(picture);
  }

  /**
   * Shows a point { screen, area, phoneArea, scene }.
   * With `instantly` the camera is there at once and no scene is played.
   */
  show({ screen, area = null, phoneArea = null, scene }, { instantly = false } = {}) {
    this.#stopScene();
    const isOtherScreen = this.#point?.screen !== screen;
    const point = { screen, area, phoneArea, scene, hasArrived: false, hasPlayed: false };
    this.#point = point;
    this.#screen = null;
    const picture = this.#loadPicture(this.#pictures.find((item) => item.dataset.screen === screen));
    this.#showOnly(screen);
    this.#camera.aimAt(area, phoneArea);

    if (instantly || prefersCalm()) {
      withoutTransition(this.#element, () => {
        this.#camera.update();
        this.#camera.setFocused(Boolean(area));
      });
      if (!instantly) this.#bringToLife(point);
      return;
    }

    this.#camera.setFocused(false);
    this.#bringToLife(point);
    if (isOtherScreen) this.#showWholeFirst(point, picture);
    else this.#after(90, () => this.#moveTo(point, 480));
  }

  /** Opens the stage with the whole screen, and goes to the point after `delay` unless another is chosen first. */
  introduce(point, delay) {
    this.show({ screen: point.screen }, { instantly: true });
    this.#after(delay, () => this.show(point));
  }

  /** A new screen is seen whole for a moment before the camera goes to the part. */
  #showWholeFirst(point, picture) {
    withoutTransition(this.#element, () => this.#camera.move(null));
    let hasStarted = false;
    const start = () => {
      if (hasStarted || this.#point !== point) return;
      hasStarted = true;
      this.#after(420, () => this.#moveTo(point, 560));
    };
    if (!picture || picture.complete) {
      start();
    } else {
      picture.addEventListener('load', start, { once: true });
      this.#after(PICTURE_TIMEOUT, start);
    }
  }

  #moveTo(point, travelTime) {
    this.#camera.update();
    this.#after(point.area ? travelTime : 0, () => {
      this.#camera.setFocused(Boolean(point.area));
      this.#after(FRAME_DELAY, () => {
        point.hasArrived = true;
        this.#playWhenReady();
      });
    });
  }

  /** Only one thing is waited for at a time, so choosing another point cancels the rest of this one. */
  #after(delay, run) {
    clearTimeout(this.#timer);
    this.#timer = setTimeout(run, delay);
  }

  #showOnly(screen) {
    for (const picture of this.#pictures) {
      const isShown = picture.dataset.screen === screen;
      picture.classList.toggle('is-active', isShown);
      picture.setAttribute('aria-hidden', !isShown);
    }
    // a live screen that is hidden would still cost layout and go on with its animations
    for (const host of findAll('.screen', this.#element)) if (host.dataset.screen !== screen) host.remove();
  }

  async #bringToLife(point) {
    try {
      const screen = await loadScreen(point.screen);
      if (this.#point !== point) return;
      this.#screen = screen;
      this.#prepareScene({ isInstant: prefersCalm() });
    } catch (error) {
      console.warn(error); // the still picture stays
      return;
    }
    if (this.#tools?.isInstant) this.#play();
    else this.#playWhenReady();
  }

  get #scene() {
    return this.#screen?.scenes[this.#point.scene];
  }

  /** Puts the screen back to its beginning, ready for the scene. */
  #prepareScene({ isInstant }) {
    const picture = this.#pictures.find((item) => item.dataset.screen === this.#point.screen);
    const host = mountScreen(this.#screen, picture);
    const scene = this.#scene;
    this.#controls.classList.toggle('is-playable', Boolean(scene));
    if (!scene) return;

    this.#tools = new SceneTools({
      screen: this.#screen,
      host,
      camera: this.#camera,
      pointer: this.#pointer,
      isInstant,
    });
    this.#pointer.useFinger(Boolean(scene.touch));
    scene.set?.(this.#tools);
  }

  #playWhenReady() {
    const point = this.#point;
    if (!this.#isVisible || !this.#tools || this.#tools.isInstant || !point.hasArrived || point.hasPlayed)
      return;
    this.#play();
  }

  async #play() {
    const tools = this.#tools;
    const isCurrent = () => this.#tools === tools;
    this.#point.hasPlayed = true;
    this.#controls.classList.toggle('is-playing', !tools.isInstant);
    try {
      await this.#scene.run(tools);
      await tools.wait(500);
      this.#pointer.hide();
    } catch (error) {
      if (error !== STOPPED) console.warn(error);
    }
    if (isCurrent()) this.#controls.classList.remove('is-playing');
  }

  #stopScene() {
    clearTimeout(this.#timer);
    this.#tools?.stop();
    this.#tools = null;
    this.#pointer.reset();
    for (const highlight of findAll('.highlight', this.#element)) highlight.remove();
    this.#controls.classList.remove('is-playing', 'is-playable');
  }

  /** Goes back to a picture that has been scrolled away. That happens where the window is too low to hold it. */
  bringIntoView() {
    if (this.#element.getBoundingClientRect().top >= 0) return;
    this.#element.scrollIntoView({ block: 'start', behavior: prefersCalm() ? 'instant' : 'smooth' });
  }

  /** The button beside the title: stops a scene that is playing, or plays it again from the beginning. */
  replay = () => {
    if (!this.#screen || !this.#scene) return;
    const wasPlaying = this.#controls.classList.contains('is-playing');
    this.#stopScene();
    this.#controls.classList.add('is-playable');
    if (wasPlaying) return;

    const { area, phoneArea } = this.#point;
    this.#camera.aimAt(area, phoneArea);
    this.#camera.update();
    this.#camera.setFocused(Boolean(area));
    this.#prepareScene({ isInstant: false });
    this.#after(260, () => this.#play());
  };

  destroy() {
    this.#stopScene();
    this.#point = null;
    for (const observer of this.#observers) observer.disconnect();
    this.#replayButton?.removeEventListener('click', this.replay);
    this.#pointer.remove();
    for (const screen of findAll('.screen', this.#element)) screen.remove();
  }
}
