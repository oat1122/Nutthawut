import { jobs } from '../../content/profile.js';
import { each, escapeHtml, html } from '../html.js';
import { text } from '../text.js';

/** Jobs and education, newest first. */
export const jobList = ({ withDetails = false } = {}) => html`
  <ul class="jobs">
    ${each(
      jobs,
      (job) => html`
        <li>
          <span class="jobs__years">${text(job.years)}${job.tag ? `<em>${text(job.tag)}</em>` : ''}</span>
          <div>
            <b>${escapeHtml(job.title)}</b>
            ${job.place ? `<p>${text(job.place)}</p>` : ''}
            <p>${text(job.text)}</p>
            ${
              withDetails && job.details
                ? html`
                  <ul>${each(job.details, (detail) => `<li>${text(detail)}</li>`)}</ul>
                `
                : ''
            }
          </div>
        </li>
      `,
    )}
  </ul>
`;
