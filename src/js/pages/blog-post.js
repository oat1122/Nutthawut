// Shared reader enhancements for every /blog/<slug>/ article:
// reading progress bar, auto Table of Contents with scroll spy, copy link button,
// and IDE-style code block headers with copy buttons.
import { copyText } from '../core/clipboard.js';
import { find, findAll } from '../core/dom.js';
import { showMessage } from '../core/message.js';

const body = find('[data-post-body]');
const isEnglish = document.documentElement.lang === 'en';

function setupProgress() {
  const topBar = find('[data-blog-progress]');
  const railBar = find('[data-blog-progress-bar]');
  const pct = find('[data-blog-progress-pct]');
  if (!body || (!topBar && !railBar && !pct)) return;

  let ticking = false;
  const update = () => {
    ticking = false;
    const rect = body.getBoundingClientRect();
    const start = rect.top + scrollY - innerHeight * 0.25;
    const total = Math.max(1, body.offsetHeight - innerHeight * 0.55);
    const ratio = Math.min(1, Math.max(0, (scrollY - start) / total));
    const percent = Math.round(ratio * 100);

    if (topBar) topBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    if (railBar) railBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    if (pct) pct.textContent = `${percent}%`;
  };

  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  addEventListener('scroll', requestUpdate, { passive: true });
  addEventListener('resize', requestUpdate, { passive: true });
  update();
}

function setupToc() {
  if (!body) return;
  const headings = findAll('h2', body);
  if (headings.length < 2) return;

  const usedIds = new Set(findAll('[id]').map((el) => el.id));
  const items = headings.map((heading, index) => {
    const host = heading.closest('section[id]') ?? heading;
    let id = heading.id || host.id;
    if (!id) {
      let candidate = `section-${index + 1}`;
      let suffix = 2;
      while (usedIds.has(candidate)) {
        candidate = `section-${index + 1}-${suffix}`;
        suffix += 1;
      }
      heading.id = candidate;
      id = candidate;
    }
    usedIds.add(id);
    const label = heading.dataset.toc ?? heading.textContent.replace(/\s+/g, ' ').trim();
    return { id, label, target: heading };
  });

  const desktopNav = find('[data-blog-toc-desktop]');
  const mobileDetails = find('[data-blog-toc-mobile]');
  const mobileCount = find('[data-blog-toc-count]');
  const lists = findAll('[data-blog-toc-list]');

  const buildLinks = (container, closeOnClick) => {
    const frag = document.createDocumentFragment();
    for (const item of items) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = `#${item.id}`;
      a.textContent = item.label;
      a.dataset.tocTarget = item.id;
      if (closeOnClick && mobileDetails) {
        a.addEventListener('click', () => {
          mobileDetails.open = false;
        });
      }
      li.append(a);
      frag.append(li);
    }
    container.replaceChildren(frag);
  };

  for (const list of lists) {
    buildLinks(list, Boolean(mobileDetails && mobileDetails.contains(list)));
  }

  if (mobileCount) mobileCount.textContent = String(items.length);
  if (desktopNav) desktopNav.hidden = false;
  if (mobileDetails) mobileDetails.hidden = false;

  const tocLinks = findAll('a[data-toc-target]');
  const setActive = (id) => {
    for (const link of tocLinks) {
      const active = link.dataset.tocTarget === id;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };

  setActive(items[0].id);

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) {
          const match = items.find((item) => item.target === visible[0].target);
          if (match) setActive(match.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0 },
    );
    for (const item of items) observer.observe(item.target);
  }
}

function setupCopyLink() {
  const button = find('[data-blog-copy-link]');
  if (!button) return;

  const defaultText = button.dataset.defaultLabel || button.textContent.trim();
  const copiedToast = button.dataset.copiedLabel || (isEnglish ? 'Article link copied' : 'คัดลอกลิงก์บทความแล้ว');
  const copiedShort = isEnglish ? 'Copied!' : 'คัดลอกแล้ว!';
  let timer;

  button.addEventListener('click', async () => {
    const ok = await copyText(location.href);
    if (!ok) return;
    button.classList.add('is-copied');
    button.textContent = copiedShort;
    showMessage(copiedToast);
    clearTimeout(timer);
    timer = setTimeout(() => {
      button.classList.remove('is-copied');
      button.textContent = defaultText;
    }, 2000);
  });
}

function setupCopyMd() {
  const buttons = findAll('[data-blog-copy-md]');
  const mdLink = find('[data-blog-md-link]');
  if (!buttons.length || !mdLink) return;

  const copiedShort = isEnglish ? 'Copied .md!' : 'คัดลอก .md แล้ว!';

  for (const button of buttons) {
    const defaultText = button.dataset.defaultLabel || button.textContent.trim();
    const copiedToast =
      button.dataset.copiedLabel ||
      (isEnglish ? 'Markdown (.md) link copied for AI' : 'คัดลอกลิงก์ .md สำหรับให้ AI อ่านแล้ว');
    let timer;

    button.addEventListener('click', async () => {
      const url = new URL(mdLink.getAttribute('href'), location.href).href;
      const ok = await copyText(url);
      if (!ok) return;
      button.classList.add('is-copied');
      button.textContent = copiedShort;
      showMessage(copiedToast);
      clearTimeout(timer);
      timer = setTimeout(() => {
        button.classList.remove('is-copied');
        button.textContent = defaultText;
      }, 2000);
    });
  }
}

function setupCodeBlocks() {
  if (!body) return;
  const blocks = findAll('pre', body);
  const copyLabel = isEnglish ? 'Copy code' : 'คัดลอกโค้ด';
  const copiedLabel = isEnglish ? 'Copied' : 'คัดลอกแล้ว';

  for (const pre of blocks) {
    if (pre.closest('.blog-code')) continue;
    const code = pre.querySelector('code');
    const lang = (pre.dataset.lang || 'CODE').toUpperCase();

    const wrapper = document.createElement('div');
    wrapper.className = 'blog-code';

    const head = document.createElement('div');
    head.className = 'blog-code__head';

    const badge = document.createElement('span');
    badge.className = 'blog-code__lang';
    badge.textContent = lang;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'blog-code__copy';
    button.textContent = copyLabel;

    let timer;
    button.addEventListener('click', async () => {
      const ok = await copyText((code ?? pre).textContent);
      if (!ok) return;
      button.classList.add('is-copied');
      button.textContent = copiedLabel;
      showMessage(copiedLabel);
      clearTimeout(timer);
      timer = setTimeout(() => {
        button.classList.remove('is-copied');
        button.textContent = copyLabel;
      }, 1800);
    });

    head.append(badge, button);
    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.append(head, pre);
  }
}

setupProgress();
setupToc();
setupCopyLink();
setupCopyMd();
setupCodeBlocks();
