export default {
  id: 'production',
  name: 'Superlist',
  logo: 'nestjs',
  status: 'internal',
  statusLabel: { th: 'ใช้ภายใน', en: 'Internal tool' },
  team: { th: 'งานทีม', en: 'Team project' },
  tag: {
    th: 'ระบบแคตตาล็อกสินค้าซัพพลายเออร์ พร้อมคิวตรวจแก้ข้อมูล',
    en: 'Supplier product catalog with a data review queue',
  },
  question: { th: 'ของแจกชิ้นละ 100 ถึง 300 บาท มีอะไรให้เลือก', en: 'What giveaways cost 100 to 300 baht each?' },
  answer: { th: 'กรองครั้งเดียว เห็นของจากทุกผู้ขาย', en: 'One filter shows products from every supplier.' },
  problem: {
    th: 'ฝ่ายผลิตดูแลข้อมูลสินค้า ผู้ขาย ราคาตามจำนวน และต้นทุน ขณะที่ฝ่ายขายต้องใช้ข้อมูลชุดเดียวกันไปเสนอลูกค้าโดยไม่เห็นต้นทุน ระบบนี้เชื่อมสองฝ่ายบนข้อมูลเดียวพร้อมคิวตีกลับรายการที่ข้อมูลผิด',
    en: 'Production maintains products, suppliers, tiered pricing and costs, while sales needs the same catalog without seeing cost data. Superlist gives both teams shared data plus a return queue for fixing bad entries.',
  },
  built: {
    th: 'พัฒนาเป็นงานทีมทั้งหน้าเว็บ Next.js และ API NestJS มีหน้าค้นหา/กรองสินค้า ฟอร์มจัดการข้อมูล และ workflow ตีกลับ แก้ไข ตรวจ และอนุมัติพร้อมเทียบค่าก่อน/หลัง โดยคุมสิทธิ์ฟิลด์ตามบทบาทฝั่ง server',
    en: 'Team project across Next.js and NestJS: product search/filtering, management forms, and a return-fix-review-approve workflow tracking before/after diffs with server-side field permissions.',
  },
  audience: { th: 'ฝ่ายผลิต ฝ่ายขาย และผู้จัดการ', en: 'Production, sales and managers' },
  features: [
    {
      th: 'ค้นหาและกรองสินค้าตามหมวด แท็ก ประเทศต้นทาง และช่วงราคา',
      en: 'Search and filter by category, tag, origin and price range',
    },
    {
      th: 'คิวตีกลับที่เทียบค่าก่อนและหลังแก้ ก่อนกดอนุมัติ',
      en: 'Return queue that compares values before and after a fix',
    },
    {
      th: 'ซ่อนต้นทุนและข้อมูลผู้ขายจากฝ่ายขายตั้งแต่ฝั่ง server',
      en: 'Cost and seller details are hidden from sales on the server',
    },
  ],
  stack: [
    'Next.js',
    'React',
    'TanStack Query',
    'Tailwind CSS',
    'NestJS',
    'Fastify',
    'Drizzle ORM',
    'MariaDB',
    'Docker',
  ],
  tools: ['react', 'nextdotjs', 'docker'],
  flow: [],
  facts: [
    {
      value: '60 / 157',
      text: { th: 'commit ที่เขียนเอง จากทั้งหมดของทีม', en: 'commits are mine, out of the team total' },
    },
    { value: '51', text: { th: 'API endpoint', en: 'API endpoints' } },
  ],
  screens: [
    {
      id: 'production-1',
      title: { th: 'รายการสินค้า พร้อมตัวกรอง', en: 'Product list with filters' },
      points: [
        {
          area: [41.48, 20.63, 57.03, 69.69],
          text: { th: 'ของจากทุกผู้ขายอยู่ในหน้าเดียว', en: 'Products from every supplier on one page' },
        },
        {
          area: [19.14, 10.07, 21.21, 19.31],
          text: { th: 'กรองตามแท็กกับช่วงราคาที่ต้องการ', en: 'Filter by tag and price range' },
        },
        {
          area: [0.78, 25.1, 15.6, 19.72],
          text: { th: 'ข้อมูลที่ผิดถูกตีกลับมาแก้ที่คิวนี้', en: 'Wrong data is sent back to this queue' },
        },
      ],
    },
    {
      id: 'production-2',
      title: { th: 'ตรวจงานที่แก้ เทียบค่าเดิมกับค่าใหม่', en: 'Check a fix with old and new side by side' },
      points: [
        {
          area: [23.4, 35.4, 70.4, 40.9],
          phoneArea: [62.8, 41, 30.6, 34],
          text: { th: 'เทียบค่าเดิมกับค่าใหม่|ก่อนกดอนุมัติ', en: 'Compare old and new values before approving' },
        },
        {
          area: [24.8, 14.6, 44, 19.2],
          phoneArea: [25.1, 24.5, 28, 9],
          text: { th: 'เหตุผลที่ตีกลับ|เขียนไว้ชัดว่าผิดตรงไหน', en: 'The reason says exactly what was wrong' },
        },
      ],
    },
    {
      id: 'production-3',
      title: { th: 'หน้าสินค้า ราคาตามจำนวน และเทียบโรงงาน', en: 'Product page with price steps and factories' },
      points: [
        {
          area: [39.6, 26.5, 54.6, 25.6],
          phoneArea: [69, 30.8, 24.4, 20.2],
          text: { th: 'สั่งเยอะขึ้น|ราคาต่อชิ้นถูกลงเท่าไร', en: 'How much the unit price drops on big orders' },
        },
        {
          area: [39.5, 52.5, 54.8, 45.6],
          phoneArea: [41, 58.9, 26.2, 10.4],
          text: { th: 'บอกเลยว่าโรงงานไหนถูกสุด|ที่ไหนเร็วสุด', en: 'Shows the cheapest and the fastest factory' },
        },
      ],
    },
  ],
};
