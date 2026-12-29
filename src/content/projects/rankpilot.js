export default {
  id: 'rankpilot',
  name: 'RankPilot',
  logo: 'langgraph',
  status: 'prototype',
  statusLabel: { th: 'ต้นแบบ', en: 'Prototype' },
  tag: {
    th: 'ระบบตรวจ SEO ที่ให้ AI เสนอวิธีแก้ และให้คนกดอนุมัติ',
    en: 'SEO audit tool where AI suggests fixes and a person approves',
  },
  question: {
    th: 'เว็บมีหลายหน้า ควรแก้หน้าไหนก่อน',
    en: 'The site has many pages. Which one should we fix first?',
  },
  answer: {
    th: 'ทุกหน้ามีคะแนนให้ดู|แล้ว AI ร่างวิธีแก้ให้คนกดอนุมัติ',
    en: 'Every page gets a score. AI drafts the fix and a person approves it.',
  },
  problem: {
    th: 'การตรวจ SEO ต้องเปิดหลายเครื่องมือ ทั้งตัว crawl เว็บ ข้อมูล keyword และการอ่านเนื้อหาทีละหน้า ระบบนี้มีไว้รวมขั้นตอนพวกนั้นให้ต่อกัน และให้คะแนนแต่ละหน้า จะได้เห็นว่าควรแก้หน้าไหนก่อน',
    en: 'Checking SEO usually means several tools: a crawler, keyword data and reading pages one by one. This system connects those steps and scores each page, so you can see which to fix first.',
  },
  built: {
    th: 'ทำ API และ worker แยกกันด้วย NestJS งานที่ใช้เวลานานอย่าง crawl ดึงข้อมูล Ahrefs ให้คะแนน และตรวจด้วย AI จะเข้าคิวทำเบื้องหลัง ขั้นตอน AI เขียนด้วย LangGraph ที่หยุดรอคนตรวจได้ แล้วทำต่อจากจุดเดิม',
    en: 'I built the API and a separate worker in NestJS, so long jobs such as crawling, pulling Ahrefs data, scoring and AI audits run in background queues. The AI steps use LangGraph, which can pause for a person to review and then carry on from the same point.',
  },
  audience: {
    th: 'ออกแบบไว้สำหรับทีม SEO ที่ดูแลหลายเว็บ',
    en: 'Designed for SEO teams that look after several sites',
  },
  features: [
    {
      th: 'ให้คะแนนหน้าเว็บ และเรียงปัญหาของแต่ละหน้าตามผลกระทบ',
      en: "Scores pages and lists each page's problems by impact",
    },
    {
      th: 'AI ร่าง title และ description แล้วตรวจงานตัวเองก่อนส่ง',
      en: 'AI drafts titles and descriptions, then critiques its own work',
    },
    { th: 'คุมโควตา Ahrefs ไม่ให้ดึงข้อมูลเกินที่ตั้งไว้', en: 'Keeps Ahrefs usage within a set quota' },
  ],
  stack: [
    'NestJS',
    'TypeScript',
    'MariaDB',
    'Drizzle ORM',
    'BullMQ',
    'Redis',
    'LangGraph',
    'Next.js',
    'Ahrefs API',
  ],
  tools: ['react', 'nextdotjs', 'claude'],
  flow: [
    { label: 'Crawler', text: { th: 'เก็บหน้าเว็บและโครงสร้าง', en: 'Collect pages and their structure' } },
    {
      label: 'Ahrefs API',
      text: { th: 'เติมข้อมูล keyword และ backlink', en: 'Add keyword and backlink data' },
    },
    { label: 'Scoring', text: { th: 'ให้คะแนนและหาจุดที่ต้องแก้', en: 'Score pages and find issues' } },
    { label: 'LangGraph', text: { th: 'AI ตรวจหน้าและร่างวิธีแก้', en: 'AI audits pages and drafts fixes' } },
    { label: 'Next.js', text: { th: 'คนตรวจและอนุมัติคำแนะนำ', en: 'A person reviews and approves' } },
  ],
  facts: [
    { value: '58', text: { th: 'API endpoint', en: 'API endpoints' } },
    { value: '5', text: { th: 'คิวงานเบื้องหลัง', en: 'background job queues' } },
    { value: '47', text: { th: 'ไฟล์ unit test', en: 'unit test files' } },
  ],
  screens: [
    {
      id: 'rankpilot-1',
      title: { th: 'คะแนนของแต่ละหน้าในเว็บ', en: 'Scores for each page of the site' },
      points: [
        {
          area: [7.1, 46.6, 85.8, 8],
          phoneArea: [7.1, 46.6, 54.5, 8],
          text: {
            th: 'คะแนน 45 ต่ำสุดในตารางนี้|ควรแก้หน้านี้ก่อน',
            en: 'A score of 45 is the lowest in this table, so fix this page first',
          },
        },
        {
          area: [84.9, 34.4, 7.9, 11.9],
          text: {
            th: 'เลขสีส้มคือจำนวนรูป|ที่ยังไม่มีคำอธิบาย',
            en: 'The orange number is how many images still have no description',
          },
        },
        {
          area: [8.9, 8.5, 41.6, 12.8],
          text: { th: 'AI ช่วยวางแผนว่าช่วงไหนควรทำอะไร', en: 'AI helps plan what to do and when' },
        },
        {
          area: [7, 27, 33.7, 5.9],
          text: {
            th: 'พิมพ์ลิงก์หรือชื่อหน้า|เพื่อหาหน้าที่ต้องการ',
            en: 'Type a link or page title to find the page you need',
          },
        },
      ],
    },
    {
      id: 'rankpilot-2',
      title: { th: 'ร่างที่ AI เขียน รอคนกดอนุมัติ', en: 'An AI draft waiting for a person to approve' },
      points: [
        {
          area: [12, 42, 56, 38],
          phoneArea: [12, 42, 42, 19],
          text: {
            th: 'AI ร่างข้อความบน Google|พร้อมบอกเหตุผล',
            en: 'AI drafts the text for Google and says why',
          },
        },
        {
          area: [12.1, 79.4, 22, 18.4],
          text: { th: 'จะใช้หรือไม่ใช้|คนเป็นคนกดเลือก', en: 'A person decides whether to use it' },
        },
      ],
    },
    {
      id: 'rankpilot-3',
      title: { th: 'ภาพรวมของทั้งเว็บในหน้าเดียว', en: 'The whole site at a glance' },
      points: [
        {
          area: [11.2, 26.2, 52.2, 19.6],
          phoneArea: [11.6, 26.6, 25.7, 12.4],
          text: {
            th: 'คะแนนเฉลี่ยของทั้งเว็บ|อยู่บนสุดให้เห็นก่อน',
            en: 'Average scores for the whole site come first',
          },
        },
        {
          area: [42.2, 62.6, 30.8, 13.2],
          text: {
            th: 'คนเข้าจาก Google ต่อเดือน|และมูลค่าเป็นเงิน',
            en: 'Monthly visits from Google and what they are worth',
          },
        },
      ],
    },
  ],
};
