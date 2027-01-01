export default {
  id: 'line-analysis',
  name: 'LINE Sales Analysis',
  logo: 'python',
  status: 'internal',
  statusLabel: { th: 'ใช้ภายใน', en: 'Internal tool' },
  tag: {
    th: 'pipeline วิเคราะห์แชท LINE ย้อนหลัง เพื่อหาสาเหตุที่ปิดการขายไม่ได้',
    en: 'Pipeline analysing historical LINE sales chats to uncover lost-deal causes',
  },
  question: {
    th: 'ลูกค้าทักมาแล้วไม่สั่งเพราะอะไร|ควรแก้เรื่องไหนก่อน',
    en: 'Why do we lose sales, and what should we fix first?',
  },
  answer: {
    th: 'จัดอันดับให้ 3 เรื่อง พร้อมยอดที่คาดว่าจะได้คืน',
    en: 'Three things ranked, with the sales each could win back.',
  },
  problem: {
    th: 'ลูกค้าเสื้อสั่งผลิตคุยงานผ่าน LINE OA เป็นหลัก ข้อมูลว่าปิดงานได้กี่รายและหลุดเพราะอะไรจึงฝังอยู่ในแชท ซึ่งไล่อ่านเองทั้งหมดไม่ไหว',
    en: 'Custom-shirt enquiries happen over LINE OA, burying win rates and loss reasons inside thousands of chat threads that are impractical to review manually.',
  },
  built: {
    th: 'สร้าง pipeline ปิดบังเบอร์โทร อีเมล และเลขบัญชีก่อนส่งให้ Claude Code สกัดข้อมูลราย “งาน” ตาม JSON Schema นำเข้า SQLite และแสดงผลบน dashboard ที่กดย้อนดูข้อความต้นทางได้',
    en: 'Built a pipeline that masks phone numbers, emails and bank accounts before Claude Code extracts structured job records validated against JSON Schema into SQLite, feeding a React dashboard linked back to source messages.',
  },
  audience: { th: 'ทีมขายและผู้บริหารภายในบริษัท', en: 'Sales team and management, in-house' },
  features: [
    {
      th: 'ปิดเบอร์โทร อีเมล และเลขบัญชีก่อนส่งให้ AI อ่าน',
      en: 'Masks phone, email and account numbers before AI reads them',
    },
    {
      th: 'จัดอันดับเรื่องที่ควรทำก่อน พร้อมยอดที่คาดว่าจะได้คืน',
      en: 'Ranks what to fix first with an estimated yearly value',
    },
    { th: 'ตัวเลขทุกหน้าคำนวณใหม่ตามช่วงวันที่และตัวกรอง', en: 'Every page recalculates by date range and filter' },
  ],
  stack: [
    'Python',
    'pandas',
    'JSON Schema',
    'SQLite',
    'Claude Code',
    'React',
    'TypeScript',
    'Recharts',
    'Vite',
  ],
  tools: ['react', 'claude'],
  flow: [
    {
      label: 'Python',
      text: { th: 'ปิดเบอร์และเลขบัญชี แล้วแบ่งชุดแชท', en: 'Mask phone and account numbers, split chats' },
    },
    { label: 'Claude Code', text: { th: 'อ่านแชทแล้วสรุปเป็นราย "งาน"', en: 'Read chats and extract each job' } },
    {
      label: 'JSON Schema',
      text: { th: 'ตรวจรูปแบบผลลัพธ์ก่อนรับเข้า', en: 'Validate output before accepting it' },
    },
    { label: 'SQLite', text: { th: 'เก็บผลและส่งออกให้ dashboard', en: 'Store results and export them' } },
    { label: 'React', text: { th: 'แสดงภาพรวมและเหตุผลที่งานหลุด', en: 'Show the overview and loss reasons' } },
  ],
  facts: [
    {
      value: '93%',
      text: {
        th: 'ความแม่นยำของ AI ในการบอกว่างานไหนปิดได้หรือหลุด ลองกับ 88 งาน (วิธีจับคำตรง ๆ ได้ 85%)',
        en: 'accuracy at telling won jobs from lost ones, tested on 88 jobs (simple keyword matching got 85%)',
      },
    },
    {
      value: '56',
      text: { th: 'ไฟล์ทดสอบ ทั้ง Python และ TypeScript', en: 'test files across Python and TypeScript' },
    },
  ],
  screens: [
    {
      id: 'line-analysis-1',
      title: { th: 'ภาพรวมยอดขายจากแชท', en: 'Sales overview from chats' },
      points: [
        {
          area: [1.48, 45.05, 45.47, 53.5],
          text: {
            th: '3 เรื่องที่ควรทำก่อน|พร้อมยอดที่คาดว่าจะได้คืน',
            en: 'Three things to do first, with the sales at stake',
          },
        },
        {
          area: [49.7, 27.2, 24.9, 17.4],
          text: { th: 'ปิดได้กี่งานจากลูกค้าที่ทักมา', en: 'How many enquiries turned into jobs' },
        },
        {
          area: [47.5, 45.17, 50.94, 40.1],
          text: { th: 'ยอดย้อนหลัง 24 เดือน', en: 'Sales over the last 24 months' },
        },
      ],
    },
    {
      id: 'line-analysis-2',
      title: { th: 'ทุกงานที่เสีย เปิดดูแชทจริงได้', en: 'Every lost job, with the real chat behind it' },
      points: [
        {
          area: [48.2, 67.6, 27, 18.6],
          text: {
            th: 'ข้อความที่ไฮไลต์|บอกว่าลูกค้าไปร้านอื่น',
            en: 'The highlighted message shows the customer left',
          },
        },
        {
          area: [48, 10.2, 50.4, 26.4],
          phoneArea: [48.2, 22.6, 31.4, 17],
          text: { th: 'AI สรุปให้ว่างานนี้|เสียไปเพราะอะไร', en: 'AI sums up why this job was lost' },
        },
      ],
    },
    {
      id: 'line-analysis-3',
      title: { th: 'รู้ว่าลูกค้าทักมาวันไหน กี่โมง', en: 'Which day and hour customers get in touch' },
      points: [
        {
          area: [72.9, 24.2, 25, 34.4],
          text: { th: 'หลังเลิกงานถึง 4 ทุ่ม|ลูกค้ายังทักมาเยอะ', en: 'Many customers still write until 10 pm' },
        },
        {
          area: [2.6, 73.8, 23.2, 21.8],
          text: { th: 'นับให้ว่าพลาดเรื่องไหน|กี่ครั้ง', en: 'Counts which mistakes happen and how often' },
        },
      ],
    },
  ],
};
