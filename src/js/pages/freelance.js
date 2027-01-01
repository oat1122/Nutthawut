// Interactive workbench cycle and quick brief builder for /freelance/.
import { onAction } from '../core/actions.js';
import { copyText } from '../core/clipboard.js';
import { find, findAll, markActive } from '../core/dom.js';
import { currentLanguage, onLanguageChange } from '../core/language.js';
import { prefersCalm } from '../core/media.js';
import { showMessage } from '../core/message.js';
import { session } from '../core/storage.js';
import { restOutOfView, setStill } from './home/stillness.js';

const LANE_INTERVAL = 4200;

function startBoard() {
  const board = find('[data-freelance-board]');
  if (!board) return;
  const lanes = JSON.parse(find('[data-desk-lanes]', board).textContent);
  const buttons = findAll('[data-lane-index]', board);
  const flowEl = find('[data-lane-flow]', board);
  const pauseBtn = find('[data-freelance-pause]', board);
  let current = 0;
  let isPaused = prefersCalm();
  let isVisible = false;
  let timer;

  const setLaneText = (index) => {
    const lang = currentLanguage() === 'en' ? 'en' : 'th';
    const th = find('span[lang="th"]', flowEl);
    const en = find('span[lang="en"]', flowEl);
    if (th || en) {
      if (th) th.textContent = lanes[index].flow.th;
      if (en) en.textContent = lanes[index].flow.en;
    } else {
      flowEl.textContent = lanes[index].flow[lang];
    }
  };

  const goTo = (index) => {
    current = index;
    board.dataset.lane = String(index);
    markActive(buttons, buttons[index]);
    setLaneText(index);
  };

  const goNext = () => goTo((current + 1) % lanes.length);

  const schedule = () => {
    clearTimeout(timer);
    board.classList.toggle('is-paused', isPaused);
    pauseBtn.setAttribute('aria-pressed', String(isPaused));
    if (isPaused || !isVisible) return;
    timer = setTimeout(() => {
      if (!document.hidden) goNext();
      schedule();
    }, LANE_INTERVAL);
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      isPaused = true;
      goTo(Number(button.dataset.laneIndex));
      schedule();
    });
  });

  pauseBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    setStill(isPaused);
    if (!isPaused) goNext();
    schedule();
  });

  new IntersectionObserver(
    (entries) => {
      isVisible = entries.at(-1).isIntersecting;
      schedule();
    },
    { threshold: 0.2 },
  ).observe(board);
  restOutOfView([board]);
}

function startBriefBuilder() {
  const builder = find('[data-brief-builder]');
  if (!builder) return;
  const config = JSON.parse(find('[data-brief-config]', builder).textContent);
  const serviceButtons = findAll('[data-brief-service]', builder);
  const stageButtons = findAll('[data-brief-stage]', builder);
  const timelineButtons = findAll('[data-brief-timeline]', builder);
  const cardButtons = findAll('[data-action="pick-service"]');
  const preview = find('[data-brief-preview]', builder);
  const contactAnchor = find('[data-brief-contact]', builder);

  const selectedServices = new Set(
    serviceButtons.filter((btn) => btn.getAttribute('aria-pressed') === 'true').map((btn) => btn.dataset.briefService),
  );
  let stageId = stageButtons.find((btn) => btn.getAttribute('aria-pressed') === 'true')?.dataset.briefStage ?? config.stages[0].id;
  let timelineId =
    timelineButtons.find((btn) => btn.getAttribute('aria-pressed') === 'true')?.dataset.briefTimeline ?? config.timelines[1].id;

  const plain = (value) => String(value ?? '').replace(/\|/g, ' ');

  const assemble = (lang) => {
    const { template } = config;
    const picked = config.services
      .filter((service) => selectedServices.has(service.id))
      .map((service) => plain(service.title[lang]));
    const stage = config.stages.find((item) => item.id === stageId) ?? config.stages[0];
    const timeline = config.timelines.find((item) => item.id === timelineId) ?? config.timelines[1];

    return [
      template.greeting[lang],
      '',
      template.intro[lang],
      '',
      `${template.servicesLabel[lang]}: ${picked.length ? picked.join(', ') : template.noService[lang]}`,
      `${template.stageLabel[lang]}: ${stage.label[lang]}`,
      `${template.timelineLabel[lang]}: ${timeline.label[lang]}`,
      `${template.linkLabel[lang]}: `,
      `${template.detailLabel[lang]}: `,
      `${template.contactLabel[lang]}: `,
    ].join('\n');
  };

  const syncUI = () => {
    for (const button of serviceButtons) {
      button.setAttribute('aria-pressed', String(selectedServices.has(button.dataset.briefService)));
    }
    for (const button of stageButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.briefStage === stageId));
    }
    for (const button of timelineButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.briefTimeline === timelineId));
    }
    for (const button of cardButtons) {
      const isAdded = selectedServices.has(button.dataset.service);
      button.setAttribute('aria-pressed', String(isAdded));
      button.classList.toggle('is-picked', isAdded);
      const label = isAdded ? config.labels.added : config.labels.add;
      const th = find('span[lang="th"]', button);
      const en = find('span[lang="en"]', button);
      if (th || en) {
        if (th) th.textContent = label.th;
        if (en) en.textContent = label.en;
      } else {
        button.textContent = label[currentLanguage() === 'en' ? 'en' : 'th'];
      }
    }
    preview.textContent = assemble(currentLanguage());
  };

  for (const button of serviceButtons) {
    button.addEventListener('click', () => {
      const id = button.dataset.briefService;
      if (selectedServices.has(id)) selectedServices.delete(id);
      else selectedServices.add(id);
      syncUI();
    });
  }

  for (const button of stageButtons) {
    button.addEventListener('click', () => {
      stageId = button.dataset.briefStage;
      syncUI();
    });
  }

  for (const button of timelineButtons) {
    button.addEventListener('click', () => {
      timelineId = button.dataset.briefTimeline;
      syncUI();
    });
  }

  onAction('pick-service', (button) => {
    selectedServices.add(button.dataset.service);
    syncUI();
    find('#brief')?.scrollIntoView({ behavior: prefersCalm() ? 'auto' : 'smooth', block: 'start' });
  });

  onAction('send-brief', () => {
    session.set('freelanceBrief', { th: assemble('th'), en: assemble('en') });
    const base = contactAnchor.getAttribute('href');
    location.href = `${base}?topic=freelance#content`;
  });

  onAction('copy-brief', async (button) => {
    const { done, failed } = button.dataset;
    showMessage((await copyText(assemble(currentLanguage()))) ? done : failed);
  });

  onLanguageChange(syncUI);
  syncUI();
}

startBoard();
startBriefBuilder();
