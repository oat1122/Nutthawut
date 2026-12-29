// HTML that is written over several lines.

const VALUE = '\uE000'; // stands for a ${value} while the lines are joined
const LINE_BREAK = /[ \t\r]*\n\s*/g;

/**
 * A line break with its indentation leaves nothing behind when it stands next to a tag or a ${value}. Anywhere
 * else, inside a tag or a sentence, it is one space. So a space that should be seen next to a tag stays on its line.
 */
export const joinLines = (text) =>
  text
    .replace(/<[a-z][^<>]*>/gi, (tag) => tag.replace(LINE_BREAK, ' '))
    .replace(/(^|[>\uE000]|&#10;)[ \t\r]*\n\s*/g, '$1')
    .replace(/[ \t\r]*\n\s*(?=[<\uE000]|$)/g, '')
    .replace(LINE_BREAK, ' ');

/** For template strings: html`<b>${name}</b>` */
export const html = (parts, ...values) =>
  joinLines(parts.join(VALUE))
    .split(VALUE)
    .map((part, index) => part + (values[index] ?? ''))
    .join('');

/** The first element of a piece of HTML. */
export function parseHtml(text) {
  const template = document.createElement('template');
  template.innerHTML = text.trim();
  return template.content.firstElementChild;
}
