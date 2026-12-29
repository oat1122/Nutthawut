import { words } from '../../content/interface.js';
import { abilities, floors, homeWords, introduction, strengths } from '../../content/pages/home.js';
import { lookingFor, profile, sideProjects } from '../../content/profile.js';
import { projectById, projects } from '../../content/projects/index.js';
import { site } from '../../content/site.js';
import { buttonLink } from '../components/buttons.js';
import { closing } from '../components/closing.js';
import { drawing } from '../components/drawing.js';
import { icon } from '../components/icons.js';
import { jobList } from '../components/jobs.js';
import { logo, technology } from '../components/logos.js';
import { pointData, replayButton, screenPicture, stageView } from '../components/stage.js';
import { stats } from '../components/stats.js';
import { inListOrder, statusDot, statusName } from '../components/status.js';
import { each, escapeHtml, html } from '../html.js';
import { text, translated } from '../text.js';

const sectionHeader = (title, href, link) => html`
  <div class="section__header">
    <h2 class="heading-2">${text(title)}</h2>
    <a class="link" href="${href}">${text(link)}</a>
  </div>
`;

const whoIAm = () => html`
  <div class="hero__intro">
    <div class="hero__who">
      <p class="hero__thai-name" lang="th">${profile.thaiName}</p>
      <h1 class="hero__name">
        ${each(
          profile.name.split(' '),
          (part, index) => html`
            <span${index ? ' class="hero__highlight"' : ''}>${part}</span>
          `,
        )}
      </h1>
      <p class="hero__role">${text(introduction.role)}</p>
      <p class="hero__claim">${text(introduction.claim)}</p>
      <p class="hero__approach">${text(introduction.approach)}</p>
      <p class="hero__looking">
        ${text(lookingFor.short)}
      </p>
      <div class="button-row">
        ${buttonLink('/work/', text(words.seeMyWork), { style: 'dark' })}
        ${buttonLink('/contact/', text(words.contactMe))}
      </div>
    </div>
    ${stats(introduction.numbers)}
  </div>
`;

const factory = () => html`
  <div class="factory" data-factory>
    <h2 class="factory__title">
      <span>
        ${text(homeWords.factory)}
      </span>
      <button type="button" class="factory__pause" data-factory-pause
          ${translated('aria-label', homeWords.pauseDrawings)}>
        ${icon('pause', 14)}
        ${icon('play', 14)}
      </button>
    </h2>
    <div class="factory__building" data-floor="0" role="group"
        ${translated('aria-label', homeWords.factoryFloors)}>
      <div class="factory__roof">${drawing('roof')}</div>
      ${each(
        floors,
        (floor, index) => html`
          <button type="button" class="factory__floor factory__floor--${index + 1}${index ? '' : ' is-active'}"
              aria-pressed="${!index}">
            <i></i>
            <span class="factory__scene">${drawing(`floor-${index + 1}`)}</span>
            <span class="factory__label"><b>${text(floor.name)}</b><em>${text(floor.text)}</em></span>
          </button>
        `,
      )}
      <div class="factory__lift">${drawing('car')}</div>
    </div>
  </div>
`;

const whatICanDo = () => html`
  <section class="section">
    ${sectionHeader(homeWords.abilities, '/tools/', homeWords.everyTool)}
    <div class="abilities" data-abilities>
      ${each(
        abilities,
        (ability) => html`
          <article class="ability">
            <div class="ability__picture">${drawing(ability.drawing)}</div>
            <div class="ability__text">
              <h3>${text(ability.title)}</h3>
              <p>${text(ability.text)}</p>
              <ul>${each(ability.tools, (tool) => `<li>${technology(tool)}</li>`)}</ul>
              <a class="link" href="/work/${ability.project}/">${text(ability.link)}</a>
            </div>
          </article>
        `,
      )}
    </div>
  </section>
`;

const experience = () => html`
  <section class="section">
    ${sectionHeader(homeWords.jobs, '/about/', homeWords.jobDetails)}
    ${jobList()}
  </section>
`;

function myStrengths() {
  const screenOf = ({ project, screen }) => projectById(project).screens.find((item) => item.id === screen);
  const title = (strength) => `${logo(projectById(strength.project).logo)}<b>${text(strength.name)}</b>`;

  const item = (strength, index) => html`
    <li class="${index ? '' : 'is-active'}" ${pointData({ ...strength, scene: 0 })}>
      <button type="button" aria-pressed="${!index}">
        ${icon('tick')}
        <span>${text(strength.claim)}</span>
      </button>
      <div class="strengths__proof">
        <p>${text(strength.proof)}</p>
        <a class="link" href="/work/${strength.project}/">${text(strength.link)}</a>
      </div>
      <template data-stage-title>${title(strength)}</template>
      <template data-screen-title>${text(screenOf(strength).title)}</template>
    </li>
  `;

  return html`
    <section class="section">
      ${sectionHeader(homeWords.strengths, '/about/', homeWords.howIWork)}
      <div class="strengths" data-strengths>
        <figure class="stage">
          <header>
            <span class="stage__title" data-stage-title-here>${title(strengths[0])}</span>
            <span class="stage__gap"></span>
            ${replayButton()}
            <button type="button" class="stage__enlarge" data-enlarge
                ${translated('aria-label', words.fullPicture)}>
              ${icon('enlarge', 14)}
              ${text(words.viewFullSize)}
            </button>
          </header>
          ${stageView(strengths.map(screenOf), { loadLater: true })}
          <figcaption class="stage__caption">${text(words.screensAreRedrawn)}</figcaption>
        </figure>
        <ul class="strengths__list" ${translated('aria-label', homeWords.strengthsList)}>
          ${each(strengths, item)}
        </ul>
      </div>
    </section>
  `;
}

const everythingBuilt = () => html`
  <section class="section">
    ${sectionHeader(homeWords.projectsBuilt(projects.length), '/work/', homeWords.browseByType)}
    <ul class="project-wall">
      ${each(
        inListOrder(projects),
        (project) => html`
          <li>
            <a href="/work/${project.id}/">
              <span class="project-wall__picture">${screenPicture(project.screens[0].id, { lazy: true })}</span>
              <b>${escapeHtml(project.name)}</b>
              <em>${statusDot(project.status)}${text(statusName(project.status))}</em>
            </a>
          </li>
        `,
      )}
      <li class="project-wall__more">
        <a href="/work/"><b>${text(homeWords.allWork)}</b>${icon('chevron')}</a>
      </li>
    </ul>
  </section>
`;

const otherThings = () => html`
  <section class="section">
    <h2 class="heading-2">${text(homeWords.sideProjects)}</h2>
    <ul class="side-projects">
      ${each(
        sideProjects,
        (item) => html`
          <li>${drawing(item.icon)}<div><b>${text(item.title)}</b><p>${text(item.text)}</p></div></li>
        `,
      )}
    </ul>
  </section>
`;

export const homePage = () => ({
  id: 'home',
  path: '/',
  title: site.title,
  description: site.description,
  script: 'home',
  body: [
    `<section class="hero">${whoIAm()}${factory()}</section>`,
    whatICanDo(),
    experience(),
    myStrengths(),
    everythingBuilt(),
    otherThings(),
    closing(
      buttonLink('/contact/', text(words.contactMe), { style: 'accent' }) +
        buttonLink(profile.cv, text(words.openCv), { opensNewTab: true }),
    ),
  ].join('\n'),
});
