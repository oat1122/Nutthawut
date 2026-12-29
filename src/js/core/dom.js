// Short names for finding elements.
export const find = (selector, parent = document) => parent.querySelector(selector);
export const findAll = (selector, parent = document) => [...parent.querySelectorAll(selector)];

/** A copy of what is inside an element or a <template>. */
export const copyOf = (element) => [...(element.content ?? element).cloneNode(true).childNodes];

/** Marks one element of a list, and tells screen readers which button is pressed. */
export function markActive(elements, active) {
  for (const element of elements) {
    const isActive = element === active;
    element.classList.toggle('is-active', isActive);
    const button = element.matches('button') ? element : find('button', element);
    if (button?.hasAttribute('aria-pressed')) button.setAttribute('aria-pressed', isActive);
  }
}

/** Runs `change` without the CSS transitions of `element`. */
export function withoutTransition(element, change) {
  element.classList.add('is-instant');
  change();
  void element.offsetWidth; // makes the browser apply the change now
  element.classList.remove('is-instant');
}
