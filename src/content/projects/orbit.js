export default {
  id: 'orbit',
  name: 'Orbit',
  logo: 'caddy',
  status: 'prototype',
  statusLabel: { th: 'เคยเปิดใช้ ตอนนี้ปิดแล้ว', en: 'Was live, now retired' },
  tag: {
    th: 'ระบบให้ทีมนำเว็บขึ้นออนไลน์ได้เอง ไม่ต้องยุ่งกับเซิร์ฟเวอร์',
    en: 'Lets the team put websites on a domain without touching a server',
  },
  question: { th: 'เว็บเวอร์ชันใหม่พัง|จะย้อนกลับยังไง', en: 'The new version broke the site. How do we go back?' },
  answer: {
    th: 'กด Rollback เว็บก็กลับไปเป็นเวอร์ชันเดิม',
    en: 'Press Rollback in the history and the old version is live again.',
  },
  problem: {
    th: 'การเอาเว็บขึ้นโดเมนต้องใช้คนที่ทำงานบน server เป็น คนที่เพิ่งเข้าทีมเลยต้องรอคนอื่นช่วย Orbit ทำมาเพื่อให้คนใหม่เอาเว็บขึ้นเองได้ และถ้าพลาดก็ย้อนกลับได้',
    en: 'Putting a website live needs someone who knows their way around the server, which leaves new team members waiting. Orbit is meant to let a new hire publish a site to its own domain, and go back if something is wrong.',
  },
  built: {
    th: 'เขียน API ด้วย Go และหน้าเว็บด้วย Next.js อัปไฟล์ zip แล้วระบบแตกไฟล์ ตรวจความเรียบร้อย และให้ลิงก์ preview ก่อนขึ้นจริง ตอนกด Publish ระบบแค่สลับว่าโดเมนชี้ไปที่ชุดไหน ย้อนกลับจึงไม่ต้องอัปไฟล์ใหม่ ส่วน HTTPS ให้ Caddy ขอใบรับรองให้เอง',
    en: 'I wrote the API in Go and the dashboard in Next.js. You upload a zip, the system unpacks and checks it, then gives you a preview link. Publishing only switches which release the domain points at, so a rollback needs no new upload, and Caddy gets the HTTPS certificate by itself.',
  },
  audience: {
    th: 'ทีมที่ดูแลเว็บลูกค้า และแอดมินที่เปิดไซต์ให้',
    en: 'The team that looks after client sites, and the admins who set them up',
  },
  features: [
    {
      th: 'อัป zip, rar หรือไฟล์เดี่ยว ระบบตรวจก่อนให้ขึ้นจริง',
      en: 'Upload a zip, rar or loose files, checked before they can go live',
    },
    { th: 'ลิงก์ preview แยกของแต่ละชุด', en: 'A separate preview link for each release' },
    { th: 'Publish และ Rollback จากหน้าประวัติ deploy', en: 'Publish and roll back from the deploy history' },
    { th: 'ผูกโดเมน ตรวจ DNS และเปิด HTTPS ให้อัตโนมัติ', en: 'Domain setup with DNS checks and automatic HTTPS' },
    {
      th: 'แก้โค้ดบนเว็บด้วย Monaco และดูยอดผู้ชมรายไซต์',
      en: 'Edit files in the browser with Monaco, and see visitors per site',
    },
  ],
  stack: ['Go', 'PostgreSQL', 'sqlc', 'River', 'Next.js 16', 'React 19', 'Tailwind CSS 4', 'Caddy', 'Docker'],
  tools: ['go', 'react', 'nextdotjs', 'postgresql', 'docker'],
  flow: [
    { label: 'Next.js', text: { th: 'ลากไฟล์เว็บมาอัปโหลด', en: 'Drop in the website files' } },
    { label: 'Go API', text: { th: 'แตกไฟล์ ตรวจ และเก็บเป็นชุด', en: 'Unpacks, checks, stores a release' } },
    { label: 'PostgreSQL', text: { th: 'จำสถานะและประวัติทุกชุด', en: 'Keeps status and history' } },
    {
      label: 'Symlink',
      text: { th: 'สลับชุดที่ใช้งานจริงตอน Publish', en: 'Switches the live release on publish' },
    },
    { label: 'Caddy', text: { th: 'เสิร์ฟเว็บบนโดเมนพร้อม HTTPS', en: 'Serves the domain over HTTPS' } },
  ],
  facts: [
    { value: '51', text: { th: 'API route', en: 'API routes' } },
    { value: '16', text: { th: 'ตารางในฐานข้อมูล', en: 'database tables' } },
    { value: '69', text: { th: 'ไฟล์เทสต์ แบ่งเป็น Go 45 และเว็บ 24', en: 'test files: 45 Go, 24 web' } },
    {
      value: '10',
      text: { th: 'ชุดล่าสุดที่เก็บไว้ให้ย้อนกลับต่อไซต์', en: 'recent releases kept per site for rollback' },
    },
  ],
  screens: [
    {
      id: 'orbit-1',
      title: { th: 'ประวัติการเผยแพร่ของเว็บ', en: 'Publishing history of a site' },
      points: [
        {
          area: [20.52, 62.9, 56.72, 34.76],
          text: {
            th: 'ชุดเก่ายังอยู่|กด Rollback แล้วกลับไปใช้ได้',
            en: 'Older versions are kept, one Rollback away',
          },
        },
        {
          area: [20, 34.88, 57.66, 10.14],
          text: { th: 'ดูตัวอย่างก่อน|แล้วค่อยกดเผยแพร่', en: 'Look at a preview before it goes live' },
        },
        {
          area: [20, 52.66, 57.66, 10.14],
          text: { th: 'ไฟล์ไม่ครบ|ระบบจะไม่ให้เผยแพร่', en: 'Incomplete files are stopped here' },
        },
      ],
    },
    {
      id: 'orbit-2',
      title: { th: 'เว็บที่ดูแลทั้งหมด อยู่ในหน้าเดียว', en: 'Every website you look after, on one page' },
      points: [
        {
          area: [59.2, 51.2, 39.5, 23.6],
          phoneArea: [59.6, 53.2, 30.4, 14.9],
          text: { th: 'ไซต์ไหนขึ้นไม่สำเร็จ|บอกสาเหตุไว้ในการ์ด', en: 'A failed site shows the reason on its card' },
        },
        {
          area: [19.9, 27.3, 39.4, 23.6],
          phoneArea: [20.3, 29.3, 24.5, 14.5],
          text: { th: 'โดเมนกับวันที่ขึ้นเว็บล่าสุด|อยู่ในการ์ดเดียว', en: 'Domain and last publish date on one card' },
        },
      ],
    },
    {
      id: 'orbit-3',
      title: { th: 'อัปไฟล์แล้วดูเว็บจริงก่อนเผยแพร่', en: 'Upload, then see the site before publishing' },
      points: [
        {
          area: [19.8, 29.4, 56.8, 69.2],
          phoneArea: [20.5, 30.2, 30.1, 33.8],
          text: { th: 'เห็นหน้าเว็บจริง|ก่อนกดเผยแพร่', en: 'See the real page before it goes live' },
        },
        {
          area: [19.8, 10.2, 56.8, 18.9],
          phoneArea: [20, 10.2, 38.5, 18.9],
          text: { th: 'ลากทั้งโฟลเดอร์มาวางได้เลย|ยังไม่ขึ้นเว็บจริง', en: 'Drop in a folder, nothing goes live yet' },
        },
      ],
    },
  ],
};
