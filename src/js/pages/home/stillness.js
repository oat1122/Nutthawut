// When the drawings of the home page do not move. CSS holds them where they are.
const root = document.documentElement;

/** The visitor can stop them all. */
export const setStill = (isStill) => root.classList.toggle('has-still-drawings', isStill);
export const isStill = () => root.classList.contains('has-still-drawings');

/** Outside the window a drawing would cost battery for nothing. */
export function restOutOfView(elements) {
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries)
      target.classList.toggle('is-out-of-view', !isIntersecting);
  });
  for (const element of elements) observer.observe(element);
}
