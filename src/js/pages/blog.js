// Category, primary topic, extra-tag drawer, and quick-search filtering on /blog/.
import { find, findAll } from '../core/dom.js';
import { prefersCalm } from '../core/media.js';

const list = find('[data-blog-list]');
const cards = list ? findAll('[data-blog-card]', list) : [];
const empty = find('[data-blog-empty]');
const categoryButtons = findAll('[data-blog-category]');
const tagButtons = findAll('[data-blog-tag]');
const searchInput = find('[data-blog-search]');
const countEl = find('[data-blog-count]');
const resetBtn = find('[data-blog-reset]');
const moreToggle = find('[data-blog-more-toggle]');
const morePanel = find('[data-blog-more-panel]');

let activeCategory = '';
let activeTag = '';
let query = '';

function updatePressed(buttons, attr, value) {
  for (const button of buttons) {
    button.setAttribute('aria-pressed', button.dataset[attr] === value);
  }
}

function applyFilters({ animate = true } = {}) {
  const q = query.trim().toLowerCase();
  const shown = [];
  for (const card of cards) {
    const matchesCategory = !activeCategory || card.dataset.category === activeCategory;
    const cardTags = card.dataset.tags ? card.dataset.tags.split('|') : [];
    const matchesTag = !activeTag || cardTags.includes(activeTag);
    const matchesSearch = !q || (card.dataset.search ?? '').includes(q);
    const isShown = matchesCategory && matchesTag && matchesSearch;
    card.hidden = !isShown;
    if (isShown) shown.push(card);
  }

  if (empty) empty.hidden = shown.length > 0;
  if (countEl && countEl.dataset.countTemplate) {
    countEl.textContent = countEl.dataset.countTemplate.replace('#', String(shown.length));
  }
  if (resetBtn) {
    resetBtn.hidden = !(activeCategory || activeTag || q);
  }

  if (!animate || prefersCalm()) return;
  shown.slice(0, 12).forEach((card, index) => {
    card.animate(
      { opacity: [0, 1], transform: ['translateY(8px)', 'none'] },
      { duration: 220, delay: index * 18, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' },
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

if (searchInput) {
  searchInput.addEventListener('input', () => {
    query = searchInput.value;
    applyFilters({ animate: false });
  });
}

if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    activeCategory = '';
    activeTag = '';
    query = '';
    if (searchInput) searchInput.value = '';
    updatePressed(categoryButtons, 'blogCategory', '');
    updatePressed(tagButtons, 'blogTag', '');
    applyFilters();
  });
}

if (moreToggle && morePanel) {
  moreToggle.addEventListener('click', () => {
    const isOpening = morePanel.hidden;
    morePanel.hidden = !isOpening;
    moreToggle.setAttribute('aria-expanded', String(isOpening));
    moreToggle.textContent = isOpening ? moreToggle.dataset.openLabel : moreToggle.dataset.closedLabel;
  });
}

applyFilters({ animate: false });
