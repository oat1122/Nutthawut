// Category and tag filtering on /blog/, with initial support for ?category=<id>.
import { find, findAll } from '../core/dom.js';
import { prefersCalm } from '../core/media.js';

const list = find('[data-blog-list]');
const cards = list ? findAll('[data-blog-card]', list) : [];
const empty = find('[data-blog-empty]');
const categoryButtons = findAll('[data-blog-category]');
const tagButtons = findAll('[data-blog-tag]');

let activeCategory = '';
let activeTag = '';

function updatePressed(buttons, attr, value) {
  for (const button of buttons) {
    button.setAttribute('aria-pressed', button.dataset[attr] === value);
  }
}

function applyFilters({ animate = true } = {}) {
  const shown = [];
  for (const card of cards) {
    const matchesCategory = !activeCategory || card.dataset.category === activeCategory;
    const cardTags = card.dataset.tags ? card.dataset.tags.split('|') : [];
    const matchesTag = !activeTag || cardTags.includes(activeTag);
    const isShown = matchesCategory && matchesTag;
    card.hidden = !isShown;
    if (isShown) shown.push(card);
  }
  if (empty) empty.hidden = shown.length > 0;
  if (!animate || prefersCalm()) return;
  shown.slice(0, 12).forEach((card, index) => {
    card.animate(
      { opacity: [0, 1], transform: ['translateY(8px)', 'none'] },
      { duration: 240, delay: index * 20, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' },
    );
  });
}

if (categoryButtons.length) {
  const initialCategory = new URLSearchParams(location.search).get('category') ?? '';
  if (initialCategory && categoryButtons.some((button) => button.dataset.blogCategory === initialCategory)) {
    activeCategory = initialCategory;
    updatePressed(categoryButtons, 'blogCategory', activeCategory);
  }
  for (const button of categoryButtons) {
    button.addEventListener('click', () => {
      activeCategory = button.dataset.blogCategory;
      updatePressed(categoryButtons, 'blogCategory', activeCategory);
      applyFilters();
    });
  }
}

for (const button of tagButtons) {
  button.addEventListener('click', () => {
    activeTag = button.dataset.blogTag;
    updatePressed(tagButtons, 'blogTag', activeTag);
    applyFilters();
  });
}

applyFilters({ animate: false });
