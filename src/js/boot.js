// Written into <head> of every page. It puts the visitor's choices on <html> before the first paint,
// so that a dark page never flashes white. Everything else is in main.js.
(() => {
  const root = document.documentElement;
  const read = (area, key) => {
    try {
      return JSON.parse(window[area].getItem(`portfolio.${key}`));
    } catch {
      return null; // storage can be blocked
    }
  };

  root.lang = read('localStorage', 'language') === 'en' ? 'en' : 'th';
  root.dataset.theme = read('localStorage', 'theme') === 'dark' ? 'dark' : 'light';
  root.dataset.sidebar = read('sessionStorage', 'sidebar') || (innerWidth < 1080 ? 'hidden' : 'shown');
  if (!read('sessionStorage', 'tabs')) root.classList.add('is-first-visit');
})();
