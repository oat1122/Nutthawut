// Schema.org @graph JSON-LD generator, localized per URL language ('th' at "/" and 'en' at "/en/").
import { blogPosts, categoryById } from '../../blog/index.js';
import { freelanceFaqs, freelanceServices } from '../../content/pages/freelance.js';
import { profile } from '../../content/profile.js';
import { projects } from '../../content/projects/index.js';
import { enPath, sectionById, site } from '../../content/site.js';
import { plain } from '../text.js';

const PERSON_ID = `${site.url}#person`;
const WEBSITE_ID = `${site.url}#website`;

const KNOWS_ABOUT = [
  'Full-Stack Development',
  'ERP Systems',
  'CRM Systems',
  'Warehouse & Inventory Systems',
  'Append-Only Ledger Architecture',
  'Thai Tax & Accounting Documents',
  'Next.js',
  'React',
  'Three.js & 3D Web',
  'Laravel',
  'NestJS',
  'TypeScript',
  'Go',
  'Rust',
  'Python',
  'PostgreSQL',
  'MySQL',
  'OAuth 2.0 & SSO',
  'AI Chatbots',
  'RAG (Retrieval-Augmented Generation)',
  'LINE OA Integration',
  'Technical SEO',
  'AIO and GEO Optimization',
  'Docker',
  'Linux VPS',
  'GitHub Actions CI/CD',
  'Systems Programming & Benchmarking',
];

const serviceIdFor = (lang) => (lang === 'en' ? `${site.url}en/freelance/#service` : `${site.url}freelance/#service`);
const urlFor = (path, lang) => site.url + (lang === 'en' ? enPath(path) : path).slice(1);

const personNode = (lang, includeOffer) => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: profile.name,
  alternateName: [profile.thaiName, 'Nutthawut'],
  jobTitle: 'Full-Stack Developer & Team Lead',
  description: plain(site.description[lang]),
  url: lang === 'en' ? `${site.url}en/` : site.url,
  image: `${site.url}images/og-cover.png`,
  email: `mailto:${profile.email}`,
  sameAs: [profile.linkedin, profile.github],
  workLocation: {
    '@type': 'Place',
    name: 'Bangkok, Thailand',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bangkok',
      addressCountry: 'TH',
    },
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Phetchabun Rajabhat University',
  },
  knowsLanguage: ['th', 'en'],
  knowsAbout: KNOWS_ABOUT,
  ...(includeOffer ? { makesOffer: { '@id': serviceIdFor(lang) } } : {}),
});

const websiteNode = (lang) => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: site.url,
  name: site.owner,
  alternateName: profile.thaiName,
  description: plain(site.description[lang]),
  inLanguage: lang === 'en' ? ['en', 'th'] : ['th', 'en'],
  author: { '@id': PERSON_ID },
});

const breadcrumbNode = (page, lang, address, title) => {
  if (page.id === 'home') return null;
  const home = sectionById('home');
  const work = sectionById('work');
  const blog = sectionById('blog');
  const items = [{ '@type': 'ListItem', position: 1, name: home.name[lang], item: urlFor('/', lang) }];
  if (page.isProject) {
    items.push({ '@type': 'ListItem', position: 2, name: work.name[lang], item: urlFor('/work/', lang) });
    items.push({ '@type': 'ListItem', position: 3, name: page.project.name, item: address });
  } else if (page.isBlogPost) {
    items.push({ '@type': 'ListItem', position: 2, name: blog.name[lang], item: urlFor('/blog/', lang) });
    items.push({ '@type': 'ListItem', position: 3, name: plain(page.post.title[lang]), item: address });
  } else {
    const section = sectionById(page.id);
    items.push({ '@type': 'ListItem', position: 2, name: section ? section.name[lang] : title, item: address });
  }
  return {
    '@type': 'BreadcrumbList',
    '@id': `${address}#breadcrumb`,
    itemListElement: items,
  };
};

const pageTypeOf = (page) => {
  if (page.id === 'home' || page.id === 'about') return 'ProfilePage';
  if (page.id === 'work') return 'CollectionPage';
  if (page.id === 'blog') return 'Blog';
  if (page.id === 'contact') return 'ContactPage';
  return 'WebPage';
};

const serviceNode = (lang) => {
  const isEn = lang === 'en';
  const url = urlFor('/freelance/', lang);
  return {
    '@type': 'ProfessionalService',
    '@id': serviceIdFor(lang),
    name: isEn
      ? 'Nutthawut Phosrithong — Freelance Full-Stack Services'
      : 'สารพัดรับจ้างสาย Tech — Nutthawut Phosrithong',
    alternateName: isEn
      ? 'สารพัดรับจ้างสาย Tech — Nutthawut Phosrithong'
      : 'Nutthawut Phosrithong Freelance Full-Stack Services',
    url,
    image: `${site.url}images/${isEn ? 'og-freelance-en.png' : 'og-freelance.png'}`,
    provider: { '@id': PERSON_ID },
    areaServed: [
      { '@type': 'City', name: 'Bangkok' },
      { '@type': 'Country', name: 'Thailand' },
    ],
    availableLanguage: ['th', 'en'],
    serviceType:
      'Full-Stack Software Development, ERP/CRM, Warehouse & Inventory, Websites, AI/RAG, Technical SEO and VPS Setup',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: isEn ? 'Freelance Tech Services' : 'บริการรับงานฟรีแลนซ์สาย Tech',
      itemListElement: freelanceServices.map((service, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: {
          '@type': 'Service',
          name: plain(service.title[lang]),
          description: plain(service.summary[lang]),
          serviceType: plain(service.title.en),
          provider: { '@id': PERSON_ID },
        },
      })),
    },
  };
};

