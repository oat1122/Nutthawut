import { readFileSync } from 'node:fs';
import { bloodFiles, commit } from '../../content/blood/files.js';
import { bloodNotes } from '../../content/blood/notes.js';
import { bloodLinks, bloodWords, limits, repository, situations, speeds, tests } from '../../content/pages/blood.js';
import { sections } from '../../content/site.js';
import { bloodCode } from '../components/blood-code.js';
import { breadcrumb } from '../components/breadcrumb.js';
import { buttonLink } from '../components/buttons.js';
import { drawing } from '../components/drawing.js';
import { icon } from '../components/icons.js';
import { each, escapeHtml, html, newTab } from '../html.js';
import { text, translated } from '../text.js';

const page = sections.find((section) => section.id === 'blood');
const [home] = sections;

const codeFolder = new URL('../../content/blood/code/', import.meta.url);
const number = new Intl.NumberFormat('en-US');

const outsideLink = (href, label) => `<a class="link" href="${href}" ${newTab}>${text(label)}</a>`;

const heart = () => html`
  <figure class="blood-heart" data-blood-heart>
    ${drawing('blood-heart')}
    <canvas role="img" ${translated('aria-label', bloodWords.heart)}></canvas>
    <figcaption>
      <span>${text(bloodWords.heartCaption)}</span>
      <button type="button" class="blood-heart__pause" data-blood-pause aria-pressed="false"
          ${translated('aria-label', bloodWords.pause)}>
        ${icon('pause', 14)}
        ${icon('play', 14)}
      </button>
    </figcaption>
  </figure>
`;

const hero = () => html`
  <section class="blood-hero">
    <div>
      <h1 class="heading-1 heading-1--text">${text(bloodWords.claim)}</h1>
      <p class="lead">${text(bloodWords.introduction)}</p>
      <div class="button-row">
        ${buttonLink('#code', text(bloodWords.seeCode), { style: 'accent' })}
        ${buttonLink(bloodLinks.repository, text(bloodWords.openRepository), { opensNewTab: true })}
      </div>
    </div>
    ${heart()}
  </section>
`;

const most = Math.max(...speeds.map(({ times }) => times));

const speed = () => html`
  <section class="section" id="speed">
    <h2 class="heading-2">${text(bloodWords.speed)}</h2>
    <p class="muted section__note">${text(bloodWords.speedNote)}</p>
    <table class="blood-speed">
      <thead>
        <tr>
          <th scope="col">${text(bloodWords.task)}</th>
          <th scope="col" class="blood-speed__times">${text(bloodWords.faster)}</th>
          <th scope="col">Python</th>
          <th scope="col">Blood</th>
        </tr>
      </thead>
      <tbody>
        ${each(
          speeds,
          ({ name, times, python, blood }) => html`
            <tr>
              <th scope="row">${text(name)}</th>
              <td class="blood-speed__times">
                <span><i style="--share: ${times / most}"></i>${text(bloodWords.times(times))}</span>
              </td>
              <td data-name="Python">${number.format(python)}</td>
              <td data-name="Blood">${number.format(blood)}</td>
            </tr>
          `,
        )}
      </tbody>
    </table>
    <div class="blood-words">
      <p>${text(bloodWords.notTheLanguage)}</p>
      <p class="small muted">${text(bloodWords.conditions)} ${outsideLink(bloodLinks.report, bloodWords.fullReport)}</p>
    </div>
  </section>
`;

const inside = () => html`
  <section class="section">
    <h2 class="heading-2">${text(bloodWords.inside)}</h2>
    <div class="blood-words">${each(situations, (situation) => `<p>${text(situation)}</p>`)}</div>
  </section>
`;

const fileId = (file) => `code-${file.path.replace(/\W+/g, '-')}`;

