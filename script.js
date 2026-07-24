/* Portfolio interactions — accent switcher, TH/EN toggle, scroll reveal.
   Vanilla JS, no dependencies. */
(() => {
  'use strict';
  const root = document.documentElement;

  /* --- Thai / English toggle (shows or hides the .th-only supplementary lines) --- */
  const langBtn = document.getElementById('langToggle');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const showThai = root.dataset.lang !== 'en';   // currently showing Thai?
      root.dataset.lang = showThai ? 'en' : 'th';
      langBtn.setAttribute('aria-pressed', String(!showThai));
    });
  }

  /* --- scroll reveal --- */
  const reveals = document.querySelectorAll('.reveal');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduced || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.1 });
    reveals.forEach((el) => io.observe(el));
  }
})();
