import { html } from '../html.js';
import { blogIndexSkeleton, blogPostSkeleton } from './blog.js';
import { bloodSkeleton } from './blood.js';
import { freelanceSkeleton } from './freelance.js';
import { homeSkeleton } from './home.js';
import { aboutSkeleton, contactSkeleton, notFoundSkeleton, toolsSkeleton } from './other.js';
import { projectSkeleton } from './project.js';
import { workSkeleton } from './work.js';

function skeletonBody(page) {
  if (page.isProject) return projectSkeleton(page.project);
  if (page.isBlogPost) return blogPostSkeleton(page.post);
  switch (page.id) {
    case 'home':
      return homeSkeleton();
    case 'work':
      return workSkeleton();
    case 'freelance':
      return freelanceSkeleton();
    case 'blood':
      return bloodSkeleton();
    case 'blog':
      return blogIndexSkeleton();
    case 'tools':
      return toolsSkeleton();
    case 'about':
      return aboutSkeleton();
    case 'contact':
      return contactSkeleton();
    default:
      return notFoundSkeleton();
  }
}

export const pageSkeleton = (page) => html`
  <div class="page-skeleton" data-page-skeleton aria-hidden="true">
    ${skeletonBody(page)}
  </div>
`;
