// CSS bundle manifest shared by scripts/build.mjs and scripts/test.mjs.
// Core files live in assets/site.css (also listed in main.css). Each page loads only its own bundle.
export const coreCssFiles = [
  'base/fonts.css',
  'base/tokens.css',
  'base/reset.css',
  'base/typography.css',
  'base/language.css',
  'base/motion.css',
  'layout/page.css',
  'layout/skip-link.css',
  'layout/topbar.css',
  'layout/rail.css',
  'layout/sidebar.css',
  'layout/tabs.css',
  'layout/statusbar.css',
  'layout/phone-navigation.css',
  'layout/toast.css',
  'layout/search.css',
  'layout/viewer.css',
  'components/icons.css',
  'components/breadcrumb.css',
  'components/buttons.css',
  'components/sections.css',
];

export const pageCssBundles = {
  home: [
    'components/stats.css',
    'components/jobs.css',
    'components/stage.css',
    'components/stage-beside-list.css',
    'components/scene.css',
    'pages/home/hero.css',
    'pages/home/factory.css',
    'pages/home/abilities.css',
    'pages/home/strengths.css',
    'pages/home/project-wall.css',
    'pages/home/side-projects.css',
    'drawings/factory.css',
    'drawings/abilities.css',
  ],
  work: [
    'components/tech-list.css',
    'components/stage.css',
    'components/scene.css',
    'pages/work/filters.css',
    'pages/work/project-browser.css',
    'pages/work/websites.css',
  ],
  project: [
    'components/stats.css',
    'components/tech-list.css',
    'components/stage.css',
    'components/stage-beside-list.css',
    'components/scene.css',
    'pages/project/header.css',
    'pages/project/showcase.css',
    'pages/project/story.css',
    'pages/project/data-flow.css',
    'pages/project/folder-explorer.css',
    'pages/project/pager.css',
  ],
  freelance: ['pages/freelance.css', 'drawings/freelance.css'],
  blood: [
    'base/skin-blood.css',
    'pages/blood/hero.css',
    'pages/blood/speed.css',
    'pages/blood/code.css',
    'pages/blood/notes.css',
    'drawings/blood-heart.css',
  ],
  blog: ['pages/work/filters.css', 'pages/project/pager.css', 'pages/blog.css'],
  tools: ['pages/tools.css'],
  about: ['components/jobs.css', 'pages/about.css'],
  contact: ['pages/contact.css'],
};

export const lazyCssBundles = {
  skeleton: ['components/skeleton.css'],
};

export function cssBundleNameFor(page) {
  if (page.isProject) return 'project';
  if (page.isBlogPost || page.id === 'blog') return 'blog';
  return Object.hasOwn(pageCssBundles, page.id) ? page.id : null;
}
