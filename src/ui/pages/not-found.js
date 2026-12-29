import { words } from '../../content/interface.js';
import { notFoundWords } from '../../content/pages/not-found.js';
import { buttonLink } from '../components/buttons.js';
import { text } from '../text.js';
import { html } from '../html.js';

export const notFoundPage = () => ({
  id: 'not-found',
  path: '/404.html',
  title: 'Page not found',
  description: notFoundWords.description,
  body: html`
    <header class="page-header">
      <div>
        <h1 class="heading-1 heading-1--text">${text(notFoundWords.title)}</h1>
        <p class="lead">
          ${text(notFoundWords.note)}
        </p>
      </div>
    </header>
    <div class="button-row">
      ${buttonLink('/work/', text(words.seeMyWork), { style: 'accent' })}
      ${buttonLink('/', text(notFoundWords.goHome))}
    </div>
  `,
});
