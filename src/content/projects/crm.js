export default {
  id: 'crm',
  name: 'THANAplus CRM',
  logo: 'nextdotjs',
  status: 'production',
  statusLabel: { th: 'ใช้งานจริง', en: 'In production' },
  team: { th: 'ทำร่วมกับนักพัฒนาอีกหนึ่งคน', en: 'Built with one other developer' },
  tag: {
    th: 'CRM ทีมขาย เปิดมาก็รู้ว่าวันนี้ต้องโทรหาใครก่อน',
    en: 'Sales CRM that shows each rep who to call first today',
  },
  question: { th: 'วันนี้เซลส์ควรโทรหาใครก่อน', en: 'Who should a sales rep call first today?' },
  answer: { th: 'คนที่เลยกำหนดนานสุดอยู่บนสุดของคิว', en: 'The most overdue customer is at the top of the queue.' },
  problem: {
    th: 'ทีมขายดูแลลูกค้าหลายช่องทางพร้อมกัน ระบบนี้ทำมาเพื่อไม่ให้ลูกค้าที่ถึงรอบโทรหลุดหาย เดิมโน้ตลูกค้ามีช่องเดียว บันทึกใหม่ทับของเก่า ย้อนดูไม่ได้ว่าใครคุยอะไรไว้เมื่อไร',
    en: 'The sales team looks after customers from several channels, and this system is there so nobody due for a call gets missed. Customer notes used to be one field that each save overwrote, so there was no way to see who said what, or when.',
  },
  built: {
    th: 'ลูกค้าแต่ละเกรดมีรอบติดตามของตัวเอง พอจดผลการคุย ระบบเก็บลง timeline แล้วนับรอบถัดไปให้ หน้าแรกดึงรายที่เลยกำหนดนานสุดขึ้นมาก่อน ในแอปเดียวกันมีสมุดโน้ตสำหรับลีดใหม่ คำขอราคาที่ส่งให้ฝ่ายผลิต และการโอนลูกค้าข้ามทีม',
    en: 'I built it so each customer grade has its own follow-up cycle. When a rep logs a call, the note goes on the timeline and the next due date is set, and the dashboard puts the most overdue customers first. The same app also holds the lead notebook, price requests to production and customer transfers between teams.',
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
