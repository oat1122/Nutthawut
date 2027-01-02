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
  cover: null, // optional image filename in this folder, e.g. 'cover.png' (auto-detects cover.webp/png/jpg)
  coverAlt: {
    th: 'คำอธิบายภาพปกภาษาไทย',
    en: 'English alt text for the cover image',
  },
  ogImage: null, // optional override path under public/images/; defaults to cover when present
  draft: true,
};
