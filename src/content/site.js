// Name of the site, its menu, the four project states and the old addresses.
export const site = {
  url: 'https://oat1122.github.io/Nutthawut/',
  owner: 'Nutthawut Phosrithong',
  title: 'Nutthawut Phosrithong, full-stack developer',
  seoTitle: {
    th: 'ณัฐวุฒิ โพธิ์ศรีทอง (Nutthawut) — Full-Stack Developer รับทำระบบ ERP, เว็บ และ AI',
    en: 'Nutthawut Phosrithong — Full-Stack Developer · ERP, Web, AI & SEO',
  },
  description: {
    th: 'พอร์ตของณัฐวุฒิ โพธิ์ศรีทอง Full-Stack Developer ในกรุงเทพฯ ผู้พัฒนา TNP-FormHelpers ERP และรับงานฟรีแลนซ์ทำระบบ ERP CRM เว็บไซต์บริษัท AI Chatbot และ Technical SEO',
    en: 'Portfolio of Nutthawut Phosrithong, a full-stack developer in Bangkok who built TNP-FormHelpers ERP and takes freelance ERP, CRM, web, AI and Technical SEO projects.',
  },
};

// `keywords` are extra words the search box should find the page with.
export const sections = [
  { id: 'home', path: '/', name: { th: 'หน้าแรก', en: 'Home' }, keywords: 'home start' },
  {
    id: 'work',
    path: '/work/',
    name: { th: 'ผลงาน', en: 'Work' },
    keywords: 'projects portfolio website เว็บ โปรเจกต์',
  },
  {
    id: 'freelance',
    path: '/freelance/',
    name: { th: 'รับงาน', en: 'Hire' },
    keywords:
      'freelance hire services contractor consultant ฟรีแลนซ์ รับงาน รับจ้าง สารพัดรับจ้าง รับทำเว็บ รับทำระบบ erp crm ai chatbot rag seo aio geo vps docker แก้บั๊ก',
  },
  {
    id: 'blood',
    path: '/blood/',
    name: { th: 'Blood', en: 'Blood' },
    keywords: 'blood lang buku bookmark python sqlite rest api benchmark code knowless โค้ด บุ๊กมาร์ก ความรู้ โน้ต',
  },
  {
    id: 'blog',
    path: '/blog/',
    name: { th: 'บล็อก', en: 'Blog' },
    keywords: 'blog articles notes tech updates coding tutorials html css js บล็อก บทความ เทคนิค เขียนโค้ด อัพเดท เทคโนโลยี',
  },
  { id: 'tools', path: '/tools/', name: { th: 'เครื่องมือ', en: 'Tools' }, keywords: 'skills stack ทักษะ' },
  {
    id: 'about',
    path: '/about/',
    name: { th: 'เกี่ยวกับ', en: 'About' },
    keywords: 'experience education ประสบการณ์ การศึกษา cv resume',
  },
  {
    id: 'contact',
    path: '/contact/',
    name: { th: 'ติดต่อ', en: 'Contact' },
    keywords: 'email mail linkedin github อีเมล',
  },
];

export const enPath = (path) => (path === '/' ? '/en/' : `/en${path}`);

export const sectionById = (id) => sections.find((section) => section.id === id);

// The order here is the order of the groups in the project list.
export const statuses = [
  { id: 'production', name: { th: 'ใช้งานจริง', en: 'Production' } },
  { id: 'internal', name: { th: 'ใช้ภายใน', en: 'Internal' } },
  { id: 'prototype', name: { th: 'ต้นแบบ', en: 'Prototype' } },
  { id: 'learning', name: { th: 'โปรเจกต์ทดลอง', en: 'Learning' } },
];

// Addresses of the previous version of this site, and where they lead now.
export const redirects = {
  '/work/thanaplus/': '/work/erp/',
  '/work/worksheet/': '/work/erp/',
  '/work/notebook/': '/work/crm/',
};
