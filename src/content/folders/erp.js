export default {
  root: 'TNP-FormHelpers',
  summary: {
    th: 'หน้าจอกับ API แยกกัน แต่แบ่งโมดูลตามงานในโรงงาน',
    en: 'Screens and API are split, both grouped by factory job',
  },
  reasons: [
    {
      title: {
        th: 'หน้าจอ ข้อมูล และ API ใช้ชื่อโมดูลเดียวกัน',
        en: 'Screens, data and API share the same module names',
      },
      why: {
        th: 'งานบัญชีอยู่ในโฟลเดอร์ชื่อ Accounting ทั้งสามชั้น คนมาแก้ต่อเลยไล่จากหน้าจอไปถึงกฎคิดเงินได้ ไม่ต้องเดาชื่อไฟล์',
        en: 'Accounting work sits in a folder named Accounting on all three layers, so a newcomer can follow a screen down to its money rules without guessing.',
      },
      price: {
        th: 'โมดูลรุ่นแรกอย่าง MonitorProduction ยังเรียก API แบบเก่าอยู่',
        en: 'Early modules such as MonitorProduction still call the API the old way.',
      },
    },
    {
      title: { th: 'เลขเอกสารบัญชีออกจากจุดเดียว', en: 'Accounting document numbers come from one place' },
      why: {
        th: 'ตัวนับแยกตามบริษัท ชนิดเอกสาร และเดือน พร้อมล็อกไว้ตอนออกเลข สองคนกดพร้อมกันก็ไม่ได้เลขซ้ำ',
        en: 'Counters are kept per company, document type and month, and locked while a number is issued. Two people clicking together never share one.',
      },
      price: {
        th: 'คนที่กดพร้อมกันต้องต่อคิวกันช่วงสั้น ๆ ตอนออกเลข',
        en: 'People who click at the same moment queue briefly for their number.',
      },
    },
    {
      title: {
        th: 'build บน CI เครื่องจริงแค่ดึงของที่เสร็จแล้ว',
        en: 'CI builds; the live server only pulls the result',
      },
      why: {
        th: 'build กิน RAM เยอะ และเครื่องจริงมีเว็บอื่นอยู่ด้วยหลายตัว ถ้า build บนนั้นเว็บอื่นจะช้าตาม เลยย้ายงานหนักไปทำบน CI',
        en: 'Builds need a lot of RAM and the live server also hosts other sites. Building there would slow them all, so the heavy work runs on CI.',
      },
      price: {
        th: 'ถ้า GitHub ล่ม ต้องกลับไป build บนเครื่องเอง ซึ่งช้ากว่ามาก',
        en: 'If GitHub is down, the fallback is a much slower build on the server.',
      },
    },
  ],
  tree: [
    {
      name: 'tnp-frontend/',
      note: { th: 'หน้าเว็บที่พนักงานใช้ React + Vite', en: 'The staff web app, React + Vite' },
      logo: 'react',
      why: {
        th: 'build เสร็จเหลือแค่ไฟล์นิ่งให้ nginx ส่งออกไป ไม่ต้องเปิด Node ทิ้งไว้ และไม่ต่อฐานข้อมูลเอง ทุกอย่างขอผ่าน API',
        en: 'The build leaves only static files for nginx, so no Node process stays running. It never touches the database; everything goes through the API.',
      },
      worksWith: ['tnp-backend', 'tnp-backend/routes', 'docker-compose.yml'],
      children: [
        {
          name: 'src/',
          note: { th: 'โค้ดหน้าเว็บทั้งหมด', en: 'All frontend code' },
          logo: 'react',
          worksWith: ['tnp-backend/routes'],
          children: [
            {
              name: 'pages/',
              note: { th: 'หน้าจอ แยกโฟลเดอร์ตามโมดูลงาน', en: 'Screens, one folder per business module' },
              logo: 'react',
              why: {
                th: 'ชื่อโฟลเดอร์ตรงกับงานที่คนในบริษัทเรียก มีคนแจ้งว่าหน้าไหนเพี้ยน ก็เปิดโฟลเดอร์ชื่อนั้นได้เลย',
                en: 'Folders carry the names staff use for the work, so a report about one page leads straight to its folder.',
              },
              worksWith: ['tnp-frontend/src/features', 'tnp-frontend/src/App.jsx'],
              children: [
                {
                  name: 'Worksheet/',
                  note: { th: 'บอร์ดใบงานและฟอร์มสเปก 9 ส่วน', en: 'Worksheet board and the 9-section form' },
                  logo: 'mui',
                  why: {
                    th: 'สเปกกรอกครั้งเดียวที่นี่ แล้วฝ่ายผลิตได้ PDF จากข้อมูลชุดเดียวกัน ถ้าพิมพ์ใบสั่งงานแยก ไซส์กับจำนวนจะเริ่มไม่ตรงกัน',
                    en: 'Specs are typed once here and the production PDF uses the same data. Typing a separate order sheet is how sizes and counts drift apart.',
                  },
                  worksWith: [
                    'tnp-backend/app/Services/WorksheetPDF',
                    'tnp-backend/app/Services/MaxSupplyService.php',
                  ],
                },
                {
                  name: 'Accounting/',
                  note: { th: 'ใบเสนอราคา ใบแจ้งหนี้ ใบส่งของ', en: 'Quotations, invoices, delivery notes' },
                  logo: 'mui',
                  why: {
                    th: 'ไฟล์หน้าแค่ประกอบชิ้นส่วน งานคิดแยกไปอยู่ใน hook และมี INDEX.txt บอกว่าจะแก้เรื่องไหนต้องเริ่มอ่านไฟล์ไหน',
                    en: 'Page files only assemble parts and the thinking lives in hooks. An INDEX.txt says which file to read first for each kind of change.',
                  },
                  worksWith: ['tnp-frontend/src/features', 'tnp-backend/app/Services/Accounting'],
                },
                {
                  name: 'MaxSupply/',
                  note: { th: 'ปฏิทิน บอร์ด และกำลังผลิต', en: 'Calendar, board and capacity views' },
                  logo: 'mui',
                  worksWith: ['tnp-backend/app/Services/MaxSupplyService.php'],
                },
                {
                  name: 'MonitorProduction/',
                  note: { th: 'ติดตามงานตัด เย็บ สกรีน ปัก', en: 'Tracks cutting, sewing, printing, embroidery' },
                  logo: 'react',
                  worksWith: ['tnp-frontend/src/features'],
                },
                {
                  name: 'AllocationHub/',
                  note: { th: 'แจกลูกค้าจาก Telesales ให้เซลส์', en: 'Hands Telesales leads out to sales staff' },
                  logo: 'mui',
                  why: {
                    th: 'เปิดได้เฉพาะหัวหน้า เลยแยกจากหน้ารายชื่อลูกค้าที่เซลส์ทุกคนใช้ ไม่ต้องคอยซ่อนปุ่มแจกงานในหน้าเดียวกัน',
                    en: 'Only team heads and managers can open it, so it sits apart from the customer list all sales staff use instead of hiding buttons there.',
                  },
                  worksWith: ['tnp-frontend/src/features'],
                },
              ],
            },
            {
              name: 'features/',
              note: { th: 'ตัวเรียก API และข้อมูลกลาง แยกตามโมดูล', en: 'API calls and shared state, per module' },
              logo: 'redux',
              why: {
                th: 'ข้อมูลจาก API อยู่ใน RTK Query หน้าไหนขอชุดเดิมก็ใช้ของที่โหลดไว้แล้ว slice ของบัญชีเก็บแค่ตัวกรองกับหน้าต่างที่เปิด',
                en: 'API data sits in RTK Query, so a page asking for the same data reuses what is loaded. The accounting slice keeps only filters and open windows.',
              },
              worksWith: ['tnp-frontend/src/pages', 'tnp-backend/routes'],
            },
            {
              name: 'hooks/',
              note: { th: 'hook กลางที่หลายหน้าใช้', en: 'Hooks shared across pages' },
              logo: 'react',
              worksWith: ['tnp-frontend/src/pages'],
              children: [
                {
                  name: 'useSocketNotification.js',
                  note: {
                    th: 'รับแจ้งเตือนผ่าน Socket.io ไม่ต้องถามซ้ำ',
                    en: 'Socket.io notifications without polling',
                  },
                  logo: 'socketdotio',
                  why: {
                    th: 'เปิดสายค้างไว้ มีเรื่องใหม่ก็เด้งทันที ก่อนต่อสายทุกครั้งต้องขอ token ใหม่จาก API เพื่อยืนยันว่าเป็นใคร',
                    en: 'One open line delivers news at once. Every connection first gets a fresh token from the API to prove who is connecting.',
                  },
                  worksWith: ['tnp-backend/app/Http'],
                },
              ],
            },
            {
              name: 'App.jsx',
              note: { th: 'รวมทุก route โหลดแต่ละหน้าตอนเปิด', en: 'Every route, each page loaded when opened' },
              logo: 'react',
              why: {
                th: 'แต่ละหน้าโหลดเมื่อเปิดเท่านั้น ฝ่ายผลิตที่ดูแค่หน้าติดตามงาน ไม่ต้องรอโหลดโค้ดบัญชีมาด้วย',
                en: 'A page loads only when opened, so production staff who watch one board do not wait for the accounting code.',
              },
              worksWith: ['tnp-frontend/src/pages'],
            },
          ],
        },
      ],
    },
    {
      name: 'tnp-backend/',
      note: { th: 'API หลัก Laravel 10', en: 'The main API, Laravel 10' },
      logo: 'laravel',
      why: {
        th: 'โครงตารางกับการบันทึกข้อมูลอยู่ฝั่งนี้ทั้งหมด หน้าเว็บเลยไม่ต้องรู้ว่าข้อมูลเก็บตารางไหน ถ้าต้องปรับตารางก็แก้ฝั่งนี้พอ',
        en: 'Tables and saving data are handled here, so the web app need not know where anything is stored. Table changes stay on this side.',
      },
      worksWith: ['tnp-frontend/src/features', 'docker-compose.yml'],
      children: [
        {
          name: 'routes/',
          note: { th: 'ทางเข้า API ทั้งหมด แบ่งหัวข้อตามโมดูล', en: 'Every API entry point, grouped by module' },
          logo: 'laravel',
          why: {
            th: 'บาง URL ต้องประกาศก่อนตัวที่รับ id ไม่งั้นจะถูกแย่งไป หมวดบัญชีเลยมีเทสต์คอยเช็กลำดับให้',
            en: 'Some URLs must be declared before the ones that take an id or they get swallowed. Tests check that order for accounting.',
          },
          worksWith: ['tnp-backend/app/Http', 'tnp-backend/tests'],
        },
        {
          name: 'app/',
          note: { th: 'โค้ดฝั่งธุรกิจ', en: 'Business code' },
          logo: 'php',
          worksWith: ['tnp-backend/routes', 'tnp-backend/database'],
          children: [
            {
              name: 'Http/',
              note: { th: 'controller, request และ middleware', en: 'Controllers, requests and middleware' },
              logo: 'laravel',
              why: {
                th: 'ฝั่งบัญชี controller แทบไม่มีกฎเอง รับคำขอแล้วส่งต่อให้ Services ถ้าฝังกฎไว้ตรงนี้ งานในคิวจะเรียกใช้ด้วยไม่ได้',
                en: 'Accounting controllers hold almost no rules and pass each request to Services. Rules buried here could not be reused by queued jobs.',
              },
              worksWith: ['tnp-backend/app/Services', 'tnp-backend/routes'],
            },
            {
              name: 'Services/',
              note: { th: 'กฎธุรกิจ แยกออกจาก controller', en: 'Business rules kept out of controllers' },
              logo: 'php',
              why: {
                th: 'PDF ที่กดจากหน้าเว็บกับที่สร้างจากคิวใช้ service ตัวเดียวกันจากที่นี่ เอกสารเลยออกมาเหมือนกันไม่ว่ามาทางไหน',
                en: 'A PDF opened from the web and one made by a queued job use the same service here, so the document looks the same either way.',
              },
              worksWith: ['tnp-backend/app/Http', 'tnp-backend/app/Jobs'],
              children: [
                {
                  name: 'Accounting/',
                  note: {
                    th: 'คำนวณ เปลี่ยนสถานะ และออก PDF เอกสาร',
                    en: 'Totals, status changes and document PDFs',
                  },
                  logo: 'php',
                  why: {
                    th: 'แต่ละเอกสารแยกไฟล์คำนวณ สร้าง และเปลี่ยนสถานะ แก้วิธีคิด VAT แล้วไม่ต้องไปยุ่งกับโค้ดอนุมัติเอกสาร',
                    en: 'Each document splits into calculate, create and change status. Fixing VAT never means touching the approval code.',
                  },
                  worksWith: [
                    'tnp-frontend/src/pages/Accounting',
                    'tnp-backend/app/Services/Support',
                    'tnp-backend/app/Jobs',
                  ],
                },
                {
                  name: 'Support/',
                  note: {
                    th: 'ออกเลขเอกสาร แยกตามบริษัทและเดือน',
                    en: 'Issues document numbers per company and month',
                  },
                  logo: 'php',
                  why: {
                    th: 'เอกสารบัญชีทุกชนิดมาขอเลขที่นี่ ถ้าให้แต่ละเอกสารนับเอง คนกดพร้อมกันจะได้เลขใบแจ้งหนี้ซ้ำกัน',
                    en: 'Every accounting document asks here for its number. If each counted alone, two people clicking together could get the same invoice number.',
                  },
                  worksWith: ['tnp-backend/app/Services/Accounting', 'tnp-backend/database'],
                },
                {
                  name: 'WorksheetPDF/',
                  note: {
                    th: 'วาง layout ใบงานและใบสั่งงานด้วย FPDF',
                    en: 'FPDF layouts for the job and order sheets',
                  },
                  logo: 'php',
                  worksWith: ['tnp-frontend/src/pages/Worksheet'],
                },
                {
                  name: 'MaxSupplyService.php',
                  note: {
                    th: 'สร้างงานผลิตจากใบงานใน transaction เดียว',
                    en: 'Turns a worksheet into a production job',
                  },
                  logo: 'php',
                  why: {
                    th: 'ดึงชื่องาน ไซส์ และจุดพิมพ์จากใบงานมาให้เลย ถ้าวางแผนผลิตต้องพิมพ์ใหม่เอง แผนกับใบงานจะไม่ตรงกัน',
                    en: 'Job name, sizes and print points come from the worksheet. Retyping them would let the plan and the worksheet disagree.',
                  },
                  worksWith: ['tnp-frontend/src/pages/MaxSupply', 'tnp-frontend/src/pages/Worksheet'],
                },
              ],
            },
            {
              name: 'Jobs/',
              note: {
                th: 'งานที่ส่งเข้าคิวได้ เช่น สร้าง PDF ล่วงหน้า',
                en: 'Jobs that can be queued, such as making PDFs ahead',
              },
              logo: 'laravel',
              why: {
                th: 'สร้าง PDF ของเอกสารที่อนุมัติแล้วเก็บไว้ก่อนได้ คนเปิดเลยไม่ต้องรอวาดใหม่ ถ้าพลาดก็ลองใหม่ให้เองสูงสุด 3 ครั้ง',
                en: 'PDFs of approved documents can be made ahead, so nobody waits while one is drawn. A failed job is tried up to 3 times.',
              },
              worksWith: ['tnp-backend/app/Services/Accounting'],
            },
          ],
        },
        {
          name: 'database/',
          note: { th: 'ตารางทั้งหมด และ migration ที่แก้ทีละขั้น', en: 'All tables, with step-by-step migrations' },
          logo: 'mariadb',
          why: {
            th: 'ทุกครั้งที่ deploy จะรัน migration ให้เอง ตารางบนเครื่องจริงเลยตามโค้ดเสมอ ไม่ต้องมีใครเข้าไปแก้มือ',
            en: 'Every deploy runs the migrations, so live tables follow the code and nobody edits them by hand.',
          },
          worksWith: ['scripts', 'server'],
        },
        {
          name: 'docs/',
          note: {
            th: 'เส้นทางเอกสาร จากขอราคาถึงใบส่งของ',
            en: 'The document path, from price request to delivery',
          },
          logo: 'markdown',
          worksWith: ['tnp-backend/app/Services/Accounting'],
        },
        {
          name: 'tests/',
          note: {
            th: 'PHPUnit เน้นบัญชี แผนผลิต และสมุดโน้ต',
            en: 'PHPUnit for accounting, planning and notebook',
          },
          logo: 'php',
          why: {
            th: 'เน้นส่วนที่ผิดแล้วเสียหายจริง เช่น สถานะมัดจำ รายการในเอกสาร และการสร้างแผนผลิต',
            en: 'Covers what hurts when wrong: deposit status, document line items and creating production plans.',
          },
          worksWith: ['tnp-backend/app/Services', 'tnp-backend/routes'],
        },
      ],
    },
    {
      name: 'server/',
      note: { th: 'โครง NestJS ตัวใหม่ ตอนนี้มีสคีมาเป็นหลัก', en: 'New NestJS base, mostly schema so far' },
      logo: 'nestjs',
      why: {
        th: 'สคีมาสร้างจากตารางจริงด้วยสคริปต์ ไม่ได้พิมพ์ตามเอง และแยกจาก Laravel ของใหม่เลยไม่กระทบคนที่ใช้งานอยู่',
        en: 'A script generates the schema from the real tables. It sits apart from Laravel, so new work does not affect people using the system.',
      },
      worksWith: ['tnp-backend/database'],
    },
    {
      name: 'docs/',
      note: { th: 'แผนงานก่อนลงมือ พร้อมเหตุผลที่เลือก', en: 'Plans written before coding, with the reasons' },
      logo: 'markdown',
      why: {
        th: 'จดสิ่งที่ตรวจเจอ ทางที่เลือก และวิธีเช็กงานไว้ก่อนเขียนโค้ด คนหรือ AI ที่มาทำต่อไม่ต้องไล่ถามใหม่ตั้งแต่ต้น',
        en: 'Findings, choices and checks are written down before the code, so the next person or AI does not start from zero.',
      },
      worksWith: ['tnp-frontend/src/pages'],
    },
    {
      name: '.github',
      note: { th: 'build image แล้ว deploy เมื่อเข้า main', en: 'Builds images and deploys on main' },
      logo: 'githubactions',
      why: {
        th: 'ก่อน build จะเช็กว่าค่าตั้งของหน้าเว็บครบ ถ้าขาดไปตัวเดียว build จะผ่านเขียว แต่ได้เว็บที่เรียก API ไม่ได้',
        en: 'It checks every web setting before building. With one missing, the build still passes but the site cannot reach the API.',
      },
      worksWith: ['scripts', 'docker-compose.yml', 'tnp-frontend'],
    },
    {
      name: 'scripts/',
      note: { th: 'deploy.sh สลับเวอร์ชันและย้อนกลับได้', en: 'deploy.sh switches versions and rolls back' },
      logo: 'docker',
      why: {
        th: 'ดึง image ใหม่ให้ครบก่อนค่อยสลับ ถ้าดึงไม่ผ่าน ตัวเก่ายังเปิดใช้ต่อ อยากย้อนก็สั่งด้วยเลข commit เก่า',
        en: 'New images must arrive before the switch, so a failed pull leaves the old version running. Rolling back takes an older commit id.',
      },
      worksWith: ['.github', 'docker-compose.yml', 'tnp-backend/database'],
    },
    {
      name: 'docker-compose.yml',
      note: { th: 'รัน frontend กับ backend แยก container', en: 'Runs frontend and backend as two containers' },
      logo: 'docker',
      why: {
        th: 'ไฟล์ที่อัปโหลดกับ log เก็บไว้นอก container เปลี่ยนเวอร์ชันกี่รอบ รูปและเอกสารที่คนอัปไว้ก็ไม่หาย',
        en: 'Uploads and logs are kept outside the containers, so changing versions never loses the files people sent in.',
      },
      worksWith: ['tnp-frontend', 'tnp-backend', 'scripts'],
    },
  ],
};
