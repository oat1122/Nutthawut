export default {
  id: 'claude-team',
  name: 'claude-team',
  logo: 'claude',
  status: 'internal',
  statusLabel: { th: 'ใช้ภายใน', en: 'Internal tool' },
  tag: {
    th: 'เวิร์กโฟลว์ทีม AI บน Claude Code แยกบทบาท planner, dev และ qa',
    en: 'Multi-agent workflow on Claude Code separating planner, dev and qa roles',
  },
  question: { th: 'ให้ AI เขียนโค้ด แล้วใครเป็นคนตรวจ', en: 'When AI writes the code, who verifies it?' },
  answer: {
    th: 'agent อีกตัวที่เห็นเฉพาะ spec กับโค้ดที่ส่ง และแก้ไฟล์เองไม่ได้',
    en: 'A separate agent that only sees the spec and diff, with no edit tools.',
  },
  problem: {
    th: 'งานหลายขั้นตอนมักต้องให้ AI ทำงานต่อเนื่องโดยไม่หยุดถามเรื่องเล็กน้อยทุกครั้ง และไม่ควรเชื่อคำรายงานว่า “เทสต์ผ่านแล้ว” จากตัวที่เขียนโค้ดเอง',
    en: 'Multi-step tasks need AI agents to execute continuously without stopping for minor questions — and without blindly trusting “tests pass” from the same agent that wrote the code.',
  },
  built: {
    th: 'วางกติกาแยกบทบาทให้ session หลักเป็น PM ส่งต่องาน planner → dev → qa ผ่านไฟล์ spec และ backlog ใน repo พร้อม Go CLI ชื่อ jev คอยรันเทสต์ผูกผลกับโค้ดชุดนั้น ตัดสินใจเรื่องย่อยตามเกณฑ์ความมั่นใจ และดันงานถัดไปในคิวอัตโนมัติ',
    en: 'Defined agent roles orchestrated through spec and backlog files in the repo (planner → dev → qa). Built jev, a Go CLI that executes checks bound to the exact code revision, resolves low-risk decisions above a confidence threshold, and advances the queue via Stop hooks.',
  },
  audience: { th: 'ใช้เองกับงานโค้ด งาน SEO และงานเขียนรายงาน', en: 'Me, for coding, SEO and report work' },
  features: [
    {
      th: 'งานเล็กไปเลนสั้น งานใหญ่ผ่าน planner, dev, qa ครบ',
      en: 'Small jobs take a short lane, bigger ones go through planner, dev and qa',
    },
    {
      th: 'qa เห็นแค่ spec กับ branch และไม่มีเครื่องมือแก้ไฟล์',
      en: 'qa sees only the spec and branch, and has no file-editing tools',
    },
    {
      th: 'ตรวจไม่ผ่านส่งกลับ dev วนได้ไม่เกิน 5 รอบแล้วค่อยถามคน',
      en: 'Failed checks go back to dev, up to 5 rounds before asking a person',
    },
    {
      th: 'เรื่องที่ jev มั่นใจไม่ถึงเกณฑ์จะส่งกลับมาถามคน',
      en: "Choices below jev's confidence threshold go back to a person",
    },
    {
      th: 'จบงานหนึ่งแล้ว Stop hook เปิดงานถัดไปในคิวให้เอง',
      en: 'When a task is done, a Stop hook opens the next one in the queue',
    },
  ],
  stack: ['Claude Code', 'Go', 'PowerShell', 'Git', 'OpenRouter', 'Markdown'],
  tools: ['go', 'claude'],
  flow: [
    {
      label: '/team skill',
      text: { th: 'รับคำสั่ง เลือกเลน เปิดแถวใน backlog', en: 'Takes the order, picks a lane, logs it' },
    },
    {
      label: 'planner (Opus)',
      text: { th: 'อ่านโค้ดจริงแล้วเขียน spec ที่ตรวจได้', en: 'Reads the code, writes a checkable spec' },
    },
    { label: 'jev (Go CLI)', text: { th: 'เลือกข้อที่ spec ยังเปิดไว้', en: "Settles the spec's open decisions" } },
    {
      label: 'dev (Sonnet)',
      text: { th: 'เขียนตาม spec แล้วรัน jev checks', en: 'Builds to the spec, runs jev checks' },
    },
    {
      label: 'qa (Sonnet)',
      text: { th: 'ตรวจทีละข้อด้วยคำสั่งจริง', en: 'Verifies each criterion with real commands' },
    },
  ],
  facts: [
    {
      value: '5',
      text: { th: 'บทบาทในทีม: planner, dev, qa, UX และ SEO', en: 'team roles: planner, dev, qa, UX and SEO' },
    },
    { value: '≤ 5', text: { th: 'รอบตรวจก่อนต้องหยุดถามคน', en: 'QA rounds before a person is asked' } },
    { value: '32', text: { th: 'ฟังก์ชันเทสต์ของ jev', en: 'test functions covering jev' } },
    { value: '0', text: { th: 'ไลบรารีภายนอกที่ jev ต้องใช้', en: 'external libraries needed by jev' } },
  ],
  screens: [
    {
      id: 'claude-team-1',
      title: { th: 'หนึ่งงานเดินผ่าน AI แต่ละตัว', en: 'A task passed between agents' },
      points: [
        {
          area: [1.17, 37.92, 60.7, 9.61],
          text: { th: 'ตัวตรวจเจอข้อผิด|แล้วส่งกลับไปแก้', en: 'The checker finds a fault and sends it back' },
        },
        {
          area: [1.17, 10.85, 60.7, 6.85],
          text: { th: 'ตัววางแผนเขียนโจทย์ให้ชัดก่อนเริ่ม', en: 'The planner writes a clear brief first' },
        },
        {
          area: [1.21, 51.59, 60.52, 13.24],
          text: { th: 'แก้แล้วตรวจซ้ำ|วนได้ไม่เกิน 5 รอบ', en: 'Fixed and checked again, five rounds at most' },
        },
        {
          area: [62.73, 67.13, 37.03, 26.7],
          text: { th: 'แต่ละตัวมีหน้าที่ของตัวเอง', en: 'Each agent has its own job' },
        },
      ],
    },
    {
      id: 'claude-team-2',
      title: { th: 'ถามคนก่อน แล้วค่อยออกแบบหน้าจอ', en: 'Asks a person first, then designs screens' },
      points: [
        {
          area: [0.8, 18.6, 41.8, 36.2],
          phoneArea: [0.8, 29, 28.4, 25.8],
          text: { th: 'AI ไม่มั่นใจพอ|เลยหยุดถามคนก่อน', en: 'Not sure enough, so the AI asks a person' },
        },
        {
          area: [44, 36.3, 55.1, 56.5],
          phoneArea: [62, 36.3, 37.4, 44.1],
          text: { th: 'ออกแบบหน้าจอให้ครบ|ก่อนเริ่มเขียนโค้ด', en: 'Screens are designed before any code' },
        },
      ],
    },
  ],
};
