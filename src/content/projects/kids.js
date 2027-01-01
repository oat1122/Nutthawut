export default {
  id: 'kids',
  name: 'Kids Practice',
  logo: 'onnx',
  status: 'prototype',
  statusLabel: { th: 'ต้นแบบ', en: 'Prototype' },
  tag: {
    th: 'แอปครอบครัวสำหรับวางตารางเวลาเด็ก ติดตามการซ้อมเปียโน และแลกรางวัล',
    en: 'Family app for kids scheduling, piano practice verification and rewards',
  },
  question: {
    th: 'ลูกขอเล่นเกมต่อ วันนี้ให้ได้อีกกี่นาที',
    en: 'My child wants more game time. How much is left today?',
  },
  answer: { th: 'เห็นเวลาที่เหลือก่อน แล้วค่อยกดให้', en: 'See what is left first, then decide.' },
  problem: {
    th: 'ผู้ปกครองแยกไม่ออกว่าลูกซ้อมเปียโนจริงหรือเปิดจับเวลาทิ้งไว้ ต้องเจรจาเรื่องเวลาหน้าจอทุกวัน และเด็กยังไม่มีพื้นที่ฝึกวางแผนเวลาเอง',
    en: 'Parents cannot easily tell real piano practice from an idle timer, screen-time limits become daily arguments, and kids lack a space to plan their own schedule.',
  },
  built: {
    th: 'พัฒนาเป็น PWA แยกฝั่งเด็กและฝั่งผู้ปกครองที่ล็อกด้วย PIN เด็กจัดตารางวันและขอเวลาเพิ่มได้ ผู้ปกครองตั้งกติกาและอนุมัติจากมือถือ API ภาษา Go ใช้โมเดล ONNX แยกเสียงเปียโนจากเสียงอื่นเพื่อคำนวณเวลาซ้อมจริง',
    en: 'Built as a PWA with child views and a PIN-locked parent console. Kids plan their day and request extra time; parents set rules and approve from mobile. The Go API runs an ONNX audio model to count only detected piano playing time.',
  },
  audience: {
    th: 'พ่อแม่และเด็กที่เรียนดนตรี ตอนนี้เป็นเดโมสำหรับครอบครัวเดียว',
    en: 'Parents and children learning music; currently a single-family demo',
  },
  features: [
    {
      th: 'ลูกขอเวลาเล่นเพิ่ม พ่อแม่เห็นเวลาจอที่เหลือก่อนกดให้',
      en: 'Extra-time requests show the remaining screen budget before a parent answers',
    },
    {
      th: 'ตารางรายวันรวมนัดของพ่อแม่กับกิจกรรมที่ลูกจัดเอง',
      en: "One daily schedule for parent appointments and the child's own plan",
    },
    {
      th: 'ฟังเสียงซ้อมทีละช่วงสั้น ๆ แล้วนับเวลาที่เป็นเสียงเปียโน',
      en: 'Practice audio is checked in short clips and only piano time is credited',
    },
    {
      th: 'ดาว รางวัล และเกมโจทย์ที่พ่อแม่แก้ชุดคำถามเองได้',
      en: 'Stars, rewards and quizzes, with question sets parents can edit',
    },
    {
      th: 'แจ้งเตือนก่อนถึงเวลานัด และสรุปรายสัปดาห์ให้พ่อแม่',
      en: 'Push reminders before scheduled items and a weekly summary for parents',
    },
  ],
  stack: [
    'Go',
    'PostgreSQL',
    'sqlc',
    'OpenAPI',
    'ONNX Runtime',
    'Next.js',
    'React',
    'TypeScript',
    'Tailwind CSS',
  ],
  tools: ['go', 'react', 'nextdotjs', 'postgresql', 'claude'],
  flow: [
    {
      label: 'Next.js PWA',
      text: { th: 'เด็กวางแผนและอัดเสียงซ้อม', en: 'Child plans the day and records practice' },
    },
    {
      label: 'Go API',
      text: {
        th: 'ตรวจคำขอตาม OpenAPI แล้วคิดตามกติกาบ้าน',
        en: 'Validates against OpenAPI, applies family rules',
      },
    },
    {
      label: 'YAMNet (ONNX)',
      text: { th: 'แยกเสียงเปียโนออกจากเสียงอื่น', en: 'Separates piano from other sounds' },
    },
    {
      label: 'PostgreSQL',
      text: {
        th: 'เก็บแผน เวลาซ้อม ดาว และคิวแจ้งเตือน',
        en: 'Stores plans, practice, stars, notification queue',
      },
    },
    { label: 'Web Push', text: { th: 'ส่งแจ้งเตือนถึงเครื่องพ่อแม่และลูก', en: 'Notifies parent and child devices' } },
  ],
  facts: [
    {
      value: '138',
      text: { th: 'endpoint ใน OpenAPI ที่เว็บกับ API ใช้ร่วมกัน', en: 'operations in the OpenAPI contract' },
    },
    {
      value: '53',
      text: { th: 'ตารางใน PostgreSQL จาก 28 migration', en: 'PostgreSQL tables across 28 migrations' },
    },
    {
      value: '36',
      text: {
        th: 'หน้าจอในเว็บ แบ่งเป็นพ่อแม่ 22 เด็ก 11 และหน้าร่วม 3',
        en: 'screens: 22 for parents, 11 for children, 3 shared',
      },
    },
    { value: '529', text: { th: 'ฟังก์ชันเทสต์ฝั่ง Go', en: 'Go test functions in the API' } },
  ],
  screens: [
    {
      id: 'kids-1',
      title: { th: 'หน้าจอของพ่อแม่', en: 'The parent side' },
      points: [
        {
          area: [10.63, 9.38, 34.22, 41.57],
          text: { th: 'เห็นเวลาที่เหลือของวันนี้|แล้วค่อยกดให้', en: "See what is left of today's limit, then decide" },
        },
        {
          area: [10.63, 55.57, 34.22, 32.56],
          text: { th: 'ซ้อม เล่น นอน|สรุปไว้ในที่เดียว', en: 'Practice, play and sleep in one summary' },
        },
        {
          area: [55.16, 48.88, 34.22, 38.75],
          text: {
            th: 'ตารางที่ลูกจัดเอง|อยู่คู่กับนัดของพ่อแม่',
            en: "The child's own plan sits next to the parents' plans",
          },
        },
      ],
    },
    {
      id: 'kids-2',
      title: { th: 'ลูกซ้อมเปียโน เก็บดาวไปแลกรางวัล', en: 'Practise piano, earn stars, pick a reward' },
      points: [
        {
          area: [3.4, 33.6, 28.2, 23],
          text: { th: 'นับเวลาเฉพาะตอนที่|ได้ยินเสียงเปียโน', en: 'Counts time only when it hears the piano' },
        },
        {
          area: [69.3, 28.8, 26.4, 29],
          text: { th: 'เก็บดาวครบ|กดขอรางวัลจากพ่อแม่ได้', en: 'Enough stars? Ask parents for the reward' },
        },
      ],
    },
    {
      id: 'kids-3',
      title: { th: 'เกมอ่านโน้ต จับคู่ภาพ และบวกเวลา', en: 'Note reading, matching and clock games' },
      points: [
        {
          area: [3.2, 8.8, 28.6, 24.4],
          text: { th: 'ตอบหนึ่งข้อ|สะพานยาวขึ้นหนึ่งแผ่น', en: 'Each answer adds a plank to the bridge' },
        },
        {
          area: [69.3, 36, 26.4, 29],
          text: { th: 'เล่นเกมไปด้วย|ฝึกบวกเวลาไปด้วย', en: 'A game that also teaches adding time' },
        },
      ],
    },
  ],
};
