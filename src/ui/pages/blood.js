import { readFileSync } from 'node:fs';
import { bloodFiles, commit } from '../../content/blood/files.js';
import { bloodNotes } from '../../content/blood/notes.js';
import { bloodLinks, bloodWords, limits, paths, races, repository, tests } from '../../content/pages/blood.js';
import { sections } from '../../content/site.js';
import { bloodCode } from '../components/blood-code.js';
import { breadcrumb } from '../components/breadcrumb.js';
import { buttonLink } from '../components/buttons.js';
import { drawing } from '../components/drawing.js';
import { icon } from '../components/icons.js';
import { stats } from '../components/stats.js';
import { each, escapeHtml, html, newTab } from '../html.js';
import { text, translated } from '../text.js';

const page = sections.find((section) => section.id === 'blood');
const [home] = sections;

const codeFolder = new URL('../../content/blood/code/', import.meta.url);
const number = new Intl.NumberFormat('en-US');

const outsideLink = (href, label) => `<a class="link" href="${href}" ${newTab}>${text(label)}</a>`;

/** Fangs of blood along the top edge. Each one is as wide, long and slow as its three numbers. */
const FANGS = [
  [5, 70, 5.2],
  [3, 34, 4.1],
  [7, 118, 6.4],
  [4, 52, 4.7],
  [9, 84, 5.8],
  [3, 40, 3.9],
  [6, 148, 7],
  [5, 62, 4.4],
  [8, 96, 6.1],
  [4, 44, 5],
  [10, 126, 6.8],
  [3, 30, 4.2],
  [6, 78, 5.5],
  [8, 108, 6.2],
  [4, 48, 4.6],
  [7, 90, 5.9],
  [8, 60, 5.1],
];

const fangs = () => html`
  <div class="blood-fangs" aria-hidden="true">
    ${each(
      FANGS,
      ([width, length, time]) => html`
        <i style="--width: ${width}; --length: ${length}px; --time: ${time}s"></i>
      `,
    )}
  </div>
`;

const heart = () => html`
  <div class="blood-heart" data-blood-heart data-path="${paths[0].id}">
    <button type="button" class="blood-heart__pause" data-blood-pause aria-pressed="false"
        ${translated('aria-label', bloodWords.pause)}>
      ${icon('pause', 14)}
      ${icon('play', 14)}
    </button>
    <div class="blood-heart__drawing" role="img" ${translated('aria-label', bloodWords.heart)}>
      ${drawing('blood-heart')}
    </div>
    <div class="blood-heart__paths" role="group" ${translated('aria-label', bloodWords.choosePath)}>
      ${each(
        paths,
        (path, index) => html`
          <button type="button" data-blood-path="${path.id}" aria-pressed="${!index}">${text(path.name)}</button>
        `,
      )}
    </div>
    ${each(
      paths,
      (path, index) => html`
        <ol class="blood-heart__steps" data-blood-steps="${path.id}"${index ? ' hidden' : ''}>
          ${each(path.steps, (step, at) => `<li style="--at: ${at}">${text(step)}</li>`)}
        </ol>
      `,
    )}
  </div>
`;

const hero = () => html`
  <section class="blood-hero">
    ${fangs()}
    <div class="blood-hero__words">
      <h1>
        <span class="blood-hero__name" data-word="BLOOD">BLOOD</span>
        <span class="blood-hero__claim">${text(bloodWords.claim)}</span>
      </h1>
      <p class="lead">${text(bloodWords.introduction)}</p>
      <div class="button-row">
        ${buttonLink('#code', text(bloodWords.seeCode), { style: 'accent' })}
        ${buttonLink(bloodLinks.repository, text(bloodWords.openRepository), { opensNewTab: true })}
      </div>
    </div>
    ${heart()}
  </section>
`;

const lane = (name, race, answers) => html`
  <div class="blood-race__lane blood-race__lane--${name.toLowerCase()}">
    <b>${name}</b>
    <span class="blood-race__track">
      <i data-race-bar="${name.toLowerCase()}" style="--share: ${answers / race.blood}"></i>
    </span>
    <span class="blood-race__answers">
      <strong data-race-number="${name.toLowerCase()}">${number.format(answers)}</strong>
      <small>${text(bloodWords.perSecond)}</small>
    </span>
  </div>
`;

