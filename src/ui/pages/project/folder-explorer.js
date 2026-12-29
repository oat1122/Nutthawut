// The folders of a project: the tree on the left, and on the right what the chosen folder is for.
// Every row and every description is in the HTML; src/js/pages/project/folder-explorer.js opens and closes them.
import { folderWords } from '../../../content/pages/project.js';
import { icon } from '../../components/icons.js';
import { logo } from '../../components/logos.js';
import { each, escapeHtml, html } from '../../html.js';
import { text, translated } from '../../text.js';

const isFolder = (node) => node.name.endsWith('/');
const nameOf = (node) => node.name.replace(/\/$/, '');

/** Turns the nested tree into a flat list, top to bottom, where every node knows its place. */
function flatten(tree, parent = null) {
  return tree.flatMap((node, index) => {
    const name = nameOf(node);
    const isLast = index === tree.length - 1;
    const item = {
      ...node,
      name,
      parent,
      isFolder: isFolder(node),
      isLast,
      path: parent ? `${parent.path}/${name}` : name,
      // for each level above: does its line go on below this row?
      lines: parent ? [...parent.lines, !parent.isLast] : [],
    };
    return [item, ...flatten(node.children ?? [], item)];
  });
}

/** The reason of the node itself, or of the nearest folder above it that has one. */
function reasonFor(item) {
  if (item.why) return { title: folderWords.whyHere, why: item.why };
  for (let above = item.parent; above; above = above.parent) {
    if (above.why) return { title: folderWords.whyApart(above.name), why: above.why };
  }
  return null;
}

const guide = (kind) => `<i class="guide${kind ? ` guide--${kind}` : ''}"></i>`;

const jumpList = (title, items, className = '') => html`
  <h4>${text(title)}</h4>
  <ul class="folder-links${className}">
    ${each(
      items,
      (item) => html`
        <li><button type="button" data-jump="${escapeHtml(item.path)}">${escapeHtml(item.label)}</button></li>
      `,
    )}
  </ul>
`;

function description(item, paths) {
  const reason = reasonFor(item);
  const partners = (item.worksWith ?? []).filter((path) => paths.has(path));
  return html`
    <h3 class="folder-detail__title">${item.logo ? logo(item.logo) : ''}${escapeHtml(item.name)}</h3>
    <p class="folder-detail__note">${text(item.note)}</p>
    ${reason ? `<h4>${text(reason.title)}</h4><p>${text(reason.why)}</p>` : ''}
    ${
      item.children
        ? jumpList(
            folderWords.inside,
            item.children.map((child) => ({ label: nameOf(child), path: `${item.path}/${nameOf(child)}` })),
          )
        : ''
    }
    ${
      partners.length
        ? jumpList(
            folderWords.worksWith,
            partners.map((path) => ({ label: path, path })),
            ' folder-links--pairs',
          )
        : ''
    }
  `;
}

const folderIcon = (item) => {
  if (item.isFolder) return item.children ? icon('folder') + icon('folder-open') : icon('folder');
  return item.logo ? logo(item.logo) : icon('file');
};

/** One row, and under it the description that a phone shows in place. Folders at the top start open. */
function row(item, paths) {
  const isOpen = Boolean(item.children && !item.parent);
  const isVisible = !item.parent || !item.parent.parent;
  const lines = item.lines.map((goesOn) => guide(goesOn ? 'line' : ''));
  return html`
    <button type="button" class="folder-row${item.isFolder ? ' folder-row--folder' : ''}"
        data-path="${escapeHtml(item.path)}"
        ${item.worksWith ? ` data-works-with="${escapeHtml(item.worksWith.join('\n'))}"` : ''}
        ${item.children ? ` aria-expanded="${isOpen}"` : ''} aria-pressed="false"${isVisible ? '' : ' hidden'}>
      <span class="folder-row__name">
        ${lines.join('')}
        ${guide(item.isLast ? 'end' : 'branch')}
        ${icon('chevron', 12)}
        ${folderIcon(item)}
        <span class="folder-row__label">${escapeHtml(item.name)}</span>
      </span>
      <span class="folder-row__note">${text(item.note)}</span>
    </button>
    <div class="folder-inline" hidden>
      ${lines.join('')}
      ${guide(item.isLast ? '' : 'line')}
      <i class="guide" data-guide-inside></i>
      <div data-description>${description(item, paths)}</div>
    </div>
  `;
}

const reasonList = (reasons) => html`
  <ol class="layout-reasons">
    ${each(
      reasons,
      (reason) => html`
        <li>
          <h3 class="heading-3">${text(reason.title)}</h3>
          <p>${text(reason.why)}</p>
          ${
            reason.price
              ? html`
                <p class="layout-reasons__price"><b>${text(folderWords.price)}</b> ${text(reason.price)}</p>
              `
              : ''
          }
        </li>
      `,
    )}
  </ol>
`;

export function folderExplorer({ root, summary, reasons, tree }) {
  const items = flatten(tree);
  const paths = new Set(items.map((item) => item.path));
  const rootName = escapeHtml(root);

  return html`
    <section class="section">
      <h2 class="heading-2">
        ${text(folderWords.title)}
      </h2>
      <p class="lead section__note">${text(summary)}</p>
      <div class="layout-reasons-on-phone">${reasonList(reasons)}</div>
      <div class="folder-explorer" data-folder-explorer>
        <div class="folder-explorer__tree">
          <header>
            ${icon('folder', 15)}
            <b>${text(folderWords.folders)}</b>
            <button type="button" data-open-all>${text(folderWords.openAll)}</button>
            <button type="button" data-close-all>${text(folderWords.closeAll)}</button>
          </header>
          <div class="folder-explorer__rows" role="group"
              ${translated('aria-label', folderWords.folders)}>
            <button type="button" class="folder-row folder-row--root folder-row--folder is-active"
                data-path="" aria-pressed="true">
              <span class="folder-row__name">
                ${icon('chevron', 12)}
                ${icon('folder-open')}
                <span class="folder-row__label">${rootName}</span>
              </span>
            </button>
            ${each(items, (item) => row(item, paths))}
          </div>
        </div>
        <div class="folder-explorer__detail">
          <header data-folder-path>${rootName}</header>
          <div class="folder-detail" data-folder-detail>${reasonList(reasons)}</div>
        </div>
      </div>
    </section>
  `;
}
