import { statuses } from '../../content/site.js';

export const statusDot = (status) => `<i class="status-dot status-dot--${status}"></i>`;

export const statusName = (id) => statuses.find((status) => status.id === id).name;

/** Projects in the order in which the site lists them: by status, then as written in the content. */
export const inListOrder = (projects) =>
  statuses.flatMap((status) => projects.filter((project) => project.status === status.id));
