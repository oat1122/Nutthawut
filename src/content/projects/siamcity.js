export default {
  id: 'siamcity',
  name: 'Siam City Chem',
  logo: 'tailwindcss',
  status: 'prototype',
  statusLabel: { th: 'ต้นแบบ', en: 'Prototype' },
  tag: {
    th: 'เว็บแคตตาล็อกวัตถุเจือปนอาหาร พร้อมหลังบ้านจัดการใบขอราคา (RFQ)',
    en: 'Food-additive supplier site with an RFQ management back office',
  },
  question: {
    th: 'ลูกค้าคนไหนขอราคามา แล้วยังไม่มีใครตอบ',
    en: 'Which customers asked for a price and are still waiting?',
  },
  answer: { th: 'ทุกคำขอเข้ามาที่เดียว แยกตามสถานะ', en: 'Every request lands in one place, sorted by status.' },
  problem: {
    th: 'ผู้นำเข้าวัตถุเจือปนอาหารมีสินค้าจำนวนมาก ลูกค้าโรงงานต้องเลือกสินค้าและขอราคาทีละหลายรายการ จึงรวมคำขอราคาทุกใบเข้ากล่องเดียวให้ฝ่ายขายติดตามสถานะได้',
    en: 'Food-additive importers manage large catalogs, and buyers request quotes for multiple items at once. This system funnels every RFQ into one inbox so sales can track pending responses.',
  },
  built: {
    th: 'พัฒนาทั้งหน้าเว็บสาธารณะและหลังบ้านด้วย Next.js และ PostgreSQL ลูกค้าหยิบสินค้าใส่รายการเพื่อส่งใบขอราคา ระบบออกเลขที่ใบอัตโนมัติ และฝ่ายขายสร้างใบเสนอราคาต่อจากรายการเดิมได้โดยไม่ต้องพิมพ์ซ้ำ',
    en: 'Single Next.js and PostgreSQL app serving both the catalog and back office. Buyers submit multi-item RFQs that receive auto-generated numbers, and sales convert them straight into draft quotes without retyping.',
  },
  audience: {
    th: 'ออกแบบไว้สำหรับลูกค้าโรงงานอาหาร ฝ่ายขาย คลังสินค้า และผู้ดูแลระบบ',
    en: 'Designed for food manufacturers, plus sales, warehouse and admin staff',
  },
  features: [
    {
      th: 'เลือกสินค้าหลายตัวใส่รายการ แล้วขอราคาในใบเดียว',
      en: 'Pick several products and request prices in one go',
    },
    {
      th: 'กล่องใบขอราคาแยกตามสถานะ ใหม่ กำลังเสนอราคา ส่งแล้ว ปิดการขาย',
      en: 'RFQ inbox split by status, from new to closed',
    },
    {
      th: 'หน้าทำใบเสนอราคา คิดส่วนลดรายบรรทัดกับ VAT 7% และเห็นตัวอย่างระหว่างแก้',
      en: 'Quote editor with line discounts, 7% VAT and a live preview',
    },
    {
      th: 'กำหนดสิทธิ์ตามบทบาทและโมดูล ตรวจซ้ำที่ server ทุกหน้า',
      en: 'Role and module permissions, checked again on the server',
    },
    {
      th: 'ออกแบบหน้าจอผู้ช่วย AI ไว้แล้ว ตอนนี้ใช้ข้อมูลตัวอย่าง ยังไม่ได้ต่อโมเดล',
      en: 'AI assistant screens designed on sample data, no model connected yet',
    },
  ],
  stack: [
    'Next.js 16',
    'React 19',
    'TypeScript',
    'Tailwind CSS 4',
    'PostgreSQL 17',
    'Drizzle ORM',
    'Motion',
    'Docker',
    'GitHub Actions',
  ],
  tools: ['react', 'nextdotjs', 'postgresql', 'docker'],
  flow: [
    { label: 'Next.js', text: { th: 'ลูกค้าเลือกสินค้าใส่รายการ', en: 'Buyer adds products to a list' } },
    {
      label: 'Server Actions',
      text: { th: 'ตรวจฟอร์มและออกเลขที่ใบขอราคา', en: 'Checks the form, issues an RFQ number' },
    },
    {
      label: 'PostgreSQL',
      text: { th: 'เก็บใบขอราคาพร้อมรายการสินค้า', en: 'Stores the request and its items' },
    },
    { label: 'Admin', text: { th: 'ฝ่ายขายเปิดใบและอัปเดตสถานะ', en: 'Sales opens it and updates status' } },
    {
      label: 'Quote editor',
      text: { th: 'สร้างใบเสนอราคาจากรายการเดิม', en: 'Turns the same items into a quote' },
    },
  ],
  facts: [
    { value: '9', text: { th: 'ตารางในฐานข้อมูล', en: 'database tables' } },
    { value: '21', text: { th: 'หน้าจอ แบ่งเป็นหน้าเว็บ 11 หลังบ้าน 10', en: 'pages: 11 public, 10 admin' } },
    { value: '4 × 8', text: { th: 'บทบาทคูณโมดูลในตารางสิทธิ์', en: 'roles by modules in the permission table' } },
  ],
  screens: [
    {
      id: 'siamcity-1',
      title: { th: 'กล่องคำขอราคา (AI เป็นตัวอย่าง)', en: 'Price requests (sample AI)' },
      points: [
        {
          area: [22.42, 23.91, 26.56, 74.72],
          text: { th: 'ใบที่ยังไม่ได้ตอบเรียงอยู่ตรงนี้', en: 'Requests still waiting for a reply' },
        },
        {
          area: [49.45, 56.79, 48.75, 24.63],
          text: { th: 'รายการที่ลูกค้าขอในใบเดียว', en: 'Everything the customer asked for, on one form' },
        },
        {
          area: [49.45, 37.7, 48.75, 18.84],
          text: {
            th: 'หน้าจอผู้ช่วย AI ออกแบบไว้แล้ว|ยังไม่ได้ต่อโมเดล',
            en: 'The AI helper is designed but not connected to a model yet',
          },
        },
      ],
    },
    {
      id: 'siamcity-2',
      title: { th: 'สินค้าทั้งหมดในตารางธาตุหน้าเดียว', en: 'All products as one periodic table' },
      points: [
        {
          area: [2.5, 39, 69.4, 60.4],
          phoneArea: [2.5, 39, 34.7, 36.4],
          text: { th: 'สินค้าทุกตัวในหน้าเดียว|แยกสีตามหมวด', en: 'Every product, coloured by category' },
        },
        {
          area: [72.4, 83.5, 24.9, 15.9],
          text: { th: 'กดเพิ่มลงใบขอราคาได้|จากหน้านี้เลย', en: 'Add to the price request from here' },
        },
      ],
    },
    {
      id: 'siamcity-3',
      title: { th: 'หน้าทำใบเสนอราคาของฝ่ายขาย', en: 'Where sales prepares a quotation' },
      points: [
        {
          area: [22.2, 28.2, 48.1, 54],
          phoneArea: [47.3, 65, 22.8, 15.6],
          text: { th: 'แก้จำนวนหรือส่วนลด|ยอดรวมกับภาษีคิดให้ใหม่', en: 'Change a line, totals and VAT update' },
        },
        {
          area: [71.4, 37.3, 26.1, 31.6],
          text: { th: 'ตัวอย่างใบเสนอราคา|เปลี่ยนตามทันทีที่แก้', en: 'The quote preview updates as you edit' },
        },
      ],
    },
  ],
};
