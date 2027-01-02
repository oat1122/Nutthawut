export default {
  title: {
    th: 'เข้าใจ HTTP Caching, ETag และ stale-while-revalidate ผ่าน Simulator สด',
    en: 'HTTP Caching, ETag & stale-while-revalidate Visually Simulated',
  },
  summary: {
    th: 'เจาะเส้นทาง Cache จาก Browser → CDN Edge → Origin ด้วย Simulator ส่ง Request สด 4 กลยุทธ์ (no-store, ETag 304, immutable, stale-while-revalidate), ตัวสร้าง Header Cache-Control พร้อมโค้ด Production',
    en: 'Trace Browser → CDN Edge → Origin requests live across 4 caching strategies (no-store, ETag 304, immutable, stale-while-revalidate), plus an interactive Cache-Control builder and production recipes.',
  },
  date: '2027-01-02',
  updated: null,
  category: 'coding',
  tags: ['HTTP', 'Caching', 'CDN', 'Performance'],
  readingMinutes: 7,
  cover: 'cover.jpg',
  coverAlt: {
    th: 'ภาพประกอบเส้นทางแคช HTTP จากหน้าเว็บผ่านโล่ CDN Edge สีเหลืองไปยังเซิร์ฟเวอร์ต้นทาง',
    en: 'Illustration of HTTP caching flow linking a browser window, amber CDN edge shield, and origin server tower',
  },
  ogImage: null,
  draft: false,
};
