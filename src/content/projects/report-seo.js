export default {
  id: 'report-seo',
  name: 'SEO Report',
  logo: 'typescript',
  status: 'production',
  statusLabel: { th: 'ใช้งานจริง', en: 'In production' },
  tag: {
    th: 'ระบบรายงาน SEO สำหรับลูกค้าและพื้นที่ทำงานของทีมเอเจนซี่',
    en: 'Client SEO reporting platform and agency workspace',
  },
  question: {
    th: 'เว็บลูกค้าติดปัญหาอะไร และควรแก้อะไรก่อน',
    en: 'What is holding the client site back, and what should be fixed first?',
  },
  answer: {
    th: 'AI สรุป 3 ประเด็นสำคัญที่ฉุดอันดับ โดยตัดข้อที่ไม่มีหลักฐานออก',
    en: 'AI highlights the top 3 issues and discards claims without audit evidence.',
  },
  problem: {
    th: 'งาน SEO ต่อลูกค้าหนึ่งรายมีทั้งอันดับคำค้น ผลตรวจเว็บ แผนงานรายเดือน แผนบทความ และเอกสารการเงิน จึงต้องรวมให้ทีมและลูกค้าดูข้อมูลชุดเดียวกันได้จากระบบเดียว',
    en: 'Each SEO client involves keyword rankings, site audits, monthly plans, content calendars and billing docs. SEO Report puts them in one shared system for the team and clients.',
  },
  built: {
    th: 'แยกหน้าจอ 4 บทบาท (แอดมิน ทีม SEO นักเขียน และลูกค้า) ระบบ crawl และให้คะแนนด้วยสูตรตายตัวก่อนให้ AI สรุปและร่างสไลด์ โดยตัวเลขต้องอ้างอิงผลตรวจจริง ปัจจุบันกำลังทยอยย้าย API จาก Next.js ไป Rust พร้อมชุดเทสต์เทียบผลสองฝั่ง',
    en: 'Separate views for four roles (admin, SEO team, writers, clients). Audits crawl and score sites deterministically before AI drafts summaries and slides constrained to real audit metrics. Currently migrating APIs from Next.js to Rust with parity tests.',
  },
  audience: { th: 'ทีม SEO แอดมิน คนเขียนบทความ และลูกค้า', en: 'SEO team, admins, blog writers and clients' },
  features: [
    {
      th: 'ตรวจเว็บทั้งเว็บหรือหน้าเดียว แล้วเทียบคะแนนก่อนและหลังแก้',
      en: 'Audit a whole site or one page, then compare scores before and after fixes',
    },
    {
      th: 'AI สรุป 3 เรื่องที่ฉุดอันดับ ข้อที่ไม่มีหลักฐานจะถูกตัดทิ้ง',
      en: 'AI names the top 3 problems and drops any point without evidence',
    },
    {
      th: 'รายงานสไลด์ ส่งออก PDF หรือแชร์เป็นลิงก์ให้ลูกค้า',
      en: 'Slide reports, exported to PDF or shared with clients by link',
    },
    {
      th: 'ติดตามหน้าเว็บคู่แข่ง และเก็บว่าหน้าไหนเปลี่ยนอะไร',
      en: 'Competitor watch that records which pages changed and how',
    },
    {
      th: 'แผนงานรายเดือน แผนบทความ และเอกสารการเงินของลูกค้า',
      en: 'Monthly work plans, blog plans and billing documents per client',
    },
  ],
  stack: [
    'Next.js 16',
    'React 19',
    'TypeScript',
    'Rust',
    'Axum',
    'PostgreSQL',
    'Prisma',
    'Socket.IO',
    'Docker',
  ],
  tools: ['rust', 'react', 'nextdotjs', 'postgresql', 'docker', 'claude'],
  flow: [
    {
      label: 'Next.js + Express',
      text: { th: 'รับคำขอ แล้วแยกไป Next หรือ Rust', en: 'Takes requests, routes to Next or Rust' },
    },
    {
      label: 'Rust (Axum)',
      text: { th: 'รับงานตรวจจากคิว ทำทีละขั้น', en: 'Picks audits off the queue, step by step' },
    },
    {
      label: 'DataForSEO',
      text: { th: 'crawl เว็บและวัดความเร็วหน้า', en: 'Crawls the site and measures speed' },
    },
    {
      label: 'OpenRouter',
      text: { th: 'AI วิเคราะห์ปัญหาและร่างสไลด์', en: 'AI analyses issues and drafts slides' },
    },
    {
      label: 'PostgreSQL + Socket.IO',
      text: { th: 'เก็บผล แล้วแจ้งความคืบหน้าทันที', en: 'Stores results, pushes live progress' },
    },
  ],
  facts: [
    { value: '72', text: { th: 'หัวข้อที่ระบบใช้ตรวจเว็บ', en: 'site checks in the audit catalogue' } },
    { value: '7', text: { th: 'ขั้นต่อการตรวจหนึ่งครั้ง', en: 'steps in each audit run' } },
    { value: '87', text: { th: 'ตารางในฐานข้อมูล', en: 'database tables' } },
    {
      value: '16',
      text: { th: 'ชุดเทสต์เทียบ API เดิมกับ Rust', en: 'test suites comparing the old API with Rust' },
    },
  ],
  screens: [
    {
      id: 'report-seo-1',
      title: { th: 'ผลตรวจเว็บ พร้อมสรุปจาก AI', en: 'Site audit with the AI summary' },
      points: [
        {
          area: [45.55, 58.16, 52.97, 40.71],
          text: { th: '3 เรื่องที่ฉุดอันดับ พร้อมหลักฐาน', en: 'The three biggest problems, with evidence' },
        },
        {
          area: [21.8, 25.63, 23.44, 50.25],
          text: { th: 'เทียบคะแนนก่อนและหลังแก้', en: 'Compare the score before and after a fix' },
        },
        {
          area: [75.09, 8.55, 19.31, 5.24],
          text: { th: 'ส่งรายงานเป็นสไลด์|ให้ลูกค้าได้จากหน้านี้', en: 'Send the client a slide report from here' },
        },
      ],
    },
    {
      id: 'report-seo-2',
      title: { th: 'ลูกค้าเปิดดูผลงาน SEO ของเว็บตัวเอง', en: 'The client checks their own SEO results' },
      points: [
        {
          area: [23.4, 51.6, 47, 40.4],
          phoneArea: [29.3, 51.5, 31.5, 30],
          text: {
            th: 'เห็นยอดคนเข้าเว็บ|และแนวโน้มเดือนหน้า',
            en: 'See site visits and where next month is heading',
          },
        },
        {
          area: [72.6, 52.8, 26, 23.4],
          text: { th: 'รู้ว่าคำไหนอันดับขึ้น|คำไหนกำลังตก', en: 'Know which keywords rise and which ones slip' },
        },
      ],
    },
    {
      id: 'report-seo-3',
      title: { th: 'ทำสไลด์สรุปผลตรวจส่งลูกค้าได้ในระบบ', en: "Build the client's audit slides in the app" },
      points: [
        {
          area: [41.5, 60, 56.5, 29.5],
          phoneArea: [42.9, 62, 26.5, 22.4],
          text: {
            th: 'คะแนนดึงจากผลตรวจ|แก้ตัวเลขเองไม่ได้',
            en: 'Scores come from the audit and cannot be typed over',
          },
        },
        {
          area: [68.6, 11, 30.8, 19.6],
          text: {
            th: 'นำเสนอ ส่งออก PDF|หรือแชร์ลิงก์ได้จากตรงนี้',
            en: 'Present, export a PDF or share a link from here',
          },
        },
      ],
    },
  ],
};
