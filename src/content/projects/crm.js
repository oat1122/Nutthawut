export default {
  id: 'crm',
  name: 'THANAplus CRM',
  logo: 'nextdotjs',
  status: 'production',
  statusLabel: { th: 'ใช้งานจริง', en: 'In production' },
  team: { th: 'พัฒนาร่วมกับทีม (2 คน)', en: 'Built with one other developer' },
  tag: {
    th: 'ระบบ CRM ทีมขาย จัดเกรดลูกค้าและเรียงคิวโทรติดตามประจำวัน',
    en: 'Sales CRM with customer grading and daily follow-up queues',
  },
  question: { th: 'วันนี้เซลส์ควรโทรหาใครก่อน', en: 'Who should a sales rep call first today?' },
  answer: { th: 'รายที่เลยกำหนดนานสุดอยู่บนสุดของคิว', en: 'Most overdue customers surface at the top of the queue.' },
  problem: {
    th: 'ทีมขายดูแลลูกค้าจากหลายช่องทางพร้อมกัน แต่เดิมโน้ตลูกค้ามีเพียงช่องเดียว บันทึกใหม่ทับของเก่า ทำให้ย้อนดูประวัติการคุยไม่ได้ และพลาดรอบโทรติดตาม',
    en: 'Sales reps handle customers from multiple channels, but notes used to live in a single field that got overwritten on every save — losing conversation history and follow-up tracking.',
  },
  built: {
    th: 'กำหนดรอบติดตามแยกตามเกรดลูกค้า เมื่อบันทึกผลการคุยระบบจะเก็บลง timeline และตั้งวันครบกำหนดรอบถัดไป หน้าแดชบอร์ดเรียงรายที่เลยกำหนดนานสุดขึ้นก่อน พร้อมสมุดโน้ตลีดใหม่ คำขอราคาส่งฝ่ายผลิต และการโอนลูกค้าข้ามทีม',
    en: 'Each customer grade has its own follow-up cycle. Logged calls append to a timeline and compute the next due date, while the dashboard surfaces overdue customers first alongside a lead notebook, production price requests and cross-team transfers.',
  },
  audience: {
    th: 'เซลส์และหัวหน้าทีมขาย ฝ่ายผลิตที่ตีราคา และผู้จัดการ',
    en: 'Sales reps and team leads, production staff who set prices, and managers',
  },
  features: [
    {
      th: 'คิวโทรเรียงจากเลยกำหนดนานสุด ต้องจดผลการคุยก่อนถึงจะเริ่มนับรอบใหม่',
      en: 'Call queue sorted by most overdue; a rep must write a note before the cycle restarts',
    },
    {
      th: 'คิวกลางของลีด เซลส์กดรับเอง หัวหน้าแจกทีละหลายราย หรือคืนกลับคิวได้',
      en: 'Shared lead pool: reps claim a lead, team leads assign in bulk, or it goes back to the pool',
    },
    {
      th: 'เตือนลูกค้าซ้ำจากเบอร์โทร อีเมล และเลขผู้เสียภาษี ก่อนสร้างรายใหม่',
      en: 'Duplicate warning by phone, email and tax ID before a new customer is created',
    },
    {
      th: 'โอนลูกค้าข้ามทีม พอมีเจ้าของใหม่ ใบขอราคาย้ายตามไปด้วย',
      en: 'Cross-team transfer; price requests move with the customer once a new owner is set',
    },
    {
      th: 'แจ้งเตือนทันทีเมื่อได้ราคา มีลูกค้าโอนเข้า หรือถึงวันโทรตามลีด',
      en: 'Live alerts for new prices, incoming transfers and leads due for a call',
    },
  ],
  stack: [
    'Next.js 16',
    'React 19',
    'TypeScript',
    'Redux Toolkit',
    'Tailwind CSS 4',
    'NestJS 11',
    'Drizzle ORM',
    'MariaDB',
    'Playwright',
  ],
  tools: ['react', 'nextdotjs'],
  flow: [
    {
      label: 'Next.js 16',
      text: { th: 'เซลส์จดผลการคุยหรือขอราคา', en: 'Rep logs a call or requests a price' },
    },
    {
      label: 'NestJS + Fastify',
      text: { th: 'เช็กสิทธิ์และตรวจข้อมูลด้วย Zod', en: 'Checks access, validates input with Zod' },
    },
    {
      label: 'Drizzle + MariaDB',
      text: { th: 'เก็บประวัติและวันครบกำหนดรอบใหม่', en: 'Stores history and the next due date' },
    },
    {
      label: 'uWebSockets.js',
      text: { th: 'ส่งแจ้งเตือนถึงคนที่เกี่ยวข้องทันที', en: 'Pushes alerts to the people involved' },
    },
    {
      label: 'RTK Query',
      text: { th: 'ล้าง cache แล้วโหลดข้อมูลล่าสุด', en: 'Clears cached data and reloads it' },
    },
  ],
  facts: [
    {
      value: '1.9 → 0.13',
      text: {
        th: 'วินาทีที่ใช้เปิดรายชื่อลูกค้า ก่อนและหลังแก้ (วัดในเครื่องที่ใช้พัฒนา)',
        en: 'seconds to open the customer list, before and after the fix (measured on a development machine)',
      },
    },
    {
      value: '127 / 175',
      text: { th: 'commit ที่เขียนเอง จากทั้งหมดในสอง repo', en: 'commits by me across the two repos' },
    },
    {
      value: '113',
      text: { th: 'API endpoint ไม่นับตัวที่มีไว้สำหรับเทสต์', en: 'API endpoints, not counting test-only ones' },
    },
    {
      value: '27 + 111',
      text: {
        th: 'ไฟล์เทสต์ Playwright และคำขอ API ที่มีเทสต์ใน Bruno',
        en: 'Playwright test files and Bruno API requests with checks',
      },
    },
  ],
  screens: [
    {
      id: 'crm-1',
      title: { th: 'แดชบอร์ดของทีมขาย', en: 'The sales dashboard' },
      points: [
        {
          area: [19.3, 30.96, 56.25, 58.75],
          text: {
            th: 'คิวโทรเรียงจากคน|ที่เลยกำหนดนานสุด',
            en: 'The call queue starts with the most overdue customer',
          },
        },
        {
          area: [19.3, 16.21, 79.06, 14.25],
          phoneArea: [19.3, 16.2, 47.5, 14.3],
          text: { th: 'งานค้างทั้งหมดในมือ|อัปเดตทุกครั้งที่เปิด', en: 'Everything still waiting, counted live' },
        },
      ],
    },
    {
      id: 'crm-2',
      title: { th: 'โปรไฟล์ลูกค้า พร้อมประวัติการคุย', en: 'Customer profile with past calls' },
      points: [
        {
          area: [19.3, 60.33, 52.5, 38.04],
          text: { th: 'ใครคุยอะไรไว้เมื่อไร|ย้อนดูได้ทุกครั้ง', en: 'Who said what and when, kept for every call' },
        },
        {
          area: [72.11, 33.63, 26.25, 20.15],
          text: { th: 'จดผลการคุย|แล้วค่อยเริ่มนับรอบใหม่', en: 'Log the call, then the next round starts' },
        },
      ],
    },
    {
      id: 'crm-3',
      title: { th: 'คิวกลางของลีดใหม่ รับเองหรือมอบหมายให้ทีม', en: 'Shared lead queue: take one or assign many' },
      points: [
        {
          area: [75.1, 42.4, 23.5, 36.7],
          text: { th: 'รอกี่วันแล้วเห็นชัด|กดรับไปดูแลได้ทันที', en: 'See how long each lead waited, then take it' },
        },
        {
          area: [19, 59.3, 45.9, 39.9],
          phoneArea: [34.9, 90.9, 30.2, 8.4],
          text: { th: 'ติ๊กหลายรายพร้อมกัน|แล้วมอบหมายทีเดียว', en: 'Tick several leads and assign them in one go' },
        },
      ],
    },
    {
      id: 'crm-4',
      title: { th: 'คำขอราคาที่ได้ราคาแล้ว พร้อมออกใบเสนอราคา', en: 'A priced request, ready for a quotation' },
      points: [
        {
          area: [19, 19.8, 45.4, 37.8],
          phoneArea: [19.3, 20.3, 38.6, 14],
          text: { th: 'ได้ราคาต่อตัวแล้ว|เลือกขั้นต่อไปได้เลย', en: 'Price per piece is in, now pick the next step' },
        },
        {
          area: [64.5, 47.4, 34.1, 50.4],
          text: { th: 'เซลส์กับฝ่ายผลิต|ดูรูปและโน้ตชุดเดียวกัน', en: 'Sales and production share photos and notes' },
        },
      ],
    },
  ],
};
