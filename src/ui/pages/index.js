import { blogPosts } from '../../blog/index.js';
import { projects } from '../../content/projects/index.js';
import { aboutPage } from './about.js';
import { blogPage, blogPostPage } from './blog.js';
import { bloodPage } from './blood.js';
import { contactPage } from './contact.js';
import { freelancePage } from './freelance.js';
import { homePage } from './home.js';
import { notFoundPage } from './not-found.js';
import { projectPage } from './project.js';
import { toolsPage } from './tools.js';
import { workPage } from './work.js';

/**
 * Every page of the site. A page is:
 *   id           also the id of its tab
 *   path         address from the root of the site; one that ends in "/" becomes a folder with index.html
 *   title        name in the browser tab
 *   description  { th, en }, for search engines and link previews
 *   script       file in src/js/pages, when the page needs one
 *   skin         name of its own colours, when the page has them (src/css/base/skin-<name>.css)
 *   isListed     false for a page that search engines should not show
 *   body         the HTML inside <main>
 */
export const pages = () => [
  homePage(),
  workPage(),
  freelancePage(),
  ...projects.map(projectPage),
  bloodPage(),
  blogPage(),
  ...blogPosts.map(blogPostPage),
  toolsPage(),
  aboutPage(),
  contactPage(),
  notFoundPage(),
];
