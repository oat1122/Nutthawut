export default {
  root: 'colap',
  summary: {
    th: 'แยก API หน้าเว็บ การขึ้นระบบ และเครื่องมือวัดความเร็ว',
    en: 'API, web app, deployment and speed tests kept apart',
  },
  reasons: [
    {
      title: { th: 'งานที่ใช้ GPU ต้องผ่านคิวกลางที่เดียว', en: 'Everything that needs a GPU goes through one queue' },
      why: {
        th: 'GPU มีจำกัด ถ้ามีทางลัด คนที่ส่งงานรัว ๆ จะกินเครื่องไปคนเดียว คิวกลางวนให้ทีละคน',
        en: 'GPUs are few. With a shortcut, one heavy user could take them all, so the queue gives people turns',
      },
      price: {
        th: 'คิวเป็นจุดสำคัญ ถ้ามีบั๊กจะกระทบทุกคนพร้อมกัน',
        en: 'The queue is critical, so a bug there affects everyone at once',
      },
    },
    {
      title: { th: 'แยกค่าย AI ภายนอกออกจากคิว GPU', en: 'Keep outside AI providers out of the GPU queue' },
      why: {
        th: 'คำขอไป Claude หรือ OpenAI ไม่ได้ใช้ GPU ของทีม จึงไม่ต้องรอคิว แต่ยังตรวจ key และนับยอดเหมือนกัน',
        en: 'Requests to Claude or OpenAI use no team GPU, so they skip the queue but still get key checks and metering',
      },
      price: {
        th: 'มีสองเส้นทาง ต้องคอยนับ token และเงินให้ตรงกัน',
        en: 'Two paths to keep in step when counting tokens and money',
      },
    },
    {
      title: { th: 'ขึ้นรุ่นใหม่โดยให้ตัวเก่าตอบจนจบ', en: 'Release while the old copy finishes its answers' },
      why: {
        th: 'คำตอบ AI บางอันใช้เวลาหลายนาที ถ้าปิดตัวเก่าทันที คนที่รออยู่จะได้คำตอบขาดครึ่ง',
        en: 'Some AI answers take minutes. Stopping the old copy at once would cut people off halfway',
      },
      price: {
        th: 'ช่วงสลับมีสองตัวรันพร้อมกัน ต้องกันไม่ให้แย่งกันคุมเครื่อง',
        en: 'Two copies run for a while and must not both control the machines',
      },
    },
  ],
  tree: [
    {
      name: 'colap-control/',
      note: {
        th: 'ระบบที่ทีมใช้จริง ทั้ง API หน้าเว็บ และการขึ้นระบบ',
        en: 'The live system: API, web app and deployment',
      },
      why: {
        th: 'API กับหน้าเว็บ build เป็นชุดเดียวและออกพร้อมกัน ไม่ต้องไล่จับคู่ว่าหน้าเว็บรุ่นไหนใช้กับ API รุ่นไหน',
        en: 'API and web are built and released together, so there are no separate versions to match up',
      },
      worksWith: ['bench'],
      children: [
        {
          name: 'api/src/',
          note: { th: 'backend แยกโฟลเดอร์ตามเรื่อง', en: 'Backend, one folder per topic' },
          logo: 'rust',
          why: {
            th: 'แต่ละเรื่องเก็บทั้งเส้นทาง API และส่วนที่คุยกับฐานข้อมูลไว้ด้วยกัน แก้เรื่องไหนเปิดโฟลเดอร์เดียว',
            en: 'Each topic keeps its API routes and database code together, so a change usually stays in one folder',
          },
          worksWith: ['colap-control/web/src', 'colap-control/api/migrations'],
          children: [
            {
              name: 'gateway/',
              note: { th: 'ทางเข้าเดียวที่ทีมใช้เรียกโมเดล', en: 'The one entrance for calling models' },
              logo: 'rust',
              why: {
                th: 'ตรวจ key จัดคิว และบันทึกคำขอที่นี่ที่เดียว โปรแกรมไหนเรียกเข้ามาก็โดนกติกาเดียวกัน',
                en: 'Keys, queueing and logging happen here, so every calling program follows the same rules',
              },
              worksWith: ['colap-control/api/src/machines', 'colap-control/api/src/usage'],
              children: [
                {
                  name: 'fair_queue.rs',
                  note: { th: 'ตัดสินว่าใครได้ใช้ GPU เป็นคนต่อไป', en: 'Decides who gets a GPU next' },
                  logo: 'rust',
                  why: {
                    th: 'วนให้ทีละคน ไม่ใช่ใครมาก่อนได้หมด งานที่ส่งรัว ๆ จากคนเดียวจึงไม่บังคนอื่น',
                    en: 'People take turns instead of first come takes all, so one busy user cannot block the rest',
                  },
                  worksWith: ['colap-control/api/src/gateway/kv_budget.rs', 'colap-control/api/src/machines'],
                },
                {
                  name: 'kv_budget.rs',
                  note: { th: 'คุมหน่วยความจำ GPU ที่แต่ละงานจอง', en: 'Tracks GPU memory each request reserves' },
                  logo: 'rust',
                  worksWith: ['colap-control/api/src/gateway/fair_queue.rs'],
                },
                {
                  name: 'model_route.rs',
                  note: { th: 'เลือกว่าคำขอไปโมเดลไหน', en: 'Picks which model a request goes to' },
                  logo: 'rust',
                },
              ],
            },
            {
              name: 'machines/',
              note: {
                th: 'เปิด ปิด เฝ้า และซ่อมเครื่อง GPU',
                en: 'Starts, stops, watches and repairs GPU machines',
              },
              logo: 'rust',
              why: {
                th: 'แยกจากคิว เพราะเครื่องล่มหรือเปิดใหม่ได้ตลอด คิวรู้แค่ว่าตอนนี้เครื่องไหนพร้อม',
                en: 'Apart from the queue, because machines fail and restart. The queue only needs to know which are ready',
              },
              worksWith: ['colap-control/api/src/gateway/fair_queue.rs', 'colap-control/api/src/realtime'],
            },
            {
              name: 'providers/',
              note: {
                th: 'ต่อ Claude, OpenAI, Gemini และคุมงบ',
                en: 'Links to Claude, OpenAI, Gemini, with budgets',
              },
              logo: 'rust',
              why: {
                th: 'แต่ละค่ายมีรูปแบบข้อความและราคาต่างกัน รวมไว้ที่นี่ ส่วนอื่นจึงไม่ต้องรู้ว่าคุยกับค่ายไหน',
                en: 'Each provider has its own format and pricing. Kept here, other parts need not know which one is used',
              },
              worksWith: ['colap-control/api/src/gateway', 'colap-control/api/src/usage'],
            },
            {
              name: 'runs/',
              note: { th: 'รันแชทหนึ่งรอบตั้งแต่ถามจนตอบเสร็จ', en: 'Runs one chat turn from question to answer' },
              logo: 'rust',
              why: {
                th: 'แชทบนเว็บ งานตั้งเวลา และเป้าหมายเริ่มจากจุดเดียวกัน ปิดหน้าเว็บไปแล้ว คำตอบก็ยังถูกบันทึก',
                en: 'Web chat, schedules and goals start in one place. Close the page and the answer is still saved',
              },
              worksWith: ['colap-control/api/src/gateway', 'colap-control/web/src/features/chat'],
            },
            {
              name: 'handover/',
              note: { th: 'สลับรุ่นตอนขึ้นระบบโดยไม่ตัดคำตอบ', en: 'Swaps versions without cutting answers off' },
              logo: 'rust',
              why: {
                th: 'ตัวใหม่รับช่วงเครื่อง GPU ก่อน แล้วตัวเก่าหยุดรับงานใหม่และตอบที่ค้างจนจบ',
                en: 'The new copy takes over the GPU machines, then the old one stops taking work and finishes its answers',
              },
              worksWith: ['colap-control/deploy', 'colap-control/api/src/machines'],
            },
            {
              name: 'realtime/',
              note: { th: 'ส่งข้อมูลสดเข้าหน้าเว็บ', en: 'Pushes live updates to the web app' },
              logo: 'rust',
              why: {
                th: 'ส่งเฉพาะตอนข้อมูลเปลี่ยน ถ้าให้ทุกหน้าคอยถามซ้ำ จำนวนคำขอจะเพิ่มตามจำนวนคนที่เปิดเว็บ',
                en: 'Sends only when data changes. If every page kept asking, requests would grow with each open tab',
              },
              worksWith: ['colap-control/api/src/gateway', 'colap-control/web/src/features/queue'],
            },
            {
              name: 'usage/',
              note: { th: 'นับ token และสรุปยอดใช้งาน', en: 'Counts tokens and builds usage reports' },
              logo: 'rust',
              why: {
                th: 'โมเดลในทีมและค่ายภายนอกนับด้วยตัวเดียวกัน ยอดในรายงานจึงเทียบกันได้',
                en: 'Team models and outside providers share one meter, so report totals can be compared',
              },
              worksWith: ['colap-control/api/src/gateway', 'colap-control/api/src/providers'],
            },
            {
              name: 'router.rs',
              note: { th: 'รวมทุกเส้นทาง API ไว้ที่เดียว', en: 'Every API route in one place' },
              logo: 'rust',
            },
          ],
        },
        {
          name: 'api/migrations/',
          note: { th: 'ไฟล์ SQL เรียงเลข 34 ไฟล์', en: '34 numbered SQL files' },
          logo: 'postgresql',
          why: {
            th: 'ตารางเปลี่ยนทีละขั้นตามเลข ฐานข้อมูลเครื่องไหนก็ไล่จนถึงรุ่นล่าสุดได้เหมือนกัน',
            en: 'Tables change step by step in order, so any database can reach the latest version the same way',
          },
          worksWith: ['colap-control/api/src'],
        },
        {
          name: 'web/src/',
          note: { th: 'หน้าเว็บของทีมและผู้ดูแล', en: 'Web app for the team and admins' },
          logo: 'react',
          why: {
            th: 'แยกตามหัวข้อเหมือนฝั่ง API จะแก้หน้าไหนก็เดาชื่อโฟลเดอร์ของอีกฝั่งได้',
            en: 'Split by topic like the API side, so the matching folder is easy to guess',
          },
          worksWith: ['colap-control/api/src'],
          children: [
            {
              name: 'features/',
              note: { th: 'หนึ่งโฟลเดอร์ต่อหนึ่งหน้าหรือหนึ่งเรื่อง', en: 'One folder per page or topic' },
              logo: 'react',
              worksWith: ['colap-control/web/src/components', 'colap-control/web/src/lib'],
              children: [
                {
                  name: 'overview/',
                  note: {
                    th: 'หน้าแรก รวมโมเดล คิว และยอดใช้งาน',
                    en: 'Home page with models, queue and usage',
                  },
                  logo: 'react',
                },
                {
                  name: 'queue/',
                  note: { th: 'การ์ดคิว GPU ที่อัปเดตเอง', en: 'GPU queue card that updates itself' },
                  logo: 'react',
                  worksWith: ['colap-control/api/src/realtime'],
                },
                {
                  name: 'traffic/',
                  note: { th: 'ภาพว่าคำขอมาจากไหนและไปเครื่องไหน', en: 'Shows where requests come from and go' },
                  logo: 'react',
                },
                {
                  name: 'chat/',
                  note: { th: 'หน้าแชท AI และไฟล์ที่ AI สร้าง', en: 'AI chat and the files it creates' },
                  logo: 'react',
                  worksWith: ['colap-control/api/src/runs'],
                },
              ],
            },
            {
              name: 'components/',
              note: { th: 'ชิ้นหน้าจอที่ใช้ร่วมกันทุกหน้า', en: 'Interface pieces shared by every page' },
              logo: 'shadcnui',
              why: {
                th: 'สีและปุ่มมาจากที่นี่ที่เดียว สลับโหมดมืดแล้วทุกหน้าเปลี่ยนตามกัน ไม่มีหน้าไหนสีหลุด',
                en: 'Colours and buttons come from one place, so every page follows when dark mode is switched on',
              },
              worksWith: ['colap-control/web/src/features'],
            },
            {
              name: 'lib/',
              note: { th: 'ชนิดข้อมูลและตัวเรียก API', en: 'Data types and API calls' },
              logo: 'typescript',
              why: {
                th: 'ชนิดข้อมูลเขียนให้ตรงกับที่ Rust ส่งมา ถ้าหน้าไหนใช้ชื่อช่องผิด จะเห็นตั้งแต่ตอนตรวจโค้ด',
                en: 'Types mirror what Rust sends, so a page using a wrong field name shows up when the code is checked',
              },
              worksWith: ['colap-control/api/src'],
            },
          ],
        },
        {
          name: 'deploy/',
          note: { th: 'ไฟล์ขึ้นระบบ สำรองข้อมูล และตั้งค่าเว็บ', en: 'Release, backup and web server files' },
          logo: 'docker',
          why: {
            th: 'เครื่องจริงแค่ดึงตัวที่ build เสร็จแล้วมาเปิด ไม่ต้อง build เอง จึงไม่แย่งแรงกับระบบที่รันอยู่',
            en: 'The live machine only pulls a finished build, so building never slows the running system',
          },
          worksWith: ['colap-control/api/src/handover'],
          children: [
            {
              name: 'deploy.sh',
              note: { th: 'เปิดตัวใหม่คู่ตัวเก่าแล้วค่อยสลับ', en: 'Runs new beside old, then switches over' },
              logo: 'docker',
              worksWith: ['colap-control/api/src/handover'],
            },
          ],
        },
        {
          name: 'docs/',
          note: {
            th: 'แผนและข้อตกลงก่อนต่อค่าย AI ภายนอก',
            en: 'Plan and rules for adding outside AI providers',
          },
          logo: 'markdown',
          worksWith: ['colap-control/api/src/providers'],
        },
      ],
    },
    {
      name: 'bench/',
      note: { th: 'สคริปต์วัดความเร็วโมเดล', en: 'Scripts that measure model speed' },
      logo: 'python',
      why: {
        th: 'แยกจากระบบจริง เพื่อวัดจากมุมคนเรียกใช้ และไม่มีโค้ดทดลองปนขึ้นไปกับรุ่นที่ทีมใช้',
        en: 'Apart from the live system, so speed is measured as a caller sees it and no test code ships',
      },
      worksWith: ['colap-control/api/src/gateway'],
      children: [
        {
          name: 'ttft.py',
          note: { th: 'วัดเวลาถึงคำแรกและ token ต่อวินาที', en: 'Time to first word and tokens per second' },
          logo: 'python',
        },
      ],
    },
    {
      name: 'CLAUDE.md',
      note: { th: 'คำสั่งและกติกากลางที่ AI อ่านก่อนแก้โค้ด', en: 'Commands and rules an AI reads before editing' },
      logo: 'claude',
      worksWith: ['GEMINI.md'],
    },
    {
      name: 'GEMINI.md',
      note: { th: 'พา Gemini ไปใช้กติกาชุดเดียวกัน', en: 'Points Gemini at the same rules' },
      logo: 'markdown',
      why: {
        th: 'ดึงเนื้อหาจาก CLAUDE.md มาใช้ ไม่เขียนซ้ำ จึงไม่ต้องคอยแก้สองไฟล์ให้ตรงกัน',
        en: 'It pulls in CLAUDE.md instead of repeating it, so there are no two copies to keep in step',
      },
      worksWith: ['CLAUDE.md'],
    },
  ],
};
