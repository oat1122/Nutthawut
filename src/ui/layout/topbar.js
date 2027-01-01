import { words } from '../../content/interface.js';
import { profile } from '../../content/profile.js';
import { enPath } from '../../content/site.js';
import { icon } from '../components/icons.js';
import { html, newTab } from '../html.js';
import { currentBuildLanguage, hrefTo, text, translated } from '../text.js';

function languageSwitch(page) {
  if (page?.isListed === false) {
    return html`
      <div class="language-switch" role="group" aria-label="ภาษา / Language">
        <button type="button" data-action="set-language" data-language="th" aria-pressed="true" lang="th">
          ไทย
        </button>
        <button type="button" data-action="set-language" data-language="en" aria-pressed="false" lang="en">
          EN
        </button>
      </div>
    `;
  }
  const lang = currentBuildLanguage() === 'en' ? 'en' : 'th';
  const thPath = page?.path ?? '/';
  return html`
    <div class="language-switch" role="group" aria-label="ภาษา / Language">
      <a href="/__th__${thPath.slice(1)}" data-language-link="th" lang="th"${lang === 'th' ? ' aria-current="page"' : ''}>
        ไทย
      </a>
      <a href="${enPath(thPath)}" data-language-link="en" lang="en"${lang === 'en' ? ' aria-current="page"' : ''}>
        EN
      </a>
    </div>
  `;
}

export const topbar = (page) => html`
  <header class="topbar">
    <a class="topbar__brand" href="/"><i>N</i><span>${profile.name}</span></a>
    <button type="button" class="topbar__search" data-action="open-search">
      ${icon('search', 14)}
      ${text(words.searchProjectsOrTools)}
    </button>
    <div class="topbar__actions">
      ${languageSwitch(page)}
      <button type="button" class="icon-button" data-action="switch-theme"
          ${translated('aria-label', words.switchTheme)} ${translated('data-tip', words.switchTheme)}>
        ${icon('sun')}
        ${icon('moon')}
      </button>
      <a class="topbar__cv" ${hrefTo(profile.cv)} ${newTab}>${text(words.openCv)}</a>
    </div>
  </header>
`;
