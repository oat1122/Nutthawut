export default {
  root: 'RankPilot',
  summary: {
    th: 'แยก API กับ worker งานนานไปรอในคิว หน้าเว็บไม่ค้าง',
    en: 'API and worker are split, so long jobs queue and the page never hangs',
  },
  reasons: [
    {
      title: { th: 'แยก API กับ worker ให้คุยกันผ่านคิว', en: 'API and worker are split and talk through queues' },
      why: {
        th: 'crawl ทั้งเว็บกับตรวจด้วย AI ใช้เวลานาน ถ้าทำใน API คนกดต้องนั่งรอหน้าจอค้างจนจบ',
        en: 'Crawling a site and AI checks take long. Done inside the API, the user would wait on a frozen page',
      },
      price: {
        th: 'ต้องเปิดสองโปรแกรมกับ Redis และทำหน้าจอบอกสถานะงานเพิ่ม',
        en: 'It needs two programs plus Redis, and extra screens to show job status',
      },
    },
    {
      title: {
        th: 'ให้คะแนนด้วยสูตร แล้วค่อยให้ AI ช่วยแก้',
        en: 'Score by formula first, then let AI suggest fixes',
      },
      why: {
        th: 'หน้าเดิมต้องได้คะแนนเท่าเดิมทุกครั้งถึงจะเทียบก่อนกับหลังแก้ได้ AI จึงมีหน้าที่อธิบายและร่างวิธีแก้',
        en: 'The same page must always score the same to compare before and after, so AI only explains and drafts fixes',
      },
      price: {
        th: 'อยากเพิ่มเกณฑ์คะแนน ต้องเขียนสูตรและเทสต์เองทุกข้อ',
        en: 'Each new scoring rule has to be written and tested by hand',
      },
    },
    {
      title: { th: 'หน้าเว็บสร้างชนิดข้อมูลจากสัญญา API', en: 'Web data types are made from the API contract' },
      why: {
        th: 'server เปลี่ยนรูปข้อมูลเมื่อไร พอสร้างชนิดใหม่ก็เห็นจุดที่ต้องแก้ก่อนขึ้นจริง ไม่ต้องรอหน้าจอพัง',
        en: 'When the server changes its data, new types show what to fix before release, not after a screen breaks',
      },
      price: {
        th: 'ต้องเปิด server แล้วสั่งสร้างเอง ถ้าลืม สองฝั่งก็ไม่ตรงกัน',
        en: 'The server must be running and the step is manual. If forgotten, the two sides drift',
      },
    },
  ],
  tree: [
    {
      name: 'RankPilot-server/',
      note: { th: 'API และ worker ใช้โค้ดชุดเดียวกัน', en: 'API and worker from the same code' },
      logo: 'nestjs',
      why: {
        th: 'โค้ดชุดเดียวเปิดเป็นสองโปรแกรม สูตรคะแนนกับตารางข้อมูลจึงมีชุดเดียว ไม่ต้องคัดลอกไปอีก repo',
        en: 'One code base runs as two programs, so the scoring and tables exist once and are not copied to another repo',
      },
      worksWith: ['RankPilot-client'],
      children: [
        {
          name: 'src/',
          note: { th: 'โค้ดฝั่ง server แยกตามขั้นของงาน', en: 'Server code split by step of the work' },
          logo: 'typescript',
          why: {
            th: 'โฟลเดอร์เรียงตามเส้นทางงาน เก็บหน้าเว็บ เติมข้อมูล ให้คะแนน แล้วค่อยให้ AI ช่วย ขั้นไหนพังก็รู้ว่าเปิดที่ไหน',
            en: 'Folders follow the work: collect pages, add data, score, then AI. If a step fails it is clear where to look',
          },
          children: [
            {
              name: 'worker/',
              note: { th: 'หยิบงานจากคิวทั้ง 5 มาทำทีละชิ้น', en: 'Takes jobs from the five queues and runs them' },
              why: {
                th: 'มีแค่ที่นี่ที่หยิบงานจากคิวมาทำ API ทำได้แค่ฝากงาน ถ้า worker หยุด หน้าเว็บก็ยังเปิดดูได้',
                en: 'Only this folder runs queued jobs, the API just leaves them. If the worker stops, the web pages still open',
              },
              worksWith: [
                'RankPilot-server/src/crawler',
                'RankPilot-server/src/ahrefs',
                'RankPilot-server/src/analysis',
                'RankPilot-server/src/ai',
                'RankPilot-server/src/report',
                'RankPilot-server/src/worker.ts',
              ],
            },
            {
              name: 'crawler/',
              note: { th: 'ไล่เก็บหน้าเว็บและ sitemap', en: 'Collects pages and sitemaps' },
              why: {
                th: 'เป็นส่วนเดียวที่ไล่เปิดหน้าเว็บจริง การกันลิงก์อันตรายและเว็บที่ตอบช้าจึงคุมได้ที่จุดเดียว',
                en: 'Only this part opens the real pages, so unsafe links and slow sites are handled in one place',
              },
              worksWith: ['RankPilot-server/src/common', 'RankPilot-server/src/worker'],
            },
            {
              name: 'ahrefs/',
              note: { th: 'ดึงข้อมูล Ahrefs และคุมโควตา', en: 'Gets Ahrefs data and keeps to the quota' },
              logo: 'redis',
              why: {
                th: 'ทุกครั้งที่ดึงข้อมูลเสียโควตา จึงจองโควตาใน Redis ก่อน งานหลายชิ้นที่รันพร้อมกันจะได้ไม่ใช้เกิน',
                en: 'Each pull uses quota, so it is booked in Redis first and jobs running together cannot go over',
              },
              worksWith: [
                'RankPilot-server/src/worker',
                'RankPilot-server/src/report',
                'RankPilot-server/src/db',
              ],
            },
            {
              name: 'analysis/',
              note: { th: 'ให้คะแนนหน้าเว็บและหาจุดที่ต้องแก้', en: 'Scores pages and finds what to fix' },
              why: {
                th: 'แยกจาก AI เพราะคะแนนต้องอธิบายได้ว่าหักจากอะไร และต้องได้เท่าเดิมทุกครั้งที่คิดซ้ำ',
                en: 'Kept apart from AI because a score must show what lowered it and come out the same every time',
              },
              worksWith: ['RankPilot-server/src/worker', 'RankPilot-server/src/db'],
              children: [
                {
                  name: 'scoring.ts',
                  note: { th: 'สูตรคะแนน และเหตุผลที่หักแต่ละข้อ', en: 'The score formula and why points are lost' },
                  logo: 'typescript',
                  why: {
                    th: 'มีแต่การคำนวณ ไม่แตะฐานข้อมูลหรือเครือข่าย จึงทดสอบเกณฑ์แต่ละข้อได้โดยไม่ต้องเปิดทั้งระบบ',
                    en: 'It is pure calculation with no database or network, so each rule can be tested without starting the whole system',
                  },
                  worksWith: ['RankPilot-server/src/ai', 'RankPilot-client/src/features/project-dashboard'],
                },
              ],
            },
            {
              name: 'ai/',
              note: { th: 'งานที่ใช้ AI ทั้งหมด', en: 'Everything that uses AI' },
              logo: 'langgraph',
              why: {
                th: 'AI ช้าและมีค่าใช้จ่ายต่อครั้ง แยกไว้ที่เดียวจะได้เลือกโมเดลและนับการใช้งานได้ครบ',
                en: 'AI is slow and costs money per call. In one place, model choice and usage can all be tracked',
              },
              worksWith: [
                'RankPilot-server/src/worker',
                'RankPilot-server/src/report',
                'RankPilot-client/src/features/ai-settings',
              ],
              children: [
                {
                  name: 'page-audit/',
                  note: { th: 'ลำดับขั้นที่ AI ใช้ตรวจหนึ่งหน้า', en: 'The steps AI takes to check one page' },
                  why: {
                    th: 'ร่างแล้วต้องผ่านขั้นตรวจงานตัวเอง ถ้าไม่ผ่านร่างใหม่ได้ไม่เกิน 2 รอบ กันวนไม่จบ แล้วหยุดรอคนอนุมัติ',
                    en: 'Each draft is checked, with two tries at most so it cannot loop forever, then it waits for a person',
                  },
                  worksWith: [
                    'RankPilot-server/src/ai/checkpoint',
                    'RankPilot-server/src/ai/llm',
                    'RankPilot-client/src/features/project-dashboard',
                  ],
                },
                {
                  name: 'checkpoint/',
                  note: { th: 'จำว่า AI ทำค้างไว้ถึงขั้นไหน', en: 'Remembers which step the AI had reached' },
                  logo: 'mariadb',
                  why: {
                    th: 'คนอาจมาอนุมัติวันหลัง จึงเก็บลงฐานข้อมูล ถ้าเก็บในหน่วยความจำ ปิดเปิด worker แล้วต้องเริ่มใหม่',
                    en: 'Approval may come days later, so progress goes to the database. In memory, a restart would lose it',
                  },
                  worksWith: ['RankPilot-server/src/ai/page-audit', 'RankPilot-server/src/db'],
                },
                {
                  name: 'llm/',
                  note: { th: 'เลือกโมเดลตามความยากของงาน', en: 'Picks a model to suit the task' },
                  why: {
                    th: 'งานคิดหนักใช้โมเดลเก่ง งานเบาใช้ตัวที่ถูกกว่า เปลี่ยนได้จากหน้าตั้งค่า ไม่ต้องแก้โค้ด',
                    en: 'Hard thinking gets a strong model and light work a cheaper one. It changes in settings, not in code',
                  },
                  worksWith: [
                    'RankPilot-server/src/ai/page-audit',
                    'RankPilot-client/src/features/ai-settings',
                  ],
                },
              ],
            },
            {
              name: 'report/',
              note: { th: 'รวมทุกอย่างเป็นรายงานทั้งเว็บ', en: 'Brings it all into one site report' },
              why: {
                th: 'ต้องใช้ทั้งข้อมูล Ahrefs และ AI จึงอยู่ตรงกลาง สองส่วนนั้นไม่ต้องรู้จักกันเอง',
                en: 'It needs both Ahrefs data and AI, so it sits between them and those two need not know each other',
              },
              worksWith: [
                'RankPilot-server/src/ahrefs',
                'RankPilot-server/src/ai',
                'RankPilot-server/src/worker',
              ],
            },
            {
              name: 'projects/',
              note: {
                th: 'เว็บที่ดูแล และการเช็กว่าใครเป็นเจ้าของ',
                en: 'The sites, and the check on who owns them',
              },
              why: {
                th: 'เขียนตัวเช็กเจ้าของไว้ที่เดียวแล้วทุกเรื่องเรียกใช้ ไม่มีหน้าไหนต้องเขียนเองจนพลาดเปิดข้อมูลของคนอื่น',
                en: "The owner check is written once and reused, so no part writes its own and shows another person's data by mistake",
              },
              worksWith: [
                'RankPilot-server/src/ai',
                'RankPilot-server/src/analysis',
                'RankPilot-server/src/report',
                'RankPilot-server/src/db',
              ],
            },
            {
              name: 'common/',
              note: {
                th: 'รูปแบบคำตอบและ error ที่ใช้ทั้งระบบ',
                en: 'Reply and error format for the whole system',
              },
              why: {
                th: 'ทุกคำตอบใช้รูปแบบเดียวกัน หน้าเว็บจึงอ่านผลและ error ด้วยโค้ดจุดเดียว',
                en: 'Every reply has the same shape, so the web reads results and errors with one piece of code',
              },
              worksWith: ['RankPilot-client/src/lib/api'],
            },
            {
              name: 'db/',
              note: { th: 'ตารางฐานข้อมูลและ migration', en: 'Database tables and migrations' },
              logo: 'drizzle',
              why: {
                th: 'ตารางทั้งหมดเขียนไว้ที่เดียว ไฟล์ migration สร้างจากตรงนี้ โค้ดกับฐานข้อมูลจริงจึงไม่เพี้ยนจากกัน',
                en: 'All tables are written in one place and migrations are made from it, so code and database stay in step',
              },
              worksWith: [
                'RankPilot-server/src/analysis',
                'RankPilot-server/src/ahrefs',
                'RankPilot-server/src/ai/checkpoint',
                'RankPilot-server/docker-compose.yml',
              ],
            },
            {
              name: 'main.ts',
              note: { th: 'จุดเริ่มของ API ที่หน้าเว็บเรียก', en: 'Start of the API the web calls' },
              logo: 'nestjs',
              worksWith: ['RankPilot-client/src/lib/api'],
            },
            {
              name: 'worker.ts',
              note: {
                th: 'จุดเริ่มของ worker ไม่เปิดให้เรียกจากเว็บ',
                en: 'Start of the worker, not reachable from the web',
              },
              logo: 'nestjs',
              why: {
                th: 'แยกจุดเริ่มจาก main.ts จึงเปิด ปิด หรืออัปเดต worker ได้โดย API ไม่ต้องหยุด',
                en: 'It has its own start apart from main.ts, so the worker can stop or update while the API keeps running',
              },
              worksWith: ['RankPilot-server/src/worker'],
            },
          ],
        },
        {
          name: 'docker-compose.yml',
          note: {
            th: 'เปิด MariaDB, Redis และที่เก็บไฟล์ในเครื่อง',
            en: 'Runs MariaDB, Redis and file storage locally',
          },
          logo: 'docker',
          why: {
            th: 'ล็อกรุ่น MariaDB ที่เก็บข้อมูลแบบ vector ได้ ถ้าเครื่องใครใช้รุ่นเก่ากว่านี้ ตารางส่วนนั้นจะสร้างไม่ขึ้น',
            en: 'It pins a MariaDB version that can store vectors. On an older one, those tables cannot be created',
          },
          worksWith: ['RankPilot-server/src/db', 'RankPilot-server/src/ahrefs'],
        },
        {
          name: 'CLAUDE.md',
          note: { th: 'กติกาของโปรเจกต์สำหรับ AI', en: 'Project rules for AI' },
          logo: 'claude',
          why: {
            th: 'ข้อสำคัญคือห้ามทำงานนานใน API ถ้า AI ไม่รู้กฎนี้ อาจเขียนงานหนักไว้ผิดที่',
            en: 'The key rule is no long work in the API. Without it, AI could put heavy work in the wrong place',
          },
          worksWith: ['RankPilot-server/src/worker'],
        },
      ],
    },
    {
      name: 'RankPilot-client/',
      note: { th: 'หน้าเว็บ Next.js', en: 'Next.js web app' },
      logo: 'nextdotjs',
      why: {
        th: 'แยกเป็นอีก repo รู้จัก server ผ่านสัญญา API เท่านั้น หน้าเว็บจึงแตะฐานข้อมูลหรือคิวเองไม่ได้',
        en: 'It is a separate repo that only knows the API contract, so it cannot touch the database or queues itself',
      },
      worksWith: ['RankPilot-server'],
      children: [
        {
          name: 'src/',
          note: { th: 'โค้ดหน้าเว็บทั้งหมด', en: 'All the web code' },
          logo: 'react',
          children: [
            {
              name: 'features/',
              note: { th: 'หน้าจอแยกตามเรื่อง', en: 'Screens grouped by topic' },
              why: {
                th: 'หน้าจอกับตัวดึงข้อมูลของเรื่องเดียวกันอยู่ด้วยกัน แก้หน้าอนุมัติงานแล้วไม่ต้องเปิดโฟลเดอร์ตั้งค่า',
                en: 'A screen and its data code sit together, so changing the approval page does not touch settings',
              },
              worksWith: ['RankPilot-client/src/app', 'RankPilot-client/src/lib/api'],
              children: [
                {
                  name: 'projects/',
                  note: { th: 'รายการเว็บ และปุ่มเริ่มวิเคราะห์', en: 'List of sites and the start button' },
                  why: {
                    th: 'ปุ่มเดียวสั่งงานต่อกันสามขั้น เก็บลำดับไว้ที่นี่ หน้าภาพรวมก็เรียกใช้ชุดเดียวกัน',
                    en: 'One button runs three steps in order. The order lives here and the overview page reuses it',
                  },
                  worksWith: [
                    'RankPilot-client/src/features/project-dashboard',
                    'RankPilot-server/src/crawler',
                  ],
                },
                {
                  name: 'project-dashboard/',
                  note: {
                    th: 'ภาพรวมเว็บ รายหน้า และปุ่มอนุมัติ',
                    en: 'Site overview, page view and approve buttons',
                  },
                  why: {
                    th: 'ร่างของ AI อยู่หน้าเดียวกับคะแนนและปัญหาของหน้านั้น คนอนุมัติจึงเห็นเหตุผลครบก่อนกด',
                    en: 'AI drafts sit on the same page as its score and problems, so the approver sees the reasons first',
                  },
                  worksWith: [
                    'RankPilot-server/src/ai/page-audit',
                    'RankPilot-server/src/analysis',
                    'RankPilot-client/src/features/jobs',
                  ],
                },
                {
                  name: 'jobs/',
                  note: { th: 'สถานะงานเบื้องหลังและแจ้งเตือน', en: 'Background job status and alerts' },
                  why: {
                    th: 'อ่านสถานะจากคิวจริง ไม่ได้จำไว้ในหน้าเว็บ รีเฟรชแล้วจึงยังเห็นงานที่กำลังวิ่งอยู่',
                    en: 'Status comes from the real queue, not the page, so running jobs still show after a refresh',
                  },
                  worksWith: ['RankPilot-server/src/worker', 'RankPilot-client/src/features/projects'],
                },
                {
                  name: 'ai-settings/',
                  note: { th: 'เลือกโมเดล AI และดูการใช้งาน', en: 'Pick AI models and see usage' },
                  worksWith: ['RankPilot-server/src/ai/llm'],
                },
              ],
            },
            {
              name: 'app/',
              note: { th: 'ที่อยู่ของแต่ละหน้า', en: 'The address of each page' },
              why: {
                th: 'ไฟล์ในนี้บางมาก แค่ชี้ว่าลิงก์ไหนเปิดหน้าจอไหน เปลี่ยนลิงก์ได้โดยไม่กระทบเนื้อหาข้างใน',
                en: 'These files are thin and only say which link opens which screen, so links can change without touching content',
              },
              worksWith: ['RankPilot-client/src/features'],
            },
            {
              name: 'lib/',
              note: { th: 'ของใช้ร่วม เช่น การเข้าสู่ระบบ', en: 'Shared helpers such as sign-in' },
              children: [
                {
                  name: 'api/',
                  note: {
                    th: 'ตัวเรียก API ชนิดข้อมูลมาจาก server',
                    en: 'API caller, with data types from the server',
                  },
                  logo: 'openapiinitiative',
                  why: {
                    th: 'ชนิดข้อมูลสร้างจากเอกสาร API ของ server ไม่ได้พิมพ์ตาม จึงไม่มีช่องที่สะกดหรือเดาผิด',
                    en: "Types are made from the server's API document, not typed by hand, so no field is misspelt or guessed",
                  },
                  worksWith: ['RankPilot-server/src/main.ts', 'RankPilot-server/src/common'],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
