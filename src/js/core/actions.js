// Buttons say what they do with data-action="name". One listener on the page runs the function of that name.
const actions = new Map();

/** `run` gets the button and the click event. */
export const onAction = (name, run) => actions.set(name, run);

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  actions.get(button?.dataset.action)?.(button, event);
});
