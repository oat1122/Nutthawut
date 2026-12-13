(() => {
  'use strict';

  const mobileNav = document.querySelector('[data-mobile-nav]');

  if (mobileNav) {
    const toggle = mobileNav.querySelector('.site-nav__toggle');
    const toggleLabel = mobileNav.querySelector('.site-nav__toggle-label');
    const menuLinks = mobileNav.querySelectorAll('.site-nav__menu a');
    const desktopNav = window.matchMedia('(min-width: 760px)');

    const setMenuState = (isOpen) => {
      mobileNav.classList.toggle('is-open', isOpen);
      document.body.classList.toggle('nav-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggleLabel.textContent = isOpen ? 'Close' : 'Menu';
    };

    toggle.addEventListener('click', () => {
      setMenuState(!mobileNav.classList.contains('is-open'));
    });

    const closeMenu = () => setMenuState(false);
    menuLinks.forEach((link) => link.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    desktopNav.addEventListener('change', (event) => {
      if (event.matches) closeMenu();
    });
  }

  const revealItems = document.querySelectorAll('.reveal');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const staticMotion = reducedMotion || !('IntersectionObserver' in window);

  // Counts up to the value already in the markup, so it degrades to that value.
  const countUp = (node) => {
    const target = Number(node.dataset.count);
    if (!target) return;
    const prefix = node.dataset.prefix || '';
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / 1100);
      const eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = prefix + Math.round(target * eased).toLocaleString('en-US');
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (staticMotion) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        entry.target.querySelectorAll('[data-count]').forEach(countUp);
        activeObserver.unobserve(entry.target);
      });
    }, {
      rootMargin: '0px 0px -8% 0px',
      threshold: 0.08
    });

    revealItems.forEach((item) => observer.observe(item));
  }

  /* ---- Case study: reading progress + parallax ---------------------------- */
  const progressBar = document.querySelector('[data-progress]');
  const parallaxItems = staticMotion ? [] : document.querySelectorAll('[data-parallax]');

  if (progressBar || parallaxItems.length) {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;

        if (progressBar) {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          progressBar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
        }

        const viewport = window.innerHeight;
        parallaxItems.forEach((item) => {
          const rect = item.getBoundingClientRect();
          if (rect.bottom < -200 || rect.top > viewport + 200) return;
          // Shift the whole tile, not the image inside it, so nothing gets clipped.
          const offset = (rect.top + rect.height / 2 - viewport / 2) / viewport;
          item.style.transform = `translate3d(0,${(-offset * 10).toFixed(2)}px,0)`;
        });
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- Case study: sticky section index ----------------------------------- */
  const tocLinks = document.querySelectorAll('[data-toc]');
  const sections = document.querySelectorAll('[data-section]');

  if (tocLinks.length && sections.length && 'IntersectionObserver' in window) {
    const paint = (id) => {
      tocLinks.forEach((link) => link.classList.toggle('is-active', link.dataset.toc === id));
    };

    paint(sections[0].dataset.section);

    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) paint(entry.target.dataset.section);
      });
    }, { rootMargin: '-45% 0px -45% 0px' });

    sections.forEach((section) => spy.observe(section));
  }
})();
