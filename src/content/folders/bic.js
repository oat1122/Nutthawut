export default {
  root: 'bicBackOfficeV1',
  summary: {
    th: 'repo เดียว แยก API ภาษา Go กับเว็บ Next.js',
    en: 'One repo, with a Go API and a Next.js web app',
  },
  reasons: [
    {
      title: { th: 'หนึ่งเมนู ใช้ชื่อเดียวกันแทบทุกชั้น', en: 'One menu item, one name in almost every layer' },
      why: {
        th: 'คลังแช่แข็งใช้ชื่อ cryo ทั้ง SQL, API หน้าจอ และเอกสาร หาชื่อเดียวเจอครบ และทำหลายเมนูพร้อมกันได้ ไฟล์ไม่ชนกัน',
        en: 'Frozen storage is cryo in tables, API, screens and docs. One search finds all, and menus can be built side by side.',
      },
      price: { th: 'เพิ่มหนึ่งเมนู ต้องสร้างไฟล์ราว 5 ที่', en: 'One new menu item means files in about five places.' },
    },
    {
      title: { th: 'กฎที่ห้ามพลาด เขียนไว้ในฐานข้อมูล', en: 'Rules that must never fail live in the database' },
      why: {
        th: 'ประวัติแก้หรือลบไม่ได้ และตัวอย่างสองชิ้นอยู่ช่องเดียวกันไม่ได้ ต่อให้โค้ดพลาด ฐานข้อมูลก็ไม่ยอมบันทึก',
        en: 'History cannot be edited and two samples cannot share a slot. If the code slips, the database still refuses.',
      },
      price: {
        th: 'เปลี่ยนกฎทีต้องเขียน migration ใหม่ แก้ไฟล์เดิมไม่ได้',
        en: 'A rule change needs a new migration; old ones stay as they are.',
      },
    },
    {
      title: { th: 'มีเทสต์คอยเช็กว่าเว็บกับ API ยังพูดตรงกัน', en: 'Tests check that web and API still agree' },
      why: {
        th: 'API เป็น Go เว็บเป็น TypeScript ใช้ type ร่วมกันไม่ได้ เทสต์เลยเอาคำตอบจาก API มาเทียบกับ schema ของเว็บ',
        en: 'Go and TypeScript cannot share types, so tests compare real API replies with the web app’s schemas.',
      },
      price: {
        th: 'ต้องเปิด API กับฐานข้อมูลก่อน เทสต์ชุดนี้ถึงจะรัน',
        en: 'These tests only run with the API and database up.',
      },
    },
  ],
  tree: [
    {
      name: 'apps/',
      note: { th: 'ตัวโปรแกรม แยกเป็น API กับหน้าเว็บ', en: 'The software itself: API and web app' },
      why: {
        th: 'อยู่ repo เดียวกัน แก้ข้อมูลหนึ่งช่องเลยส่งงานรอบเดียวได้ทั้งสองฝั่ง ไม่มีช่วงที่ฝั่งหนึ่งใหม่ อีกฝั่งยังเก่า',
        en: 'In one repo, a field change covers both sides in one go, with no gap where only one side is new.',
      },
      worksWith: ['docs', 'Makefile'],
      children: [
        {
          name: 'api/',
          note: { th: 'API ภาษา Go ที่ถือสิทธิ์และกฎของคลินิก', en: 'The Go API that holds access and clinic rules' },
          logo: 'go',
          why: {
            th: 'ทุกคำขอตรวจสิทธิ์ที่นี่ เมนูที่ซ่อนบนเว็บเป็นแค่ความสะดวก ถ้าเชื่อแค่หน้าเว็บ ใครเรียก API ตรงก็เห็นข้อมูลคนไข้',
            en: 'Every request is checked here. Trusting only the web menu would show patient data to anyone calling the API.',
          },
          worksWith: ['apps/web'],
          children: [
            {
              name: 'cmd/',
              note: {
                th: 'คำสั่ง 3 ตัว เปิด server, migrate และใส่ข้อมูลเดโม',
                en: 'Three commands: server, migrate and seed',
              },
              logo: 'go',
              worksWith: [
                'apps/api/internal/api',
                'apps/api/internal/db/migrations',
                'apps/api/internal/seed',
              ],
            },
            {
              name: 'internal/',
              note: { th: 'โค้ดหลักของ API', en: 'The main API code' },
              logo: 'go',
              children: [
                {
                  name: 'api/',
                  note: {
                    th: 'งานของทั้ง 11 เมนู ชื่อไฟล์ขึ้นต้นด้วยชื่อเมนู',
                    en: 'All 11 menus, files prefixed with the menu name',
                  },
                  logo: 'go',
                  why: {
                    th: 'ทุกเมนูอยู่ package เดียว เรียกของกลางกันได้ตรง ๆ ไฟล์และชื่อเลยต้องมีคำนำหน้า ไม่งั้นชื่อซ้ำแล้ว build ไม่ผ่าน',
                    en: 'All menus share one Go package, so names carry a prefix. Without it they collide and the build fails.',
                  },
                  worksWith: [
                    'apps/api/internal/auth',
                    'apps/api/internal/httpx',
                    'apps/api/internal/db/migrations',
                    'apps/web/src/lib/schemas',
                  ],
                },
                {
                  name: 'auth/',
                  note: {
                    th: 'รหัสผ่าน รหัส 6 หลัก สิทธิ์ 6 แบบ และประวัติ',
                    en: 'Password, 6-digit code, 6 permissions, audit trail',
                  },
                  logo: 'go',
                  why: {
                    th: 'ทุกเมนูเรียกตัวตรวจสิทธิ์และตัวบันทึกประวัติจากที่นี่ ถ้าเขียนแยกกัน จะมีเมนูที่ลืมบันทึกว่าใครเปิดดู',
                    en: 'Every menu uses the same permission check and audit writer, so none forgets to record who looked.',
                  },
                  worksWith: ['apps/api/internal/api', 'apps/api/internal/httpx'],
                },
                {
                  name: 'httpx/',
                  note: { th: 'รูปแบบคำตอบ ข้อผิดพลาด และตัวตรวจข้อมูล', en: 'Replies, errors and input checks' },
                  logo: 'go',
                  worksWith: ['apps/api/internal/api', 'apps/api/internal/auth'],
                },
                {
                  name: 'db/migrations/',
                  note: { th: 'ตารางทั้งหมดเป็นไฟล์ SQL เรียงตามลำดับ', en: 'All tables as numbered SQL files' },
                  logo: 'postgresql',
                  why: {
                    th: 'ไฟล์ฝังไปกับโปรแกรมและรันเองตอนเปิด server ไฟล์เก่าห้ามแก้ ไม่งั้นฐานข้อมูลแต่ละเครื่องจะไม่เหมือนกัน',
                    en: 'Built into the program and run at start. Old files are never edited, or databases would drift apart.',
                  },
                  worksWith: ['apps/api/internal/api', 'apps/api/internal/seed'],
                },
                {
                  name: 'seed/',
                  note: { th: 'คนไข้และงานสมมติสำหรับเดโม', en: 'Made-up patients and work for the demo' },
                  logo: 'go',
                  why: {
                    th: 'ใส่ให้เฉพาะตอนฐานข้อมูลว่าง ใส่ข้อมูลกลางก่อนแล้วตามด้วยแต่ละเมนู ทดลองได้โดยไม่ต้องใช้ข้อมูลคนไข้จริง',
                    en: 'Loads only into an empty database, shared data first, so nobody needs real patient data to try it.',
                  },
                  worksWith: ['apps/api/internal/db/migrations', 'apps/api/cmd'],
                },
              ],
            },
          ],
        },
        {
          name: 'web/',
          note: { th: 'หน้าเว็บที่คนในคลินิกใช้', en: 'The web app clinic staff use' },
          logo: 'nextdotjs',
          why: {
            th: 'ส่งทุกคำขอต่อให้ API ผ่านที่อยู่เดียวกับหน้าเว็บ cookie ล็อกอินเลยไม่ต้องเปิดให้ใช้ข้ามเว็บ',
            en: 'Requests reach the API through the web address, so the sign-in cookie never has to work across sites.',
          },
          worksWith: ['apps/api'],
          children: [
            {
              name: 'src/',
              note: { th: 'โค้ดหน้าเว็บทั้งหมด', en: 'All web code' },
              logo: 'typescript',
              children: [
                {
                  name: 'app/',
                  note: {
                    th: 'หนึ่งโฟลเดอร์ต่อหนึ่ง URL ไฟล์สั้นมาก',
                    en: 'One folder per URL, with very short files',
                  },
                  logo: 'nextdotjs',
                  why: {
                    th: 'ไฟล์หน้ามีแค่ชื่อหน้ากับเรียกหน้าจอจาก features เปลี่ยน URL ได้โดยไม่ต้องย้ายโค้ดหน้าจอ',
                    en: 'A page holds a title and calls a screen from features, so a URL can change without moving the screen.',
                  },
                  worksWith: ['apps/web/src/features'],
                },
                {
                  name: 'features/',
                  note: { th: 'หน้าจอจริง แยกโฟลเดอร์ตาม 11 เมนู', en: 'The real screens, one folder per menu' },
                  logo: 'react',
                  why: {
                    th: 'ทำเมนูไหนก็แก้แค่โฟลเดอร์นั้น เลยทำหลายเมนูพร้อมกันได้โดยไม่ไปทับไฟล์กัน',
                    en: 'Work on one menu stays in its folder, so several menus can be built at once without overwriting files.',
                  },
                  worksWith: ['apps/web/src/components', 'apps/web/src/lib/schemas', 'apps/api/internal/api'],
                },
                {
                  name: 'components/',
                  note: {
                    th: 'โครงหน้า เมนู ตาราง ปุ่ม ที่ทุกเมนูใช้ร่วมกัน',
                    en: 'Shell, menu, tables and buttons every menu shares',
                  },
                  logo: 'tailwindcss',
                  worksWith: ['apps/web/src/features'],
                },
                {
                  name: 'lib/schemas/',
                  note: {
                    th: 'หน้าตาข้อมูลที่เว็บคาดว่าจะได้จาก API',
                    en: 'The data shapes the web app expects from the API',
                  },
                  logo: 'zod',
                  why: {
                    th: 'ทุกคำตอบจาก API ผ่านการตรวจตรงนี้ก่อนขึ้นจอ ถ้า API เปลี่ยนชื่อช่อง เทสต์จะฟ้องก่อนคนใช้เจอหน้าพัง',
                    en: 'Replies are checked here before display. If the API renames a field, a test fails before a user sees it.',
                  },
                  worksWith: ['apps/api/internal/api', 'apps/web/src/features'],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'docs/',
      note: { th: 'คู่มือเพิ่มเมนู และเอกสารของแต่ละเมนู', en: 'How to add a menu, and notes for each one' },
      logo: 'markdown',
      why: {
        th: 'เก็บคู่กับโค้ด แก้ API แล้วแก้เอกสารในรอบเดียวกันได้ ถ้าอยู่ที่อื่นจะไม่มีใครรู้ว่าหน้าไหนล้าสมัย',
        en: 'Kept next to the code, so an API change and its notes go in together. Elsewhere, nobody would spot stale pages.',
      },
      worksWith: ['apps'],
      children: [
        {
          name: 'modules/',
          note: {
            th: 'ตาราง, endpoint และกฎ เมนูละหนึ่งไฟล์ รวม 11 ไฟล์',
            en: 'Tables, endpoints and rules, one file per menu',
          },
          logo: 'markdown',
          worksWith: ['apps/api/internal/api', 'apps/api/internal/db/migrations'],
        },
        {
          name: 'module-guide.md',
          note: { th: 'ขั้นตอนเพิ่มหนึ่งเมนู ตั้งแต่ตารางถึงหน้าจอ', en: 'Steps to add a menu, from tables to screens' },
          logo: 'markdown',
          why: {
            th: 'บอกว่าแต่ละเมนูแก้ไฟล์ไหนได้ และไฟล์กลางใครดูแล ไม่งั้นงานที่ทำพร้อมกันจะไปชนกันที่ไฟล์กลาง',
            en: 'It says which files a menu may touch and who owns shared ones, or parallel work would clash there.',
          },
          worksWith: ['apps/api/internal/api', 'apps/web/src/features'],
        },
      ],
    },
    {
      name: '.claude/',
      note: { th: 'ความรู้ของโปรเจกต์ที่ AI อ่านก่อนเริ่มงาน', en: 'Project notes that AI reads before starting' },
      logo: 'claude',
      why: {
        th: 'แยกกฎออกจากบันทึกปัญหา กฎต้องอ่านทุกครั้ง ส่วนบันทึกเปิดเฉพาะเรื่องที่เจอ AI เลยไม่ต้องอ่านทั้งหมด',
        en: 'Rules are read every time, problem notes only when they apply, so AI does not have to read everything.',
      },
      worksWith: ['CLAUDE.md'],
      children: [
        {
          name: 'rules/',
          note: { th: 'กฎการตั้งชื่อ และวิธีเขียนโค้ดของ repo นี้', en: 'Naming and code style rules for this repo' },
          logo: 'claude',
          worksWith: ['apps/api/internal/api'],
        },
        {
          name: 'knowledge/',
          note: { th: 'ปัญหาที่เคยเจอและวิธีแก้ เรื่องละไฟล์', en: 'Problems already solved, one file each' },
          logo: 'claude',
          worksWith: ['apps/api/internal/api', 'Makefile'],
        },
      ],
    },
    {
      name: 'README.md',
      note: { th: 'ภาพรวมระบบและวิธีเปิดครั้งแรก', en: 'What the system is and how to start it' },
      logo: 'markdown',
      worksWith: ['Makefile'],
    },
    {
      name: 'CLAUDE.md',
      note: { th: 'สรุปคำสั่ง และชี้ไปที่กฎแต่ละเรื่อง', en: 'A summary of commands that points to each rule' },
      logo: 'claude',
      worksWith: ['.claude/rules', 'docs/module-guide.md'],
    },
    {
      name: 'Makefile',
      note: { th: 'คำสั่งเดียวเปิดฐานข้อมูล API และเว็บพร้อมกัน', en: 'One command starts database, API and web' },
      why: {
        th: 'Go กับ pnpm ใช้คำสั่งคนละชุด รวมไว้ที่นี่แล้วไม่ต้องจำ ถ้าไม่ได้เปิด Docker ก็หันไปใช้ PostgreSQL ในเครื่องให้เอง',
        en: 'Go and pnpm use different commands, gathered here. Without Docker it falls back to a local PostgreSQL.',
      },
      worksWith: ['docker-compose.yml', 'apps/api/cmd'],
    },
    {
      name: 'docker-compose.yml',
      note: { th: 'PostgreSQL สำหรับเครื่องที่ใช้พัฒนา', en: 'PostgreSQL for local development' },
      logo: 'docker',
      worksWith: ['Makefile'],
    },
  ],
};
