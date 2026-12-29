export default {
  id: 'second-house',
  name: 'SECOND-HOUSE',
  logo: 'astro',
  status: 'learning',
  statusLabel: { th: 'ทำเพื่อเรียนรู้', en: 'Learning project' },
  tag: {
    th: 'โครงเริ่มต้นที่รวมเว็บ หลังบ้าน และ API ไว้ในไฟล์เดียว',
    en: 'Starter that ships site, admin and API as one file',
  },
  question: {
    th: 'เว็บเล็ก ๆ ต้องดูแลหลายโปรแกรมด้วยหรือ',
    en: 'Does a small site really need several programs to run?',
  },
  answer: { th: 'รวมเว็บ หลังบ้าน และ API ไว้ในไฟล์เดียว', en: 'Site, admin and API are packed into one file.' },
  problem: {
    th: 'โปรเจกต์เล็กที่มีทั้งเว็บหน้าบ้าน หลังบ้าน และ API มักต้องดูแลหลาย service ตอน deploy โครงนี้มีไว้ลองรวมทั้งหมดให้เหลือไฟล์โปรแกรมเดียว',
    en: 'Small projects with a public site, an admin panel and an API often mean several services to deploy. This starter is for trying out how to pack all of them into a single program.',
  },
  built: {
    th: 'วาง monorepo ที่ใช้ Astro ทำเว็บหน้าบ้าน React ทำหลังบ้าน และ Go ทำ API แล้วฝังหน้าเว็บทั้งสองลงในไฟล์ Go ตอน build ระหว่างพัฒนายังแก้หน้าเว็บแล้วเห็นผลทันทีได้ ตอนนี้เป็นโครงกับหน้าตัวอย่าง ยังไม่มีระบบธุรกิจข้างใน',
    en: 'I set up a monorepo with Astro for the public site, React for the admin panel and Go for the API, and the build embeds both front ends in the Go program. Live reload still works during development. It is a skeleton with sample pages, with no business features yet.',
  },
  audience: { th: 'ใช้เป็นโครงตั้งต้นของนักพัฒนา', en: 'Developers starting a new project' },
  features: [
    { th: 'Go ไฟล์เดียวเสิร์ฟทั้งเว็บ หลังบ้าน และ API', en: 'One Go program serves the site, admin and API' },
    {
      th: 'ตอนพัฒนาส่งต่อไปที่ Astro และ Vite ให้อัตโนมัติ',
      en: 'Development mode passes pages through to Astro and Vite',
    },
    {
      th: 'ตั้ง cache แยกกันระหว่างไฟล์ asset กับหน้า HTML',
      en: 'Separate caching rules for assets and HTML pages',
    },
  ],
  stack: ['Go', 'chi', 'PostgreSQL', 'sqlc', 'Astro', 'React', 'TanStack Router', 'Tailwind CSS', 'Docker'],
  tools: ['go', 'react', 'postgresql', 'docker'],
  flow: [],
  facts: [],
  screens: [
    {
      id: 'second-house-1',
      title: { th: 'เว็บกับหลังบ้านจากโปรแกรมเดียว', en: 'Site and admin, one program' },
      points: [
        {
          area: [3.05, 64.4, 20.4, 10.5],
          text: {
            th: 'ไม่ต้อง โปรแกรมเดียว|ได้ทั้งเว็บและหลังบ้าน',
            en: 'No. One program gives you both the site and its admin page',
          },
        },
        {
          area: [59.4, 8.45, 37.75, 5.6],
          text: {
            th: 'หลังบ้านใช้ลิงก์เดียวกัน|แค่เติม /admin/',
            en: 'The admin page uses the same address, just add /admin/',
          },
        },
        {
          area: [53, 36.4, 13.4, 5.7],
          text: {
            th: 'หลังบ้านเช็กให้ว่าโปรแกรมยังทำงานอยู่|ถ้าปกติจะขึ้น ok',
            en: 'The admin page asks if the program is running and gets ok',
          },
        },
        {
          area: [3.05, 75.1, 52.75, 3.3],
          text: { th: 'ยังไม่ต่อฐานข้อมูล หน้าเว็บก็เปิดได้', en: 'The pages open even with no database connected' },
        },
      ],
    },
    {
      id: 'second-house-2',
      title: { th: 'ตอนพัฒนา แก้แล้วเห็นผลทันที', en: 'While developing, edits show at once' },
      points: [
        {
          area: [2.6, 9, 33.6, 17.6],
          text: { th: 'พิมพ์คำสั่งเดียว|เปิดครบทั้ง 3 โปรแกรม', en: 'One command starts all three programs' },
        },
        {
          area: [2.6, 79.6, 43, 8.6],
          text: { th: 'แก้ไฟล์ไหน|หน้าจออัปเดตให้เอง', en: 'Edit a file and the screen updates by itself' },
        },
      ],
    },
  ],
};
