export default {
  id: 'erp',
  name: 'TNP-FormHelpers ERP',
  logo: 'laravel',
  status: 'production',
  statusLabel: { th: 'ใช้งานจริง', en: 'In production' },
  team: {
    th: 'ผมสร้างเองตั้งแต่ต้นจนจบ|ตอนนี้ดูแลทีม 3 คน',
    en: 'I built it end to end,|and now look after a team of three',
  },
  tag: {
    th: 'ERP โรงงานเสื้อ คุมงานตั้งแต่รับออเดอร์จนออกบิล',
    en: 'ERP for a garment factory, from the first order to the invoice',
  },
  question: {
    th: 'เดือนนี้โรงงานต้องผลิตงานไหน วันไหนบ้าง',
    en: 'What does the factory have to make this month, and when?',
  },
  answer: {
    th: 'ปฏิทินเดียวเห็นทุกงาน แยกสีตามวิธีผลิต',
    en: 'One calendar shows every job, coloured by production method.',
  },
  problem: {
    th: 'เสื้อสั่งผลิตหนึ่งงานต้องผ่านเซลส์ กราฟิก ฝ่ายผลิต และบัญชี ทุกฝ่ายใช้สเปก จำนวน และวันส่งชุดเดียวกัน ถ้าต้องคีย์ข้อมูลใหม่ทุกขั้น งานจะซ้ำและตัวเลขเริ่มไม่ตรงกัน ระบบนี้มีไว้ตัดปัญหานั้น',
    en: 'One custom-shirt order passes through sales, graphics, production and accounting, and they all need the same spec, quantity and due date. Typing it again at every step means duplicate work and numbers that stop matching, and this system is there to prevent that.',
  },
  built: {
    th: 'เว็บเดียวรวม 10 โมดูล ตั้งแต่ลูกค้า ขอราคา ใบงาน แผนผลิต ไปจนถึงใบเสนอราคาและใบส่งของ ใบงานเก็บสเปกผ้า ไซซ์ และงานสกรีนไว้ที่เดียว แล้วออก PDF ให้หน้างานใช้ต่อ ส่วนโมดูลวางแผนผลิต (MaxSupply) เอางานขึ้นปฏิทินกับบอร์ด ดูได้ว่างานไหนผลิตช่วงไหนและใกล้ครบกำหนด',
    en: 'One web app with 10 modules, covering customers, pricing requests, worksheets, production planning, quotations and delivery notes. A worksheet keeps the fabric, sizes and print spec in one place and exports a PDF for the shop floor. The production planning module, MaxSupply, puts those jobs on a calendar and a board, so planners can see what runs when and what is due soon.',
  },
  audience: {
    th: 'เซลส์ กราฟิก ฝ่ายผลิต บัญชี และผู้จัดการของโรงงาน',
    en: 'Sales, graphics, production, accounting and managers at the factory',
  },
  features: [
    {
      th: 'ใบงานฟอร์มเดียว 9 ส่วน เช็กยอดรวมทุกไซซ์ให้ตรงกับจำนวนที่สั่งก่อนบันทึก',
      en: 'Nine-section worksheet form that checks the size totals against the order quantity before saving',
    },
    {
      th: 'ปฏิทินผลิตแยกสีตามงานสกรีน DTF ซับลิเมชัน และงานปัก',
      en: 'Production calendar colour-coded by screen print, DTF, sublimation and embroidery',
    },
    {
      th: 'ลากการ์ดบนบอร์ดเพื่อเปลี่ยนสถานะงาน และเทียบงานที่รับกับกำลังผลิต',
      en: 'Drag cards on a board to change job status, and compare booked work with daily capacity',
    },
    {
      th: 'ใบเสนอราคา ใบแจ้งหนี้ ใบเสร็จ และใบส่งของ รองรับ VAT หัก ณ ที่จ่าย และเงินมัดจำ',
      en: 'Quotations, invoices, receipts and delivery notes with VAT, withholding tax and deposits',
    },
    {
      th: 'เซลส์ยืนยันใบงานหรือขอแก้ ผู้จัดการอนุมัติ แต่ละสิทธิ์กดได้ไม่เท่ากัน',
      en: 'Sales confirm a worksheet or ask to edit it and managers approve, with actions limited by role',
    },
  ],
  stack: [
    'React 18',
    'Redux Toolkit',
    'MUI',
    'Laravel 10',
    'PHP',
    'MariaDB',
    'Socket.io',
    'Docker',
    'GitHub Actions',
  ],
  tools: ['react', 'docker'],
  flow: [
    { label: 'React', text: { th: 'กรอกใบงาน ขอราคา วางแผนผลิต', en: 'Staff enter jobs, prices and plans' } },
    { label: 'Laravel API', text: { th: 'เช็กสิทธิ์และกฎของแต่ละโมดูล', en: 'Checks roles and business rules' } },
    {
      label: 'MariaDB',
      text: { th: 'เก็บลูกค้า ใบงาน และเอกสารบัญชี', en: 'Stores customers, worksheets and accounting documents' },
    },
    {
      label: 'FPDF / mPDF',
      text: { th: 'ออก PDF ใบงานและเอกสารบัญชี', en: 'Renders worksheets and accounting documents as PDF' },
    },
    {
      label: 'Socket.io',
      text: { th: 'ส่งแจ้งเตือนเข้าหน้าเว็บทันที', en: 'Pushes notifications to the open page' },
    },
  ],
  facts: [
    { value: '~40', text: { th: 'คนใช้งานต่อวัน', en: 'daily users' } },
    { value: '1,194', text: { th: 'ใบงานในระบบ', en: 'worksheets in the system' } },
    { value: '681/782', text: { th: 'commit ที่เขียนเอง จากทั้งหมด', en: 'commits are mine, out of the total' } },
    { value: '78', text: { th: 'ตารางในฐานข้อมูล', en: 'database tables' } },
  ],
  screens: [
    {
      id: 'erp-1',
      title: { th: 'ปฏิทินผลิต แยกสีตามประเภทงาน', en: 'Production calendar' },
      points: [
        {
          area: [1.33, 37.88, 73.13, 60.25],
          text: { th: 'ปฏิทินผลิตทั้งเดือน|แยกสีตามวิธีผลิต', en: 'The whole month of production, coloured by method' },
        },
        {
          area: [74.92, 13.13, 23.75, 48.74],
          text: { th: 'งานที่ใกล้ครบกำหนด|แยกออกมาให้เห็นก่อน', en: 'Jobs close to their due date stand apart' },
        },
      ],
    },
    {
      id: 'erp-2',
      title: { th: 'ใบงานผลิต พร้อมจำนวนแต่ละไซซ์', en: 'Worksheet, quantity per size' },
      points: [
        {
          area: [61.8, 70.4, 26, 28.7],
          text: {
            th: 'รวมทุกไซซ์ต้องเท่ากับ|จำนวนที่สั่ง ถึงจะบันทึกได้',
            en: 'Sizes must add up to the order before it can be saved',
          },
        },
        {
          area: [2.24, 38.4, 95.5, 31],
          text: {
            th: 'ใบงานเดียว|ให้ทุกฝ่ายใช้สเปกชุดเดียวกัน',
            en: 'One worksheet, so every team works from the same spec',
          },
        },
      ],
    },
    {
      id: 'erp-3',
      title: { th: 'ออกใบแจ้งหนี้จากใบเสนอราคา คิดภาษีให้ครบ', en: 'Turn a quotation into an invoice, taxes done' },
      points: [
        {
          area: [4, 19, 31.2, 41],
          text: { th: 'VAT 7% คิดให้เอง|เห็นที่มาของทุกยอด', en: 'VAT 7% is worked out, with every figure shown' },
        },
        {
          area: [64.8, 19, 31.2, 41],
          text: { th: 'หัก ณ ที่จ่าย 3%|ไม่ต้องกดเครื่องคิดเลขเอง', en: '3% withholding tax, no calculator needed' },
        },
      ],
    },
    {
      id: 'erp-4',
      title: { th: 'หัวหน้าแจกลูกค้าใหม่ให้เซลส์ในไม่กี่คลิก', en: 'Team heads hand new customers to sales reps' },
      points: [
        {
          area: [2, 33, 24.5, 40],
          text: { th: 'ติ๊กลูกค้าที่จะแจก|เลือกได้ทีละหลายราย', en: 'Tick the customers to hand out, many at once' },
        },
        {
          area: [25.9, 34.3, 48.2, 30],
          phoneArea: [26.3, 35, 31, 20],
          text: { th: 'เลือกเซลส์คนเดียว|รับไปดูแลทั้ง 4 ราย', en: 'Pick one sales rep for all 4 customers' },
        },
      ],
    },
    {
      id: 'erp-5',
      title: { th: 'ดูว่าเสื้อแต่ละงานถึงขั้นไหนแล้ว', en: 'See which step each shirt job has reached' },
      points: [
        {
          area: [1.9, 47, 30.8, 24.3],
          text: { th: 'เลือกก่อนเริ่มงานว่า|เย็บก่อนหรือสกรีนก่อน', en: 'Choose the order first: sew or print' },
        },
        {
          area: [34.6, 50.9, 30.8, 28.5],
          text: { th: 'ตัด ย้อม เย็บ แต่ละขั้น|เริ่มและเสร็จวันไหน', en: 'Start and finish dates for each step' },
        },
      ],
    },
  ],
};
