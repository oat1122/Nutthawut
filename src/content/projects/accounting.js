export default {
  id: 'accounting',
  name: 'Accounting v2',
  logo: 'mariadb',
  status: 'internal',
  statusLabel: { th: 'ใช้ภายใน', en: 'Internal tool' },
  team: { th: 'ทำร่วมกับทีม เป็นคนเขียนหลัก', en: 'Team project, main developer' },
  tag: {
    th: 'ระบบบัญชีตัวใหม่ ออกเอกสารขายง่ายขึ้น โดยใช้สูตรเงินเดิม',
    en: 'Accounting rewrite: simpler sales documents, same money rules',
  },
  question: { th: 'วันนี้ฝ่ายบัญชีต้องทำใบไหนต่อ', en: 'Which document should accounting deal with next?' },
  answer: {
    th: 'งานที่รอทั้งหมดอยู่หน้าเดียว แต่ละแถวบอกขั้นต่อไป',
    en: 'Everything waiting is on one page, and each row says what to do next.',
  },
  problem: {
    th: 'ระบบบัญชีเดิมทำงานได้ครบ แต่ใช้ยากสำหรับคนที่ไม่ถนัด IT ฟอร์มใบเสนอราคามีกว่า 30 ช่อง กระจายอยู่ 5 แท็บ และมีตัวเลขเงินบนจอตั้งแต่ 8 ตัวขึ้นไป',
    en: 'The old accounting system did the job but was hard for people who are not technical. Its quotation form had more than 30 fields across 5 tabs, with 8 or more money figures on screen.',
  },
  built: {
    th: 'ทำหน้าจอใหม่ตั้งแต่ใบเสนอราคา ใบแจ้งหนี้ ใบเสร็จ ไปจนถึงใบส่งของ และมีหน้า "งานเข้า" ที่บอกว่าใบไหนรอใครทำอะไรต่อ ระบบต่อฐานข้อมูลเดิมโดยตรง จึงใช้ข้อมูลร่วมกับระบบเก่าได้ ส่วนสูตรเงินย้ายจาก Laravel มาเป็น TypeScript และล็อกแถวตอนออกเลขเอกสารเพื่อกันเลขชนกัน',
    en: 'I rebuilt the flow from quotation to invoice, receipt and delivery note, plus a work inbox that shows what each document is waiting for. It connects straight to the existing database, so it shares data with the old system. I ported the money rules from Laravel to TypeScript and lock the row when a document number is issued so numbers do not clash.',
  },
  audience: { th: 'ฝ่ายขาย ฝ่ายบัญชี และหัวหน้าในบริษัท', en: 'In-house sales, accounting and managers' },
  features: [
    {
      th: 'หน้า "งานเข้า" รวมใบที่รอตรวจ รอออกเอกสาร และค้างชำระ',
      en: 'Work inbox for documents to review, issue or chase',
    },
    { th: 'แยกใบแจ้งหนี้เป็นใบมัดจำกับใบส่วนที่เหลือ', en: 'Split an invoice into deposit and remaining balance' },
    {
      th: 'ใบเบิกต้องผ่านบัญชีตรวจ แล้วให้ CEO อนุมัติก่อน จึงโอนเงินได้',
      en: 'Expense requests go through accounting, CEO approval, then payment',
    },
    {
      th: 'หน้าตรวจความสอดคล้อง หาใบที่ยอดหรือสถานะไม่ตรงกัน',
      en: 'Reconcile page that finds documents with mismatched totals or status',
    },
    { th: 'PDF ภาษาไทย และรายงานยอดขายส่งออกเป็น Excel', en: 'Thai PDFs, and sales reports exported to Excel' },
  ],
  stack: [
    'Next.js 16',
    'React 19',
    'TypeScript',
    'Tailwind CSS',
    'shadcn/ui',
    'Drizzle ORM',
    'MariaDB',
    'React-PDF',
    'Vitest',
  ],
  tools: ['react', 'nextdotjs'],
  flow: [
    {
      label: 'Next.js',
      text: { th: 'พนักงานเปิดใบหรือกดงานในคิว', en: 'Staff open a document or a queued task' },
    },
    {
      label: 'Server Actions + Zod',
      text: { th: 'ตรวจสิทธิ์และข้อมูลทุกครั้งที่บันทึก', en: 'Checks permission and input on every save' },
    },
    {
      label: 'decimal.js',
      text: { th: 'คำนวณ VAT มัดจำ และหัก ณ ที่จ่าย', en: 'Works out VAT, deposit and withholding tax' },
    },
    {
      label: 'Drizzle + MariaDB',
      text: { th: 'ออกเลขและบันทึกลงฐานข้อมูลเดิม', en: 'Issues the number, saves to the shared database' },
    },
    { label: 'React-PDF', text: { th: 'สร้างเอกสาร PDF ภาษาไทย', en: 'Builds the Thai PDF document' } },
  ],
  facts: [
    { value: '34', text: { th: 'หน้าจอสำหรับพนักงาน', en: 'staff screens' } },
    { value: '42', text: { th: 'ตารางที่เชื่อมกับฐานข้อมูลร่วม', en: 'tables mapped from the shared database' } },
    { value: '118', text: { th: 'ไฟล์เทสต์', en: 'test files' } },
    { value: '4', text: { th: 'แบบเอกสาร PDF', en: 'PDF document templates' } },
  ],
  screens: [
    {
      id: 'accounting-1',
      title: { th: 'หน้า "งานเข้า" ของฝ่ายบัญชี', en: 'Accounting work inbox' },
      points: [
        {
          area: [81.12, 47.31, 16.64, 42.48],
          text: { th: 'แต่ละแถวมีปุ่มบอกขั้นต่อไป', en: 'Every row has a button for the next step' },
        },
        {
          area: [21.48, 13.38, 77.03, 11.26],
          phoneArea: [21.5, 13.4, 57.4, 11.3],
          text: { th: 'รู้ยอดค้างทั้งหมดก่อนเริ่มงาน', en: 'See everything outstanding before you start' },
        },
        {
          area: [21.9, 47.03, 76.21, 51.45],
          phoneArea: [21.9, 47, 53.5, 51.5],
          text: {
            th: 'เรียงตามอายุงาน|ใบที่ค้างนานไม่หลุด',
            en: 'Grouped by age, so old documents are not forgotten',
          },
        },
      ],
    },
    {
      id: 'accounting-2',
      title: { th: 'ออกใบเสนอราคาจบในหน้าเดียว', en: 'A full quotation on a single page' },
      points: [
        {
          area: [25.4, 9.6, 34, 26],
          phoneArea: [25.4, 9.6, 27, 26],
          text: { th: 'ดึงงานที่คิดราคาไว้แล้ว|มาใส่ในใบได้เลย', en: 'Pull in jobs that are already priced' },
        },
        {
          area: [24.3, 75.4, 24.6, 24.4],
          text: {
            th: 'เลือกแบบเก็บเงิน|ยอดรวมกับมัดจำคิดให้เอง',
            en: 'Pick the payment terms; total and deposit follow',
          },
        },
      ],
    },
    {
      id: 'accounting-3',
      title: { th: 'ใบแจ้งหนี้ที่แยกมัดจำกับส่วนที่เหลือ', en: 'An invoice split into deposit and balance' },
      points: [
        {
          area: [41.1, 15.4, 22.5, 27],
          text: {
            th: 'ทุกใบของงานเดียวกัน|เปิดต่อได้จากตรงนี้',
            en: 'Every document for the same job opens from here',
          },
        },
        {
          area: [38.3, 62.8, 30.2, 26.4],
          text: {
            th: 'หักมัดจำที่เก็บไปแล้ว|ให้เองก่อนคิด VAT',
            en: 'The paid deposit comes off before VAT is added',
          },
        },
      ],
    },
  ],
};
