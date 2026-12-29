import { words } from '../../content/interface.js';
import { profile } from '../../content/profile.js';
import { icon } from '../components/icons.js';
import { html, newTab } from '../html.js';
import { hrefTo, text, translated } from '../text.js';

export const topbar = () => html`
  <header class="topbar">
    <a class="topbar__brand" href="/"><i>N</i><span>${profile.name}</span></a>
    <button type="button" class="topbar__search" data-action="open-search">
      ${icon('search', 14)}
      ${text(words.searchProjectsOrTools)}
    </button>
    <div class="topbar__actions">
      <div class="language-switch" role="group" aria-label="ภาษา / Language">
        <button type="button" data-action="set-language" data-language="th" aria-pressed="true" lang="th">
          ไทย
        </button>
        <button type="button" data-action="set-language" data-language="en" aria-pressed="false" lang="en">
          EN
        </button>
      </div>
      <button type="button" class="icon-button" data-action="switch-theme"
          ${translated('aria-label', words.switchTheme)} ${translated('data-tip', words.switchTheme)}>
        ${icon('sun')}
        ${icon('moon')}
      </button>
      <a class="topbar__cv" ${hrefTo(profile.cv)} ${newTab}>${text(words.openCv)}</a>
    </div>
  </header>
`;
