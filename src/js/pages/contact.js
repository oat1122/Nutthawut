// The message to me. It is only written here: the visitor's own email app sends it.
import { copyText } from '../core/clipboard.js';
import { find, findAll } from '../core/dom.js';
import { currentLanguage, onLanguageChange } from '../core/language.js';
import { showMessage } from '../core/message.js';

const form = find('[data-mail]');
const field = find('[data-mail-text]', form);
const link = find('[data-mail-link]', form);
const buttons = findAll('[data-topic]', form);
const topics = JSON.parse(find('[data-mail-topics]', form).textContent);

const drafts = new Map(); // what the visitor wrote, for each topic and language
let current = 0;

const draftKey = () => `${current} ${currentLanguage()}`;

function updateLink() {
  const subject = encodeURIComponent(topics[current].name[currentLanguage()]);
  const body = encodeURIComponent(field.value.replace(/\n/g, '\r\n'));
  link.href = `mailto:${form.dataset.email}?subject=${subject}&body=${body}`;
}

function showDraft() {
  const draft = drafts.get(draftKey());
  field.value = draft?.trim() ? draft : topics[current].message[currentLanguage()];
  updateLink();
}

for (const button of buttons) {
  button.addEventListener('click', () => {
    current = Number(button.dataset.topic);
    for (const item of buttons) item.setAttribute('aria-pressed', item === button);
    showDraft();
  });
}

field.addEventListener('input', () => {
  drafts.set(draftKey(), field.value);
  updateLink();
});

find('[data-mail-copy]', form).addEventListener('click', async ({ currentTarget }) => {
  const { done, failed } = currentTarget.dataset;
  showMessage((await copyText(field.value)) ? done : failed);
});

onLanguageChange(showDraft);
showDraft();
