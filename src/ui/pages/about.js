import { words } from '../../content/interface.js';
import { aboutWords } from '../../content/pages/about.js';
import { profile, sideProjects, waysOfWorking } from '../../content/profile.js';
import { sectionById } from '../../content/site.js';
import { sectionBreadcrumb } from '../components/breadcrumb.js';
import { buttonLink } from '../components/buttons.js';
import { closing } from '../components/closing.js';
import { jobList } from '../components/jobs.js';
import { each, html } from '../html.js';
import { text } from '../text.js';

const page = sectionById('about');

export const aboutPage = () => ({
  id: page.id,
  path: page.path,
  title: aboutWords.seoTitle,
  description: aboutWords.introduction,
  body: html`
    ${sectionBreadcrumb(page)}
    <section class="bio">
      <h1 class="heading-1 heading-1--text">
        ${text(aboutWords.title)}
      </h1>
      <p class="lead">${text(aboutWords.introduction)}</p>
      <div class="button-row">
        ${buttonLink(profile.cv, text(words.openCv), { style: 'accent', opensNewTab: true })}
        ${buttonLink(profile.linkedin, 'LinkedIn', { opensNewTab: true })}
        ${buttonLink(profile.github, 'GitHub', { opensNewTab: true })}
      </div>
    </section>
    <section class="section">
      <h2 class="heading-2">${text(aboutWords.jobs)}</h2>
      ${jobList({ withDetails: true })}
    </section>
    <section class="section">
      <h2 class="heading-2">${text(aboutWords.howIWork)}</h2>
      <div class="ways">
        ${each(
          waysOfWorking,
          (way) => html`
            <div><h3 class="heading-3">${text(way.title)}</h3><p>${text(way.text)}</p></div>
          `,
        )}
      </div>
    </section>
    <section class="section">
      <div class="section__header">
        <h2 class="heading-2">
          ${text(aboutWords.sideProjects)}
        </h2>
        <a class="link" href="/freelance/">${text(aboutWords.seeFreelance)}</a>
      </div>
      <dl class="definitions">
        ${each(sideProjects, (item) => `<div><dt>${text(item.title)}</dt><dd>${text(item.text)}</dd></div>`)}
      </dl>
    </section>
    ${closing(
      buttonLink('/contact/', text(words.contactMe), { style: 'accent' }) +
        buttonLink('/work/', text(words.seeMyWork)),
    )}
  `,
});
