// What the browser remembers: `saved` stays for the next visit, `session` until the tab is closed.
// Storage can be blocked or full. The site then works, but forgets.
const area = (name) => ({
  get(key) {
    try {
      return JSON.parse(window[name].getItem(`portfolio.${key}`));
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      window[name].setItem(`portfolio.${key}`, JSON.stringify(value));
    } catch {
      // nothing to do
    }
  },
});

export const saved = area('localStorage');
export const session = area('sessionStorage');
