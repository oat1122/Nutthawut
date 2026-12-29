// The screens of a project. Choosing a screen shows all of it and lists its points;
// choosing a point sends the camera there and plays its scene.
import { find, findAll } from '../../core/dom.js';
import { openViewer } from '../../shell/viewer.js';
import { Stage, readPoint } from '../../stage/stage.js';

const copyOf = (element) => [...element.cloneNode(true).childNodes];

export function startShowcase() {
  const section = find('[data-showcase]');
  const stageElement = find('.stage', section);
  const screens = findAll('.showcase__screen', section);
  const points = findAll('.showcase__point', section);
  const stage = new Stage(stageElement);
  let current = points[0];

  const titleOf = (screen) =>
    copyOf(
      find(
        '[data-screen-title]',
        screens.find((item) => item.dataset.screen === screen),
      ),
    );

  const select = (button) => {
    if (button === current) return;
    current = button;
    const { screen } = button.dataset;
    for (const item of screens) {
      const isOpen = item.dataset.screen === screen;
      item.classList.toggle('is-open', isOpen);
      item.setAttribute('aria-expanded', isOpen);
    }
    for (const item of points) item.hidden = item.dataset.screen !== screen;
    for (const item of [...screens, ...points]) item.setAttribute('aria-pressed', item === button);
    find('[data-stage-title-here]', section).replaceChildren(...titleOf(screen));
    stage.show(readPoint(button));
    stage.bringIntoView();
  };
  for (const button of [...screens, ...points]) button.addEventListener('click', () => select(button));

  const first = readPoint(current);
  stage.show({ screen: first.screen }, { instantly: true });
  setTimeout(() => {
    if (current === points[0]) stage.show(first);
  }, 850);

  find('[data-enlarge]', section).addEventListener('click', () => {
    const { screen, scene } = readPoint(current);
    openViewer({
      picture: find(`img[data-screen="${screen}"]`, stageElement),
      scene,
      title: titleOf(screen),
      note: 'hasOwnNote' in stageElement.dataset && copyOf(find('.stage__caption', stageElement)),
    });
  });
}
