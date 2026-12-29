export default {
  root: 'siamcity-chem',
  summary: {
    th: 'หน้าลูกค้ากับหลังบ้านอยู่ในแอปเดียว ใช้ฐานข้อมูลชุดเดียวกัน',
    en: 'Customer site and back office in one app, one database',
  },
  reasons: [
    {
      title: { th: 'หน้าลูกค้ากับหลังบ้านอยู่ในแอปเดียวกัน', en: 'Customer site and back office share one app' },
      why: {
        th: 'แก้สินค้าในหลังบ้าน หน้าเว็บอ่านจากตารางเดียวกันทันที ไม่ต้องทำ API คั่นหรือคอย sync',
        en: 'Edit a product and the site reads the same table, with no API or sync between',
      },
      price: {
        th: 'ต้องขึ้นระบบพร้อมกันทั้งสองฝั่ง แม้แก้แค่ฝั่งเดียว',
        en: 'Both sides ship together, even for a one-sided change',
      },
    },
    {
      title: { th: 'AI ยังเป็นตัวอย่าง แต่แยกจุดเสียบไว้แล้ว', en: 'AI is sample data, with one place to plug in' },
      why: {
        th: 'AI แนะนำส่วนผสมบนหน้าเว็บเรียกฟังก์ชันเดียวกันหมด ต่อของจริงเมื่อไรก็เปลี่ยนที่ฟังก์ชันนั้น',
        en: 'Ingredient suggestions across the site call one function, so going live starts there',
      },
      price: { th: 'ตอนนี้คำตอบมาจากการจับคำ ยังไม่ได้คิดเองจริง', en: 'Answers come from keyword matching for now' },
    },
    {
      title: {
        th: 'ตรวจสิทธิ์สองชั้น ก่อนถึงหน้าและในตัวหน้า',
        en: 'Access is checked twice, before and inside pages',
      },
      why: {
        th: 'ด่านแรกดูแค่ว่ามี session ที่ยังไม่หมดอายุ ส่วนบัญชีที่ถูกปิดหรือเปลี่ยนสิทธิ์จะเจอที่ด่านในหน้า',
        en: 'The first gate only reads the session. Closed accounts and changed roles are caught inside',
      },
      price: {
        th: 'ทุกหน้าและทุกปุ่มที่บันทึกข้อมูลต้องเรียกตรวจเอง',
        en: 'Every page and save action has to call the check',
      },
    },
  ],
  tree: [
    {
      name: 'src/',
      note: { th: 'โค้ดทั้งหมดของเว็บและหลังบ้าน', en: 'All code for the site and back office' },
      logo: 'typescript',
      why: {
        th: 'แยกโค้ดออกจากไฟล์ตั้งค่าและสคริปต์ที่อยู่ชั้นนอก เปิดมาก็รู้ว่าส่วนไหนคือตัวโปรแกรม',
        en: 'Keeps the program apart from the settings and scripts around it',
      },
      worksWith: ['drizzle', 'Dockerfile'],
      children: [
        {
          name: 'app/',
          note: { th: 'หน้าเว็บ โฟลเดอร์ตรงกับ URL', en: 'Pages, folders match the URL' },
          logo: 'nextdotjs',
          why: {
            th: 'ชื่อโฟลเดอร์คือ URL จัดเรียงตามใจไม่ได้ หน้าในนี้จึงแค่ดึงข้อมูลและประกอบชิ้นส่วน ไม่เก็บของกลาง',
            en: 'Folder names are the URLs, so pages only fetch and assemble',
          },
          worksWith: ['src/components', 'src/db/queries'],
          children: [
            {
              name: '(site)/',
              note: { th: 'ฝั่งที่ลูกค้าเห็น', en: 'What customers see' },
              logo: 'nextdotjs',
              why: {
                th: 'มีหัว ท้าย และปุ่มแชตของหน้าร้าน ถ้าอยู่กลุ่มเดียวกับหลังบ้าน พนักงานจะเห็นเมนูลูกค้าซ้อนมาด้วย',
                en: 'Holds the shop header and footer, which staff pages must not show',
              },
              worksWith: ['src/components/site', 'src/db/queries'],
              children: [
                {
                  name: 'products/',
                  note: { th: 'รายการสินค้าและหน้ารายละเอียด', en: 'Catalogue and product pages' },
                  logo: 'nextdotjs',
                  worksWith: ['src/db/queries', 'src/lib/rfq-cart.ts'],
                },
                {
                  name: 'table/',
                  note: { th: 'สินค้าทุกตัวแบบตารางธาตุ แยกสีตามหมวด', en: 'Every product as a periodic table' },
                  logo: 'nextdotjs',
                  why: {
                    th: 'เห็นสินค้าทุกหมวดในหน้าเดียว โค้ดของตารางอยู่ในโฟลเดอร์นี้ เพราะไม่มีหน้าไหนใช้ร่วม',
                    en: 'Its parts stay in this folder because no other page uses them',
                  },
                  worksWith: ['src/lib/ai-mock', 'src/lib/rfq-cart.ts'],
                },
                {
                  name: 'rfq/',
                  note: { th: 'หน้าส่งใบขอราคา', en: 'The price request page' },
                  logo: 'nextdotjs',
                  why: {
                    th: 'จุดที่รายการในเครื่องลูกค้ากลายเป็นใบขอราคาจริง ฝั่ง server ตรวจข้อมูลซ้ำและเป็นคนออกเลขที่',
                    en: 'Where the saved list becomes a real request, checked on the server',
                  },
                  worksWith: ['src/lib/rfq-cart.ts', 'src/app/admin/(panel)'],
                },
              ],
            },
            {
              name: 'admin/',
              note: { th: 'ฝั่งพนักงาน', en: 'The staff side' },
              logo: 'nextdotjs',
              why: {
                th: 'อยู่ใต้ /admin ทั้งหมด จึงกันคนนอกได้ด้วยกฎข้อเดียวใน proxy.ts เพิ่มหน้าใหม่ก็ถูกกันเอง',
                en: 'All under /admin, so one rule guards every page, new ones too',
              },
              worksWith: ['src/proxy.ts', 'src/components/admin'],
              children: [
                {
                  name: '(panel)/',
                  note: { th: 'ทุกหน้าที่ต้องล็อกอินก่อน', en: 'Every page that needs sign-in' },
                  logo: 'nextdotjs',
                  why: {
                    th: 'เช็กล็อกอินและใส่เมนูข้างให้ครั้งเดียวที่ layout หน้าใหม่ในกลุ่มนี้ได้ไปด้วยทันที',
                    en: 'The layout checks sign-in and adds the sidebar once for all',
                  },
                  worksWith: ['src/lib/auth', 'src/db/queries'],
                },
                {
                  name: 'login/',
                  note: { th: 'หน้าเข้าระบบ', en: 'The sign-in page' },
                  logo: 'nextdotjs',
                  why: {
                    th: 'ต้องอยู่นอก (panel) ไม่งั้นคนที่ยังไม่ล็อกอินจะถูกส่งกลับมาหน้านี้วนไปเรื่อย ๆ',
                    en: 'Outside (panel), or signed-out users would be redirected in circles',
                  },
                  worksWith: ['src/lib/auth'],
                },
              ],
            },
          ],
        },
        {
          name: 'components/',
          note: { th: 'ชิ้นส่วนหน้าจอที่ใช้ซ้ำ', en: 'Screen parts used more than once' },
          logo: 'react',
          why: {
            th: 'แยกตามว่าใครใช้ แก้ชิ้นส่วนของหลังบ้านจึงไม่ไปกระทบหน้าที่ลูกค้าเห็น',
            en: 'Split by who uses them, so back office edits do not reach customer pages',
          },
          worksWith: ['src/app'],
          children: [
            {
              name: 'ui/',
              note: { th: 'ปุ่ม ฟอร์ม dialog ป้ายสถานะ', en: 'Buttons, forms, dialogs, badges' },
              logo: 'tailwindcss',
              why: {
                th: 'ชุดกลางของทั้งสองฝั่ง ปุ่มกับช่องกรอกจึงหน้าตาเดียวกัน แก้ที่เดียวเปลี่ยนทั้งระบบ',
                en: 'The kit both sides share, so one edit changes every button',
              },
              worksWith: ['src/components/site', 'src/components/admin'],
            },
            {
              name: 'site/',
              note: { th: 'ชิ้นส่วนของหน้าเว็บลูกค้า', en: 'Parts of the customer site' },
              logo: 'react',
              worksWith: ['src/app/(site)', 'src/lib/rfq-cart.ts'],
            },
            {
              name: 'admin/',
              note: { th: 'เมนูข้าง ตาราง และแผงของหลังบ้าน', en: 'Sidebar, tables and back office panels' },
              logo: 'react',
              worksWith: ['src/app/admin', 'src/lib/auth'],
            },
            {
              name: 'motion/',
              note: { th: 'ตัวครอบ animation', en: 'Animation wrappers' },
              logo: 'react',
              why: {
                th: 'จังหวะการขยับตั้งไว้ที่เดียว ไม่งั้นแต่ละหน้าจะเร็วช้าไม่เท่ากัน',
                en: 'Timing is set in one place, so pages move at the same pace',
              },
              worksWith: ['src/app/(site)'],
            },
          ],
        },
        {
          name: 'db/',
          note: { th: 'ทุกอย่างที่คุยกับฐานข้อมูล', en: 'Everything that talks to the database' },
          logo: 'drizzle',
          why: {
            th: 'คำสั่งฐานข้อมูลเกือบทั้งหมดอยู่ที่นี่ ไม่กระจายไปตามหน้า ตารางเปลี่ยนเมื่อไรก็รู้ว่าต้องแก้ตรงไหน',
            en: 'Nearly all queries are here, so a table change has one place to fix',
          },
          worksWith: ['drizzle', 'src/app'],
          children: [
            {
              name: 'queries/',
              note: {
                th: 'คำสั่งอ่านและบันทึกข้อมูล แยกไฟล์ตามเรื่อง',
                en: 'Read and save queries, one file per topic',
              },
              logo: 'drizzle',
              why: {
                th: 'หลายหน้าเรียกคำสั่งเดียวกัน กฎว่าสินค้าไหนเผยแพร่แล้วจึงไม่ถูกเขียนคนละแบบ',
                en: 'Pages share queries, so the rule for published products is written once',
              },
              worksWith: ['src/app/(site)', 'src/app/admin/(panel)'],
            },
            {
              name: 'seed/',
              note: { th: 'ข้อมูลตัวอย่างสำหรับเริ่มระบบ', en: 'Sample data to start with' },
              logo: 'typescript',
              why: {
                th: 'เปิดโปรเจกต์ครั้งแรกก็มีข้อมูลให้ลองครบ และตัวสคริปต์ไม่ยอมรันบนเครื่องจริง กันข้อมูลจริงโดนทับ',
                en: 'Fills a new setup, and refuses to run in production',
              },
              worksWith: ['src/db/schema.ts'],
            },
            {
              name: 'schema.ts',
              note: { th: 'นิยามตารางและสถานะทั้งหมด', en: 'All tables and statuses' },
              logo: 'drizzle',
              why: {
                th: 'เป็นต้นทางของโครงสร้างข้อมูล ทั้งไฟล์ migration และชนิดข้อมูลใน TypeScript มาจากไฟล์นี้',
                en: 'The source for both the migrations and the TypeScript types',
              },
              worksWith: ['drizzle'],
            },
          ],
        },
        {
          name: 'lib/',
          note: { th: 'ตัวช่วยและกฎที่ใช้ร่วมกัน', en: 'Shared helpers and rules' },
          logo: 'typescript',
          why: {
            th: 'ของที่ไม่ใช่หน้าจอและไม่ใช่ฐานข้อมูล ทั้งฝั่งลูกค้าและหลังบ้านเรียกใช้ตัวเดียวกันได้',
            en: 'Neither screen nor database, so both sides can use it',
          },
          worksWith: ['src/app', 'src/components'],
          children: [
            {
              name: 'auth/',
              note: { th: 'รหัสผ่าน session และตารางสิทธิ์', en: 'Passwords, sessions, the permission table' },
              logo: 'typescript',
              why: {
                th: 'สิทธิ์ 4 บทบาทกับ 8 ส่วนงานอยู่ในตารางเดียว เปิดดูไฟล์เดียวก็รู้ว่าใครทำอะไรได้',
                en: 'Four roles by eight areas in one table, readable at a glance',
              },
              worksWith: ['src/proxy.ts', 'src/app/admin/(panel)'],
            },
            {
              name: 'ai-mock/',
              note: { th: 'คำตอบ AI ตัวอย่าง รอเสียบของจริง', en: 'Sample AI answers, ready to swap' },
              logo: 'typescript',
              why: {
                th: 'ชื่อโฟลเดอร์บอกตรง ๆ ว่ายังไม่ใช่ AI จริง หน้าที่เรียกใช้รอแค่รูปแบบคำตอบเดิม จึงสลับของจริงเข้าไปได้',
                en: 'The name says it is not real AI yet, and a real one can return the same shape',
              },
              worksWith: ['src/app/(site)/table'],
            },
            {
              name: 'rfq-cart.ts',
              note: { th: 'รายการที่ลูกค้าเลือกไว้ขอราคา', en: 'The products a buyer has picked' },
              logo: 'typescript',
              why: {
                th: 'เก็บในเครื่องลูกค้าจนกว่าจะกดส่ง เลือกของได้เลยไม่ต้องสมัครสมาชิก',
                en: 'Kept in the browser until sent, so buyers need no account',
              },
              worksWith: ['src/app/(site)/rfq'],
            },
          ],
        },
        {
          name: 'proxy.ts',
          note: { th: 'ด่านแรกก่อนเข้าหน้า /admin', en: 'First gate before /admin pages' },
          logo: 'nextdotjs',
          why: {
            th: 'ดูแค่ลายเซ็นกับวันหมดอายุของ session จึงตอบเร็ว ส่วนการตรวจสิทธิ์จริงทำซ้ำในหน้า',
            en: 'Only reads the session signature and expiry. The real check runs again in the page',
          },
          worksWith: ['src/lib/auth', 'src/app/admin'],
        },
      ],
    },
    {
      name: 'drizzle/',
      note: { th: 'ไฟล์ migration ของฐานข้อมูล', en: 'Database migrations' },
      logo: 'drizzle',
      why: {
        th: 'สร้างจาก schema.ts อัตโนมัติ ห้ามแก้มือ ไม่งั้นฐานข้อมูลจริงกับโค้ดจะไม่ตรงกัน',
        en: 'Generated from schema.ts and never edited, or the database and code drift',
      },
      worksWith: ['src/db/schema.ts', 'scripts'],
    },
    {
      name: 'scripts/',
      note: { th: 'สคริปต์ขึ้นระบบ build, migrate, สลับแอป', en: 'Deploy script: build, migrate, swap' },
      logo: 'docker',
      why: {
        th: 'ขั้นตอนขึ้นระบบอยู่ในไฟล์เดียว CI กับคนรันได้ผลเหมือนกัน ไม่ต้องจำคำสั่งเอง',
        en: 'One script for CI and people, so nobody deploys from memory',
      },
      worksWith: ['Dockerfile', 'drizzle', '.github'],
    },
    {
      name: '.github',
      note: { th: 'push เข้า main แล้วขึ้นระบบเอง', en: 'Deploys on every push to main' },
      logo: 'githubactions',
      why: {
        th: 'แค่เรียกสคริปต์ใน scripts ไม่เก็บขั้นตอนซ้ำ ถ้า CI ใช้ไม่ได้ก็ยังขึ้นระบบด้วยมือได้',
        en: 'It only calls the script, so a manual deploy still works if CI is down',
      },
      worksWith: ['scripts'],
    },
    {
      name: '.claude',
      note: { th: 'กติกาและบันทึกปัญหาที่เคยแก้แล้ว', en: 'Rules and notes on solved problems' },
      logo: 'claude',
      why: {
        th: 'ปัญหาที่เสียเวลาหาถูกจดไว้เรื่องละไฟล์ เจออาการเดิมอีกก็ค้นเจอ ไม่ต้องเริ่มหาใหม่',
        en: 'Each hard bug has its own note, so it is not solved twice',
      },
      worksWith: ['CLAUDE.md'],
    },
    {
      name: 'Dockerfile',
      note: { th: 'สร้าง image สำหรับเครื่องจริง', en: 'Builds the production image' },
      logo: 'docker',
      why: {
        th: 'ตรวจ lint กับ type ระหว่าง build ถ้าไม่ผ่านก็ไม่มี image ใหม่ ตัวเดิมยังให้บริการต่อ',
        en: 'Lint and type checks run in the build. If they fail, the old version keeps running',
      },
      worksWith: ['scripts', 'src'],
    },
    {
      name: 'CLAUDE.md',
      note: { th: 'จุดเริ่มของคู่มือสำหรับ AI ที่ช่วยเขียนโค้ด', en: 'Entry point for AI coding agents' },
      logo: 'markdown',
      why: {
        th: 'ไม่เก็บกติกายาว ๆ ไว้เอง แค่ชี้ไปที่ .claude/rules กติกาจึงมีฉบับเดียว ไม่ขัดกันเอง',
        en: 'Only points to .claude/rules, so there is one version of each rule',
      },
      worksWith: ['.claude'],
    },
  ],
};
