export default {
  id: 'thana-ai',
  name: 'thana-ai',
  logo: 'go',
  status: 'production',
  statusLabel: { th: 'ใช้งานจริง', en: 'In production' },
  tag: {
    th: 'ระบบ AI ภายในบริษัทสำหรับถามข้อมูล ERP ค้นเอกสาร และช่วยตอบลูกค้า',
    en: 'Internal AI platform for ERP queries, document search and LINE support drafts',
  },
  question: {
    th: 'ยอดขายเดือนนี้เท่าไร ลูกค้าคนไหนเงียบไปบ้าง',
    en: 'How are sales this month, and which customers went quiet?',
  },
  answer: {
    th: 'พิมพ์ถามภาษาไทย ได้ทั้งตัวเลขและรายชื่อพร้อมแหล่งอ้างอิง',
    en: 'Ask in Thai and get figures, customer lists and cited sources.',
  },
  problem: {
    th: 'ข้อมูลที่ทีมขายและฝ่ายผลิตใช้ประจำกระจัดกระจายอยู่ใน ERP เอกสารบริษัท และแชท LINE ระบบนี้รวมไว้ให้ค้นหาและทำงานต่อจากหน้าเดียว โดยคุมสิทธิ์การเข้าถึงตามบทบาทจริง',
    en: 'Data used by sales and production is split across the ERP, internal docs and LINE chats. thana-ai brings them into one interface with role-based access control.',
  },
  built: {
    th: 'แบ่งเป็น 3 service คือเว็บ Next.js, API ภาษา Go และ worker ภาษา Python สำหรับงานไฟล์ผ่านคิว โดย sync ข้อมูล ERP เข้า PostgreSQL ต่อเนื่องและคุมสิทธิ์ระดับฐานข้อมูลแทนการฝากไว้กับ prompt ส่วนการแก้ไขกลับไปที่ ERP ให้ AI เตรียมข้อมูลอย่างเดียวและต้องมีคนอนุมัติก่อนบันทึก',
    en: 'Three services: a Next.js frontend, a Go API, and a Python queue worker for heavy file jobs. ERP data syncs continuously into PostgreSQL with permissions enforced at the database layer instead of in prompts. Writes back to the ERP are only drafted by AI and require human approval.',
  },
  audience: {
    th: 'พนักงานในบริษัท ทั้งทีมขาย ทีมผลิต และทีมคอนเทนต์',
    en: 'Company staff in sales, production and content',
  },
  features: [
    {
      th: 'ถามยอดขายหรือลูกค้าเป็นภาษาไทย ได้ตัวเลขจาก ERP พร้อมที่มาและเวลาของข้อมูล',
      en: 'Ask about sales or customers in Thai and get ERP figures with their source and time',
    },
    {
      th: 'ค้นเอกสารบริษัทแล้วตอบ กดเปิดไปถึงหน้าที่อ้างอิงได้',
      en: 'Answers from company documents, with links that open the cited page',
    },
    {
      th: 'ร่างคำตอบลูกค้าใน LINE ให้พนักงานตรวจและกดส่งเอง',
      en: 'Drafts LINE replies to customers for staff to check and send',
    },
    {
      th: 'Web Studio สั่ง AI แก้เว็บ เทียบภาพก่อนและหลัง แล้วค่อยกดใช้',
      en: 'Web Studio: have AI change a site, compare before and after, then apply it',
    },
    {
      th: 'ติดตามงานผลิต 8 ขั้น โดยเรียงงานที่เสี่ยงส่งช้าขึ้นก่อน',
      en: 'Tracks production jobs across 8 stages, with jobs at risk of being late first',
    },
  ],
  stack: [
    'Go',
    'Next.js 16',
    'React 19',
    'TypeScript',
    'PostgreSQL + pgvector',
    'Python',
    'NATS JetStream',
    'Valkey',
    'Claude API',
  ],
  tools: ['go', 'react', 'nextdotjs', 'postgresql', 'claude'],
  flow: [
    {
      label: 'Next.js',
      text: { th: 'รับคำถาม แสดงคำตอบทีละส่วน', en: 'Takes the question, streams the answer' },
    },
    {
      label: 'Go API',
      text: { th: 'ตรวจสิทธิ์ เลือกเครื่องมือ คุมเครดิต', en: 'Checks access, runs tools, tracks credits' },
    },
    {
      label: 'PostgreSQL + pgvector',
      text: { th: 'สำเนา ERP เอกสาร และข้อมูลระบบ', en: 'ERP mirror, documents and app data' },
    },
    {
      label: 'Claude / OpenRouter',
      text: { th: 'เรียบเรียงคำตอบจากข้อมูลที่ค้นมา', en: 'Writes the answer from retrieved data' },
    },
    {
      label: 'NATS + Python worker',
      text: { th: 'อ่านและสร้างไฟล์ PDF, Excel, PowerPoint', en: 'Reads and builds PDF, Excel, PowerPoint' },
    },
  ],
  facts: [
    {
      value: '1,181',
      text: { th: 'คำสั่ง API ที่ระบุไว้ในเอกสาร OpenAPI', en: 'API operations in the OpenAPI contract' },
    },
    { value: '385', text: { th: 'ตารางใน PostgreSQL', en: 'PostgreSQL tables' } },
    { value: '2,026', text: { th: 'ไฟล์เทสต์ฝั่ง Go', en: 'Go test files' } },
    {
      value: '10,057',
      text: {
        th: 'commit จากบัญชีตัวเอง (ร่วมกับ AI agent)',
        en: 'commits from my account (with AI agents)',
      },
    },
  ],
  screens: [
    {
      id: 'thana-ai-1',
      title: { th: 'ถามยอดขาย ได้คำตอบพร้อมที่มา', en: 'Sales answer, with sources' },
      points: [
        {
          area: [25.69, 28.14, 47.5, 40.83],
          text: { th: 'ได้ทั้งตัวเลข|และรายชื่อที่ควรโทรก่อน', en: 'Figures, plus a list of who to call first' },
        },
        {
          area: [25.39, 69.55, 48.13, 4.75],
          text: {
            th: 'บอกที่มาและเวลา|ของข้อมูลทุกครั้ง',
            en: 'Every answer says where the data came from and when',
          },
        },
        {
          area: [74.69, 6.38, 25.08, 18.07],
          text: {
            th: 'แชทนี้อ่านข้อมูลได้อย่างเดียว|และเห็นเท่าที่มีสิทธิ์',
            en: 'This chat is read-only and limited to what each person may see',
          },
        },
      ],
    },
    {
      id: 'thana-ai-2',
      title: { th: 'AI แก้เว็บ แล้วคนกดใช้', en: 'AI edits the site, a person applies it' },
      points: [
        {
          area: [76.03, 36.69, 23.1, 37.24],
          text: {
            th: 'ให้ AI แก้เว็บ|เทียบก่อนกับหลัง|แล้วค่อยกดใช้',
            en: 'AI edits the site; compare before and after, then accept',
          },
        },
      ],
    },
    {
      id: 'thana-ai-3',
      title: { th: 'ตอบลูกค้า LINE โดยมี AI ร่างให้ก่อนส่ง', en: 'LINE desk where AI drafts and staff send' },
      points: [
        {
          area: [33.8, 62.7, 38, 27.9],
          text: { th: 'AI ร่างคำตอบให้|พนักงานตรวจแล้วค่อยส่ง', en: 'AI drafts the reply, staff check and send' },
        },
        {
          area: [73.4, 22.5, 25.4, 28.9],
          text: { th: 'AI สรุปลูกค้าให้อ่าน|ก่อนเริ่มตอบ', en: 'AI sums up the customer before you reply' },
        },
      ],
    },
    {
      id: 'thana-ai-4',
      title: { th: 'ทำสไลด์เสนอขาย ราคามาจาก ERP', en: 'Sales slides with prices from the ERP' },
      points: [
        {
          area: [16.5, 31.4, 57.6, 53],
          phoneArea: [17.2, 39.5, 32.6, 41],
          text: { th: 'สไลด์เสนอราคา|แก้ต่อได้ทุกหน้า', en: 'A price slide, and every page can be edited' },
        },
        {
          area: [75.4, 50.4, 24.2, 23.4],
          text: { th: 'ราคาดึงจาก ERP|ไม่ต้องพิมพ์เอง', en: 'Prices come from the ERP, no retyping' },
        },
      ],
    },
  ],
};
