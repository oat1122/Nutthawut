export default {
  id: 'bic',
  name: 'BIC Back Office',
  logo: 'postgresql',
  status: 'prototype',
  statusLabel: { th: 'ต้นแบบ', en: 'Prototype' },
  tag: { th: 'ต้นแบบหลังบ้านคลินิกผู้มีบุตรยาก รวมงานไว้ที่เดียว', en: 'Prototype back office for a fertility clinic' },
  question: { th: 'ถังเก็บตัวอย่างถังไหนต้องเติมไนโตรเจน', en: 'Which storage tank needs more nitrogen?' },
  answer: {
    th: 'ถังที่ระดับต่ำเตือนขึ้นมาเอง พร้อมบอกว่ามีตัวอย่างอยู่กี่หลอด',
    en: 'The low tank raises an alert and says how many samples are inside.',
  },
  problem: {
    th: 'งานคลินิกผู้มีบุตรยากต่อกันหลายฝ่าย ทั้งนัดหมาย รอบรักษา ห้องแล็บ คลังแช่แข็ง และการเงิน ต้นแบบนี้ทำมาเพื่อดูว่าถ้าทุกฝ่ายทำงานบนข้อมูลชุดเดียวกัน หน้าจอและกฎของระบบควรเป็นอย่างไร',
    en: 'Fertility clinic work passes between many teams: appointments, treatment cycles, the lab, frozen storage and billing. This prototype is for working out the screens and rules when all of them share one set of records.',
  },
  built: {
    th: 'ทำ API ด้วย Go และหน้าเว็บด้วย Next.js ครบ 11 โมดูล ข้อมูลคนไข้ทั้งหมดเป็นข้อมูลสมมติ กฎสำคัญบังคับที่ฐานข้อมูล เช่น จะละลายตัวอย่างได้ต้องมีพยานสองคนที่ไม่ใช่คนเดียวกัน และประวัติการใช้งานแก้หรือลบไม่ได้',
    en: 'I built a Go API and a Next.js web app covering 11 modules, with made-up patient data throughout. The important rules live in the database: a frozen sample cannot be thawed without two different witnesses, and the audit log cannot be edited or deleted.',
  },
  audience: {
    th: 'ออกแบบให้แพทย์ นักวิทย์ พยาบาล การเงิน และแอดมินคลินิก',
    en: 'Designed for doctors, embryologists, nurses, billing and clinic admins',
  },
  features: [
    {
      th: 'คลังแช่แข็ง ดูระดับไนโตรเจนแต่ละถังและแจ้งเตือนเมื่อต่ำ',
      en: 'Frozen storage with nitrogen levels and low-level alerts',
    },
    { th: 'ละลายตัวอย่างต้องมีพยานสองคน', en: 'Two witnesses needed before a thaw' },
    { th: 'ล็อกอินด้วยรหัสผ่านและ TOTP พร้อมสิทธิ์ 6 แบบ', en: 'Password plus TOTP sign-in with 6 permissions' },
    {
      th: 'หน้ารายชื่อแสดงแค่ HN กับชื่อย่อ และปิดบังเบอร์โทร',
      en: 'Lists show only a record number and initials, phones masked',
    },
  ],
  stack: ['Go', 'PostgreSQL', 'Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Zod', 'SWR'],
  tools: ['go', 'react', 'nextdotjs', 'postgresql'],
  flow: [
    { label: 'Next.js', text: { th: 'พนักงานทำงานตามเมนูที่มีสิทธิ์', en: 'Staff see the menus they may use' } },
    { label: 'Go API', text: { th: 'ตรวจสิทธิ์และกฎของงาน', en: 'Checks permissions and work rules' } },
    { label: 'PostgreSQL', text: { th: 'เก็บข้อมูลและบังคับกฎสำคัญ', en: 'Stores data, enforces key rules' } },
    { label: 'Audit log', text: { th: 'บันทึกว่าใครทำอะไรเมื่อไร', en: 'Records who did what and when' } },
  ],
  facts: [
    { value: '11', text: { th: 'โมดูลในเมนู', en: 'modules in the menu' } },
    { value: '83', text: { th: 'ตารางในฐานข้อมูล', en: 'database tables' } },
    { value: '39', text: { th: 'ไฟล์เทสต์ แบ่งเป็น Go 19 และเว็บ 20', en: 'test files: 19 Go, 20 web' } },
  ],
  screens: [
    {
      id: 'bic-1',
      title: { th: 'คลังแช่แข็ง ระดับไนโตรเจนรายถัง', en: 'Frozen storage, nitrogen by tank' },
      points: [
        {
          area: [21.33, 55.04, 76.88, 28.83],
          phoneArea: [21.3, 55, 44.7, 20.6],
          text: { th: 'เตือนถังที่ต่ำ|พร้อมจำนวนตัวอย่างข้างใน', en: 'An alert for the low tank and what it holds' },
        },
        {
          area: [21.33, 29.82, 76.88, 24.98],
          text: { th: 'ระดับของทุกถังในแถวเดียว', en: 'The level of every tank in one row' },
        },
      ],
    },
    {
      id: 'bic-2',
      title: { th: 'ตารางนัดทั้งวัน แยกตามห้อง', en: "The day's appointments, room by room" },
      points: [
        {
          area: [42.6, 35.8, 56, 48.8],
          phoneArea: [59.5, 35.9, 26.3, 32.5],
          text: {
            th: 'ห้องไหนใช้อยู่ ห้องไหนว่าง|ดูได้ในหน้าเดียว',
            en: 'See which rooms are in use and which are free',
          },
        },
        {
          area: [20.4, 21.4, 22.2, 40.6],
          text: { th: 'คำขอนัดจากเว็บและ LINE|มารวมอยู่ที่เดียว', en: 'Website and LINE requests in one list' },
        },
      ],
    },
    {
      id: 'bic-3',
      title: { th: 'กำหนดว่าตำแหน่งไหนทำอะไรได้บ้าง', en: 'Set what each role is allowed to do' },
      points: [
        {
          area: [21, 22.6, 77.5, 52.4],
          phoneArea: [21.3, 23.2, 27.4, 29],
          text: { th: 'เปิดปิดสิทธิ์ได้ทีละเรื่อง|ของแต่ละตำแหน่ง', en: 'Turn each permission on or off by role' },
        },
        {
          area: [21.2, 59.6, 50, 15],
          phoneArea: [48.9, 60, 22, 14.2],
          text: {
            th: 'สิทธิ์ผลแล็บและการรักษา|แอดมินก็เปิดเองไม่ได้',
            en: 'Even admins cannot unlock lab or treatment',
          },
        },
      ],
    },
  ],
};
