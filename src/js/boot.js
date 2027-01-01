// Written into <head> of every page. It puts the visitor's choices on <html> before the first paint,
// so that a dark page never flashes white. Listed pages keep their URL's own <html lang>;
// only 404.html (data-dynamic-lang="true") picks its language from the path or localStorage.
(() => {
  const root = document.documentElement;
  const read = (area, key) => {
    try {
      return JSON.parse(window[area].getItem(`portfolio.${key}`));
    } catch {
      return null; // storage can be blocked
    }
  };

  if (root.dataset.dynamicLang === 'true') {
    root.lang = location.pathname.includes('/en/') || read('localStorage', 'language') === 'en' ? 'en' : 'th';
  }
  root.dataset.theme = read('localStorage', 'theme') === 'dark' ? 'dark' : 'light';
  root.dataset.sidebar = read('sessionStorage', 'sidebar') || (innerWidth < 1080 ? 'hidden' : 'shown');
  if (!read('sessionStorage', 'tabs')) root.classList.add('is-first-visit');
  if (new URLSearchParams(location.search).get('skeleton') === '1') {
    root.dataset.skeleton = 'loading';
  }
})();
