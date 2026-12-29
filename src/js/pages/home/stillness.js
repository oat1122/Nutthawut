// Has the visitor stopped the drawings of the home page? CSS holds them where they are.
const root = document.documentElement;

export const setStill = (isStill) => root.classList.toggle('has-still-drawings', isStill);
export const isStill = () => root.classList.contains('has-still-drawings');
