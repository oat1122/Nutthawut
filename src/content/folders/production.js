export default {
  root: 'Superlist',
  summary: {
    th: 'แยก 2 repo หน้าเว็บกับ API คุยกันผ่าน REST',
    en: 'Two repos, web app and API, talking over REST',
  },
  reasons: [
    {
      title: { th: 'ใครเห็นต้นทุน ตัดสินที่ server ไฟล์เดียว', en: 'One server file decides who sees the cost' },
      why: {
        th: 'ฝ่ายขายได้เฉพาะช่องที่อยู่ในรายการอนุญาต ช่องที่เพิ่มใหม่เลยไม่หลุดไปเอง แม้มีคนลืมคิดเรื่องสิทธิ์',
        en: 'Sales only receive fields on an allowed list, so a new field cannot leak even if someone forgets about access.',
      },
      price: {
        th: 'เพิ่มช่องที่ฝ่ายขายต้องเห็น ต้องมาเติมในรายการนี้ทุกครั้ง',
        en: 'Every new field that sales should see must be added to the list.',
      },
    },
    {
      title: { th: 'แยกหน้าเว็บกับ API เป็นคนละ repo', en: 'Web app and API in separate repos' },
      why: {
        th: 'แต่ละฝั่งมี Dockerfile และขั้นตอน deploy ของตัวเอง แก้หน้าจอแล้วปล่อยขึ้นได้ โดย API ไม่ต้องหยุด',
        en: 'Each side has its own Dockerfile and deploy steps, so a screen fix ships without stopping the API.',
      },
      price: {
        th: 'type ของข้อมูลและรายชื่อบทบาท ต้องแก้ให้ตรงกันเองทั้งสอง repo',
        en: 'Data types and role lists must be kept in step by hand.',
      },
    },
    {
      title: { th: 'ไฟล์หน้าบาง หน้าจอจริงอยู่ใน components', en: 'Thin page files, real screens in components' },
      why: {
        th: 'คิวงานทั้ง 3 หน้าใช้หน้าจอตัวเดียวกัน แค่บอกว่าเป็นคิวไหน แก้ครั้งเดียวเลยได้ครบทุกคิว',
        en: 'All three queue pages use one screen and only say which queue it is, so one fix covers them all.',
      },
      price: {
        th: 'ไฟล์หน้าจอโตเร็ว ฟอร์มสินค้าไฟล์เดียวเกือบ 3,000 บรรทัด',
        en: 'Screen files grow fast; the product form is nearly 3,000 lines.',
      },
    },
  ],
  tree: [
    {
      name: 'tnp-production-client/',
      note: { th: 'หน้าเว็บที่ฝ่ายผลิต ฝ่ายขาย และผู้จัดการใช้', en: 'The web app for production, sales and managers' },
      logo: 'nextdotjs',
      why: {
        th: 'ไม่ต่อฐานข้อมูลเอง ขอผ่าน API อย่างเดียว ต้นทุนจึงถูกตัดออกตั้งแต่ฝั่ง server ไม่ใช่ส่งมาแล้วค่อยซ่อนบนหน้าจอ',
        en: 'It never opens the database. The API removes cost before sending, so nothing arrives only to be hidden on screen.',
      },
      worksWith: ['tnp-production-server'],
      children: [
        {
          name: 'app/supplier/',
          note: { th: 'แต่ละโฟลเดอร์คือหนึ่งหน้าในเมนู', en: 'One folder per page in the menu' },
          logo: 'nextdotjs',
          why: {
            th: 'ไฟล์หน้าบอกแค่ URL แล้วเรียกหน้าจอจาก components ถ้าเขียนหน้าจอไว้ตรงนี้ คิวงาน 3 หน้าจะกลายเป็นโค้ด 3 ชุด',
            en: 'Pages set the URL and call a screen from components. Written here, the three queues would be three copies.',
          },
          worksWith: ['tnp-production-client/components/supplier'],
          children: [
            {
              name: 'returns/',
              note: {
                th: 'คิวรอแก้ไข แก้ไขแล้ว ประวัติ และหน้าตรวจงาน',
                en: 'To fix, fixed and closed queues, plus the review page',
              },
              worksWith: [
                'tnp-production-client/components/supplier',
                'tnp-production-server/src/supplier/product-state.ts',
              ],
            },
          ],
        },
        {
          name: 'components/',
          note: { th: 'ชิ้นส่วนหน้าจอทั้งหมด แบ่งเป็น 3 กลุ่ม', en: 'All screen parts, in three groups' },
          logo: 'react',
          why: {
            th: 'แยกของที่รู้จักสินค้าออกจากปุ่มและช่องกรอกทั่วไป แก้หน้าตาปุ่มจะได้ไม่ต้องไล่อ่านโค้ดเรื่องราคา',
            en: 'Parts that know about products stay apart from plain buttons, so restyling a button never touches price code.',
          },
          worksWith: ['tnp-production-client/lib'],
          children: [
            {
              name: 'supplier/',
              note: {
                th: 'ตารางสินค้า ฟอร์ม หน้าตรวจ และตารางเทียบโรงงาน',
                en: 'Product list, form, review and factory comparison',
              },
              logo: 'react',
              why: {
                th: 'งานหลักของระบบอยู่ที่นี่ หน้าตรวจงานกับหน้าประวัติใช้ตารางค่าเดิมกับค่าใหม่ตัวเดียวกัน แก้ที่เดียวได้ทั้งคู่',
                en: 'The main work is here. The review and history pages share one table of old and new values.',
              },
              worksWith: ['tnp-production-client/lib/price.ts', 'tnp-production-client/components/ui'],
            },
            {
              name: 'shell/',
              note: { th: 'เมนูซ้าย หัวหน้าเพจ และจำนวนงานที่รอ', en: 'Side menu, page header and waiting counts' },
              worksWith: ['tnp-production-client/lib/auth.ts'],
            },
            {
              name: 'ui/',
              note: {
                th: 'ปุ่ม ช่องกรอก และกล่องข้อความจาก shadcn',
                en: 'Buttons, inputs and dialogs from shadcn',
              },
              logo: 'shadcnui',
            },
          ],
        },
        {
          name: 'lib/',
          note: { th: 'ตัวเรียก API สิทธิ์ฝั่งเว็บ และตัวคิดราคา', en: 'API calls, web-side access and price maths' },
          logo: 'typescript',
          why: {
            th: 'ทุกหน้าจอเรียก API ผ่านที่นี่ ถ้าต่างคนต่างเรียก พอ session หมดอายุ บางหน้าจะพาไปล็อกอิน บางหน้าจะค้าง',
            en: 'Every screen calls the API through here. Otherwise some pages would redirect on expiry and some would hang.',
          },
          worksWith: ['tnp-production-server/src'],
          children: [
            {
              name: 'api.ts',
              note: {
                th: 'ส่ง cookie อ่านคำตอบ และพาไปล็อกอินเมื่อหมดอายุ',
                en: 'Sends the cookie, reads replies, redirects to sign-in',
              },
              logo: 'typescript',
              worksWith: ['tnp-production-server/src/common'],
            },
            {
              name: 'auth.ts',
              note: { th: 'บทบาทไหนเห็นปุ่มอะไรบนหน้าเว็บ', en: 'Which role sees which button' },
              logo: 'typescript',
              why: {
                th: 'คัดรายชื่อบทบาทมาจาก server เพื่อซ่อนปุ่มที่กดไม่ได้ การกันสิทธิ์จริงยังอยู่ที่ API',
                en: 'It copies the role list from the server to hide dead buttons. The real check stays in the API.',
              },
              worksWith: ['tnp-production-server/src/supplier/supplier.roles.ts'],
            },
            {
              name: 'price.ts',
              note: { th: 'คิดราคาตามจำนวนสั่งซื้อ', en: 'Works out the price for each quantity' },
              logo: 'typescript',
              why: {
                th: 'ตั้งใจไม่ import ไฟล์อื่น จะได้รันตรวจด้วย Node ได้ทันที เพราะถ้าสูตรผิด ลูกค้าจะเห็นราคาผิดเลย',
                en: 'It imports nothing on purpose, so Node can check it directly. A wrong formula shows customers a wrong price.',
              },
              worksWith: ['tnp-production-client/scripts'],
            },
            {
              name: 'list-snapshot.ts',
              note: { th: 'จำตัวกรองและหน้าที่เปิดค้างไว้', en: 'Remembers filters and the current page' },
              logo: 'typescript',
              worksWith: [
                'tnp-production-client/components/supplier',
                'tnp-production-client/components/shell',
              ],
            },
          ],
        },
        {
          name: 'scripts/',
          note: { th: 'สคริปต์ตรวจสูตรราคาและช่องกรอกตัวเลข', en: 'Checks for price maths and number inputs' },
          worksWith: ['tnp-production-client/lib/price.ts', 'tnp-production-client/components/ui'],
        },
        {
          name: '.github/workflows/',
          note: {
            th: 'build แล้ว deploy เมื่อโค้ดเข้า branch หลัก',
            en: 'Builds and deploys when code reaches the main branch',
          },
          logo: 'githubactions',
        },
        {
          name: 'proxy.ts',
          note: { th: 'กันคนที่ยังไม่ล็อกอินก่อนเปิดหน้า', en: 'Stops visitors who are not signed in' },
          logo: 'nextdotjs',
          why: {
            th: 'ดูแค่ว่ามี cookie ไหม เพื่อไม่ให้หน้าเปล่าแวบขึ้นมา ส่วน cookie ใช้ได้จริงหรือเปล่า API เป็นคนตรวจ',
            en: 'It only looks for a cookie so no blank page flashes. The API checks whether the cookie is valid.',
          },
          worksWith: ['tnp-production-server/src/auth'],
        },
      ],
    },
    {
      name: 'tnp-production-server/',
      note: {
        th: 'API ที่ถือข้อมูล ราคา และกฎของงานทั้งหมด',
        en: 'The API that holds data, prices and all work rules',
      },
      logo: 'nestjs',
      why: {
        th: 'ต้นทุน ชื่อผู้ขาย และการอนุมัติตัดสินที่นี่ที่เดียว ต่อให้เรียก API ตรง ๆ โดยไม่ผ่านหน้าเว็บ ก็ข้ามกฎไม่ได้',
        en: 'Cost, seller names and approvals are decided here, so calling the API without the web app does not skip a rule.',
      },
      worksWith: ['tnp-production-client'],
      children: [
        {
          name: 'src/',
          note: {
            th: 'โค้ด API แบ่งเป็นงานสินค้า ล็อกอิน และฐานข้อมูล',
            en: 'API code: products, sign-in and database',
          },
          logo: 'nestjs',
          children: [
            {
              name: 'supplier/',
              note: {
                th: 'สินค้า ราคา คิวตีกลับ หมวดหมู่ ผู้ขาย และแท็ก',
                en: 'Products, prices, returns, categories, sellers, tags',
              },
              logo: 'nestjs',
              why: {
                th: 'สินค้ากับคิวตีกลับอยู่ด้วยกัน เพราะงานที่แก้ต้องบันทึกลงสินค้าจริง ถ้าแยกกันจะมีกฎบันทึกสินค้าสองชุด',
                en: 'Products and returns sit together because a fix is saved to the real product. Apart, saving would have two sets of rules.',
              },
              worksWith: [
                'tnp-production-server/src/auth',
                'tnp-production-server/src/common',
                'tnp-production-server/src/database/schema',
              ],
              children: [
                {
                  name: 'dto/',
                  note: {
                    th: 'แบบฟอร์มที่บอกว่าข้อมูลส่งเข้ามาหน้าตาแบบไหน',
                    en: 'The shape every incoming request must have',
                  },
                  logo: 'zod',
                  worksWith: ['tnp-production-server/src/common'],
                },
                {
                  name: 'supplier.roles.ts',
                  note: {
                    th: 'บทบาทไหนเห็นข้อมูลช่องไหน และใครอนุมัติได้',
                    en: 'Which role sees which field, and who approves',
                  },
                  logo: 'typescript',
                  why: {
                    th: 'ฝ่ายผลิตเป็นคนแก้งาน เลยไม่มีสิทธิ์อนุมัติ ถ้าให้สิทธิ์ด้วย คนแก้จะตรวจผ่านงานตัวเองได้',
                    en: 'Production does the fixing, so it cannot approve. Otherwise people could pass their own work.',
                  },
                  worksWith: ['tnp-production-server/src/auth', 'tnp-production-client/lib/auth.ts'],
                },
                {
                  name: 'product-state.ts',
                  note: {
                    th: 'เทียบว่าช่องไหนเปลี่ยน จากอะไรเป็นอะไร',
                    en: 'Works out which fields changed, from what to what',
                  },
                  logo: 'typescript',
                  why: {
                    th: 'จัดข้อมูลจากฐานข้อมูล ร่าง และฟอร์มให้หน้าตาเดียวกันก่อนเทียบ ไม่งั้น 125 กับ 125.00 จะถูกนับว่าแก้',
                    en: 'It puts database, draft and form data in one shape first, or 125 and 125.00 would count as a change.',
                  },
                  worksWith: [
                    'tnp-production-server/src/supplier/supplier-product-log.ts',
                    'tnp-production-client/components/supplier',
                  ],
                },
                {
                  name: 'supplier-product-log.ts',
                  note: { th: 'บันทึกว่าใครแก้อะไร เมื่อไร', en: 'Records who changed what, and when' },
                  logo: 'typescript',
                  why: {
                    th: 'แก้ราคาหรือข้อมูลแล้วเขียนประวัติในรอบเดียวกัน ถ้าพลาดก็ยกเลิกทั้งคู่ เลยไม่มีราคาที่เปลี่ยนแบบไม่รู้ว่าใครแก้',
                    en: 'Field edits and their log are saved together. If one fails both are undone, so no price changes without a name.',
                  },
                  worksWith: [
                    'tnp-production-server/src/supplier/product-state.ts',
                    'tnp-production-server/src/database/schema',
                  ],
                },
              ],
            },
            {
              name: 'auth/',
              note: { th: 'ตรวจ session และบทบาททุกคำขอ', en: 'Checks the session and role on every request' },
              logo: 'nestjs',
              why: {
                th: 'อ่าน session ของล็อกอินกลางจากฐานข้อมูลที่ใช้ร่วมกัน ถ้าทำล็อกอินเอง พนักงานต้องจำรหัสเพิ่มอีกชุด',
                en: 'It reads the central sign-in session from the shared database. A separate login would mean one more password.',
              },
              worksWith: ['tnp-production-server/src/database/schema'],
            },
            {
              name: 'common/',
              note: {
                th: 'รูปแบบคำตอบและตัวตรวจข้อมูลที่ทุก route ใช้',
                en: 'The reply format and input check for every route',
              },
              logo: 'typescript',
              worksWith: ['tnp-production-server/src/supplier/dto', 'tnp-production-client/lib/api.ts'],
            },
            {
              name: 'database/schema/',
              note: {
                th: 'หน้าตาของแต่ละตาราง ให้โค้ดเรียกได้ตรงชนิด',
                en: 'The shape of each table, so code uses the right types',
              },
              logo: 'drizzle',
              why: {
                th: 'ตารางจริงสร้างจากอีกระบบที่ใช้ฐานข้อมูลร่วมกัน เลยห้าม migrate จากที่นี่ ไม่งั้นระบบนั้นอาจพังตาม',
                en: 'Another system sharing the database creates the real tables, so nothing is migrated from here or it could break.',
              },
              worksWith: ['tnp-production-server/src/auth'],
            },
          ],
        },
        {
          name: 'scripts/check-sku.ts',
          note: { th: 'ตรวจว่ารหัสสินค้าสร้างออกมาครบทุกส่วน', en: 'Checks that product codes come out complete' },
          logo: 'typescript',
          why: {
            th: 'รหัสขึ้นต้นด้วยตัวย่อของหมวด แต่ชื่อไทยล้วนสร้างตัวย่อไม่ได้ ถ้าไม่ตรวจ รหัสจะเหลือแค่ขีดกับตัวเลข',
            en: 'Codes start with a category prefix, which an all-Thai name cannot give. Unchecked, only a dash and digits remain.',
          },
          worksWith: ['tnp-production-server/src/supplier'],
        },
        {
          name: 'Dockerfile',
          note: { th: 'วิธีประกอบ API เป็น image', en: 'How the API is packed into an image' },
          logo: 'docker',
          why: {
            th: 'build บน CI แล้วเครื่องจริงแค่ดึงไปเปิด ถ้า build บนเครื่องจริง จะแย่งแรมกับระบบอื่นที่คนกำลังใช้',
            en: 'Built on CI and only pulled by the live machine. Building there would take memory from systems in use.',
          },
        },
        {
          name: 'AGENTS.md',
          note: {
            th: 'ข้อตกลงสำหรับ AI ที่เข้ามาช่วยเขียนโค้ด',
            en: 'Ground rules for AI agents that help with code',
          },
          logo: 'markdown',
          why: {
            th: 'บอกว่างานไหนห้ามทำเอง เช่นใช้ Git หรือ deploy ก่อนได้รับคำสั่ง ไม่งั้นโค้ดที่ยังไม่ตรวจอาจขึ้นระบบจริง',
            en: 'It says what agents must not do unasked, such as Git or deploys, or unchecked code could go live.',
          },
        },
      ],
    },
  ],
};
