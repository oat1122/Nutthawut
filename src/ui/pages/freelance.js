import { words } from '../../content/interface.js';
import {
  briefOptions,
  deskLanes,
  freelanceFaqs,
  freelanceServices,
  freelanceWords,
  workSteps,
} from '../../content/pages/freelance.js';
import { profile } from '../../content/profile.js';
import { projectById } from '../../content/projects/index.js';
import { sectionById } from '../../content/site.js';
import { sectionBreadcrumb } from '../components/breadcrumb.js';
import { buttonLink } from '../components/buttons.js';
import { closing } from '../components/closing.js';
import { drawing } from '../components/drawing.js';
import { icon } from '../components/icons.js';
import { technology } from '../components/logos.js';
import { each, html, jsonForScript } from '../html.js';
import { currentBuildLanguage, plain, text, translated, wholeWords } from '../text.js';

const page = sectionById('freelance');

function buildBriefText(language, serviceIds, stageId, timelineId) {
  const { template, stages, timelines } = briefOptions;
  const picked = freelanceServices
    .filter((service) => serviceIds.includes(service.id))
    .map((service) => plain(service.title[language]));
  const stage = stages.find((item) => item.id === stageId) ?? stages[0];
  const timeline = timelines.find((item) => item.id === timelineId) ?? timelines[1];

  return [
    template.greeting[language],
    '',
    template.intro[language],
    '',
    `${template.servicesLabel[language]}: ${picked.length ? picked.join(', ') : template.noService[language]}`,
    `${template.stageLabel[language]}: ${stage.label[language]}`,
    `${template.timelineLabel[language]}: ${timeline.label[language]}`,
    `${template.linkLabel[language]}: `,
    `${template.detailLabel[language]}: `,
    `${template.contactLabel[language]}: `,
  ].join('\n');
}

const heroBoard = () => html`
  <figure class="freelance-board" data-freelance-board data-lane="0">
    <div class="freelance-board__head">
      <span>${text(freelanceWords.boardTitle)}</span>
      <button type="button" class="freelance-board__pause" data-freelance-pause aria-pressed="false"
          ${translated('aria-label', freelanceWords.pauseBoard)}>
        ${icon('pause', 14)}
        ${icon('play', 14)}
      </button>
    </div>
    <div class="freelance-board__canvas" role="img" ${translated('aria-label', freelanceWords.boardLabel)}>
      ${drawing('freelance-desk')}
    </div>
    <p class="freelance-board__flow" data-lane-flow>
      ${text(deskLanes[0].flow)}
    </p>
    <div class="freelance-board__lanes" role="group" ${translated('aria-label', freelanceWords.boardTitle)}>
      ${each(
        deskLanes,
        (lane, index) => html`
          <button type="button" class="freelance-board__lane${index ? '' : ' is-active'}"
              data-lane-index="${index}" aria-pressed="${!index}">
            ${text(lane.short)}
          </button>
        `,
      )}
    </div>
    <script type="application/json" data-desk-lanes>${jsonForScript(deskLanes)}</script>
  </figure>
`;

const hero = () => html`
  <section class="freelance-hero">
    <div class="freelance-hero__copy">
      <p class="freelance-hero__kicker">${text(freelanceWords.kicker)}</p>
      <h1 class="heading-1 heading-1--text">${text(freelanceWords.claim)}</h1>
      <p class="lead">${text(freelanceWords.introduction)}</p>
      <div class="button-row">
        ${buttonLink('#brief', text(freelanceWords.startBrief), { style: 'accent' })}
        ${buttonLink('/work/', text(freelanceWords.seePastWork))}
      </div>
    </div>
    ${heroBoard()}
  </section>
`;

const serviceCard = (service) => html`
  <article class="freelance-card" id="service-${service.id}">
    <div class="freelance-card__top">
      <h3 class="heading-3">${text(service.title)}</h3>
      <p class="freelance-card__summary">${text(service.summary)}</p>
    </div>
    <div class="freelance-card__body">
      <p class="freelance-card__label">${text(freelanceWords.deliverablesLabel)}</p>
      <ul class="freelance-card__list">
        ${each(service.deliverables, (item) => `<li><span>${text(item)}</span></li>`)}
      </ul>
      <ul class="freelance-card__tools">
        ${each(service.tools, (tool) => `<li>${technology(tool)}</li>`)}
      </ul>
    </div>
    <footer class="freelance-card__foot">
      <div class="freelance-card__proof">
        <span class="freelance-card__label">${text(freelanceWords.proofLabel)}</span>
        <div>
          ${each(
            service.projects,
            (id) => html`
              <a class="link" href="/work/${id}/">${wholeWords(projectById(id).name)}</a>
            `,
          )}
        </div>
      </div>
      <button type="button" class="button freelance-card__pick" data-action="pick-service"
          data-service="${service.id}" aria-pressed="false">
        ${text(freelanceWords.addToBrief)}
      </button>
    </footer>
  </article>
`;

const services = () => html`
  <section class="section" id="services">
    <h2 class="heading-2">${text(freelanceWords.servicesTitle)}</h2>
    <p class="muted section__note">${text(freelanceWords.servicesNote)}</p>
    <div class="freelance-services">${each(freelanceServices, serviceCard)}</div>
  </section>
`;

