export default {
  root: 'vibeboard-oat',
  summary: {
    th: 'แยกหน้าจอ เซิร์ฟเวอร์ และตัวแอป ใช้ข้อมูลกลางชุดเดียว',
    en: 'Interface, server and app shell, with one set of shared data',
  },
  reasons: [
    {
      title: { th: 'รัน CLI ตัวจริง ไม่ทำตัวเลียนแบบ', en: 'Run the real CLIs, not a copy of them' },
      why: {
        th: 'ใช้บัญชีและคำสั่งเดิมของ Claude Code หรือ Codex ได้เลย และเห็นทุกอย่างที่เอเจนต์พิมพ์ออกมา',
        en: 'People keep their Claude Code or Codex account and commands, and see everything an agent prints',
      },
      price: {
        th: 'แต่ละ CLI บอกสถานะไม่เหมือนกัน และต้องเขียนส่วนของ Windows แยก',
        en: 'Every CLI reports its status differently, and Windows needs its own code',
      },
    },
    {
      title: { th: 'แยกเซิร์ฟเวอร์ Rust ออกจากหน้าจอ', en: 'Keep the Rust server apart from the interface' },
      why: {
        th: 'เทอร์มินัล ไฟล์ และประวัติอยู่ที่เดียว จอเดสก์ท็อปกับมือถือที่จับคู่ไว้จึงเห็นงานชุดเดียวกัน',
        en: 'Terminals, files and history live in one place, so the desktop and a paired phone see the same work',
      },
      price: {
        th: 'ฟีเจอร์เดียวมักต้องแก้ทั้งฝั่ง Rust และ TypeScript',
        en: 'One feature often means changes in both Rust and TypeScript',
      },
    },
    {
      title: { th: 'ขั้นตรวจรับต้องให้คนกดเองเสมอ', en: 'A person always makes the final approval' },
      why: {
        th: 'เอเจนต์ตรวจงานกันเองได้ แต่ขั้นตรวจรับจะผ่านเมื่อคนเปิดดูหลักฐานแล้วกดอนุมัติ',
        en: 'Agents can review each other, but the approval step passes only when a person checks the evidence and clicks',
      },
      price: { th: 'งานจะค้างรออยู่ ถ้ายังไม่มีคนเข้ามาตรวจ', en: 'Work waits when nobody is there to check it' },
    },
  ],
  tree: [
    {
      name: 'src/',
      note: { th: 'หน้าจอทั้งหมดของแอป', en: 'Everything the user sees' },
      logo: 'react',
      why: {
        th: 'มีหน้าที่แสดงผลและรับคำสั่ง ส่วนการเปิดเทอร์มินัลจริงส่งผ่าน API ให้เซิร์ฟเวอร์ทำ จึงแก้หน้าตาได้โดยไม่แตะส่วนรันงาน',
        en: 'It shows things and takes orders. Opening real terminals is left to the server, so the look can change without touching how work runs',
      },
      worksWith: ['server', 'shared'],
      children: [
        {
          name: 'command/',
          note: { th: 'แชทบนบอร์ดที่ใช้สั่งงานเอเจนต์', en: 'Board chat used to give agents orders' },
          logo: 'typescript',
        },
        {
          name: 'workflows/board/',
          note: {
            th: 'การ์ดขั้นงาน เส้นส่งงาน และแผงความคืบหน้า',
            en: 'Step cards, hand-off lines and the progress panel',
          },
          logo: 'typescript',
          why: {
            th: 'เป็นด้านที่ตามองเห็นของตัวรันงานฝั่งเซิร์ฟเวอร์ ใช้โครงเวิร์กโฟลว์แบบเดียวกัน ภาพบนบอร์ดจึงตรงกับงานที่รันจริง',
            en: 'The visible side of the server runner. Both use one workflow shape, so the board matches what really runs',
          },
          worksWith: ['server/src/team/workflows'],
        },
        {
          name: 'goals/',
          note: { th: 'ตั้งเป้าหมายและห้องตรวจรับงาน', en: 'Goals and the delivery room' },
          logo: 'typescript',
          why: {
            th: 'แยกจากบอร์ดเพราะคนที่มารับงานต้องอ่านหลักฐาน ไม่ต้องไล่ดูการ์ดทีละใบ',
            en: 'Apart from the board, because accepting work means reading evidence, not walking through cards',
          },
          worksWith: ['src/workflows/board', 'server/src/team/workflows'],
          children: [
            {
              name: 'DeliveryRoom.tsx',
              note: { th: 'หน้าดูงานก่อนและหลังแก้ แล้วกดรับ', en: 'Compare before and after, then accept' },
              logo: 'react',
            },
          ],
        },
        {
          name: 'mission-control/',
          note: { th: 'ศูนย์ควบคุม รวมงานจากทุกบอร์ด', en: 'Control room across every board' },
          logo: 'typescript',
          why: {
            th: 'บอร์ดหนึ่งเห็นแค่งานของตัวเอง หน้านี้จึงรวมว่าเอเจนต์ตัวไหนรอคำตอบอยู่บ้าง',
            en: 'A board only shows its own work, so this page gathers which agents are waiting for an answer',
          },
          worksWith: ['src/goals'],
        },
        {
          name: 'mobile/',
          note: { th: 'หน้าจอบนมือถือที่จับคู่ไว้', en: 'Screens for a paired phone' },
          logo: 'typescript',
          why: {
            th: 'มีหน้าเริ่มของตัวเอง มือถือจึงโหลดเฉพาะส่วนที่ใช้ตอบเอเจนต์ ไม่ต้องโหลดทั้งบอร์ด',
            en: 'It has its own entry page, so a phone loads what it needs to answer agents, not the whole board',
          },
          worksWith: ['server/src/remote'],
        },
        {
          name: 'i18n/',
          note: { th: 'ข้อความภาษาไทย แยกไฟล์ตามส่วนของแอป', en: 'Thai text, one file per area' },
          logo: 'typescript',
          why: {
            th: 'ลืมแปลคำไหน TypeScript ฟ้องตั้งแต่ตอนตรวจโค้ด ผู้ใช้จึงไม่เจอข้อความที่ยังไม่แปล',
            en: 'Leave a line untranslated and TypeScript fails the check, so users never meet a missing text',
          },
        },
      ],
    },
    {
      name: 'server/',
      note: { th: 'เซิร์ฟเวอร์ที่รันในเครื่องของผู้ใช้', en: "Server that runs on the user's own machine" },
      logo: 'rust',
      why: {
        th: 'เทอร์มินัลและโค้ดอยู่ในเครื่อง เซิร์ฟเวอร์หลักจึงรับการเชื่อมต่อจากเครื่องนี้เท่านั้น',
        en: 'Terminals and code stay on the machine, so the main server only accepts connections from that machine',
      },
      worksWith: ['desktop', 'src'],
      children: [
        {
          name: 'src/',
          note: { th: 'แยกโฟลเดอร์ตามเรื่อง', en: 'One folder per topic' },
          logo: 'rust',
          why: {
            th: 'ตั้งชื่อเรื่องให้ตรงกับฝั่งหน้าจอ เจอปุ่มในหน้าไหน ก็หาโค้ดเซิร์ฟเวอร์ของเรื่องนั้นได้ทันที',
            en: 'Topics share names with the interface side, so a button on screen leads straight to its server code',
          },
          worksWith: ['src'],
          children: [
            {
              name: 'terminal/',
              note: {
                th: 'เปิดและคุมเทอร์มินัลจริงของแต่ละเอเจนต์',
                en: "Starts and controls each agent's real terminal",
              },
              logo: 'rust',
              why: {
                th: 'แยกจากส่วนส่งงาน เพราะแต่ละ CLI แสดงผลไม่เหมือนกัน ความต่างนั้นจึงจบที่นี่ ไม่ลามไปถึงกติกาการส่งงาน',
                en: 'Apart from hand-offs, because every CLI prints differently. Those differences stay here, away from hand-off rules',
              },
              worksWith: ['server/src/team', 'shared/agent-catalog.json'],
              children: [
                {
                  name: 'pty_windows.rs',
                  note: {
                    th: 'ส่วนอ่านเขียนเทอร์มินัลเฉพาะ Windows',
                    en: 'Terminal reading and writing for Windows',
                  },
                  logo: 'rust',
                  why: {
                    th: 'Windows กับ Mac อ่านเทอร์มินัลคนละวิธี แยกไฟล์แล้วแก้ฝั่งหนึ่งไม่พาอีกฝั่งพัง',
                    en: 'Windows and Mac read a terminal differently. Two files mean fixing one side does not break the other',
                  },
                },
              ],
            },
            {
              name: 'team/',
              note: { th: 'ส่งงานและข้อความระหว่างเอเจนต์', en: 'Hand-offs and messages between agents' },
              logo: 'rust',
              why: {
                th: 'รวมกติกาว่าใครส่งงานให้ใครได้ ถ้ากระจายอยู่ในเทอร์มินัลแต่ละตัว จะไม่รู้ว่างานตกหล่นตรงไหน',
                en: 'Holds the rules on who can hand work to whom. Spread across terminals, a lost task would be hard to trace',
              },
              worksWith: ['server/src/terminal'],
              children: [
                {
                  name: 'workflows/',
                  note: { th: 'ตัวรันขั้นงาน รอบแก้ และจุดตรวจรับ', en: 'Runs steps, fix rounds and review points' },
                  logo: 'rust',
                  why: {
                    th: 'การตรวจผลและการพักงานอยู่ในตัวรันเดียวกับขั้นงาน ไม่ทำระบบแยก สถานะจึงไม่ขัดกันเอง',
                    en: 'Checks and pauses live in the same runner as the steps, not in a second system, so states never disagree',
                  },
                  worksWith: ['src/workflows/board', 'src/goals'],
                },
                {
                  name: 'messages/',
                  note: { th: 'เก็บข้อความที่เอเจนต์คุยกัน', en: 'Stores what agents say to each other' },
                  logo: 'sqlite',
                },
              ],
            },
            {
              name: 'history/',
              note: { th: 'ประวัติรายรอบ ไฟล์ที่เปลี่ยน และการย้อนกลับ', en: 'Turn history, changed files and undo' },
              logo: 'sqlite',
              why: {
                th: 'เก็บแยกจากข้อความคุยงาน เพื่อย้อนไฟล์กลับไปก่อนรอบที่เอเจนต์ทำพลาดได้',
                en: 'Kept apart from the chat messages, so files can go back to before a turn that went wrong',
              },
              worksWith: ['server/src/terminal'],
            },
            {
              name: 'remote/',
              note: { th: 'จับคู่และคุยกับมือถือ', en: 'Phone pairing and access' },
              logo: 'rust',
              why: {
                th: 'มือถือเข้าคนละประตูกับหน้าหลักและทำได้จำกัดกว่า จะใช้ได้เมื่อจับคู่กับเครื่องแล้ว',
                en: 'Phones use a separate, more limited entrance than the main app, and only after pairing',
              },
              worksWith: ['src/mobile', 'server/src/terminal'],
            },
            {
              name: 'routes.rs',
              note: {
                th: 'จุดเดียวที่ส่ง API ไปแต่ละเรื่อง',
                en: 'The one place that sends API calls to each topic',
              },
              logo: 'rust',
            },
          ],
        },
      ],
    },
    {
      name: 'desktop/',
      note: { th: 'ตัวแอปบน Mac และ Windows', en: 'The Mac and Windows app' },
      logo: 'electron',
      why: {
        th: 'ทำเฉพาะงานที่ต้องพึ่งระบบเครื่อง เช่น เปิดหน้าต่าง แจ้งเตือน และอัปเดต ส่วนที่เหลือเป็นหน้าเว็บธรรมดา',
        en: 'Only does what needs the computer itself, such as windows, alerts and updates. The rest is a normal web page',
      },
      worksWith: ['server', 'src'],
      children: [
        {
          name: 'updates/',
          note: { th: 'ดาวน์โหลดและติดตั้งรุ่นใหม่จากในแอป', en: 'Downloads and installs new versions in the app' },
          logo: 'electron',
        },
        {
          name: 'server-process.cjs',
          note: {
            th: 'เปิดเซิร์ฟเวอร์พร้อมแอป และปิดให้ตอนออก',
            en: 'Starts the server with the app and stops it on quit',
          },
          logo: 'electron',
          worksWith: ['server'],
        },
      ],
    },
    {
      name: 'shared/',
      note: { th: 'ข้อมูลกลางที่ทุกส่วนอ่านชุดเดียวกัน', en: 'Data that every part reads from one copy' },
      logo: 'json',
      why: {
        th: 'หน้าจอ ตัวแอป เทสต์ และ Rust ใช้ร่วมกัน ถ้าแยกคนละชุด เพิ่มเอเจนต์ใหม่แล้วบางหน้าจะไม่รู้จัก',
        en: 'Used by the interface, app, tests and Rust. With separate copies, some screens would not know a new agent',
      },
      worksWith: ['src', 'server', 'desktop', 'test'],
      children: [
        {
          name: 'agent-catalog.json',
          note: { th: 'รายชื่อ CLI และวิธีเปิดแต่ละตัว', en: 'List of CLIs and how to start each' },
          logo: 'json',
          worksWith: ['server/src/terminal'],
        },
      ],
    },
    {
      name: 'test/',
      note: { th: 'ชุดทดสอบของเซิร์ฟเวอร์และหน้าจอ', en: 'Tests for the server and the screens' },
      why: {
        th: 'เทสต์เปิดเซิร์ฟเวอร์ตัวจริงกับโปรเจกต์ชั่วคราว จึงจับปัญหาที่เกิดตอนสองฝั่งคุยกันได้',
        en: 'Tests start the real server on a temporary project, so they catch faults between the two sides',
      },
      worksWith: ['server', 'shared'],
      children: [
        {
          name: 'ux/',
          note: {
            th: 'เปิดหน้าจอจริงแล้วลองกดด้วย Playwright',
            en: 'Opens the real screens and clicks with Playwright',
          },
          worksWith: ['src'],
        },
      ],
    },
    {
      name: 'docs/',
      note: { th: 'แผนงาน ภาพหน้าจอ และแผนที่ของ repo', en: 'Plans, screenshots and a map of the repo' },
      logo: 'markdown',
      why: {
        th: 'แผนที่ของ repo สร้างจากโค้ดด้วยสคริปต์ คนที่เพิ่งเข้ามาจึงไม่ต้องไล่เปิดทีละโฟลเดอร์',
        en: 'The repo map is built from the code by a script, so a newcomer need not open every folder',
      },
    },
    {
      name: 'README.md',
      note: { th: 'แอปทำอะไรได้ และมีอะไรใหม่ในแต่ละรุ่น', en: 'What the app does and what each release added' },
      logo: 'markdown',
    },
    {
      name: 'DECISIONS.md',
      note: { th: 'บันทึกว่าเลือกทางไหนและเพราะอะไร', en: 'Records what was chosen and why' },
      logo: 'markdown',
      why: {
        th: 'เก็บเหตุผลไว้ข้างโค้ด จะได้ไม่กลับไปรื้อเรื่องที่เคยตัดสินใจแล้วโดยไม่รู้ที่มา',
        en: 'Reasons sit next to the code, so settled choices are not reopened without knowing why',
      },
      worksWith: ['server/src/team/workflows'],
    },
    {
      name: 'CLAUDE.md',
      note: { th: 'คำสั่งและกติกาที่ AI ต้องอ่านก่อนแก้โค้ด', en: 'Commands and rules an AI reads before editing' },
      logo: 'claude',
      worksWith: ['AGENTS.md'],
    },
    {
      name: 'AGENTS.md',
      note: { th: 'พา Codex ไปอ่านกติกาชุดเดียวกัน', en: 'Sends Codex to the same rules' },
      logo: 'markdown',
      why: {
        th: 'มีแค่ลิงก์ไป CLAUDE.md แก้กติกาที่เดียว AI ทุกตัวได้ฉบับเดียวกัน',
        en: 'It only links to CLAUDE.md, so rules change in one place and every AI gets the same version',
      },
      worksWith: ['CLAUDE.md'],
    },
  ],
};
