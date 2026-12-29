export default {
  root: 'next-accountV2',
  summary: {
    th: 'แยกหน้าจอ กติกาบัญชี และสูตรเงิน ออกจากกัน',
    en: 'Screens, accounting rules and money maths are kept apart',
  },
  reasons: [
    {
      title: { th: 'ใช้ฐานข้อมูลเดิมร่วมกับระบบเก่า', en: 'Share the existing database with the old system' },
      why: {
        th: 'ใบที่ออกจากระบบใหม่เปิดดูในระบบเก่าได้เลย ไม่ต้องย้ายข้อมูล และไม่มีสองชุดที่ต้องคอย sync',
        en: 'Documents made in the new system show up in the old one. Nothing to migrate, and no two copies to keep in sync.',
      },
      price: {
        th: 'เพิ่มตารางเองไม่ได้ ต้องเขียน migration ไปรันที่ระบบเดิม',
        en: 'New tables cannot be added here; the migration has to run in the old system.',
      },
    },
    {
      title: {
        th: 'สูตรเงินมีชุดเดียว ใช้ทั้งหน้าจอและ server',
        en: 'One set of money formulas for screen and server',
      },
      why: {
        th: 'ยอดที่เห็นตอนกรอกกับยอดที่บันทึกมาจากสูตรเดียวกัน ถ้าเขียนแยก แค่ปัดเศษต่างกัน สตางค์ก็ไม่ตรงแล้ว',
        en: 'The total on screen and the saved total use the same formula. Written twice, one rounding difference and they stop matching.',
      },
      price: {
        th: 'ไฟล์สูตรแตะฐานข้อมูลไม่ได้ ส่วนที่โหลดข้อมูลต้องแยกไฟล์',
        en: 'Formula files cannot touch the database, so loading data needs its own file.',
      },
    },
    {
      title: { th: 'ล็อกแถวก่อนออกเลขเอกสารทุกครั้ง', en: 'Lock the row before issuing a document number' },
      why: {
        th: 'ระบบเก่ากับระบบใหม่ใช้ตัวนับเลขเดียวกัน ถ้าไม่ล็อก สองคนกดอนุมัติพร้อมกันอาจได้เลขซ้ำ',
        en: 'Old and new systems share one counter. Without the lock, two approvals at the same moment could get the same number.',
      },
      price: {
        th: 'คนที่กดพร้อมกันต้องรออีกคนบันทึกเสร็จก่อน',
        en: 'People who press at the same moment wait for each other.',
      },
    },
  ],
  tree: [
    {
      name: 'src/',
      note: { th: 'โค้ดทั้งหมดของระบบ', en: 'All the application code' },
      logo: 'nextdotjs',
      why: {
        th: 'ข้างในแยกหน้าเว็บ กติกาฝั่ง server ชิ้นส่วนหน้าจอ และฟังก์ชันกลาง แก้หน้าตาแล้วไม่ไปโดนกติกาบัญชี',
        en: 'Pages, server rules, UI parts and shared helpers are separate, so a visual change does not touch accounting rules.',
      },
      worksWith: ['docesacc'],
      children: [
        {
          name: 'app/',
          note: { th: 'หน้าเว็บและเส้นทางของ Next.js', en: 'Pages and routes in Next.js' },
          logo: 'nextdotjs',
          why: {
            th: 'ไฟล์หน้าทำแค่โหลดข้อมูลแล้วส่งต่อ กติกาอยู่ใน server เปลี่ยนเมนูหรือ URL จึงไม่กระทบวิธีคิดเงิน',
            en: 'Page files only load data and pass it on. Rules live in server, so moving a menu or URL never changes the maths.',
          },
          worksWith: ['src/server', 'src/components'],
          children: [
            {
              name: '(app)/',
              note: { th: 'ทุกหน้าที่ต้องล็อกอินก่อน', en: 'Every page behind login' },
              logo: 'nextdotjs',
              why: {
                th: 'ใช้เมนูและแถบบนร่วมกันชุดเดียว หน้าล็อกอินกับหน้าทดลองอยู่นอกโฟลเดอร์นี้ จึงไม่มีเมนูติดไปด้วย',
                en: 'These pages share one menu and top bar. Login and test pages sit outside, so they do not get the menu.',
              },
              worksWith: ['src/server/auth', 'src/components'],
              children: [
                {
                  name: 'inbox/',
                  note: {
                    th: 'งานที่รอทำต่อ รวมทุกชนิดเอกสาร',
                    en: 'Work waiting for action, all document types',
                  },
                  why: {
                    th: 'ใบเสนอราคา ใบแจ้งหนี้ และใบเบิกอยู่คนละเมนู ถ้าไม่มีหน้านี้ ต้องไล่เปิดทุกเมนูถึงจะรู้ว่าอะไรค้าง',
                    en: 'Quotes, invoices and expenses have separate menus. Without this page, finding what is stuck means opening each one.',
                  },
                  worksWith: ['src/lib/doc-status.ts', 'src/server/accounting'],
                },
                {
                  name: 'quotations/',
                  note: { th: 'รายการและฟอร์มใบเสนอราคา', en: 'Quotation list and form' },
                  worksWith: ['src/server/accounting/quotation', 'src/components'],
                },
                {
                  name: 'invoices/',
                  note: { th: 'ใบแจ้งหนี้ แยกมัดจำกับส่วนที่เหลือ', en: 'Invoices, split into deposit and balance' },
                  worksWith: ['src/server/accounting/_shared', 'src/server/pdf'],
                },
                {
                  name: 'expenses/',
                  note: { th: 'ใบเบิก ตรวจ อนุมัติ และจ่าย', en: 'Expense requests: check, approve, pay' },
                  worksWith: ['src/server/accounting/expense'],
                },
                {
                  name: 'reports/',
                  note: { th: 'ยอดขาย และหน้าตรวจความสอดคล้อง', en: 'Sales figures and the reconcile page' },
                  worksWith: ['src/server/accounting/reconcile'],
                },
              ],
            },
            {
              name: 'api/',
              note: {
                th: 'ใช้เฉพาะส่งไฟล์ PDF รูป และ Excel',
                en: 'Only for sending PDF, image and Excel files',
              },
              logo: 'nextdotjs',
              why: {
                th: 'การบันทึกใช้ Server Actions ทั้งหมด เหลือที่นี่ไว้ส่งไฟล์ ซึ่งต้องมี URL ให้เปิดหรือดาวน์โหลด',
                en: 'Saving goes through Server Actions. This is left for files, which need a URL to open or download.',
              },
              worksWith: ['src/server/pdf', 'src/server/auth'],
            },
          ],
        },
        {
          name: 'server/',
          note: { th: 'โค้ดที่รันฝั่ง server เท่านั้น', en: 'Code that runs only on the server' },
          logo: 'typescript',
          why: {
            th: 'ไฟล์ที่แตะฐานข้อมูลติดป้ายห้ามใช้ในเบราว์เซอร์ ถ้าหน้าจอเผลอดึงไปใช้ build จะไม่ผ่านตั้งแต่แรก',
            en: 'Files that touch the database are marked server-only. If a screen imports one by mistake, the build fails.',
          },
          worksWith: ['src/lib', 'src/app'],
          children: [
            {
              name: 'accounting/',
              note: { th: 'กติกาบัญชี แยกโฟลเดอร์ตามเอกสาร', en: 'Accounting rules, one folder per document' },
              logo: 'typescript',
              why: {
                th: 'ใบแต่ละชนิดมีขั้นอนุมัติไม่เหมือนกัน แยกแล้วแก้ขั้นของใบเบิกได้ โดยใบแจ้งหนี้ไม่เปลี่ยนตาม',
                en: 'Each document has its own approval steps, so changing the expense steps leaves invoices as they were.',
              },
              worksWith: ['src/server/db', 'src/server/auth', 'src/lib/money-core.ts', 'docesacc'],
              children: [
                {
                  name: 'quotation/',
                  note: { th: 'ใบเสนอราคา ตั้งแต่ร่างจนรู้ผลขาย', en: 'Quotations, from draft to sales result' },
                  logo: 'typescript',
                  why: {
                    th: 'ใบแจ้งหนี้ ใบส่งของ และ PDF เริ่มจากใบเสนอราคา หลายส่วนจึงอ่านข้อมูลจากโฟลเดอร์นี้',
                    en: 'Invoices, delivery notes and PDFs start from a quotation, so many parts read their data from here.',
                  },
                  worksWith: [
                    'src/app/(app)/quotations',
                    'src/server/pdf',
                    'src/server/accounting/document-number.ts',
                  ],
                },
                {
                  name: 'expense/',
                  note: { th: 'ใบเบิก และตารางว่าใครทำขั้นไหนได้', en: 'Expenses, and who may take which step' },
                  logo: 'typescript',
                  why: {
                    th: 'เขียนสิทธิ์ทั้ง 11 ขั้นเป็นตาราง ไม่ใช่ if ซ้อนกัน กติกาเปลี่ยนก็แก้แถวเดียว และเทสต์ครบทุกแถวได้',
                    en: 'All 11 steps are rows in a table, not nested ifs. A rule change edits one row, and tests cover every row.',
                  },
                  worksWith: ['src/app/(app)/expenses', 'src/server/auth'],
                },
                {
                  name: 'reconcile/',
                  note: {
                    th: 'กติกาหาใบที่ยอดหรือสถานะไม่ตรงกัน',
                    en: 'Rules that find mismatched totals or status',
                  },
                  logo: 'typescript',
                  why: {
                    th: 'ตรวจด้วยสูตรเงินตัวเดียวกับตอนออกใบ ถ้าเขียนสูตรตรวจแยก จะแยกไม่ออกว่าใบผิดหรือตัวตรวจผิด',
                    en: 'It checks with the same formula used to issue documents. A second one could itself be the thing that is wrong.',
                  },
                  worksWith: ['src/lib/money-core.ts', 'src/app/(app)/reports'],
                },
                {
                  name: '_shared/',
                  note: {
                    th: 'เรื่องที่ทุกใบใช้ เช่น ยกเลิก และวันที่',
                    en: 'What every document needs: cancelling, dates',
                  },
                  logo: 'typescript',
                  why: {
                    th: 'ยกเลิกใบหนึ่งต้องไล่ดูใบที่ออกต่อกันทั้งสาย ถ้าแยกทำทีละชนิด จะมีใบที่ค้างอยู่โดยไม่มีต้นทาง',
                    en: 'Cancelling one document means walking the whole chain. Handled per type, some would be left without a source.',
                  },
                  worksWith: ['src/server/accounting/quotation', 'src/server/db'],
                },
                {
                  name: 'document-number.ts',
                  note: { th: 'ออกเลขเอกสารแบบล็อกแถว', en: 'Issues document numbers with a row lock' },
                  logo: 'typescript',
                  why: {
                    th: 'ออกเลขในรอบเดียวกับการบันทึกใบ ถ้าบันทึกไม่สำเร็จ เลขก็ถูกคืน ไม่มีเลขหายกลางทาง',
                    en: 'The number is issued in the same step that saves the document. If the save fails, the number is given back.',
                  },
                  worksWith: ['src/server/db', 'src/server/accounting/_shared'],
                },
              ],
            },
            {
              name: 'auth/',
              note: {
                th: 'ล็อกอินร่วมกับระบบเดิม และเช็กสิทธิ์',
                en: 'Login shared with the old system, plus access',
              },
              logo: 'typescript',
              why: {
                th: 'ทุกคำสั่งบันทึกผ่านตัวเช็กสิทธิ์ตัวเดียวกัน ไม่ต้องพึ่งว่าแต่ละหน้าจำได้ไหมว่าต้องเช็ก',
                en: 'Every save goes through one access check, so it does not rely on each page remembering to do it.',
              },
              worksWith: ['src/server/accounting', 'src/server/db'],
            },
            {
              name: 'db/',
              note: { th: 'ตัวต่อ MariaDB และ schema 42 ตาราง', en: 'MariaDB client and 42 table schemas' },
              logo: 'drizzle',
              why: {
                th: 'schema อ่านมาจากฐานข้อมูลจริง ไม่ได้ใช้สร้างตาราง เพราะตารางเป็นของระบบเดิม',
                en: 'The schema is read from the real database, never used to create tables, because the old system owns them.',
              },
              worksWith: ['laravel-migrations', 'src/server/accounting'],
            },
            {
              name: 'pdf/',
              note: {
                th: 'แบบเอกสาร ฟอนต์ไทย และการจัดหน้า',
                en: 'Document templates, Thai fonts and page layout',
              },
              logo: 'react',
              why: {
                th: 'สระและวรรณยุกต์ไทยเพี้ยนง่ายใน PDF เลยมีฟอนต์ เทสต์จัดหน้า และคู่มือของตัวเองอยู่ในโฟลเดอร์',
                en: 'Thai vowels and tone marks break easily in PDFs, so this folder has its own fonts, layout tests and guide.',
              },
              worksWith: ['src/app/api', 'src/server/accounting/quotation'],
            },
            {
              name: 'rd/',
              note: { th: 'ค้นข้อมูลผู้เสียภาษีจากกรมสรรพากร', en: 'Taxpayer lookup from the Revenue Department' },
              logo: 'typescript',
              why: {
                th: 'เป็นบริการภายนอกที่เปลี่ยนรูปแบบหรือล่มได้ แยกและเก็บผลไว้ใช้ซ้ำ จึงไม่ต้องถามใหม่ทุกครั้ง',
                en: 'An outside service can change or go down. It is kept apart with saved results, so it is not asked every time.',
              },
              worksWith: ['src/server/db'],
            },
          ],
        },
        {
          name: 'components/',
          note: { th: 'ชิ้นส่วนหน้าจอ แยกตามเอกสาร', en: 'UI parts, grouped by document' },
          logo: 'shadcnui',
          why: {
            th: 'ชื่อโฟลเดอร์ตรงกับชนิดเอกสารใน server เห็นปัญหาที่ใบแจ้งหนี้ ก็รู้ว่าต้องเปิดโฟลเดอร์ไหนทั้งสองฝั่ง',
            en: 'Folder names match the document types in server, so an invoice problem points to the right folder on both sides.',
          },
          worksWith: ['src/app/(app)', 'src/lib', 'src/server/accounting'],
          children: [
            {
              name: '_shared/',
              note: { th: 'ตัวกรอง ตาราง และหลักฐานที่ใช้ร่วมกัน', en: 'Shared filters, tables and evidence files' },
              logo: 'react',
              why: {
                th: 'หน้ารายการเอกสารใช้ตัวกรองชุดเดียวกัน พนักงานใช้หน้าหนึ่งเป็นแล้ว หน้าอื่นก็ใช้เป็นด้วย',
                en: 'Document lists use the same filters, so staff who learn one page can use the others.',
              },
              worksWith: ['src/server/accounting/_shared', 'src/lib/doc-status.ts'],
            },
          ],
        },
        {
          name: 'lib/',
          note: { th: 'ฟังก์ชันที่ใช้ได้ทั้งหน้าจอและ server', en: 'Helpers used by both screen and server' },
          logo: 'typescript',
          why: {
            th: 'ไม่แตะฐานข้อมูลเลย ฟอร์มจึงเรียกคำนวณสดในเบราว์เซอร์ได้ ด้วยโค้ดเดียวกับที่ server ใช้',
            en: 'Nothing here touches the database, so a form can calculate live in the browser with the code the server uses.',
          },
          worksWith: ['src/server', 'src/components'],
          children: [
            {
              name: 'money-core.ts',
              note: { th: 'สูตรเงินชุดเดียวของทั้งระบบ', en: 'The one set of money formulas' },
              logo: 'typescript',
              why: {
                th: 'ย้ายสูตรมาจากระบบเดิมและต้องตรงทุกสตางค์ เลขเงินเก็บเป็นข้อความ เพราะเลขทศนิยมปกติปัดเพี้ยนได้',
                en: 'Ported from the old system and must match to the satang. Money is kept as text because ordinary decimals can drift.',
              },
              worksWith: ['src/server/accounting', 'src/components', 'docesacc'],
            },
            {
              name: 'doc-status.ts',
              note: { th: 'ชื่อสถานะและสีของเอกสาร', en: 'Document status names and colours' },
              logo: 'typescript',
              why: {
                th: 'ระบบเก็บสถานะเป็นรหัสอังกฤษ แล้วแปลเป็นคำไทยกับสีที่ไฟล์นี้ แต่ละหน้าจึงเรียกสถานะเหมือนกัน',
                en: 'Status is stored as an English code. This file turns it into Thai words and colours, so pages agree.',
              },
              worksWith: ['src/components', 'src/app/(app)/inbox'],
            },
          ],
        },
      ],
    },
    {
      name: 'docesacc/',
      note: { th: 'พิมพ์เขียวระบบ 12 บท เขียนก่อนลงโค้ด', en: 'A 12-chapter blueprint written before the code' },
      logo: 'markdown',
      why: {
        th: 'สูตรเงินและขั้นตอนเอกสารต้องตรงกับระบบเดิม เขียนให้ชัดก่อน จะได้ไม่ต้องเดากติกาจากโค้ดเก่าทีละจุด',
        en: 'Money rules and document steps must match the old system. Writing them down first avoids guessing from old code.',
      },
      worksWith: ['src/server/accounting', 'src/lib/money-core.ts'],
    },
    {
      name: 'laravel-migrations/',
      note: { th: 'migration ที่เตรียมไว้ไปรันในระบบเดิม', en: 'Migrations prepared for the old system' },
      logo: 'laravel',
      why: {
        th: 'ฐานข้อมูลใช้ร่วมกันหลายระบบ ถ้าต่างคนต่างแก้ตาราง ระบบอื่นจะพัง จึงต้องส่งไปรันที่เจ้าของที่เดียว',
        en: 'Several systems share this database. If each changed tables on its own, others would break, so one owner runs them.',
      },
      worksWith: ['src/server/db'],
    },
    {
      name: '.claude',
      note: { th: 'บันทึกปัญหาที่เคยเจอ และกฎเขียนโค้ด', en: 'Notes on past problems, and coding rules' },
      logo: 'claude',
      why: {
        th: 'บั๊กที่เสียเวลาหาถูกจดไว้เป็นไฟล์สั้น ๆ รอบหน้าทั้งคนและ AI เปิดอ่านก่อน จะได้ไม่พลาดเรื่องเดิม',
        en: 'Bugs that cost real time are written up as short notes, read first by people and AI to avoid a repeat.',
      },
      worksWith: ['CLAUDE.md'],
    },
    {
      name: 'CLAUDE.md',
      note: { th: 'คู่มือให้ AI agent อ่านก่อนแก้โค้ด', en: 'What an AI agent reads before changing code' },
      logo: 'markdown',
      why: {
        th: 'ข้อห้ามสำคัญอยู่ที่นี่ เช่น ห้ามแก้ตารางจาก repo นี้ เพราะพลาดครั้งเดียวกระทบทุกระบบที่ใช้ฐานเดียวกัน',
        en: 'It lists the hard limits, such as never changing tables from this repo, since one slip affects every system on that database.',
      },
      worksWith: ['docesacc', '.claude', 'src/server/db'],
    },
  ],
};
