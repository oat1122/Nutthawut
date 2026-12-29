export default {
  root: 'THANAplus CRM',
  summary: {
    th: 'แยกหน้าเว็บกับ API แต่ใช้ชื่อเรื่องเดียวกันทุกชั้น',
    en: 'Web app and API are split, but share the same topic names',
  },
  reasons: [
    {
      title: { th: 'แยกหน้าเว็บกับ API เป็นคนละ repo', en: 'Web app and API in separate repos' },
      why: {
        th: 'แต่ละฝั่ง build และ deploy แยกกัน แก้หน้าจอแล้วปล่อยขึ้นได้ โดยไม่ต้องรีสตาร์ต API ที่ทุกคนใช้อยู่',
        en: 'Each side builds and deploys alone, so a screen fix goes out without restarting the API everyone is using.',
      },
      price: {
        th: 'เปลี่ยนรูปแบบข้อมูลที ต้องแก้สอง repo ให้ตรงกัน',
        en: 'A change to the data format means matching edits in two repos.',
      },
    },
    {
      title: {
        th: 'สิทธิ์ตัดสินที่ API หน้าเว็บแค่ซ่อนปุ่ม',
        en: 'The API decides access; the web app only hides buttons',
      },
      why: {
        th: 'ปุ่มที่ซ่อนไว้ไม่ใช่การกันสิทธิ์ ทุกคำสั่งเลยเช็กที่ server อีกรอบ หน้าเว็บมีกฎไว้แค่ไม่โชว์ปุ่มที่กดไม่ได้',
        en: 'A hidden button is not protection, so the server checks every action again. The web app keeps the rules only to avoid showing dead buttons.',
      },
      price: {
        th: 'กฎอยู่สองที่ แก้ฝั่งไหนต้องแก้อีกฝั่งในรอบเดียวกัน',
        en: 'The rules live in two places and must be changed together.',
      },
    },
    {
      title: {
        th: 'แจ้งเตือนส่งไปแค่ id แล้วให้หน้าจอโหลดเอง',
        en: 'Alerts carry an id, and the screen loads the rest',
      },
      why: {
        th: 'ถ้าส่งข้อมูลทั้งก้อน พอมีคนแก้ต่อก็เก่าทันที เลยส่งแค่ id กับตัวเลขที่ต้องโชว์เลย ที่เหลือหน้าจอโหลดค่าล่าสุดเอง',
        en: 'Full data goes stale as soon as someone edits it. An alert carries an id and the few numbers shown at once; the screen loads the rest fresh.',
      },
      price: { th: 'ต้องเรียก API เพิ่มอีกหนึ่งรอบทุกครั้งที่มีแจ้งเตือน', en: 'Every alert costs one more API call.' },
    },
  ],
  tree: [
    {
      name: 'crm-thanaplus-client/',
      note: { th: 'หน้าเว็บที่ทีมขายใช้ทุกวัน', en: 'The web app the sales team works in' },
      logo: 'nextdotjs',
      why: {
        th: 'ไม่ต่อฐานข้อมูลเองเลย ทุกอย่างขอผ่าน API ถ้าต่อตรง กฎเรื่องใครเห็นลูกค้ารายไหนจะหลุดออกไปอยู่นอก server',
        en: 'It never touches the database. Going around the API would let the rules on who sees which customer slip out of the server.',
      },
      worksWith: ['crm-thanaplus-server', 'crm-thanaplus-server/src'],
      children: [
        {
          name: 'app/',
          note: {
            th: 'แต่ละโฟลเดอร์คือหนึ่งเมนู ไฟล์หน้าเขียนให้บาง',
            en: 'One folder per menu item, with thin page files',
          },
          logo: 'nextdotjs',
          why: {
            th: 'ไฟล์หน้าส่วนใหญ่ยาว 5 ถึง 20 บรรทัด มีไว้บอก URL อย่างเดียว ถ้าใส่งานไว้ตรงนี้ หน้าอื่นจะหยิบไปใช้ต่อไม่ได้',
            en: 'Most page files are 5 to 20 lines and only define the URL. Logic placed here could not be reused by other pages.',
          },
          worksWith: ['crm-thanaplus-client/components'],
          children: [
            {
              name: 'customers/',
              note: {
                th: 'รายชื่อ รายละเอียด โอน และตรวจลูกค้าซ้ำ',
                en: 'List, profile, transfer and duplicate pages',
              },
              worksWith: ['crm-thanaplus-server/src/customers'],
            },
            {
              name: 'notebook/',
              note: { th: 'สมุดโน้ตลีด คิวกลาง และสรุปงานทีม', en: 'Lead notebook, shared queue and team summary' },
              worksWith: ['crm-thanaplus-client/components/notebook'],
            },
          ],
        },
        {
          name: 'components/',
          note: {
            th: 'UI แยกตามงาน ชื่อเดียวกับเมนูใน app',
            en: 'UI grouped by feature, named like the app folders',
          },
          logo: 'react',
          why: {
            th: 'ตั้งชื่อโฟลเดอร์ให้ตรงกับเมนู เห็นหน้าไหนมีปัญหาก็เปิดโฟลเดอร์ชื่อนั้นได้เลย ไม่ต้องไล่หาจากไฟล์รวม',
            en: 'Folders are named after the menu, so a problem on one page leads straight to the folder with that name.',
          },
          worksWith: ['crm-thanaplus-client/app', 'crm-thanaplus-client/lib'],
          children: [
            {
              name: 'dashboard/',
              note: { th: 'การ์ดหน้าแรก แยกไฟล์ละใบ', en: 'Dashboard cards, one file each' },
              logo: 'react',
              why: {
                th: 'การ์ดยอดขาย ราคา และสมุดโน้ตดึงข้อมูลเอง ใบหนึ่งโหลดช้าหรือพัง ใบอื่นยังใช้งานได้',
                en: 'The sales, pricing and notebook cards load their own data, so one slow or failing card does not take the others down.',
              },
              worksWith: ['crm-thanaplus-client/lib/store.ts', 'crm-thanaplus-server/src/customers'],
            },
            {
              name: 'notebook/',
              note: {
                th: 'ตาราง ตัวกรอง และหน้าต่างรับหรือมอบหมายลีด',
                en: 'Table, filters, and the take or assign windows',
              },
              logo: 'react',
              why: {
                th: 'ลีดส่วนตัว ของทีม และคิวกลาง ใช้ตารางชุดเดียวกัน ถ้าแยกสามตาราง แก้ปุ่มทีต้องตามแก้สามที่',
                en: 'My leads, team leads and the shared queue use one table. Three tables would mean fixing each button three times.',
              },
              worksWith: ['crm-thanaplus-client/app/notebook', 'crm-thanaplus-client/lib/notebook'],
            },
          ],
        },
        {
          name: 'lib/',
          note: { th: 'เรียก API และกฎที่ไม่ผูกกับหน้าจอ', en: 'API calls and rules kept out of the UI' },
          logo: 'typescript',
          why: {
            th: 'กฎที่ไม่ปนกับหน้าจอรันตรวจได้โดยไม่ต้องเปิดเว็บ หลายไฟล์มี .check.ts คู่กัน พังเมื่อไรรู้ก่อนขึ้นจอ',
            en: 'Rules kept apart from the screen can be tested without opening the site. Many have a matching .check.ts file.',
          },
          worksWith: ['crm-thanaplus-client/components'],
          children: [
            {
              name: 'notebook/',
              note: {
                th: 'สิทธิ์ สถานะ และตัวเลขสรุปของสมุดโน้ต',
                en: 'Notebook access, statuses and summary numbers',
              },
              logo: 'typescript',
              why: {
                th: 'จำลองกฎจากฝั่ง server ไว้แค่ซ่อนหรือโชว์ปุ่ม คนตัดสินจริงคือ server ทุกครั้ง',
                en: 'Copies the server rules only to show or hide buttons. The server still makes the real decision.',
              },
              worksWith: ['crm-thanaplus-server/src/notebook', 'crm-thanaplus-client/components/notebook'],
            },
            {
              name: 'realtime/',
              note: { th: 'ต่อ WebSocket แล้วสั่งโหลดข้อมูลใหม่', en: 'WebSocket client that triggers reloads' },
              logo: 'typescript',
              why: {
                th: 'ทั้งแอปใช้สายเดียวร่วมกัน ถ้าแต่ละการ์ดต่อเอง คนเดียวจะเปิดค้างหลายสายโดยไม่จำเป็น',
                en: 'The whole app shares one connection. If each card opened its own, one person would hold several for nothing.',
              },
              worksWith: ['crm-thanaplus-server/src/realtime', 'crm-thanaplus-client/lib/store.ts'],
            },
            {
              name: 'store.ts',
              note: { th: 'จุดรวม API ทุกชุดของ RTK Query', en: 'Where every RTK Query API is joined' },
              logo: 'redux',
              why: {
                th: 'ข้อมูลที่โหลดแล้วอยู่ที่เดียว แก้ลูกค้าหน้าหนึ่ง หน้าอื่นที่โชว์รายเดียวกันเลยโหลดค่าใหม่ตาม',
                en: 'Loaded data lives in one place, so editing a customer on one page refreshes the others showing the same customer.',
              },
              worksWith: ['crm-thanaplus-client/lib/realtime', 'crm-thanaplus-client/components/dashboard'],
            },
          ],
        },
        {
          name: 'e2e/',
          note: { th: 'เทสต์ Playwright แยกตามโมดูล', en: 'Playwright tests by module' },
          why: {
            th: '27 ไฟล์ กดเว็บจริงแทนคน จับจุดที่หน้าเว็บกับ API เข้าใจไม่ตรงกัน ซึ่งเทสต์ทีละฝั่งมองไม่เห็น',
            en: '27 files click through the real site and catch mismatches between web app and API that testing one side would miss.',
          },
          worksWith: ['crm-thanaplus-client/app', 'crm-thanaplus-server'],
        },
        {
          name: 'AGENTS.md',
          note: { th: 'กติกาที่ AI ต้องอ่านก่อนแก้โค้ด', en: 'Rules an AI agent reads before editing' },
          logo: 'markdown',
          why: {
            th: 'Next.js รุ่นนี้เปลี่ยนไปจากที่ AI จำได้ เลยสั่งให้อ่านคู่มือในเครื่องก่อน กันเขียนแบบเก่าแล้วพัง',
            en: 'This Next.js version differs from what AI remembers, so agents must read the bundled docs before writing code.',
          },
          worksWith: ['crm-thanaplus-client/app'],
        },
        {
          name: 'UX-AUDIT.md',
          note: {
            th: 'ผลลองใช้เว็บบนจอคอมและจอมือถือ 15 ข้อ',
            en: '15 findings from using the app at desktop and phone size',
          },
          logo: 'markdown',
          why: {
            th: 'จดปัญหาพร้อมความด่วนและวันที่แก้ และแยกให้เห็นว่าข้อไหนเจอจากหน้าจอ ข้อไหนเจอจากอ่านโค้ด',
            en: 'Each issue has a priority and a fix date, and shows whether it was seen on screen or found by reading code.',
          },
          worksWith: ['crm-thanaplus-client/components'],
        },
      ],
    },
    {
      name: 'crm-thanaplus-server/',
      note: { th: 'API กลาง กฎและสิทธิ์ตัดสินที่นี่', en: 'The API, where rules and access are decided' },
      logo: 'nestjs',
      why: {
        th: 'ฐานข้อมูลใช้ร่วมกับระบบอื่นของบริษัท ฝั่ง CRM เลยอ่านและเขียนผ่าน API นี้ทางเดียว กฎกับสิทธิ์จะได้ไม่กระจายหลายที่',
        en: 'The database is shared with other company systems, so the CRM reads and writes only through this API. Rules and access stay in one place.',
      },
      worksWith: ['crm-thanaplus-client'],
      children: [
        {
          name: 'src/',
          note: { th: 'หนึ่งโฟลเดอร์ต่อหนึ่งโมดูลของ NestJS', en: 'One folder per NestJS module' },
          logo: 'nestjs',
          why: {
            th: 'แบ่งตามเรื่องที่ทีมขายพูดถึง ไม่ได้แบ่งตามชนิดไฟล์ แก้เรื่องราคาก็อยู่ในโฟลเดอร์เดียวเกือบทั้งหมด',
            en: 'Split by business topic, not by file type, so a pricing change stays almost entirely in one folder.',
          },
          worksWith: ['crm-thanaplus-server/bruno', 'crm-thanaplus-client'],
          children: [
            {
              name: 'auth/',
              note: {
                th: 'ตรวจ session ที่ใช้ร่วมกับระบบอื่นของบริษัท',
                en: 'Checks the login shared with other company apps',
              },
              logo: 'nestjs',
              why: {
                th: 'เกือบทุกโมดูลเรียกใช้ รวมไว้ที่เดียวเพื่อให้การล็อกอินครั้งเดียวใช้ได้ทุกระบบ',
                en: 'Almost every module uses it. Keeping it in one place lets a single login work across the company apps.',
              },
              worksWith: [
                'crm-thanaplus-server/src/customers',
                'crm-thanaplus-server/src/notebook',
                'crm-thanaplus-server/src/pricing',
                'crm-thanaplus-server/src/realtime',
              ],
            },
            {
              name: 'common/',
              note: { th: 'ของที่หลายโมดูลใช้ เช่น ใครเป็นหัวหน้าใคร', en: 'Shared parts, such as who leads whom' },
              logo: 'zod',
              why: {
                th: 'ลูกค้ากับสมุดโน้ตต้องรู้ผังหัวหน้าลูกทีมเหมือนกัน แยกคนละชุดเมื่อไร หัวหน้าจะเห็นงานสองหน้าไม่ตรงกัน',
                en: 'Customers and notebook need the same team chart. Two copies would show a team lead different work on each page.',
              },
              worksWith: [
                'crm-thanaplus-server/src/customers',
                'crm-thanaplus-server/src/notebook',
                'crm-thanaplus-server/src/pricing',
              ],
            },
            {
              name: 'customers/',
              note: {
                th: 'ลูกค้า รอบติดตาม การโอน และการหารายซ้ำ',
                en: 'Customers, follow-ups, transfers, duplicates',
              },
              logo: 'nestjs',
              why: {
                th: 'สมุดโน้ตกับราคาหยิบกฎเรื่องลูกค้าไปใช้จากที่นี่ เช่น การค้นหาและวันครบกำหนดติดตาม เลยไม่ต้องเขียนกฎเดิมซ้ำ',
                en: 'Notebook and pricing borrow the customer rules from here, such as search and follow-up dates, instead of writing them again.',
              },
              worksWith: [
                'crm-thanaplus-server/src/database',
                'crm-thanaplus-server/src/pricing',
                'crm-thanaplus-client/app/customers',
              ],
              children: [
                {
                  name: 'customer-visibility.ts',
                  note: {
                    th: 'ใครเห็นลูกค้ารายไหนได้บ้าง รวมไว้ที่เดียว',
                    en: 'Who can see which customer, in one place',
                  },
                  logo: 'drizzle',
                  why: {
                    th: 'หน้ารายชื่อ รายละเอียด และการโอนใช้เงื่อนไขเดียวกันจากที่นี่ ถ้าเขียนแยกทีละหน้า ลืมใส่หน้าเดียวข้อมูลก็ข้ามทีม',
                    en: 'The list, profile and transfer pages all use this one filter. Written page by page, one missed spot would show data across teams.',
                  },
                  worksWith: ['crm-thanaplus-server/src/common'],
                },
                {
                  name: 'recall.ts',
                  note: {
                    th: 'คิดวันครบกำหนดตามเวลาไทย ไม่ให้วันเลื่อน',
                    en: 'Due dates in Thai time, so days never drift',
                  },
                  logo: 'typescript',
                  why: {
                    th: 'คิดจากวันที่ในไทย ไม่ใช่นาฬิกาของเครื่อง ไม่งั้นช่วงเที่ยงคืนถึงเจ็ดโมงเช้า วันครบกำหนดจะคลาดไปหนึ่งวัน',
                    en: 'Uses the date in Thailand, not the machine clock. Otherwise due dates would be a day off between midnight and 7 am.',
                  },
                  worksWith: ['crm-thanaplus-server/src/notebook', 'crm-thanaplus-server/src/pricing'],
                },
              ],
            },
            {
              name: 'notebook/',
              note: {
                th: 'ลีด นัดหมาย งานดูแลลูกค้า และคิวกลาง',
                en: 'Leads, visits, customer care and the queue',
              },
              logo: 'nestjs',
              why: {
                th: 'ลีดยังไม่ใช่ลูกค้า เลยเก็บแยกไว้ก่อน ตอนแปลงจะสร้างลูกค้าใน transaction เดียว พลาดกลางทางก็ไม่มีข้อมูลค้างครึ่งเดียว',
                en: 'A lead is not a customer yet, so it is kept apart. Converting one creates the customer in a single transaction, so nothing is left half done.',
              },
              worksWith: [
                'crm-thanaplus-server/src/customers',
                'crm-thanaplus-server/src/common',
                'crm-thanaplus-client/lib/notebook',
              ],
              children: [
                {
                  name: 'notebook-kpi/',
                  note: {
                    th: 'สรุปงานรายคนและรายทีม แยกจากงานหลัก',
                    en: 'Per-person and team numbers, kept separate',
                  },
                  why: {
                    th: 'นับจากประวัติว่าใครทำอะไรไปแล้ว ส่วนตารางลีดนับสถานะตอนนี้ ถ้าปนกัน ตัวเลขจะตอบคนละคำถาม',
                    en: 'Counts what people did, from history. The lead table shows status now. Mixed together, the numbers answer different questions.',
                  },
                  worksWith: ['crm-thanaplus-server/src/database', 'crm-thanaplus-server/src/common'],
                },
              ],
            },
            {
              name: 'pricing/',
              note: {
                th: 'คำขอราคา 7 สถานะ ตั้งแต่รอส่งจนได้ราคา',
                en: 'Price requests, 7 statuses from unsent to priced',
              },
              logo: 'nestjs',
              why: {
                th: 'เซลส์กับฝ่ายผลิตส่งงานกลับไปกลับมา กฎว่าใครเปลี่ยนสถานะไหนได้เลยอยู่ที่เดียว กันใบค้างแบบไม่มีเจ้าของ',
                en: 'Sales and production pass requests back and forth, so one place decides who may move each status.',
              },
              worksWith: [
                'crm-thanaplus-server/src/customers',
                'crm-thanaplus-server/src/realtime',
                'crm-thanaplus-server/src/database',
              ],
              children: [
                {
                  name: 'pricing-ai/',
                  note: {
                    th: 'AI ช่วยแนะนำราคาจากงานเก่าที่คล้ายกัน',
                    en: 'AI price suggestion from similar past jobs',
                  },
                  why: {
                    th: 'แยกออกมาเพราะเป็นแค่คำแนะนำ คนเคาะราคาเองเสมอ และเลือกส่งให้ AI ทีละช่อง ไม่ส่งช่องชื่อหรือเบอร์ลูกค้า',
                    en: 'Kept apart because it only suggests; a person always sets the price. Fields are picked one by one, and customer name and phone are left out.',
                  },
                  worksWith: ['crm-thanaplus-server/src/database'],
                },
              ],
            },
            {
              name: 'realtime/',
              note: {
                th: 'WebSocket server ส่งแจ้งเตือนถึงคนที่เกี่ยวข้อง',
                en: 'WebSocket server that alerts the right people',
              },
              logo: 'typescript',
              why: {
                th: 'ส่งแจ้งเตือนไม่สำเร็จ ต้องไม่ทำให้การบันทึกราคาพังไปด้วย เลยแยกออกมาและรับมือกับ error เอง',
                en: 'A failed alert must never break saving a price, so it sits apart and handles its own errors.',
              },
              worksWith: [
                'crm-thanaplus-client/lib/realtime',
                'crm-thanaplus-server/src/auth',
                'crm-thanaplus-server/src/pricing',
              ],
            },
            {
              name: 'database/',
              note: {
                th: 'schema ของ Drizzle 37 ตาราง แยกไฟล์ตามเรื่อง',
                en: 'Drizzle schema, 37 tables split by topic',
              },
              logo: 'drizzle',
              why: {
                th: 'ตารางหลักใช้ร่วมกับระบบ Laravel ของบริษัท ที่นี่เลยบอกแค่หน้าตาตารางให้ตรง ไม่ได้เป็นคนแก้โครงสร้างเอง',
                en: "The main tables are shared with the company's Laravel system, so this describes them and does not change them.",
              },
              worksWith: [
                'crm-thanaplus-server/src/customers',
                'crm-thanaplus-server/src/notebook',
                'crm-thanaplus-server/src/pricing',
              ],
            },
          ],
        },
        {
          name: 'bruno/',
          note: { th: 'ชุดยิงเทสต์ API แยกโฟลเดอร์ตามโมดูล', en: 'API checks, one folder per module' },
          why: {
            th: 'ยิง API ตรงโดยไม่ผ่านหน้าเว็บ พังเมื่อไรรู้เลยว่าอยู่ฝั่ง server และใช้เป็นตัวอย่างการเรียกแต่ละเส้นได้ด้วย',
            en: 'Calls the API without the web app, so a failure points to the server. It also shows how each endpoint is called.',
          },
          worksWith: ['crm-thanaplus-server/src'],
        },
        {
          name: 'AUDIT.md',
          note: { th: 'ผลวัดความเร็วและ RAM จากการรันจริง', en: 'Measured speed and memory from a real run' },
          logo: 'markdown',
          why: {
            th: 'วัดก่อนแล้วค่อยแก้ แต่ละข้อบอกความด่วนและไฟล์ต้นเหตุ เลยรู้ว่าจุดไหนช้าจริง ไม่ต้องเดา',
            en: 'Measured first, then fixed. Each finding names its priority and the file behind it, so nothing is guesswork.',
          },
          worksWith: ['crm-thanaplus-server/src', 'crm-thanaplus-server/src/database'],
        },
        {
          name: 'Dockerfile',
          note: { th: 'วิธีประกอบ API เป็น image พร้อมรัน', en: 'How the API is packed into a runnable image' },
          logo: 'docker',
          why: {
            th: 'ตัว WebSocket ไม่มีไฟล์สำหรับ Alpine เลยใช้ Debian แทน ไม่งั้นติดตั้งผ่านแต่ API เปิดไม่ขึ้น',
            en: 'The WebSocket library has no Alpine build, so Debian is used. On Alpine it installs but the API will not start.',
          },
          worksWith: ['crm-thanaplus-server/src/realtime'],
        },
      ],
    },
  ],
};
