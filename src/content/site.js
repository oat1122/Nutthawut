// Name of the site, its menu, the four project states and the old addresses.
export const site = {
  url: 'https://oat1122.github.io/Nutthawut/',
  owner: 'Nutthawut Phosrithong',
  title: 'Nutthawut Phosrithong, full-stack developer',
  description: {
    th: 'พอร์ตของณัฐวุฒิ โพธิ์ศรีทอง Full-Stack Developer ในกรุงเทพฯ ผู้พัฒนา ERP ที่โรงงานเสื้อใช้ทุกวัน',
    en: 'Portfolio of Nutthawut Phosrithong, a full-stack developer in Bangkok who built the ERP a clothing factory uses every day.',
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
    id: 'blood',
    path: '/blood/',
    name: { th: 'Blood', en: 'Blood' },
    keywords: 'blood lang buku bookmark python sqlite rest api benchmark code knowless โค้ด บุ๊กมาร์ก ความรู้ โน้ต',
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

export const sectionById = (id) => sections.find((section) => section.id === id);

// The order here is the order of the groups in the project list.
export const statuses = [
  { id: 'production', name: { th: 'ใช้งานจริงแล้ว', en: 'Live and in use' } },
  { id: 'internal', name: { th: 'ใช้ภายใน', en: 'Internal tools' } },
  { id: 'prototype', name: { th: 'ต้นแบบ', en: 'Prototypes' } },
  { id: 'learning', name: { th: 'ทำเพื่อเรียนรู้', en: 'Made to learn' } },
];

// Addresses of the previous version of this site, and where they lead now.
export const redirects = {
  '/work/thanaplus/': '/work/erp/',
  '/work/worksheet/': '/work/erp/',
  '/work/notebook/': '/work/crm/',
};