const faqNode = (lang) => ({
  '@type': 'FAQPage',
  '@id': `${urlFor('/freelance/', lang)}#faq`,
  inLanguage: lang,
  mainEntity: freelanceFaqs.map((item) => ({
    '@type': 'Question',
    name: plain(item.question[lang]),
    acceptedAnswer: {
      '@type': 'Answer',
      text: plain(item.answer[lang]),
    },
  })),
});

const workListNode = (lang) => ({
  '@type': 'ItemList',
  '@id': `${urlFor('/work/', lang)}#projects`,
  name:
    lang === 'en'
      ? `Portfolio Projects (${projects.length}) by Nutthawut Phosrithong`
      : `ผลงาน ${projects.length} โปรเจกต์ของณัฐวุฒิ โพธิ์ศรีทอง`,
  numberOfItems: projects.length,
  itemListElement: projects.map((project, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: project.name,
    url: urlFor(`/work/${project.id}/`, lang),
  })),
});

const softwareAppNode = (project, lang, address, ogImage) => ({
  '@type': 'SoftwareApplication',
  '@id': `${address}#software`,
  name: project.name,
  description: plain(project.tag[lang]),
  url: address,
  image: ogImage,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  author: { '@id': PERSON_ID },
  keywords: project.stack.join(', '),
  inLanguage: lang,
});

const bloodSourceNode = (address, description) => ({
  '@type': 'SoftwareSourceCode',
  '@id': `${address}#code`,
  name: 'bukuserver-blood',
  codeRepository: 'https://github.com/oat1122/buku',
  programmingLanguage: 'Blood',
  author: { '@id': PERSON_ID },
  description,
  url: address,
});

const blogListNode = (lang) => ({
  '@type': 'ItemList',
  '@id': `${urlFor('/blog/', lang)}#posts`,
  name: lang === 'en' ? 'Blog Posts by Nutthawut Phosrithong' : 'บทความบล็อกโดยณัฐวุฒิ โพธิ์ศรีทอง',
  numberOfItems: blogPosts.length,
  itemListElement: blogPosts.map((post, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: plain(post.title[lang]),
    url: urlFor(`/blog/${post.slug}/`, lang),
  })),
});

const wordCountOf = (text, lang) => {
  if (!text) return 0;
  if (lang === 'th') return Math.max(1, Math.round(text.replace(/\s+/g, '').length / 5));
  return text.trim().split(/\s+/).filter(Boolean).length;
};

const blogPostingNode = (post, lang, address, ogImage) => ({
  '@type': 'BlogPosting',
  '@id': `${address}#article`,
  headline: plain(post.title[lang]),
  description: plain(post.summary[lang]),
  url: address,
  mainEntityOfPage: { '@type': 'WebPage', '@id': address },
  image: ogImage,
  datePublished: post.date,
  dateModified: post.updated ?? post.date,
  timeRequired: `PT${post.readingMinutes}M`,
  wordCount: wordCountOf(post.plainText?.[lang], lang),
  author: { '@id': PERSON_ID },
  publisher: { '@id': PERSON_ID },
  inLanguage: lang,
  articleSection: plain(categoryById(post.category).name[lang]),
  keywords: post.tags.join(', '),
});

export function structuredDataFor(page, { lang, address, title, description, ogImage }) {
  const pageType = pageTypeOf(page);
  const graph = [
    personNode(lang, page.id === 'home' || page.id === 'freelance'),
    websiteNode(lang),
    {
      '@type': pageType,
      '@id': `${address}#webpage`,
      url: address,
      name: title,
      description,
      inLanguage: lang,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': PERSON_ID },
      ...(pageType === 'ProfilePage' ? { mainEntity: { '@id': PERSON_ID } } : {}),
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: ogImage,
      },
      ...(page.id !== 'home' ? { breadcrumb: { '@id': `${address}#breadcrumb` } } : {}),
    },
  ];

  const breadcrumb = breadcrumbNode(page, lang, address, title);
  if (breadcrumb) graph.push(breadcrumb);
  if (page.id === 'freelance') {
    graph.push(serviceNode(lang), faqNode(lang));
  } else if (page.id === 'work') {
    graph.push(workListNode(lang));
  } else if (page.isProject && page.project) {
    graph.push(softwareAppNode(page.project, lang, address, ogImage));
  } else if (page.id === 'blood') {
    graph.push(bloodSourceNode(address, description));
  } else if (page.id === 'blog') {
    graph.push(blogListNode(lang));
  } else if (page.isBlogPost && page.post) {
    graph.push(blogPostingNode(page.post, lang, address, ogImage));
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
