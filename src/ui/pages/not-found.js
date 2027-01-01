import { words } from '../../content/interface.js';
import { notFoundWords } from '../../content/pages/not-found.js';
import { buttonLink } from '../components/buttons.js';
import { pageHeader } from '../components/page-header.js';
import { text } from '../text.js';
import { html } from '../html.js';

export const notFoundPage = () => ({
  id: 'not-found',
  path: '/404.html',
  title: notFoundWords.seoTitle,
  isListed: false,
  description: notFoundWords.description,
  body: html`
    ${pageHeader(notFoundWords.title, notFoundWords.note)}
    <div class="button-row">
      ${buttonLink('/work/', text(words.seeMyWork), { style: 'accent' })}
      ${buttonLink('/', text(notFoundWords.goHome))}
    </div>
  `,
});
