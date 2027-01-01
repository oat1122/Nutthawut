// Line icons, drawn on a 16 by 16 grid.
import { html } from '../html.js';
const PATHS = {
  home: 'M2.5 7.2L8 2.5l5.5 4.7M4 6.5v7h8v-7',
  work: 'M2.5 3.5h11v9h-11zM2.5 6.5h11M6.5 6.5v6',
  freelance: 'M5.5 4.5V3a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.5M2 4.5h12v8.5H2zM2 8.5h12M7 7.5v2h2v-2',
  blood: 'M8 1.5l4.5 7.8-2 4.7h-5l-2-4.7zM8 6v5',
  blog: 'M3 2.5h10v11H3zM5.5 5.5h5M5.5 8h5M5.5 10.5h3.5',
  tools: 'M2 5h7M12 5h2M2 11h2M7 11h7M9 3.3h3v3.4H9zM4 9.3h3v3.4H4z',
  about: 'M8 8.2a2.7 2.7 0 1 0 0-5.4 2.7 2.7 0 0 0 0 5.4zM3 13.7c.3-2.4 2.3-3.5 5-3.5s4.7 1.1 5 3.5',
  contact: 'M2.5 3.5h11v9h-11zM2.8 4l5.2 4.5L13.2 4',
  search: 'M7 11.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM10.4 10.4l3.3 3.3',
  close: 'M4 4l8 8M12 4l-8 8',
  chevron: 'M3.5 6L8 10.5 12.5 6',
  sun: 'M8 10.8a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6zM8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1',
  moon: 'M13.5 9.6A5.8 5.8 0 0 1 6.4 2.5a5.8 5.8 0 1 0 7.1 7.1z',
  enlarge: 'M9.5 2.5h4v4M13.2 2.8L9.3 6.7M6.5 13.5h-4v-4M2.8 13.2l3.9-3.9',
  list: 'M2 4h12M2 8h12M2 12h12',
  sidebar: 'M2 3h12v10H2zM6.2 3v10',
  pause: 'M5.5 3.5v9M10.5 3.5v9',
  play: 'M5 3l7.5 5-7.5 5z',
  tick: 'M2.8 8.4l3.4 3.4 7-7.3',
  folder: 'M1.5 3.5h4.5l1.5 2h7v7.5h-13z',
  'folder-open': 'M1.5 12.9V3.5h4.5l1.5 2h6v1.8M1.5 12.9l2.2-5.6h11.3l-2.3 5.6z',
  file: 'M3.5 1.5h6l3 3v10h-9zM9.5 1.5v3h3',
};

export const icon = (name, size = 16) => html`
  <svg class="icon icon--${name}" width="${size}" height="${size}" viewBox="0 0 16 16" aria-hidden="true">
    <path d="${PATHS[name]}"></path>
  </svg>
`;