const briefBuilder = () => {
  const defaultServices = ['erp'];
  const defaultStage = briefOptions.stages[0].id;
  const defaultTimeline = briefOptions.timelines[1].id;
  const defaultLang = currentBuildLanguage() === 'en' ? 'en' : 'th';
  const defaultPreview = buildBriefText(defaultLang, defaultServices, defaultStage, defaultTimeline);
  const config = {
    services: freelanceServices.map((service) => ({ id: service.id, title: service.title })),
    stages: briefOptions.stages,
    timelines: briefOptions.timelines,
    template: briefOptions.template,
    labels: {
      add: freelanceWords.addToBrief,
      added: freelanceWords.addedToBrief,
    },
  };

  return html`
    <section class="section" id="brief">
      <h2 class="heading-2">${text(freelanceWords.briefTitle)}</h2>
      <p class="muted section__note">${text(freelanceWords.briefNote)}</p>
      <div class="brief-builder" data-brief-builder>
        <div class="brief-builder__controls">
          <div class="brief-builder__group">
            <p class="brief-builder__label">${text(freelanceWords.briefServicesLabel)}</p>
            <div class="brief-builder__chips" role="group"
                ${translated('aria-label', freelanceWords.briefServicesLabel)}>
              ${each(
                freelanceServices,
                (service) => html`
                  <button type="button" class="brief-chip" data-brief-service="${service.id}"
                      aria-pressed="${defaultServices.includes(service.id)}">
                    ${text(service.title)}
                  </button>
                `,
              )}
            </div>
          </div>
          <div class="brief-builder__group">
            <p class="brief-builder__label">${text(freelanceWords.briefStageLabel)}</p>
            <div class="brief-builder__chips" role="group"
                ${translated('aria-label', freelanceWords.briefStageLabel)}>
              ${each(
                briefOptions.stages,
                (stage) => html`
                  <button type="button" class="brief-chip" data-brief-stage="${stage.id}"
                      aria-pressed="${stage.id === defaultStage}">
                    ${text(stage.label)}
                  </button>
                `,
              )}
            </div>
          </div>
          <div class="brief-builder__group">
            <p class="brief-builder__label">${text(freelanceWords.briefTimelineLabel)}</p>
            <div class="brief-builder__chips" role="group"
                ${translated('aria-label', freelanceWords.briefTimelineLabel)}>
              ${each(
                briefOptions.timelines,
                (timeline) => html`
                  <button type="button" class="brief-chip" data-brief-timeline="${timeline.id}"
                      aria-pressed="${timeline.id === defaultTimeline}">
                    ${text(timeline.label)}
                  </button>
                `,
              )}
            </div>
          </div>
        </div>
        <div class="brief-builder__output">
          <p class="brief-builder__label">${text(freelanceWords.briefPreviewLabel)}</p>
          <pre class="brief-builder__preview" data-brief-preview>${defaultPreview}</pre>
          <p class="small muted">${text(freelanceWords.briefQuoteNote)}</p>
          <div class="button-row">
            <button type="button" class="button button--accent" data-action="send-brief">
              ${text(freelanceWords.sendBrief)}
            </button>
            <button type="button" class="button" data-action="copy-brief"
                ${translated('data-done', freelanceWords.briefCopied)}
                ${translated('data-failed', freelanceWords.briefCopyFailed)}>
              ${text(freelanceWords.copyBrief)}
            </button>
            <a href="/contact/" data-brief-contact hidden>${text(words.contactMe)}</a>
          </div>
        </div>
        <script type="application/json" data-brief-config>${jsonForScript(config)}</script>
      </div>
    </section>
  `;
};

const processSection = () => html`
  <section class="section" id="process">
    <h2 class="heading-2">${text(freelanceWords.processTitle)}</h2>
    <ol class="freelance-process">
      ${each(
        workSteps,
        (step, index) => html`
          <li>
            <em>${String(index + 1).padStart(2, '0')}</em>
            <h3 class="heading-3">${text(step.title)}</h3>
            <p>${text(step.text)}</p>
          </li>
        `,
      )}
    </ol>
    <p class="freelance-ownership">${text(freelanceWords.ownershipNote)}</p>
  </section>
`;

const faqSection = () => html`
  <section class="section" id="faq">
    <h2 class="heading-2">${text(freelanceWords.faqTitle)}</h2>
    <p class="muted section__note">${text(freelanceWords.faqNote)}</p>
    <div class="freelance-faqs">
      ${each(
        freelanceFaqs,
        (item) => html`
          <details class="freelance-faq" name="freelance-faq">
            <summary>
              <b>${text(item.question)}</b>
              ${icon('chevron')}
            </summary>
            <div class="freelance-faq__body">
              <p>${text(item.answer)}</p>
            </div>
          </details>
        `,
      )}
    </div>
  </section>
`;

export const freelancePage = () => ({
  id: page.id,
  path: page.path,
  title: freelanceWords.seoTitle,
  description: freelanceWords.description,
  script: 'freelance',
  body: [
    sectionBreadcrumb(page),
    hero(),
    services(),
    briefBuilder(),
    processSection(),
    faqSection(),
    closing(
      buttonLink('/contact/', text(words.contactMe), { style: 'accent' }) +
        buttonLink(profile.cv, text(words.openCv), { opensNewTab: true }),
    ),
  ].join('\n'),
});
