import { words } from '../../content/interface.js';
import { contactWords, mailTopics } from '../../content/pages/contact.js';
import { lookingFor, profile } from '../../content/profile.js';
import { sectionById } from '../../content/site.js';
import { sectionBreadcrumb } from '../components/breadcrumb.js';
import { pageHeader } from '../components/page-header.js';
import { each, escapeHtml, html, jsonForScript, newTab } from '../html.js';
import { currentBuildLanguage, hrefTo, text, translated } from '../text.js';

const page = sectionById('contact');

const mailForm = () => html`
  <div class="mail__form" data-mail data-email="${profile.email}">
    <div class="mail__field">
      <span>${text(contactWords.to)}</span>
      <span class="mail__address">
        <span>${profile.email}</span>
        <button type="button" data-action="copy-email" data-email="${profile.email}"
            ${translated('data-done', words.emailCopied)}>
          ${text(words.copy)}
        </button>
      </span>
    </div>
    <div class="mail__field">
      <span>${text(contactWords.about)}</span>
      <span class="mail__topics" role="group" ${translated('aria-label', contactWords.pickTopic)}>
        ${each(
          mailTopics,
          (topic, index) => html`
            <button type="button" data-topic="${index}" data-topic-id="${topic.id}" aria-pressed="${!index}">${text(topic.name)}</button>
          `,
        )}
      </span>
    </div>
    <textarea data-mail-text ${translated('aria-label', contactWords.message)} spellcheck="false">
      ${escapeHtml(mailTopics[0].message[currentBuildLanguage() === 'en' ? 'en' : 'th'])}
    </textarea>
    <div class="mail__actions">
      <a class="button button--accent" data-mail-link href="mailto:${profile.email}">
        ${text(contactWords.openMailApp)}
      </a>
      <button type="button" class="button" data-mail-copy ${translated('data-done', contactWords.copied)}
          ${translated('data-failed', contactWords.notCopied)}>
        ${text(contactWords.copyMessage)}
      </button>
      <span class="note">
        ${text(contactWords.nothingIsSent)}
      </span>
    </div>
    <script type="application/json" data-mail-topics>${jsonForScript(mailTopics)}</script>
  </div>
`;

const contactLink = (href, name, detail) =>
  `<a ${hrefTo(href)} ${newTab}><b>${name}</b><span>${text(detail)}</span></a>`;

export const contactPage = () => ({
  id: page.id,
  path: page.path,
  title: contactWords.seoTitle,
  description: contactWords.description,
  script: 'contact',
  body: html`
    ${sectionBreadcrumb(page)}
    ${pageHeader(contactWords.title, contactWords.note)}
    <div class="mail">
      ${mailForm()}
      <div class="contact-links">
        ${contactLink(profile.cv, 'CV', contactWords.cv)}
        ${contactLink(profile.linkedin, 'LinkedIn', contactWords.linkedin)}
        ${contactLink(profile.github, 'GitHub', contactWords.github)}
        <p>
          ${text(lookingFor.invitation)}
        </p>
      </div>
    </div>
  `,
});