const speed = () => html`
  <section class="section" id="speed">
    <h2 class="heading-2 blood-title">${text(bloodWords.speed)}</h2>
    <p class="muted section__note">${text(bloodWords.speedNote)}</p>
    <div class="blood-race" data-blood-race>
      <div class="blood-race__tasks" role="group" ${translated('aria-label', bloodWords.chooseTask)}>
        ${each(
          races,
          (race, index) => html`
            <button type="button" aria-pressed="${!index}" data-python="${race.python}" data-blood="${race.blood}"
                data-times="${race.times}">
              ${text(race.name)}
            </button>
          `,
        )}
      </div>
      <div class="blood-race__lanes">
        ${lane('Python', races[0], races[0].python)}
        ${lane('Blood', races[0], races[0].blood)}
      </div>
      <div class="blood-race__result">
        <p><strong data-race-times>${races[0].times}</strong> ${text(bloodWords.timesFaster)}</p>
        <button type="button" class="button" data-race-again>${text(bloodWords.raceAgain)}</button>
      </div>
    </div>
    <div class="blood-truth">
      <h3 class="heading-3">${text(bloodWords.notTheLanguage)}</h3>
      <p>${text(bloodWords.notTheLanguageText)}</p>
      <p class="small">${text(bloodWords.conditions)} ${outsideLink(bloodLinks.report, bloodWords.fullReport)}</p>
    </div>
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
      <div class="blood-code__points">
        <h3>${text(bloodWords.worthSeeing)}</h3>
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
      <h2 class="heading-2 blood-title">${text(bloodWords.code)}</h2>
      ${outsideLink(bloodLinks.server, bloodWords.everyFile)}
    </div>
    <p class="muted section__note">${text(bloodWords.codeNote(bloodFiles.length))}</p>
    <div class="blood-code" data-blood-code>
      <div class="blood-code__list" role="group" ${translated('aria-label', bloodWords.files)}>
        ${each(
          bloodFiles,
          (file, index) => html`
            <button type="button" data-code-open="${fileId(file)}" aria-pressed="${!index}">
              ${icon('blood')}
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

const note = (item, index) => html`
  <details class="blood-note" name="blood-note"${index ? '' : ' open'}>
    <summary>
      <em>${String(index + 1).padStart(2, '0')}</em>
      <b>${text(item.title)}</b>
      <code translate="no">${escapeHtml(item.error)}</code>
      ${icon('chevron')}
    </summary>
    <div class="blood-note__body">
      <dl>
        ${each(
          ['symptom', 'cause', 'fix'],
          (part, at) => html`
            <div style="--at: ${at}"><dt>${text(bloodWords[part])}</dt><dd>${text(item[part])}</dd></div>
          `,
        )}
      </dl>
      ${
        item.more
          ? html`
            <ul class="blood-note__more">
              ${each(
                item.more,
                (other) => html`
                  <li><code translate="no">${escapeHtml(other.error)}</code><span>${text(other.fix)}</span></li>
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
      <h2 class="heading-2 blood-title">${text(bloodWords.notes)}</h2>
      ${outsideLink(bloodLinks.notes, bloodWords.everyNote)}
    </div>
    <p class="muted section__note">${text(bloodWords.notesNote(bloodNotes.length))}</p>
    <div class="blood-notes">${each(bloodNotes, note)}</div>
  </section>
`;

const proof = () => html`
  <section class="section">
    <h2 class="heading-2 blood-title">${text(bloodWords.tested)}</h2>
    <div class="blood-tests">${stats(tests)}</div>
    <h3 class="heading-3 blood-limits__title">${text(bloodWords.limits)}</h3>
    <ul class="blood-limits">${each(limits, (limit) => `<li>${text(limit)}</li>`)}</ul>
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
  title: 'Blood',
  description: bloodWords.description,
  script: 'blood',
  skin: 'blood',
  body: [
    breadcrumb([{ label: text(home.name), href: home.path }, { label: text(page.name) }]),
    hero(),
    speed(),
    code(),
    notes(),
    proof(),
    credit(),
  ].join('\n'),
});
