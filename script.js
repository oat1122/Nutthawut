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

    menuLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setMenuState(false);
    });

    desktopNav.addEventListener('change', (event) => {
      if (event.matches) setMenuState(false);
    });
  }

  const revealItems = document.querySelectorAll('.reveal');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      activeObserver.unobserve(entry.target);
    });
  }, {
    rootMargin: '0px 0px -8% 0px',
    threshold: 0.08
  });

  revealItems.forEach((item) => observer.observe(item));
})();
