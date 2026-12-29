export default {
  root: 'SECOND-HOUSE',
  summary: { th: 'แยกเขียน 3 ส่วน แต่รวมส่งเป็นไฟล์เดียว', en: 'Written as three parts, delivered as one file' },
  reasons: [
    {
      title: { th: 'รวมเว็บ หลังบ้าน และ API เป็นไฟล์เดียว', en: 'Site, admin and API in one file' },
      why: {
        th: 'ก๊อปไฟล์เดียวไปวางก็รันได้ และหน้าเว็บกับ API เป็นรุ่นเดียวกันเสมอ ไม่มีจังหวะที่ฝั่งหนึ่งใหม่อีกฝั่งยังเก่า',
        en: 'Copy one file and it runs. Site and API are always the same version, never one new and one old',
      },
      price: {
        th: 'แก้ข้อความหน้าเว็บคำเดียว ก็ต้อง build ใหม่ทั้งไฟล์',
        en: 'Changing one word on the site means building the whole file again',
      },
    },
    {
      title: { th: 'ใช้คนละเครื่องมือกับเว็บและหลังบ้าน', en: 'Different tools for the site and the admin' },
      why: {
        th: 'เว็บต้องโหลดไวและให้ Google อ่านได้ จึงเป็นหน้าสำเร็จรูปจาก Astro ส่วนหลังบ้านต้องโต้ตอบเยอะ จึงใช้ React',
        en: 'The site must load fast and be readable by Google, so Astro makes ready pages. The admin is interactive, so it uses React',
      },
      price: {
        th: 'ต้องดูแลสองแบบ และหน้าตาที่ใช้ร่วมกันต้องทำสองครั้ง',
        en: 'Two setups to look after, and shared looks are made twice',
      },
    },
    {
      title: { th: 'เขียน SQL เอง แล้วให้เครื่องสร้างโค้ด Go', en: 'Write SQL, let a tool write the Go code' },
      why: {
        th: 'sqlc อ่าน SQL กับตารางจริงแล้วสร้างโค้ดให้ ถ้าพิมพ์ชื่อคอลัมน์ผิดจะรู้ตั้งแต่ตอนสร้าง ไม่ใช่ตอนลูกค้าใช้งาน',
        en: 'sqlc reads the SQL and the tables. A wrong column name shows up while building, not while someone is using it',
      },
      price: { th: 'แก้ SQL แล้วต้องสั่งสร้างโค้ดใหม่ทุกครั้ง', en: 'Every SQL change needs the code to be made again' },
    },
  ],
  tree: [
    {
      name: 'apps/',
      note: { th: 'หน้าจอสองชุดที่คนเปิดใช้', en: 'The two sets of screens people open' },
      logo: 'typescript',
      why: {
        th: 'แยกจากฝั่ง Go เพราะใช้เครื่องมือคนละชุด ตอนพัฒนาจึงเห็นผลทันทีที่แก้ แล้วค่อยรวมกันตอน build',
        en: 'Apart from Go because the tools differ. While developing, edits show at once, and it all joins at build time',
      },
      worksWith: ['services/api/internal/web', 'Taskfile.yml'],
      children: [
        {
          name: 'web/',
          note: { th: 'เว็บหน้าบ้าน เปิดที่ /', en: 'The public site, at /' },
          logo: 'astro',
          why: {
            th: 'สร้างเป็นหน้าสำเร็จรูปและไม่ส่ง JavaScript โดยค่าเริ่มต้น คนเปิดจากมือถือจึงโหลดไว และ Google อ่านได้ครบ',
            en: 'Pages are made ahead and send no JavaScript by default, so phones load fast and Google reads everything',
          },
          worksWith: ['services/api/internal/web'],
          children: [
            {
              name: 'src/pages/',
              note: { th: 'ไฟล์ละหน้า ชื่อไฟล์กลายเป็นลิงก์', en: 'One file per page, the name is the link' },
              logo: 'astro',
            },
          ],
        },
        {
          name: 'admin/',
          note: { th: 'หลังบ้าน เปิดที่ /admin/', en: 'The admin, at /admin/' },
          logo: 'react',
          why: {
            th: 'ต้องตั้งค่าให้รู้ว่าตัวเองอยู่ใต้ /admin/ ไม่อย่างนั้นพอรวมกับ Go แล้วจะหาไฟล์หน้าตาไม่เจอ',
            en: 'It has to know it lives under /admin/, or it cannot find its own files once joined with Go',
          },
          worksWith: ['services/api/internal/web', 'services/api/internal/server/routes.go'],
          children: [
            {
              name: 'src/routes/',
              note: { th: 'หน้า Dashboard และ Settings', en: 'The Dashboard and Settings pages' },
              logo: 'react',
              worksWith: ['apps/admin/src/router.tsx'],
            },
            {
              name: 'src/router.tsx',
              note: { th: 'จับคู่ลิงก์กับหน้า', en: 'Matches links to pages' },
              logo: 'typescript',
              worksWith: ['apps/admin/src/routes'],
            },
          ],
        },
      ],
    },
    {
      name: 'services/',
      note: { th: 'ฝั่งเซิร์ฟเวอร์', en: 'The server side' },
      logo: 'go',
      why: {
        th: 'แยกชั้นไว้ให้ต่างจาก apps ชัด ๆ ว่าอันไหนรันบนเซิร์ฟเวอร์ อันไหนเป็นไฟล์ที่ส่งไปให้เบราว์เซอร์',
        en: 'A separate level from apps, so it is clear what runs on the server and what is sent to the browser',
      },
      worksWith: ['apps'],
      children: [
        {
          name: 'api/',
          note: { th: 'โปรแกรม Go ตัวเดียวที่เสิร์ฟทุกอย่าง', en: 'The one Go program that serves everything' },
          logo: 'go',
          worksWith: ['Taskfile.yml', 'docker-compose.yml'],
          children: [
            {
              name: 'cmd/api/',
              note: { th: 'จุดเริ่มโปรแกรม', en: 'Where the program starts' },
              logo: 'go',
              why: {
                th: 'ยังเปิดได้แม้ยังไม่ได้ตั้งค่าฐานข้อมูล จึงลองดูหน้าเว็บได้โดยไม่ต้องเปิด Postgres ก่อน',
                en: 'It starts even without a database, so the pages can be tried before Postgres is running',
              },
              worksWith: ['services/api/internal/server/routes.go'],
            },
            {
              name: 'internal/web/',
              note: { th: 'ตัวเสิร์ฟหน้าเว็บ มีสองแบบให้เลือกตอน build', en: 'Serves the pages, in two modes' },
              logo: 'go',
              why: {
                th: 'ตอนพัฒนาส่งต่อไปที่ Astro กับ Vite จึงเห็นผลทันที ตอนใช้จริงฝังไฟล์ไว้ในตัว ส่วนอื่นไม่ต้องรู้ว่าอยู่โหมดไหน',
                en: 'In development it passes requests to Astro and Vite. In production the files are inside it. Nothing else needs to know',
              },
              worksWith: ['apps/web', 'apps/admin', 'Taskfile.yml'],
              children: [
                {
                  name: 'fs_dev.go',
                  note: {
                    th: 'โหมดพัฒนา ส่งต่อให้ Astro และ Vite',
                    en: 'Development: passes on to Astro and Vite',
                  },
                  logo: 'go',
                  worksWith: ['apps/web', 'apps/admin'],
                },
                {
                  name: 'fs_embed.go',
                  note: {
                    th: 'โหมดใช้จริง ฝังหน้าเว็บไว้ในโปรแกรม',
                    en: 'Production: pages packed inside the program',
                  },
                  logo: 'go',
                  worksWith: ['Taskfile.yml'],
                },
                {
                  name: 'static_test.go',
                  note: { th: 'เทสต์ว่าเปิดลิงก์ลึก ๆ แล้วหน้าไม่หาย', en: 'Tests that deep links still open' },
                  logo: 'go',
                  why: {
                    th: 'หน้าอย่าง /admin/settings ไม่มีไฟล์จริงอยู่ ถ้าส่วนนี้พัง กดรีเฟรชแล้วจะเจอหน้า 404',
                    en: 'A page like /admin/settings has no real file. If this breaks, a refresh shows a 404',
                  },
                  worksWith: ['services/api/internal/web/fs_embed.go'],
                },
              ],
            },
            {
              name: 'internal/db/',
              note: { th: 'โค้ดคุยกับฐานข้อมูล เครื่องสร้างให้ทั้งหมด', en: 'Database code, all made by a tool' },
              logo: 'go',
              why: {
                th: 'ห้ามแก้ด้วยมือ เพราะสั่งสร้างใหม่เมื่อไรก็ถูกเขียนทับ อยากเปลี่ยนต้องไปแก้ที่ไฟล์ SQL',
                en: 'Never edited by hand, since the next run writes over it. Changes go into the SQL files',
              },
              worksWith: ['services/api/db/queries', 'services/api/db/migrations'],
            },
            {
              name: 'db/',
              note: { th: 'ไฟล์ SQL ที่คนเขียนเอง', en: 'SQL files written by people' },
              logo: 'postgresql',
              why: {
                th: 'แยกจาก internal/db ให้ชัดว่าโฟลเดอร์ไหนคนเขียน โฟลเดอร์ไหนเครื่องสร้าง',
                en: 'Apart from internal/db, so it is clear which folder people write and which a tool makes',
              },
              worksWith: ['services/api/internal/db'],
              children: [
                {
                  name: 'migrations/',
                  note: { th: 'ประวัติการเปลี่ยนตาราง เรียงตามเลข', en: 'Table changes, in numbered order' },
                  logo: 'postgresql',
                  why: {
                    th: 'ทุกเครื่องสร้างตารางตามลำดับเดียวกัน ฐานข้อมูลของแต่ละคนจึงหน้าตาตรงกัน',
                    en: "Every machine builds the tables in the same order, so everyone's database matches",
                  },
                  worksWith: ['docker-compose.yml'],
                },
                {
                  name: 'queries/',
                  note: {
                    th: 'ตัวอย่าง SQL ไว้ลองว่าสร้างโค้ดได้จริง',
                    en: 'Sample SQL, to prove the code step works',
                  },
                  logo: 'postgresql',
                  worksWith: ['services/api/internal/db'],
                },
              ],
            },
            {
              name: 'internal/server/routes.go',
              note: {
                th: 'แยกทาง /api ไปโค้ด Go ที่เหลือไปหน้าเว็บ',
                en: 'Sends /api to Go code and the rest to the pages',
              },
              logo: 'go',
              why: {
                th: 'เส้นทางอยู่ไฟล์เดียว เห็นครบว่าใครรับอะไร และ /api ไม่มีทางไปชนกับชื่อหน้าเว็บ',
                en: 'All routes are in one file, so it is clear who handles what and /api never clashes with a page',
              },
              worksWith: ['services/api/internal/web', 'services/api/cmd/api'],
            },
          ],
        },
      ],
    },
    {
      name: '.claude/rules/',
      note: { th: 'กฎแยกตามส่วน สำหรับ AI ที่ช่วยเขียน', en: 'Rules per part for the AI helper' },
      logo: 'markdown',
      why: {
        th: 'แยกเป็นไฟล์ของ Go เว็บ และหลังบ้าน AI จึงอ่านเฉพาะกฎของโฟลเดอร์ที่กำลังแก้',
        en: 'Go, site and admin each have a file, so the AI reads only the rules of the folder it is editing',
      },
      worksWith: ['apps/web', 'apps/admin', 'services/api'],
    },
    {
      name: 'Taskfile.yml',
      note: { th: 'คำสั่งทั้งหมดของโปรเจกต์', en: 'Every command of the project' },
      why: {
        th: 'build ต้องทำหน้าเว็บก่อนแล้วค่อยฝังเข้า Go ถ้าทำสลับกันจะได้หน้าเว็บเก่าติดไปโดยไม่มีข้อความเตือน',
        en: 'Pages must be built before Go packs them. In the wrong order the old pages go in, with no warning',
      },
      worksWith: ['apps', 'services/api/internal/web'],
    },
    {
      name: 'docker-compose.yml',
      note: { th: 'เปิด Postgres 17 สำหรับพัฒนาในเครื่อง', en: 'Starts Postgres 17 for local work' },
      logo: 'docker',
      why: {
        th: 'มีไว้เฉพาะฐานข้อมูล ตัวโปรแกรมเป็นไฟล์เดียวอยู่แล้ว จึงไม่ต้องห่อด้วย Docker อีกชั้น',
        en: 'Only for the database. The program is already one file, so it needs no Docker around it',
      },
      worksWith: ['services/api/db/migrations'],
    },
    {
      name: 'CLAUDE.md',
      note: { th: 'ข้อบังคับหลัก ทุกอย่างต้องรวมเป็นไฟล์เดียวได้', en: 'The main rule: it must all fit in one file' },
      logo: 'markdown',
      why: {
        th: 'กฎเกือบทุกข้อมาจากข้อนี้ จึงเขียนไว้บนสุดให้รู้ก่อนเริ่มแก้',
        en: 'Nearly every other rule comes from this one, so it is stated first',
      },
      worksWith: ['.claude/rules'],
    },
    {
      name: 'README.md',
      note: { th: 'วิธีเปิดใช้และวิธี build', en: 'How to start it and how to build it' },
      logo: 'markdown',
      worksWith: ['Taskfile.yml'],
    },
  ],
};
