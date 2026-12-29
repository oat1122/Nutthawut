export default {
  root: 'line-analysis',
  summary: {
    th: 'แยกเป็น 3 ขั้น อ่านแชท คำนวณ แล้วค่อยขึ้นหน้าจอ',
    en: 'Three stages: read the chats, work out the numbers, then show them',
  },
  reasons: [
    {
      title: { th: 'ให้ AI อ่านแชท แต่ให้โค้ดตรวจคำตอบ', en: 'AI reads the chats, code checks its answers' },
      why: {
        th: 'ทุกคำตอบต้องตรงแบบฟอร์มและผ่านตัวตรวจก่อนลงฐานข้อมูล คำตอบที่ช่องไม่ครบหรือค่าผิดจึงไม่หลุดเข้าไปในรายงาน',
        en: 'Every answer must fit the form and pass the checker before it is stored, so incomplete or wrong values never reach the report',
      },
      price: {
        th: 'อยากเก็บข้อมูลเพิ่ม 1 ช่อง ต้องแก้ทั้งคู่มือ แบบฟอร์ม และตัวตรวจ',
        en: 'One more field means changing the guide, the form and the checker',
      },
    },
    {
      title: { th: 'คำนวณตัวเลขทุกตัวไว้ที่เดียว', en: 'Work out every number in one place' },
      why: {
        th: 'หน้าจอเรียกสูตรจาก metrics อย่างเดียว ห้ามคิดเลขเอง ยอดเดียวกันจึงไม่ขึ้นคนละเลขในแต่ละหน้า',
        en: 'Screens only call the formulas in metrics and never do their own sums, so one figure cannot differ between pages',
      },
      price: {
        th: 'ตัวเลขใหม่ 1 ตัว ต้องมีสูตรและเทสต์ก่อน ถึงจะเริ่มวาดหน้าจอได้',
        en: 'A new number needs its formula and test before any screen work',
      },
    },
    {
      title: { th: 'ปิดเบอร์และเลขบัญชีก่อนส่งให้ AI', en: 'Hide phone and account numbers before the AI reads' },
      why: {
        th: 'ปิดตั้งแต่ตอนเตรียมชุดแชท ขั้นต่อ ๆ ไปจึงเห็นแค่ป้าย เช่น [เบอร์] โดยไม่ต้องคอยระวังซ้ำทุกจุด',
        en: 'It happens while the batches are prepared, so later steps only see tags such as [phone] and need no extra care',
      },
      price: {
        th: 'ต้องเขียนกฎให้แม่น ไม่อย่างนั้นราคาหรือจำนวนตัวจะโดนปิดไปด้วย',
        en: 'The rules must be exact, or prices and quantities get hidden too',
      },
    },
  ],
  tree: [
    {
      name: 'analysis/',
      note: { th: 'อ่านแชทดิบแล้วสรุปออกมาเป็นรายการงาน', en: 'Turns raw chats into a list of jobs' },
      logo: 'python',
      why: {
        th: 'แยกจาก dashboard เพราะเป็นงานหนักที่รันเป็นรอบ พอเสร็จจะส่งออกเป็นไฟล์เดียว หน้าเว็บเปิดได้โดยไม่ต้องมี Python',
        en: 'Kept apart from the dashboard because it is heavy work done in rounds. It hands over one file, so the site opens without Python',
      },
      worksWith: ['dashboard/src/facts', 'notebooks'],
      children: [
        {
          name: 'llm/',
          note: {
            th: 'ชุดงานที่ให้ AI อ่านแชทแล้วกรอกแบบฟอร์ม',
            en: 'Where the AI reads chats and fills in a form',
          },
          logo: 'claude',
          why: {
            th: 'แยกจากกฎที่เขียนมือ เพราะทั้งสองทางส่งไฟล์หน้าตาเดียวกัน จึงเปลี่ยนมาใช้ AI ได้โดยสูตรบนหน้าเว็บไม่ต้องแก้',
            en: 'Apart from the hand-written rules. Both ways export the same file shape, so moving to AI changed no formula on the site',
          },
          worksWith: ['dashboard/src/facts', 'dashboard/vite-chat-api.ts'],
          children: [
            {
              name: 'mask_pii.py',
              note: {
                th: 'ปิดเบอร์โทร อีเมล และเลขบัญชีก่อนส่งให้ AI',
                en: 'Hides phone, email and account numbers first',
              },
              logo: 'python',
              why: {
                th: 'แยกเป็นไฟล์ของตัวเองพร้อมเทสต์ เพราะต้องปิดเบอร์ให้หมด แต่ห้ามปิดราคา จำนวนตัว และรหัสไปรษณีย์',
                en: 'Its own file with tests: every phone number must go, while prices, quantities and postcodes must stay',
              },
            },
            {
              name: 'extract_guide.md',
              note: { th: 'คู่มือที่ AI อ่านก่อนเริ่มสรุปแชท', en: 'The guide the AI reads before it starts' },
              logo: 'markdown',
              why: {
                th: 'เขียนเกณฑ์เป็นภาษาคน เช่น แบบไหนถึงนับว่าปิดได้ เวลา AI ตีความผิดจะแก้ที่คู่มือ ไม่ต้องแก้โค้ด',
                en: 'The criteria are in plain words, such as what counts as won. When the AI misreads, the guide changes, not the code',
              },
              worksWith: ['analysis/llm/job_schema.json'],
            },
            {
              name: 'job_schema.json',
              note: { th: 'แบบฟอร์มที่ AI ต้องกรอกให้ครบทุกช่อง', en: 'The form the AI must fill in completely' },
              logo: 'json',
              why: {
                th: 'กำหนดไว้ว่าช่องไหนตอบอะไรได้บ้าง คำตอบทุกงานจึงนับรวมกันได้ ถ้าปล่อยให้ตอบอิสระจะทำสถิติไม่ได้',
                en: 'It fixes the allowed answers per field, so all jobs can be counted together. Free text could not',
              },
              worksWith: ['analysis/llm/validate.py'],
            },
            {
              name: 'validate.py',
              note: { th: 'ตรวจคำตอบของ AI ก่อนบันทึก', en: 'Checks each AI answer before it is saved' },
              logo: 'python',
              why: {
                th: 'ใช้ตัวเดียวกันทั้งตอนที่ AI ตรวจงานตัวเองและตอนโหลดลงฐานข้อมูล งานที่ผ่านรอบแรกจึงไม่มาตกรอบหลัง',
                en: 'The AI and the loader run the same check, so work that passes the first time does not fail later',
              },
              worksWith: ['analysis/llm/job_schema.json'],
            },
            {
              name: 'compare_labels.py',
              note: {
                th: 'เทียบคำตอบของ AI กับ 88 งานที่คนอ่านเอง',
                en: 'Compares the AI with 88 jobs read by a person',
              },
              logo: 'pandas',
              why: {
                th: 'เป็นที่มาของตัวเลขความแม่น 93% ถ้าไม่มีชุดที่คนอ่านไว้เทียบ จะไม่รู้เลยว่าควรเชื่อ AI แค่ไหน',
                en: 'This is where the 93% accuracy comes from. Without a human set, nobody would know how far to trust the AI',
              },
            },
          ],
        },
        {
          name: 'build.py',
          note: {
            th: 'รุ่นแรกที่ใช้กฎล้วน เก็บไว้เทียบและสำรอง',
            en: 'The first version, rules only, kept to compare with',
          },
          logo: 'pandas',
          why: {
            th: 'เคยเป็นตัวหลัก แต่ผลตรงกับคนอ่าน 85% พอ AI ทำได้ 93% จากงานชุดเดียวกัน รายงานจึงเปลี่ยนไปใช้ AI',
            en: 'It was the main source and agreed with a person 85% of the time. AI reached 93% on the same jobs, so the report switched',
          },
          worksWith: ['analysis/sessionize.py'],
        },
        {
          name: 'sessionize.py',
          note: { th: 'กฎเดิม ลูกค้าเงียบ 45 วันนับเป็นงานใหม่', en: 'The old rule: 45 quiet days start a new job' },
          logo: 'pandas',
          why: {
            th: 'ถ้าสั่งแล้วแต่ยังไม่ได้ของจะรอถึง 120 วัน เพราะช่วงผลิตลูกค้ามักเงียบ ตอนนี้ AI แบ่งงานจากเนื้อหาแชทแทน',
            en: 'Unsent orders wait 120 days, as buyers go quiet during production. Now the AI splits jobs by what was said instead',
          },
          worksWith: ['analysis/build.py'],
        },
      ],
    },
    {
      name: 'dashboard/',
      note: { th: 'หน้าเว็บรายงานสำหรับผู้บริหารและทีมขาย', en: 'Report site for managers and the sales team' },
      logo: 'vite',
      why: {
        th: 'อ่านไฟล์สรุปไฟล์เดียวแล้วคำนวณในเบราว์เซอร์ เวลาสลับช่วงเวลาหรือตัวกรอง ตัวเลขจึงเปลี่ยนได้โดยไม่ต้องรอเซิร์ฟเวอร์',
        en: 'It reads one summary file and calculates in the browser, so changing a filter updates numbers without waiting for a server',
      },
      worksWith: ['analysis'],
      children: [
        {
          name: 'src/',
          note: { th: 'โค้ดหน้าเว็บ แบ่งตามหน้าที่', en: 'Site code, divided by job' },
          logo: 'react',
          children: [
            {
              name: 'facts/',
              note: { th: 'โหลดไฟล์สรุปและแปลงเป็นข้อมูลที่ใช้ต่อได้', en: 'Loads the summary file and decodes it' },
              logo: 'typescript',
              why: {
                th: 'เป็นจุดเดียวที่รู้หน้าตาไฟล์จากฝั่ง Python ถ้าไฟล์เปลี่ยนรูปแบบ จะแก้แค่ตรงนี้',
                en: 'The only place that knows the shape of the Python file. If it changes, the fix is here',
              },
              worksWith: ['analysis/llm', 'dashboard/src/metrics'],
            },
            {
              name: 'metrics/',
              note: { th: 'สูตรของตัวเลขทุกตัวในรายงาน พร้อมเทสต์', en: 'Formulas for every number, with tests' },
              logo: 'vitest',
              why: {
                th: 'ไม่เรียกใช้อะไรจากหน้าจอเลย จึงเทสต์ได้ราว 400 กรณีโดยไม่ต้องเปิดเว็บ และทุกหน้าได้เลขชุดเดียวกัน',
                en: 'It uses nothing from the screens, so about 400 cases run without opening the site and every page gets the same figures',
              },
              worksWith: ['dashboard/src/facts', 'dashboard/src/bi', 'docs/analytics'],
            },
            {
              name: 'filters/',
              note: { th: 'ช่วงเวลาและตัวกรองที่ใช้ร่วมกันทุกหน้า', en: 'Date range and filters shared by all pages' },
              logo: 'typescript',
              why: {
                th: 'เก็บไว้ที่เดียว พอย้ายไปหน้าอื่นตัวกรองยังอยู่ ไม่อย่างนั้นสองหน้าจะเทียบคนละช่วงเวลากัน',
                en: 'Kept once, so filters stay on when you change page. Otherwise two pages would compare different periods',
              },
              worksWith: ['dashboard/src/facts', 'dashboard/src/bi'],
            },
            {
              name: 'bi/',
              note: { th: 'หน้ารายงานทั้งหมด กราฟ และแถบด้านบน', en: 'All report pages, charts and the top bar' },
              logo: 'react',
              why: {
                th: 'รับตัวเลขที่คิดเสร็จแล้วมาวาดอย่างเดียว จึงเปลี่ยนกราฟหรือย้ายหน้าได้โดยตัวเลขไม่เพี้ยน',
                en: 'It only draws finished numbers, so charts and pages can move without changing a figure',
              },
              worksWith: [
                'dashboard/src/metrics',
                'dashboard/src/filters',
                'dashboard/src/components/ui',
                'docs/design',
              ],
            },
            {
              name: 'components/ui/',
              note: { th: 'ปุ่ม ตาราง และช่องเลือกพื้นฐาน', en: 'Basic buttons, tables and pickers' },
              logo: 'shadcnui',
              worksWith: ['dashboard/src/bi'],
            },
          ],
        },
        {
          name: 'vite-chat-api.ts',
          note: {
            th: 'ดึงแชทจริงมาแสดงเป็นหลักฐานของแต่ละงาน',
            en: 'Fetches the real chat as proof for each job',
          },
          logo: 'sqlite',
          why: {
            th: 'เปิดใช้ได้เฉพาะตอนรันในเครื่องตัวเอง เพราะแชทมีชื่อลูกค้า จึงไม่ใส่ไปกับไฟล์ของหน้าเว็บ',
            en: 'It works only when run on your own machine. Chats hold customer names, so they are not packed into the site',
          },
          worksWith: ['analysis/llm', 'dashboard/src/bi'],
        },
      ],
    },
    {
      name: 'notebooks/',
      note: { th: 'สมุดทดลองช่วงสำรวจข้อมูล', en: 'Notebooks from the exploration stage' },
      logo: 'python',
      why: {
        th: 'ใช้ลองคำถามและดูกราฟเร็ว ๆ ส่วนตัวเลขสรุปเรียกสูตรจาก analysis จึงไม่มีสูตรคนละชุดซ่อนอยู่ในสมุดทดลอง',
        en: 'For quick questions and charts. Summary figures call the formulas in analysis, so no second version hides in a notebook',
      },
      worksWith: ['analysis'],
    },
    {
      name: 'docs/',
      note: { th: 'เอกสารที่เขียนก่อนลงมือทำ', en: 'Papers written before the work' },
      logo: 'markdown',
      why: {
        th: 'แยกเหตุผลออกจากโค้ด คนที่สงสัยว่าทำไมนับแบบนี้เปิดอ่านได้เลย ไม่ต้องไล่แกะสูตร',
        en: 'Reasons sit outside the code, so anyone asking why something is counted this way can read it',
      },
      worksWith: ['dashboard/src/metrics', 'dashboard/src/bi'],
      children: [
        {
          name: 'analytics/',
          note: {
            th: 'นิยามของตัวเลข และรายงานจุดที่ข้อมูลหลอกตา',
            en: 'What each number means, and misleading data',
          },
          logo: 'markdown',
          why: {
            th: 'มีรายการข้อมูลที่ห้ามใช้ เพราะรู้ผลหลังงานจบแล้ว ถ้าเอามาวิเคราะห์จะได้ข้อสรุปที่ดูแม่นแต่ผิด',
            en: 'It lists fields not to use because they are filled in after the result is known, which gives neat but wrong findings',
          },
          worksWith: ['dashboard/src/metrics'],
        },
        {
          name: 'design/',
          note: { th: 'แบบหน้าจอก่อนเขียนจริง', en: 'Screen designs made before coding' },
          logo: 'markdown',
          worksWith: ['dashboard/src/bi'],
        },
      ],
    },
    {
      name: '.claude/',
      note: { th: 'ทีม AI 8 ตำแหน่ง และกฎการส่งงานต่อกัน', en: 'Eight AI roles and how they hand over work' },
      logo: 'claude',
      why: {
        th: 'แบ่งฝั่งคิด ออกแบบ และตรวจ ออกจากฝั่งเขียนโค้ด คนตรวจจึงไม่ใช่คนเขียน',
        en: 'Thinking, design and checking are apart from writing code, so the checker is never the author',
      },
      worksWith: ['docs/analytics', 'CLAUDE.md'],
      children: [
        { name: 'agents/', note: { th: 'หน้าที่ของแต่ละตำแหน่ง', en: 'What each role does' }, logo: 'claude' },
        {
          name: 'company/HANDBOOK.md',
          note: { th: 'ผังทีม สายงาน และกฎที่ใช้ร่วมกัน', en: 'Team chart, workflow and shared rules' },
          logo: 'markdown',
          why: {
            th: 'ทุกตำแหน่งต้องอ่านก่อนเริ่มงาน กฎจึงแก้ที่เดียว ไม่ต้องแก้ทั้ง 8 ไฟล์',
            en: 'Every role reads it first, so a rule changes in one place, not in eight files',
          },
          worksWith: ['.claude/agents'],
        },
      ],
    },
    {
      name: 'CLAUDE.md',
      note: { th: 'กฎของโปรเจกต์ที่ AI อ่านทุกครั้งก่อนเริ่ม', en: 'Project rules the AI reads every time' },
      logo: 'markdown',
    },
    {
      name: 'README.md',
      note: { th: 'วิธีรันทีละขั้น ตั้งแต่ไฟล์แชทจนเปิดรายงาน', en: 'Step by step, from chat file to report' },
      logo: 'markdown',
    },
  ],
};
