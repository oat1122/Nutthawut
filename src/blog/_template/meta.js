// Copy this _template/ folder to src/blog/<your-slug>/ and edit meta.js, th.html, en.html,
// plus optional style.css and script.js. Set draft: false when ready to publish.
export default {
  title: {
    th: 'ชื่อบทความภาษาไทย',
    en: 'English Article Title',
  },
  summary: {
    th: 'คำอธิบายสั้นๆ ของบทความภาษาไทยสำหรับการ์ดหน้ารวมและผลการค้นหา',
    en: 'A short English summary used on the blog index card and for search metadata.',
  },
  date: '2027-01-01', // YYYY-MM-DD
  updated: null, // optional YYYY-MM-DD
  category: 'coding', // 'world' | 'coding' (see src/blog/categories.js)
  tags: ['HTML', 'CSS', 'JavaScript'],
  readingMinutes: 4,
  ogImage: null, // optional path under public/images/, e.g. 'og-cover.png'
  draft: true,
};
