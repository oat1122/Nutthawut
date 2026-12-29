export default {
  root: 'report_seo',
  summary: {
    th: 'หน้าเว็บกับ API แยกกัน แต่ใช้ฐานข้อมูลเดียวกัน',
    en: 'Web app and API are separate but share one database',
  },
  reasons: [
    {
      title: { th: 'ย้าย API ไป Rust ทีละเรื่อง', en: 'Move the API to Rust one topic at a time' },
      why: {
        th: 'เปิดใช้ทีละเส้นทาง ถ้าเรื่องที่เพิ่งย้ายมีปัญหา สลับกลับไป API เดิมได้เลย ไม่ต้อง deploy โค้ดใหม่',
        en: 'Routes are switched on one by one. If a moved route misbehaves, it goes back to the old API without a new deploy.',
      },
      price: {
        th: 'ช่วงที่ยังย้ายไม่หมด ต้องดูแล API สองชุดพร้อมกัน',
        en: 'Until the move is done, two versions of the API need looking after.',
      },
    },
    {
      title: { th: 'ให้ AI เขียนคำ แต่ไม่ให้คิดตัวเลข', en: 'AI writes the words, never the numbers' },
      why: {
        th: 'คะแนนมาจากสูตรตายตัว ข้อความจาก AI ต้องผ่านตัวตรวจเลข เจอเลขที่ไม่อยู่ในผลตรวจ จะใช้ข้อความสำเร็จรูปแทน',
        en: 'Scores come from a fixed formula. AI text goes through a number check, and a ready-made text is used if it has a figure the audit does not.',
      },
      price: {
        th: 'ข้อความที่อ่านดีแล้วบางแผ่นก็ต้องทิ้ง เพราะมีเลขเกินมา',
        en: 'Some well-written slides are thrown away over one extra figure.',
      },
    },
    {
      title: { th: 'เขียนเทสต์ API ก่อนทำ endpoint', en: 'Write the API test before the endpoint' },
      why: {
        th: 'เทสต์ยิงผ่าน HTTP จึงใช้ชุดเดียวตรวจได้ทั้ง Next และ Rust ย้ายฝั่งแล้วรู้ทันทีว่าคำตอบเปลี่ยนไปไหม',
        en: 'The tests go through HTTP, so one set checks both Next and Rust and shows at once if an answer changed in the move.',
      },
      price: {
        th: 'ต้องมี server กับฐานข้อมูลเปล่าสำหรับเทสต์ ถึงจะรันได้',
        en: 'It needs a running server and an empty test database.',
      },
    },
  ],
  tree: [
    {
      name: 'src/',
      note: { th: 'แอป Next.js ทั้งหน้าจอและ API เดิม', en: 'The Next.js app: screens and the original API' },
      logo: 'nextdotjs',
      why: {
        th: 'หน้าจอกับ API เดิมยังอยู่ด้วยกัน เรื่องไหนย้ายไป Rust แล้ว หน้าจอยังเรียก URL เดิม จึงไม่ต้องแก้ตาม',
        en: 'Screens and the original API still live together. When a topic moves to Rust the URL stays, so the screens need no change.',
      },
      worksWith: ['backend', 'server.ts'],
      children: [
        {
          name: 'app/',
          note: { th: 'หน้าเว็บ แยกโฟลเดอร์ตามบทบาทผู้ใช้', en: 'Pages, one folder per user role' },
          logo: 'nextdotjs',
          why: {
            th: 'ลูกค้ากับทีมเห็นข้อมูลไม่เท่ากัน พอแยกตามบทบาทก็กันสิทธิ์ได้ทั้งโฟลเดอร์ ไม่ต้องไล่ซ่อนทีละปุ่ม',
            en: 'Clients and staff see different data. A folder per role lets access be closed for the whole area, not button by button.',
          },
          worksWith: ['src/features', 'e2e'],
          children: [
            {
              name: 'admin/',
              note: {
                th: 'ลูกค้า ผลตรวจ เอกสารการเงิน และตั้งค่า',
                en: 'Clients, audits, billing documents and settings',
              },
              worksWith: ['src/features/audit', 'src/features/competitor-watch'],
            },
            {
              name: 'seo/',
              note: { th: 'พื้นที่ทำงานของทีม SEO', en: 'Workspace for the SEO team' },
              why: {
                th: 'ใช้ผลตรวจชุดเดียวกับ admin แต่เห็นเฉพาะลูกค้าที่ดูแล ทำหน้าจอครั้งเดียวแล้วใช้ได้สองบทบาท',
                en: 'It reuses the admin audit screens but shows only the clients in charge, so one screen serves two roles.',
              },
              worksWith: ['src/features/audit', 'src/features/competitor-watch'],
            },
            {
              name: 'customer/',
              note: { th: 'รายงานและความคืบหน้าที่ลูกค้าเห็น', en: 'Reports and progress the client sees' },
              worksWith: ['src/features/customer-report', 'src/features/audit'],
            },
            {
              name: 'blog/',
              note: { th: 'พื้นที่ของคนเขียนบทความ', en: 'Workspace for blog writers' },
              worksWith: ['e2e'],
            },
            {
              name: 's/',
              note: { th: 'รายงานที่เปิดจากลิงก์แชร์', en: 'Reports opened from a share link' },
              why: {
                th: 'คนที่ได้ลิงก์ไม่มีบัญชีในระบบ จึงแยกจากหน้าที่ต้องล็อกอิน และเห็นแค่รายงานของลิงก์นั้น',
                en: 'People with a link have no account, so this sits apart from the login pages and shows only that one report.',
              },
              worksWith: ['src/features/audit', 'backend/src/features/audit_slides'],
            },
            {
              name: 'api/',
              note: { th: 'API เดิม ทยอยย้ายไป Rust', en: 'The original API, moving to Rust in steps' },
              logo: 'nextdotjs',
              why: {
                th: 'ยังไม่ลบทิ้งหลังย้าย เพราะเป็นทางถอยตอน Rust มีปัญหา และเป็นตัวเทียบว่าคำตอบเหมือนเดิมไหม',
                en: 'Moved routes stay here as the way back if Rust fails, and as the reference for checking that answers match.',
              },
              worksWith: ['backend/parity', 'src/infrastructure/rust-api', 'prisma'],
            },
          ],
        },
        {
          name: 'features/',
          note: {
            th: 'หน้าจอและ logic แยกตามเรื่องงาน 19 โมดูล',
            en: 'Screens and logic in 19 modules, one per topic',
          },
          logo: 'react',
          why: {
            th: 'หนึ่งเรื่องมีหลายหน้า และหลายบทบาทใช้ร่วมกัน ถ้าเก็บไว้ใต้ app จะต้องก๊อปโค้ดไปทุกบทบาท',
            en: 'One topic spans several pages and roles. Kept under app, the same code would be copied into each role.',
          },
          worksWith: ['src/app', 'backend/src/features'],
          children: [
            {
              name: 'audit/',
              note: {
                th: 'ผลตรวจเว็บ Slide Studio และ checklist งานแก้',
                en: 'Audit results, Slide Studio and fix checklists',
              },
              logo: 'react',
              why: {
                th: 'หน้า admin ทีม SEO ลูกค้า และลิงก์แชร์ ดึงจากที่นี่ คะแนนกับสีเลยเหมือนกันทุกที่',
                en: 'Admin, SEO, client and shared pages all draw from here, so scores and colours match everywhere.',
              },
              worksWith: ['backend/src/features/audit_runner', 'backend/src/features/audit_slides', 'docs'],
            },
            {
              name: 'customer-report/',
              note: {
                th: 'กราฟ traffic อันดับคำค้น และการคาดการณ์',
                en: 'Traffic charts, keyword ranks and the forecast',
              },
              logo: 'react',
              why: {
                th: 'สูตรของกราฟแยกออกจากตัววาดกราฟ ตัวเลขดูผิดเมื่อไร เทสต์เฉพาะสูตรได้โดยไม่ต้องเปิดหน้าเว็บ',
                en: 'Chart maths is kept apart from chart drawing, so a wrong figure can be tested without opening the page.',
              },
              worksWith: ['src/app/customer'],
            },
            {
              name: 'competitor-watch/',
              note: { th: 'หน้าติดตามว่าเว็บคู่แข่งเปลี่ยนอะไร', en: 'Shows what changed on competitor sites' },
              logo: 'react',
              worksWith: ['backend/src/features', 'docs'],
            },
          ],
        },
        {
          name: 'infrastructure/',
          note: { th: 'ส่วนที่คุยกับระบบอื่น', en: 'Code that talks to other systems' },
          logo: 'typescript',
          why: {
            th: 'ฐานข้อมูล ตัวส่งต่อไป Rust และ Chromium รวมไว้ที่นี่ เปลี่ยนวิธีต่อเมื่อไร ไม่ต้องไล่แก้ในหน้าจอ',
            en: 'Database access, the Rust proxy and Chromium sit here, so changing a connection does not mean editing screens.',
          },
          worksWith: ['server.ts', 'prisma'],
          children: [
            {
              name: 'rust-api/',
              note: { th: 'ตัวเลือกว่า URL ไหนส่งไป Rust', en: 'Decides which URLs go to Rust' },
              logo: 'typescript',
              why: {
                th: 'รายชื่อเส้นทางอยู่ในค่าตั้งค่า ไม่ได้ฝังในโค้ด ถอดเส้นทางออกแล้วรีสตาร์ต ก็กลับไปใช้ API เดิม',
                en: 'The route list is a setting, not code. Take a route out, restart, and it is back on the old API.',
              },
              worksWith: ['server.ts', 'backend'],
            },
            {
              name: 'audit-render/',
              note: {
                th: 'เปิด Chromium ทำสไลด์เป็น PNG และ PDF',
                en: 'Runs Chromium to turn slides into PNG and PDF',
              },
              logo: 'typescript',
              why: {
                th: 'ทำทีละงาน เพราะ Chromium กินแรมมาก ถ้าส่งออกหลายชุดพร้อมกัน ทั้งเว็บจะช้าตาม',
                en: 'It takes one job at a time. Chromium uses a lot of memory, and several exports at once would slow the whole site.',
              },
              worksWith: ['server.ts', 'backend/src/features/audit_slides'],
            },
          ],
        },
      ],
    },
    {
      name: 'backend/',
      note: { th: 'API ตัวใหม่ เขียนด้วย Rust', en: 'The new API, written in Rust' },
      logo: 'rust',
      why: {
        th: 'งานตรวจเว็บใช้เวลานานและรันเบื้องหลัง แยกเป็นอีกโปรแกรมแล้ว หน้าเว็บจึงไม่ค้างตามงานตรวจ',
        en: 'Audits run long in the background. As a separate program, they do not hold up the web pages.',
      },
      worksWith: ['src/infrastructure/rust-api', 'prisma', 'server.ts'],
      children: [
        {
          name: 'src/',
          note: { th: 'โค้ดหลักของ API', en: 'Main API code' },
          logo: 'rust',
          children: [
            {
              name: 'auth/',
              note: { th: 'อ่าน session เดิมของ NextAuth', en: 'Reads the existing NextAuth session' },
              logo: 'rust',
              why: {
                th: 'อ่าน cookie ล็อกอินเดิมได้เอง ผู้ใช้จึงไม่ต้องล็อกอินใหม่ ไม่ว่าคำขอจะไปลงฝั่งไหน',
                en: 'It reads the existing login cookie, so nobody signs in again whichever side handles the request.',
              },
              worksWith: ['prisma'],
            },
            {
              name: 'features/',
              note: { th: 'โมดูลตามเรื่องงาน ชื่อคล้ายฝั่งหน้าเว็บ', en: 'Modules by topic, named like the web side' },
              logo: 'rust',
              why: {
                th: 'แต่ละเรื่องแยก SQL กฎงาน และตัวรับคำขอคนละไฟล์ แก้ query แล้วไม่ต้องยุ่งกับรูปแบบคำตอบ',
                en: 'Each topic keeps SQL, rules and request handling in separate files, so a query fix leaves the response alone.',
              },
              worksWith: ['src/features', 'backend/parity'],
              children: [
                {
                  name: 'audit_runner/',
                  note: { th: 'คิวตรวจเว็บ ทำทีละขั้น', en: 'The audit queue, run step by step' },
                  logo: 'rust',
                  why: {
                    th: 'ตรวจหนึ่งเว็บมี 7 ขั้น แยกไฟล์ตามขั้น พังตรงไหนก็รู้จากชื่อขั้น และบันทึกความคืบหน้าได้ระหว่างทาง',
                    en: 'An audit has 7 steps in separate files, so a failure points to its step and progress is saved along the way.',
                  },
                  worksWith: [
                    'backend/src/features/audit_domain',
                    'backend/src/features/audit_slides',
                    'src/features/audit',
                  ],
                },
                {
                  name: 'audit_domain/',
                  note: {
                    th: 'รายการตรวจ สูตรคะแนน และตัวตรวจเลขของ AI',
                    en: 'Checks, scoring and the AI number guard',
                  },
                  logo: 'rust',
                  why: {
                    th: 'เป็นสูตรล้วน ไม่ต่อฐานข้อมูลหรือ AI ข้อมูลชุดเดิมจึงได้คะแนนเดิมเสมอ และเทสต์ได้ทันที',
                    en: 'Pure rules with no database or AI, so the same data always gets the same score and is quick to test.',
                  },
                  worksWith: ['backend/src/features/audit_runner', 'backend/src/features/audit_slides'],
                },
                {
                  name: 'audit_slides/',
                  note: { th: 'ร่างสไลด์ ไฟล์ส่งออก และลิงก์แชร์', en: 'Slide drafts, exports and share links' },
                  logo: 'rust',
                  why: {
                    th: 'สไลด์แก้และส่งออกซ้ำได้หลังตรวจเสร็จ แยกจากคิวตรวจแล้ว ทำสไลด์ใหม่ได้โดยไม่ต้องตรวจเว็บซ้ำ',
                    en: 'Slides are edited and exported again after an audit. Kept apart from the queue, they can be redone without a new crawl.',
                  },
                  worksWith: [
                    'backend/src/features/audit_domain',
                    'src/infrastructure/audit-render',
                    'src/app/s',
                  ],
                },
              ],
            },
          ],
        },
        {
          name: 'parity/',
          note: { th: 'ยิงคำขอเดียวกันสองฝั่งแล้วเทียบผล', en: 'Sends one request to both sides and compares' },
          logo: 'vitest',
          why: {
            th: 'เทียบทั้งคำตอบและข้อมูลที่เขียนลงตาราง ถ้าไม่มีชุดนี้ ลูกค้าจะเป็นคนแรกที่เจอว่า Rust ตอบไม่เหมือนเดิม',
            en: 'It compares both the answer and the rows written. Without it, clients would be the first to notice a difference.',
          },
          worksWith: ['src/app/api', 'backend/src/features'],
        },
        {
          name: 'README.md',
          note: {
            th: 'วิธีย้าย ตารางว่าย้ายอะไรแล้ว และวิธีรัน',
            en: 'How the move works, what has moved, how to run',
          },
          logo: 'markdown',
          worksWith: ['src/infrastructure/rust-api', 'backend/parity'],
        },
      ],
    },
    {
      name: 'prisma/',
      note: { th: 'โครงสร้างฐานข้อมูลและ migration', en: 'Database structure and migrations' },
      logo: 'prisma',
      why: {
        th: 'แก้ตารางได้จากที่นี่ที่เดียว Rust อ่านเขียนตารางเดิมตรง ๆ จึงไม่มี schema สองชุดที่บอกไม่ตรงกัน',
        en: 'Tables change only here. Rust uses the same tables directly, so there are never two schemas that disagree.',
      },
      worksWith: ['backend', 'src/infrastructure'],
    },
    {
      name: 'bruno/',
      note: { th: 'เทสต์ API ที่เขียนก่อนทำ endpoint', en: 'API tests written before the endpoint' },
      why: {
        th: 'เทสต์บอกคำตอบที่ถูกไว้ก่อน ถ้าเขียนทีหลัง มักได้เทสต์ที่ตามโค้ด ไม่ได้ตรวจโค้ด',
        en: 'The tests state the right answer first. Written later, they tend to follow the code instead of checking it.',
      },
      worksWith: ['AGENTS.md', 'src/app/api', 'backend/src/features'],
    },
    {
      name: 'e2e/',
      note: { th: 'เทสต์ผ่านเบราว์เซอร์ด้วย Playwright', en: 'Browser tests with Playwright' },
      why: {
        th: 'ล็อกอินเป็นแต่ละบทบาทแล้วลองเปิดหน้าของคนอื่น เรื่องนี้เทสต์ API อย่างเดียวมองไม่เห็น',
        en: "It signs in as each role and tries to open the others' pages, which API tests alone cannot show.",
      },
      worksWith: ['src/app'],
    },
    {
      name: 'docs/',
      note: { th: 'แบบของระบบตรวจเว็บและระบบติดตามคู่แข่ง', en: 'Designs for the audit and competitor features' },
      logo: 'markdown',
      why: {
        th: 'ตกลงชื่อ URL ชื่อข้อมูล และสิทธิ์ไว้ก่อน หน้าเว็บกับ Rust จึงทำพร้อมกันได้โดยไม่ต้องรอกัน',
        en: 'URLs, field names and access are agreed first, so the web and Rust sides can be built at the same time.',
      },
      worksWith: ['src/features/audit', 'src/features/competitor-watch', 'backend/src/features'],
    },
    {
      name: 'server.ts',
      note: {
        th: 'ประตูหน้า รวมเว็บ socket และตัวส่งต่อไป Rust',
        en: 'Front door: web, socket and the Rust proxy',
      },
      logo: 'typescript',
      why: {
        th: 'ทุกคำขอเข้าทางเดียว เบราว์เซอร์จึงไม่ต้องรู้ว่าข้างหลังเป็น Next หรือ Rust',
        en: 'Every request enters here, so the browser never needs to know whether Next or Rust answers.',
      },
      worksWith: ['src/infrastructure/rust-api', 'src/infrastructure/audit-render', 'backend'],
    },
    {
      name: 'AGENTS.md',
      note: { th: 'กฎที่ AI agent ต้องทำตามเวลาแก้ API', en: 'Rules AI agents follow when changing the API' },
      logo: 'markdown',
      why: {
        th: 'บังคับให้เขียนเทสต์ก่อน และห้ามแก้เทสต์ให้ตรงกับโค้ด ไม่อย่างนั้น AI จะทำให้เทสต์ผ่านด้วยทางลัดได้',
        en: 'It requires tests first and bans editing a test to match the code, which would be an easy shortcut for an AI.',
      },
      worksWith: ['bruno', 'backend/parity'],
    },
  ],
};
