export default {
  root: 'claude-team',
  summary: {
    th: 'แยกหน้าที่ ขั้นตอน แบบฟอร์ม และเครื่องมือตรวจ',
    en: 'Roles, steps, forms and checking tools kept apart',
  },
  reasons: [
    {
      title: { th: 'คนเขียนกับคนตรวจเป็น AI คนละตัว', en: 'The AI that builds is not the one that checks' },
      why: {
        th: 'qa ได้แค่ spec กับ branch ไม่เห็นเหตุผลของ dev และไม่มีเครื่องมือแก้ไฟล์ จึงต้องตัดสินจากผลที่รันได้จริง',
        en: "qa gets only the spec and the branch, not dev's reasoning, and cannot edit, so it judges by real results.",
      },
      price: {
        th: 'หนึ่งงานเรียก AI หลายรอบ งานเล็กจึงมีเลนสั้นแยกไว้',
        en: 'One task calls AI several times, so small jobs get a short lane',
      },
    },
    {
      title: { th: 'ความจำของทีมอยู่ในไฟล์ ไม่ใช่ในแชท', en: 'The team remembers in files, not in chat' },
      why: {
        th: 'แชทยาวแล้วถูกย่อ รายละเอียดหายได้ แต่ backlog กับ spec ยังอยู่ครบ เปิดรอบใหม่ก็ทำต่อจากเดิมได้',
        en: 'Long chats get shortened and lose detail. The backlog and specs stay, so work picks up where it stopped.',
      },
      price: {
        th: 'ทุกงานต้องมี spec ก่อน งานเล็กก็ต้องเขียนฉบับย่อ',
        en: 'Every task needs a spec first, even a short one',
      },
    },
    {
      title: { th: 'ผลเทสต์ให้โปรแกรมจด ไม่เชื่อคำรายงาน', en: 'A program records test results, not the AI' },
      why: {
        th: 'jev รันเทสต์เองแล้วผูกผลกับโค้ดชุดนั้น แก้โค้ดต่อแม้บรรทัดเดียว ผลเดิมใช้ไม่ได้ ต้องรันใหม่',
        en: 'jev runs the tests and ties the result to that exact code. Change one line and it must run again.',
      },
      price: { th: 'ต้องเขียนและดูแลโปรแกรม Go เพิ่มอีกหนึ่งตัว', en: 'One more Go program to write and look after' },
    },
  ],
  tree: [
    {
      name: 'agents/',
      note: { th: 'กติกาของ AI แต่ละหน้าที่ ไฟล์ละหนึ่งตัว', en: 'Rules for each AI role, one file each' },
      logo: 'claude',
      why: {
        th: 'สิทธิ์ใช้เครื่องมือกับรุ่นโมเดลตั้งแยกรายไฟล์ ถ้ารวมกัน ตัวตรวจจะได้สิทธิ์แก้โค้ดตามตัวเขียนไปด้วย',
        en: 'Tools and model are set per file. Merged, the checker would gain the right to edit code.',
      },
      worksWith: ['templates/agents', 'skills/team'],
      children: [
        {
          name: 'planner.md',
          note: { th: 'อ่านโค้ดจริงแล้วเขียน spec ไม่แตะโค้ด', en: 'Reads the code and writes the spec only' },
          logo: 'claude',
          why: {
            th: 'ใช้โมเดลตัวแรงที่สุดในทีม เพราะ spec ผิดข้อเดียว ทุกตัวที่ทำต่อจะผิดตามกันหมด',
            en: 'It runs on the strongest model, since one wrong spec line is repeated by everyone after it.',
          },
          worksWith: ['templates/spec.md'],
        },
        {
          name: 'dev.md',
          note: { th: 'เขียนโค้ดเฉพาะไฟล์ที่ spec ระบุ', en: 'Codes only in files the spec lists' },
          logo: 'claude',
          worksWith: ['tools/jev/checks.go'],
        },
        {
          name: 'qa.md',
          note: { th: 'ตรวจทีละข้อด้วยคำสั่งจริง แก้ไฟล์ไม่ได้', en: 'Checks each item for real, cannot edit' },
          logo: 'claude',
          why: {
            th: 'ปิดเครื่องมือแก้ไฟล์ไว้ในไฟล์นี้ เจอของผิดต้องส่งกลับ dev จะแอบแก้ให้ผ่านเองไม่ได้',
            en: 'Edit tools are switched off here, so a fault goes back to dev and cannot be quietly patched.',
          },
          worksWith: ['agents/dev.md', 'tools/jev/checks.go'],
        },
        {
          name: 'team-ux.md',
          note: { th: 'ออกแบบหน้าจอก่อน dev เริ่ม', en: 'Designs the screens before dev starts' },
          logo: 'claude',
          why: {
            th: 'ทำสีกับปุ่มกลางก่อน แล้วค่อยประกอบเป็นหน้า dev หยิบชุดเดียวกันไปใช้ ไม่ต้องเดาสีเองทีละหน้า',
            en: 'Shared colours and buttons come first, then pages, so dev reuses one set and guesses nothing.',
          },
          worksWith: ['agents/qa.md'],
        },
        {
          name: 'team-seo.md',
          note: { th: 'งาน SEO และรายงาน ตัวเลขต้องมีที่มา', en: 'SEO and reports, every number sourced' },
          logo: 'claude',
        },
      ],
    },
    {
      name: 'skills/',
      note: { th: 'คำสั่งที่พิมพ์เรียกได้ใน Claude Code', en: 'Commands you type in Claude Code' },
      logo: 'claude',
      why: {
        th: 'กติกายาว ๆ โหลดเฉพาะตอนเรียกใช้ ถ้าใส่ไว้ในไฟล์กลาง ทุกแชทจะเสีย token อ่านแม้ไม่ได้สั่งงาน',
        en: 'Long rules load only when called. In a shared file, every chat would pay to read them.',
      },
      worksWith: ['templates/CLAUDE.team.md'],
      children: [
        {
          name: 'team/',
          note: { th: '/team รับคำสั่งแล้วพางานไปจนจบ', en: '/team takes an order and sees it through' },
          logo: 'claude',
          worksWith: ['agents', 'templates/backlog.md'],
          children: [
            {
              name: 'SKILL.md',
              note: { th: 'ลำดับงานของ PM ตั้งแต่รับคำสั่งจน commit', en: 'The PM steps, from order to commit' },
              logo: 'markdown',
            },
            {
              name: 'skills.md',
              note: { th: 'รายการ skill ที่แต่ละตัวหยิบใช้ได้', en: 'Which skills each role may load' },
              logo: 'markdown',
              why: {
                th: 'ลง skill ใหม่ก็เพิ่มแค่แถวเดียวในไฟล์นี้ ไม่ต้องไปแก้กติกาของ AI ทีละตัว',
                en: 'A new skill is one new row here. No role file has to change.',
              },
              worksWith: ['agents/planner.md'],
            },
          ],
        },
        {
          name: 'jev-decide/',
          note: {
            th: 'วิธีถาม jev และเรื่องที่ต้องถามคนเท่านั้น',
            en: 'How to ask jev, and what only a person decides',
          },
          logo: 'claude',
          why: {
            th: 'แยกชัดว่าเรื่องเล็กให้ jev เลือกได้ แต่ฐานข้อมูล ลบไฟล์ และขึ้นระบบจริงต้องรอคนตอบเสมอ',
            en: 'Small choices go to jev. Database changes, deletions and releases always wait for a person.',
          },
          worksWith: ['tools/jev/decide.go'],
        },
        {
          name: 'team-init/',
          note: { th: 'เตรียมโปรเจกต์ใหม่ให้ทีมเริ่มงานได้', en: 'Gets a new project ready for the team' },
          logo: 'claude',
          worksWith: ['bin', 'templates'],
        },
      ],
    },
    {
      name: 'templates/',
      note: { th: 'แบบฟอร์มและต้นฉบับกติกา', en: 'Forms and the master copy of the rules' },
      logo: 'markdown',
      why: {
        th: 'ทุกโปรเจกต์ใช้หัวข้อชุดเดียวกัน AI กับโปรแกรมจึงหาเกณฑ์รับงานและสถานะเจอ ไม่ต้องเดารูปแบบไฟล์',
        en: 'All projects share the same headings, so agents and jev find criteria and status without guessing.',
      },
      worksWith: ['skills/team-init'],
      children: [
        {
          name: 'agents/',
          note: { th: 'ต้นฉบับกติกาของ AI แก้ที่นี่ก่อน', en: 'Master copy of the role rules, edited first' },
          logo: 'claude',
          why: {
            th: 'ตัวติดตั้งรวมต้นฉบับเข้า agents แต่คงค่าโมเดลที่ตั้งไว้ในเครื่อง อัปเดตแล้วค่าที่ปรับเองจึงไม่หาย',
            en: 'The installer merges it into agents and keeps local model settings, so updates do not wipe them.',
          },
          worksWith: ['agents', 'install.ps1', 'tools/jev/selfcheck.go'],
        },
        {
          name: 'spec.md',
          note: { th: 'โครง spec: เกณฑ์รับงาน ไฟล์ที่แตะ ความเสี่ยง', en: 'Spec outline: criteria, files, risks' },
          logo: 'markdown',
          why: {
            th: 'ทุกเกณฑ์ต้องเขียนวิธีตรวจคู่กัน ถ้าไม่มี ตัวตรวจจะเหลือแค่ความเห็น',
            en: 'Each criterion states how to check it. Without that, the checker has only an opinion.',
          },
          worksWith: ['agents/planner.md', 'agents/qa.md'],
        },
        {
          name: 'backlog.md',
          note: { th: 'ตารางงาน สถานะ และเรื่องที่รอคนตอบ', en: 'Tasks, status and open questions' },
          logo: 'markdown',
          worksWith: ['tools/jev/stop.go'],
        },
        {
          name: 'CLAUDE.team.md',
          note: { th: 'กติกากลางที่วางลงในทุกโปรเจกต์', en: 'Shared rules placed in every project' },
          logo: 'markdown',
          why: {
            th: 'AI ทุกตัวโหลดไฟล์นี้ทุกครั้ง จึงเหลือแค่กฎร่วมกับเรื่องที่ห้ามทำเอง ยาวกว่านี้เปลือง token ทุกงาน',
            en: 'Every agent loads it every time, so it holds only shared rules. Longer would cost tokens on each task.',
          },
        },
      ],
    },
    {
      name: 'tools/',
      note: { th: 'ซอร์สของเครื่องมือที่เขียนเอง', en: 'Source of the custom tool' },
      logo: 'go',
      why: {
        th: 'เรื่องที่ต้องได้คำตอบเดิมทุกครั้ง เช่น เทสต์ผ่านไหม งานจบหรือยัง ให้โปรแกรมตัดสิน ไม่ฝากไว้กับ AI',
        en: 'Questions that need the same answer each time, like did tests pass, go to a program, not to AI.',
      },
      children: [
        {
          name: 'jev/',
          note: { th: 'โปรแกรม Go ตัวเดียวที่คุมจังหวะของทีม', en: 'One Go program that keeps the team in step' },
          logo: 'go',
          why: {
            th: 'ไม่ใช้ library ภายนอกเลย ได้ไฟล์เดียวที่วางแล้วรันได้ ไม่ต้องลงอะไรเพิ่มในเครื่อง',
            en: 'It uses no outside libraries, so it is one file that runs with nothing else to install.',
          },
          worksWith: ['bin'],
          children: [
            {
              name: 'checks.go',
              note: {
                th: 'รัน test, lint, typecheck แล้วจดผล',
                en: 'Runs test, lint, typecheck and records it',
              },
              logo: 'go',
              worksWith: ['agents/dev.md', 'agents/qa.md'],
            },
            {
              name: 'decide.go',
              note: {
                th: 'ให้โมเดลเลือก แล้วดูว่ามั่นใจถึงเกณฑ์ไหม',
                en: 'Asks a model to pick, checks its confidence',
              },
              logo: 'go',
              why: {
                th: 'มั่นใจไม่ถึงเกณฑ์จะตอบให้ไปถามคน งานจึงไม่เดินต่อด้วยคำตอบที่เดามา',
                en: 'Below the limit it says to ask a person, so work never moves on with a guess.',
              },
              worksWith: ['skills/jev-decide'],
            },
            {
              name: 'hook.go',
              note: { th: 'ให้คำสั่งเสี่ยงเด้งถามคนก่อนรัน', en: 'Makes risky commands ask a person first' },
              logo: 'go',
            },
            {
              name: 'stop.go',
              note: { th: 'ไม่ให้หยุดกลางทาง และเปิดงานถัดไปในคิว', en: 'Stops early exits, opens the next task' },
              logo: 'go',
              why: {
                th: 'ดูจากสถานะใน backlog และ commit จริง AI บอกว่าเสร็จแต่ยังไม่มี commit ก็ยังเลิกงานไม่ได้',
                en: 'It reads the backlog and real commits, so saying done without a commit does not end the task.',
              },
              worksWith: ['templates/backlog.md'],
            },
            {
              name: 'selfcheck.go',
              note: { th: 'ตรวจว่าไฟล์กติกาในทีมไม่ขัดกันเอง', en: 'Checks that the rule files agree' },
              logo: 'go',
              worksWith: ['agents', 'templates/agents', 'README.md'],
            },
          ],
        },
      ],
    },
    {
      name: 'bin/',
      note: { th: 'คำสั่งที่เรียกได้จากทุกโฟลเดอร์', en: 'Commands available from any folder' },
      why: {
        th: 'ตัวติดตั้งเพิ่มโฟลเดอร์นี้ใน PATH ทุกโปรเจกต์จึงใช้เครื่องมือชุดเดียวกัน ไม่ต้องก๊อปไปทีละที่',
        en: 'The installer adds it to PATH, so all projects share one set of tools instead of copies.',
      },
      worksWith: ['tools/jev', 'skills/team-init'],
    },
    {
      name: 'docs/',
      note: { th: 'หลักฐานการทดสอบก่อนออก V1', en: 'Test evidence behind the V1 release' },
      logo: 'markdown',
      why: {
        th: 'แต่ละข้อใน checklist ต้องมีคำสั่งกับผลจริงแนบ และบั๊กที่ยังไม่ปิดก็จดไว้ ไม่ใช่แค่ติ๊กว่าผ่าน',
        en: 'Each checklist item carries a real command and result, and open bugs are listed, not just ticked off.',
      },
      worksWith: ['README.md'],
    },
    {
      name: 'install.ps1',
      note: { th: 'ติดตั้งครั้งเดียว สำรองค่าเดิมก่อนแก้', en: 'One-time setup, backs up settings first' },
      why: {
        th: 'ต้องแก้ค่าของ Claude Code ทั้งเครื่อง ถ้าทำมือแล้วพลาดจะกระทบทุกโปรเจกต์ จึงสำรองไว้ให้ย้อนได้',
        en: 'It edits settings for the whole machine. A slip would hit every project, so it backs up first.',
      },
      worksWith: ['agents', 'bin'],
    },
    {
      name: 'README.md',
      note: { th: 'วิธีติดตั้ง วิธีสั่งงาน และที่มาของแต่ละรุ่น', en: 'Setup, usage and what changed per version' },
      logo: 'markdown',
    },
  ],
};