function codeFile(file, index) {
  const code = readFileSync(new URL(file.path, codeFolder), 'utf8');
  const address = `${repository}/blob/${commit}/bukuserver-blood/${file.path}`;
  return html`
    <article class="blood-code__file" id="${fileId(file)}" data-code-file${index ? ' hidden' : ''}>
      <header>
        <b>${file.path}</b>
        <button type="button" data-code-copy ${translated('data-done', bloodWords.copied)}
            ${translated('data-failed', bloodWords.copyFailed)}>
          ${text(bloodWords.copyFile)}
        </button>
        <a href="${address}" ${newTab}>${text(bloodWords.onGitHub)}</a>
      </header>
      <div class="blood-code__points" role="group" ${translated('aria-label', bloodWords.worthSeeing)}>
        ${each(
          file.points,
          ({ lines: [from, to], text: point }) => html`
            <button type="button" data-from="${from}" data-to="${to}" aria-pressed="false">
              <em>${text(bloodWords.lines(from, to))}</em>
              ${text(point)}
            </button>
          `,
        )}
      </div>
      <pre class="blood-code__text" tabindex="0" translate="no" aria-label="${file.path}"><code>${bloodCode(code)}</code></pre>
    </article>
  `;
}

const code = () => html`
  <section class="section" id="code">
    <div class="section__header">
      <h2 class="heading-2">${text(bloodWords.code)}</h2>
      ${outsideLink(bloodLinks.server, bloodWords.everyFile)}
    </div>
    <p class="muted section__note">${text(bloodWords.codeNote(bloodFiles.length))}</p>
    <div class="blood-code" data-blood-code>
      <div class="blood-code__list" role="group" ${translated('aria-label', bloodWords.files)}>
        ${each(
          bloodFiles,
          (file, index) => html`
            <button type="button" data-code-open="${fileId(file)}" aria-pressed="${!index}">
              <b>${file.path}</b>
              <span>${text(file.about)}</span>
            </button>
          `,
        )}
      </div>
      <div class="blood-code__files">${each(bloodFiles, codeFile)}</div>
    </div>
  </section>
`;

const note = (item) => html`
  <details class="blood-note" name="blood-note">
    <summary>
      <b>${text(item.title)}</b>
      <code translate="no">${escapeHtml(item.error)}</code>
      ${icon('chevron')}
    </summary>
    <div class="blood-note__body">
      <p>${text(item.problem)}</p>
      <p>${text(item.fix)}</p>
      ${
        item.more
          ? html`
            <ul class="blood-note__more">
              ${each(
                item.more,
                (other) => html`
                  <li><code translate="no">${escapeHtml(other.error)}</code> ${text(other.fix)}</li>
                `,
              )}
            </ul>
          `
          : ''
      }
      ${outsideLink(`${repository}/blob/${commit}/.claude/knowledge/${item.file}`, bloodWords.readNote)}
    </div>
  </details>
`;

const notes = () => html`
  <section class="section" id="knowless">
    <div class="section__header">
      <h2 class="heading-2">${text(bloodWords.notes)}</h2>
      ${outsideLink(bloodLinks.notes, bloodWords.everyNote)}
    </div>
    <p class="muted section__note">${text(bloodWords.notesNote(bloodNotes.length))}</p>
    <div class="blood-notes">${each(bloodNotes, note)}</div>
  </section>
`;

const list = (title, items) => html`
  <div>
    <h2 class="heading-2">${text(title)}</h2>
    <ul>${each(items, (item) => `<li>${text(item)}</li>`)}</ul>
  </div>
`;

const state = () => html`
  <section class="section blood-state">
    ${list(bloodWords.tested, tests)}
    ${list(bloodWords.limits, limits)}
  </section>
`;

const credit = () => html`
  <section class="closing">
    <p class="blood-credit">${text(bloodWords.credit)}</p>
    <div class="button-row">
      ${buttonLink(bloodLinks.original, text(bloodWords.originalProject), { opensNewTab: true })}
      ${buttonLink(bloodLinks.language, text(bloodWords.aboutLanguage), { opensNewTab: true })}
    </div>
  </section>
`;

export const bloodPage = () => ({
  id: page.id,
  path: page.path,
  title: bloodWords.seoTitle,
  description: bloodWords.description,
  script: 'blood',
  skin: 'blood',
  body: [
    breadcrumb([{ label: text(home.name), href: home.path }, { label: text(page.name) }]),
    hero(),
    speed(),
    inside(),
    code(),
    notes(),
    state(),
    credit(),
  ].join('\n'),
});
