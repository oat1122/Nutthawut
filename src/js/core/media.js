// Facts about the visitor's window and settings. They can change while the page is open, so they are functions.
export const prefersCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The phone layout, with the same width as in the CSS. */
const phoneLayout = matchMedia('(max-width: 899px)');
export const isPhone = () => phoneLayout.matches;

/** `run` is called when the window changes from the phone layout to the wide one, or back. */
export const onLayoutChange = (run) => phoneLayout.addEventListener('change', run);
