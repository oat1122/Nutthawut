export default {
  id: 'argo',
  name: 'Argo',
  logo: 'electron',
  status: 'internal',
  statusLabel: { th: 'ใช้ภายใน', en: 'Internal tool' },
  credit: {
    text: {
      th: 'ต่อยอดจาก vibeboard (MIT) ของ Riccardo Niccolò Agosti',
      en: 'Built on vibeboard (MIT) by Riccardo Niccolò Agosti',
    },
    href: 'https://github.com/ricca200xx/vibeboard',
  },
  tag: {
    th: 'บอร์ดเดียวดูแลเอเจนต์เขียนโค้ดหลายตัวบน Mac และ Windows',
    en: 'One desktop board for running several coding agents side by side',
  },
  question: {
    th: 'AI ตัวไหนกำลังทำงาน ตัวไหนรอเราตอบ',
    en: 'Which AI agent is working, and which one is waiting for me?',
  },
  answer: {
    th: 'ทุกตัวอยู่บนบอร์ดเดียว ตัวที่รอเรามีกรอบเด่นขึ้นมา',
    en: 'All of them sit on one board, and the one that needs you stands out.',
  },
  problem: {
    th: 'คนที่ใช้ Claude Code, Codex และ Gemini CLI พร้อมกันต้องสลับหลายหน้าต่างเพื่อดูว่าตัวไหนทำอยู่ ตัวไหนรอคำตอบ แล้วก๊อปงานส่งต่อกันเอง ส่วน vibeboard แอปโอเพนซอร์สที่แก้เรื่องนี้ มีให้ใช้แค่บน Mac และมีแต่ภาษาอังกฤษ',
    en: 'Anyone running Claude Code, Codex and Gemini CLI together has to flip between windows to see which one is working or waiting, then copy results across by hand. vibeboard, an open-source app that tackles this, was Mac only and English only.',
  },
  built: {
    th: 'ต่อยอดจาก vibeboard (MIT) เขียนเซิร์ฟเวอร์ใหม่จาก Node.js เป็น Rust ทำรุ่น Windows เพิ่ม และทำหน้าจอให้ใช้ได้ทั้งไทยและอังกฤษ จากนั้นเพิ่มเวิร์กโฟลว์ที่ให้เอเจนต์ส่งงานต่อกันเป็นขั้น ห้องตรวจรับงาน และประวัติการแก้ไฟล์รายรอบ ทุกคอนโซลยังเป็นเทอร์มินัลจริงที่รัน CLI ตัวจริงบนเครื่องผู้ใช้',
    en: "I started from vibeboard (MIT), rewrote its Node.js server in Rust, added a Windows build and made the interface work in Thai and English. I then added step-by-step workflows that pass work between agents, a delivery room for checking results, and a per-turn history of file changes. Every console is still a real terminal running the real CLI on the user's own machine.",
  },
  audience: { th: 'นักพัฒนาที่รันเอเจนต์หลายตัวพร้อมกัน', en: 'Developers who run several coding agents at once' },
  features: [
    {
      th: 'วางเทอร์มินัลจริงของแต่ละเอเจนต์ไว้ข้างโน้ต โค้ด และการ์ดงาน',
      en: 'Real agent terminals placed next to notes, code and task cards',
    },
    {
      th: 'ต่อขั้นงานเป็นเวิร์กโฟลว์ แล้วดูได้ทันทีว่าใครทำถึงไหน ส่งอะไรให้ใคร',
      en: 'Workflows that hand work from agent to agent, with live status per step',
    },
    {
      th: 'ห้องตรวจรับงาน อ่านหลักฐานก่อนกดรับหรือส่งกลับให้แก้',
      en: 'A delivery room to read the evidence, then accept or send work back',
    },
    {
      th: 'ประวัติแต่ละรอบพร้อม Git diff ของไฟล์ที่เปลี่ยน',
      en: 'Per-turn history with the Git diff of what changed',
    },
    { th: 'จับคู่มือถือไว้ตอบคำถามที่เอเจนต์รออยู่', en: 'Pair a phone to answer questions the agents are waiting on' },
  ],
  stack: ['Rust', 'Tokio', 'Axum', 'React', 'TypeScript', 'Electron', 'SQLite', 'xterm.js', 'Playwright'],
  tools: ['rust', 'react', 'claude'],
  flow: [
    {
      label: 'Electron',
      text: { th: 'เปิดหน้าต่างและสตาร์ตเซิร์ฟเวอร์ในเครื่อง', en: 'Opens the window, starts the local server' },
    },
    {
      label: 'React + xterm.js',
      text: { th: 'แสดงบอร์ด เทอร์มินัล และการ์ดงาน', en: 'Draws the board, terminals and cards' },
    },
    {
      label: 'Rust + Axum',
      text: { th: 'รับคำสั่งผ่าน HTTP และ WebSocket', en: 'Takes commands over HTTP and WebSocket' },
    },
    { label: 'PTY', text: { th: 'รัน CLI ตัวจริงของแต่ละเอเจนต์', en: 'Runs the real CLI for each agent' } },
    {
      label: 'SQLite',
      text: { th: 'เก็บข้อความ ขั้นงาน และประวัติไฟล์', en: 'Stores messages, workflow runs and file history' },
    },
  ],
  facts: [
    {
      value: '303',
      text: {
        th: 'commit ในโปรเจกต์ โดย commit แรกคือโค้ดต้นทางของ vibeboard',
        en: 'commits, the first being the original vibeboard code',
      },
    },
    {
      value: '495',
      text: {
        th: 'ไฟล์ทดสอบ แบ่งเป็น Node 171 ไฟล์ และ Playwright 324 ไฟล์',
        en: 'test files: 171 for Node and 324 for Playwright',
      },
    },
    {
      value: '34',
      text: { th: 'CLI ของเอเจนต์ที่เลือกเปิดเป็นคอนโซลได้', en: 'agent CLIs that can be opened as a console' },
    },
    {
      value: '15',
      text: { th: 'รุ่นที่ปล่อยพร้อมไฟล์สำหรับ Mac และ Windows', en: 'releases shipped with Mac and Windows builds' },
    },
  ],
  screens: [
    {
      id: 'argo-1',
      title: { th: 'บอร์ดที่มีเอเจนต์ 3 ตัวทำงานอยู่', en: 'A board with three agents' },
      points: [
        {
          area: [59.77, 51.13, 39.53, 40.75],
          text: { th: 'ตัวที่รอคำตอบ|ขึ้นกรอบให้เห็นทันที', en: 'The agent waiting for an answer is outlined' },
        },
        {
          area: [6.02, 7.88, 75.5, 41.25],
          text: {
            th: 'เทอร์มินัลจริงของแต่ละตัว|เปิดเทียบกันได้',
            en: 'The real terminal of each agent, side by side',
          },
        },
        {
          area: [6.02, 51.13, 52.81, 40.75],
          text: { th: 'การ์ดงานอยู่บนบอร์ด|เดียวกับเทอร์มินัล', en: 'Task cards live on the same board' },
        },
      ],
    },
    {
      id: 'argo-2',
      title: { th: 'เวิร์กโฟลว์ ใครทำถึงไหนแล้ว', en: 'A workflow run, step by step' },
      points: [
        {
          area: [6.38, 13.52, 63.88, 42.6],
          text: {
            th: 'ต่อขั้นงานเป็นสาย|แล้วดูได้ทันทีว่าใครส่งอะไรให้ใคร',
            en: 'Chain the steps and watch who hands what to whom',
          },
        },
      ],
    },
    {
      id: 'argo-3',
      title: { th: 'เทียบงานก่อนและหลังแก้ แล้วกดรับงาน', en: 'Compare before and after, then accept' },
      points: [
        {
          area: [29.4, 29.1, 67, 42.6],
          phoneArea: [62.6, 29, 33.6, 43],
          text: { th: 'ลองดูหน้าเว็บจริง|ก่อนตัดสินใจรับงาน', en: 'See the real page before accepting the work' },
        },
        {
          area: [29.4, 71.6, 40.5, 25.4],
          phoneArea: [29.4, 80.7, 27.5, 15.8],
          text: { th: 'คนกดเองว่าจะอนุมัติ|หรือส่งกลับให้แก้', en: 'A person approves it or sends it back' },
        },
      ],
    },
  ],
};
