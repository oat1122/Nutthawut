export default {
  root: 'BidLow',
  summary: {
    th: 'แบ่งเป็น server กับ client เรื่องเงินให้ server คิดทั้งหมด',
    en: 'Split into server and client, with every money decision on the server',
  },
  reasons: [
    {
      title: { th: 'คิดเงินที่ server ที่เดียว หน้าเว็บแค่แสดง', en: 'Money is worked out on the server only' },
      why: {
        th: 'ทศนิยมใน JavaScript คลาดเคลื่อนได้ และค่าที่คิดในเบราว์เซอร์ก็แก้ได้ ยอดทุกยอดจึงต้องมาจาก server',
        en: 'JavaScript decimals can drift and anything worked out in a browser can be changed, so every total comes from the server',
      },
      price: {
        th: 'หน้าเว็บคิดยอดเองไม่ได้เลย ต้องรอ server ส่งมาทุกครั้ง',
        en: 'The web page can never total anything itself, it always waits for the server',
      },
    },
    {
      title: { th: 'แยกโฟลเดอร์ตามเรื่อง ไม่แยกตามชนิดไฟล์', en: 'Folders follow the topic, not the file type' },
      why: {
        th: 'สินเชื่อ ผู้ใช้ และไฟล์แนบอยู่คนละโฟลเดอร์ แก้กฎดอกเบี้ยแล้วไม่ไปโดนระบบเข้าสู่ระบบ',
        en: 'Loans, users and files sit apart, so changing an interest rule does not touch sign-in',
      },
      price: {
        th: 'แต่ละเรื่องมี handler, service, repository ของตัวเอง ไฟล์จึงเยอะขึ้น',
        en: 'Each topic has its own handler, service and repository, so there are more files',
      },
    },
    {
      title: { th: 'เขียน SQL เอง แล้วให้ sqlc สร้างโค้ด Go', en: 'SQL is written by hand, sqlc writes the Go' },
      why: {
        th: 'เห็น SQL จริงที่วิ่งเข้าฐานข้อมูล และคอลัมน์เงินกลายเป็นเลขทศนิยมตรงตัวทุกครั้ง',
        en: 'The real SQL is visible, and money columns always become exact decimals',
      },
      price: {
        th: 'แก้ตารางหรือ SQL แล้วต้องสั่งสร้างโค้ดใหม่ทุกครั้ง',
        en: 'Any table or SQL change means generating the code again',
      },
    },
  ],
  tree: [
    {
      name: 'server/',
      note: {
        th: 'API ด้วย Go ถือกฎและการคำนวณเงินทั้งหมด',
        en: 'Go API that holds the rules and all the money maths',
      },
      logo: 'go',
      why: {
        th: 'กฎของโปรเจกต์คือคิดเงินที่นี่ที่เดียว ถ้าหน้าเว็บคิดเองด้วย จะมีตัวเลขสองชุดที่ไม่ตรงกันได้',
        en: 'The project rule is to work out money here only. If the web page did it too, two sets of numbers could disagree',
      },
      worksWith: ['client', 'docker-compose.yml'],
      children: [
        {
          name: 'internal/',
          note: { th: 'โค้ดหลัก หนึ่งโฟลเดอร์ต่อหนึ่งเรื่อง', en: 'Main code, one folder per topic' },
          why: {
            th: 'เรื่องหนึ่งมีครบตั้งแต่รับคำขอถึงอ่านฐานข้อมูล จะแก้เรื่องไหนก็เปิดโฟลเดอร์เดียว ไม่ต้องไล่หาทั้งโปรเจกต์',
            en: 'Each topic is complete, from request to database, so a change means opening one folder and not searching the whole project',
          },
          worksWith: ['server/main.go'],
          children: [
            {
              name: 'identity/',
              note: { th: 'สมัคร เข้าสู่ระบบ และจัดการผู้ใช้', en: 'Sign-up, sign-in and user admin' },
              why: {
                th: 'กฎว่าใครแก้บัญชีใครได้ ไม่ผูกกับฐานข้อมูลหรือ HTTP จึงทดสอบได้โดยไม่ต้องเปิดฐานข้อมูลจริง',
                en: 'The rules on who may edit whom do not depend on the database or HTTP, so they can be tested without a real database',
              },
              worksWith: ['server/internal/platform', 'server/internal/db', 'client/src/app'],
            },
            {
              name: 'lending/',
              note: {
                th: 'ลูกหนี้ นายหน้า สัญญา และการชำระเงิน',
                en: 'Borrowers, brokers, contracts and payments',
              },
              why: {
                th: 'สูตรดอกเบี้ยและยอดค้างอยู่ในฟังก์ชันเดียว ถ้าเขียนกระจายหลายที่ ยอดแต่ละหน้าอาจไม่ตรงกัน',
                en: 'Interest and balance come from one function. Spread over several places, the totals could differ from page to page',
              },
              worksWith: ['server/internal/upload', 'server/internal/db', 'server/internal/platform'],
            },
            {
              name: 'upload/',
              note: { th: 'เก็บไฟล์แนบ และเช็กว่าใครเปิดดูได้', en: 'Stores files and checks who may open them' },
              why: {
                th: 'ที่เก็บไฟล์แยกจากกฎการใช้ไฟล์ จะย้ายจากดิสก์ไป S3 ก็เปลี่ยนแค่ตัวเก็บ เรื่องสินเชื่อไม่ต้องแก้',
                en: 'Storage is separate from the rules for using files, so moving from disk to S3 changes the store only, not lending',
              },
              worksWith: ['server/internal/lending', 'server/internal/db'],
            },
            {
              name: 'platform/',
              note: { th: 'ของกลางที่ทุกเรื่องใช้ร่วมกัน', en: 'Shared parts every topic uses' },
              why: {
                th: 'การเช็กสิทธิ์กับรูปแบบคำตอบมีชุดเดียว ถ้าแต่ละเรื่องเขียนเอง จะมีบางหน้าที่ลืมเช็กได้',
                en: 'There is one permission check and one reply format. If each topic wrote its own, one could forget the check',
              },
              worksWith: ['server/internal/identity', 'server/internal/lending', 'server/internal/upload'],
              children: [
                {
                  name: 'httpx/',
                  note: { th: 'ด่านเดียวที่ทุกคำขอต้องผ่าน', en: 'The one gate every request goes through' },
                  why: {
                    th: 'ค่าเริ่มต้นคือต้องเข้าสู่ระบบ หน้าไหนเปิดให้คนนอกต้องระบุเอง ถ้าลืมก็ยังปิดอยู่',
                    en: 'Sign-in is required by default and public pages must say so. If someone forgets, the door stays closed',
                  },
                  worksWith: ['server/internal/platform/auth'],
                },
                {
                  name: 'auth/',
                  note: { th: 'บทบาททั้ง 5 และ token เข้าสู่ระบบ', en: 'The five roles and the sign-in token' },
                  why: {
                    th: 'ลูกหนี้ ผู้ประเมิน และนายทุนเป็นคนละฝ่าย ไม่มีใครสูงกว่าใคร มีแค่ทีมดูแลที่มีลำดับขั้น',
                    en: 'Borrower, appraiser and investor are different sides, none above another. Only the staff roles are ranked',
                  },
                  worksWith: ['client/src/lib/roles.ts', 'server/internal/platform/httpx'],
                },
                {
                  name: 'postgres/',
                  note: { th: 'การเชื่อมต่อฐานข้อมูลที่ใช้ร่วมกัน', en: 'The shared database connection' },
                  why: {
                    th: 'ตั้งให้อ่านเงินเป็นเลขทศนิยมตรงตัวทุกครั้ง ถ้าขาดส่วนนี้ เศษสตางค์เพี้ยนได้โดยไม่มีอะไรเตือน',
                    en: 'It makes every read of money an exact decimal. Without it, small amounts could go wrong with no warning',
                  },
                  worksWith: ['server/main.go'],
                },
              ],
            },
            {
              name: 'db/',
              note: {
                th: 'โค้ด Go ที่ sqlc สร้างให้ ไม่แก้ด้วยมือ',
                en: 'Go code made by sqlc, never edited by hand',
              },
              why: {
                th: 'สร้างใหม่จาก SQL ได้ตลอด แยกไว้ต่างหากจะได้ไม่ปนกับโค้ดที่เขียนเอง',
                en: 'It can be rebuilt from the SQL at any time, so it is kept apart from hand-written code',
              },
              worksWith: ['server/db', 'server/sqlc.yaml'],
            },
          ],
        },
        {
          name: 'db/',
          note: { th: 'ตารางและคำสั่ง SQL ที่เขียนเอง', en: 'Tables and SQL written by hand' },
          logo: 'postgresql',
          why: {
            th: 'เป็นต้นทางของข้อมูลทั้งระบบ โค้ดใน internal/db สร้างจากที่นี่ จึงแก้ตารางที่จุดเดียว',
            en: 'This is the source for all data. The code in internal/db is made from it, so tables change in one place',
          },
          worksWith: ['server/internal/db', 'server/sqlc.yaml'],
          children: [
            {
              name: 'migrations/',
              note: {
                th: 'ประวัติการเปลี่ยนตาราง มีไฟล์ย้อนกลับ',
                en: 'Table changes in order, each with an undo file',
              },
              why: {
                th: 'เก็บเฉพาะรายการจ่ายจริง ไม่เก็บยอดค้างแยก ยอดที่คำนวณออกมาจึงตรงกับรายการเสมอ',
                en: 'Only real payments are stored, not the balance, so the calculated balance always matches the list',
              },
              worksWith: ['server/internal/lending'],
            },
            {
              name: 'queries/',
              note: { th: 'คำสั่ง SQL แยกไฟล์ตามเรื่อง', en: 'SQL split into one file per topic' },
              why: {
                th: 'sqlc ตรวจ SQL กับตารางก่อนสร้างโค้ด ถ้าพิมพ์ชื่อคอลัมน์ผิดจะรู้ตั้งแต่ตอนนั้น ไม่ต้องรอพังตอนใช้จริง',
                en: 'sqlc checks the SQL against the tables first, so a wrong column name shows up then and not in real use',
              },
              worksWith: ['server/db/migrations', 'server/internal/db'],
            },
          ],
        },
        {
          name: 'docs/adr/',
          note: { th: 'บันทึกว่าตัดสินใจอะไร และเพราะอะไร', en: 'Notes on what was decided and why' },
          logo: 'markdown',
          why: {
            th: 'โค้ดบอกได้แค่ว่าทำอะไร ที่นี่บอกทางเลือกที่ไม่เอาและข้อเสียที่ยอมรับ คนมาทีหลังจะได้ไม่รื้อโดยไม่รู้เหตุผล',
            en: 'Code only shows what was done. These notes show the options turned down, so nobody undoes a choice without knowing why',
          },
          worksWith: ['server/internal/identity'],
        },
        {
          name: '.claude/skills/',
          note: { th: 'คู่มือให้ AI แยกตามชนิดงาน', en: 'Guides for AI, one per kind of task' },
          logo: 'claude',
          why: {
            th: 'งาน API ฐานข้อมูล และรีวิวมีคู่มือคนละเล่ม AI เปิดเฉพาะเล่มที่ตรงกับงาน ไม่ต้องอ่านกฎทั้งหมดทุกครั้ง',
            en: 'API, database and review work each have a guide, so the AI opens the one it needs and not every rule each time',
          },
          worksWith: ['server/CLAUDE.md'],
        },
        {
          name: 'main.go',
          note: { th: 'จุดเริ่มโปรแกรม ต่อทุกส่วนเข้าด้วยกัน', en: 'Start of the program, joins all the parts' },
          logo: 'go',
          why: {
            th: 'ไฟล์นี้มีแค่การต่อชิ้นส่วน ไม่มีกฎธุรกิจ เปิดไฟล์เดียวก็เห็นว่าลิงก์ไหนให้บทบาทไหนเข้า',
            en: 'It only joins parts and holds no business rules, so one file shows which role may open which address',
          },
          worksWith: [
            'server/internal/identity',
            'server/internal/lending',
            'server/internal/upload',
            'server/internal/platform',
          ],
        },
        {
          name: 'sqlc.yaml',
          note: { th: 'ตั้งค่าการแปลง SQL เป็นโค้ด Go', en: 'Settings for turning SQL into Go' },
          why: {
            th: 'กำหนดให้คอลัมน์เงินทุกช่องเป็นเลขทศนิยมตรงตัว คนเขียนไม่ต้องจำเอง',
            en: 'It makes every money column an exact decimal, so nobody has to remember to',
          },
          worksWith: ['server/db', 'server/internal/db'],
        },
        {
          name: 'CLAUDE.md',
          note: { th: 'กฎ 14 หัวข้อของฝั่ง server', en: 'Rules for the server side, in 14 topics' },
          logo: 'claude',
          why: {
            th: 'กฎเรื่องเงินและความปลอดภัยอยู่ที่เดียว ทั้งคนและ AI ทำงานตามชุดเดียวกัน',
            en: 'Money and security rules are in one place, so people and AI follow the same set',
          },
          worksWith: ['server/.claude/skills'],
        },
      ],
    },
    {
      name: 'client/',
      note: { th: 'หน้าเว็บ Next.js มีหน้าที่แสดงผล', en: 'Next.js web pages, there to show things' },
      logo: 'nextdotjs',
      why: {
        th: 'แยกจาก server เพราะหน้าเว็บไม่ถือกฎอะไรเลย ส่งสิ่งที่คนกรอกไป แล้วแสดงคำตอบที่ได้กลับมา',
        en: 'It is apart from the server because it holds no rules. It sends what people type and shows the answer',
      },
      worksWith: ['server'],
      children: [
        {
          name: 'src/',
          note: { th: 'โค้ดหน้าเว็บทั้งหมด', en: 'All the web code' },
          logo: 'react',
          children: [
            {
              name: 'app/',
              note: { th: 'หน้าเข้าสู่ระบบ สมัคร และจัดการผู้ใช้', en: 'Sign-in, sign-up and user admin pages' },
              why: {
                th: 'โฟลเดอร์คือที่อยู่ของหน้าเว็บ ส่วนของทีมดูแลอยู่ใต้ admin จึงเช็กสิทธิ์ครั้งเดียวได้ทั้งกลุ่ม',
                en: 'Folders are the page addresses. Staff pages sit under admin, so one check covers the whole group',
              },
              worksWith: ['client/src/components', 'client/src/hooks'],
            },
            {
              name: 'components/',
              note: { th: 'ปุ่ม ตาราง และกล่องแก้ไขผู้ใช้', en: 'Buttons, tables and user dialogs' },
              logo: 'shadcnui',
              why: {
                th: 'ชิ้นพื้นฐานแยกจากชิ้นของหน้าผู้ดูแล จะใช้ปุ่มหรือช่องกรอกแบบเดียวกันทุกหน้า ไม่ต้องทำใหม่',
                en: 'Basic pieces are apart from the admin ones, so every page shares the same buttons and fields',
              },
              worksWith: ['client/src/app', 'client/src/lib/roles.ts'],
            },
            {
              name: 'hooks/',
              note: { th: 'ดึงและอัปเดตข้อมูลให้หน้าจอ', en: 'Loads and updates data for the screens' },
              why: {
                th: 'พอแก้หรือลบผู้ใช้ ตารางโหลดข้อมูลใหม่จากจุดเดียว แต่ละหน้าไม่ต้องจำว่าต้องรีเฟรชอะไร',
                en: 'After a user is edited or deleted the table reloads from one place, so pages need not track what to refresh',
              },
              worksWith: ['client/src/lib/api.ts', 'client/src/app'],
            },
            {
              name: 'lib/',
              note: { th: 'ตัวเรียก API และของใช้ร่วม', en: 'The API caller and shared helpers' },
              worksWith: ['client/src/hooks'],
              children: [
                {
                  name: 'api.ts',
                  note: { th: 'ทางเดียวที่หน้าเว็บคุยกับ server', en: 'The only way the web talks to the server' },
                  logo: 'typescript',
                  why: {
                    th: 'ที่อยู่ server, token และการอ่าน error อยู่ไฟล์เดียว ถ้ารูปแบบคำตอบเปลี่ยนก็แก้ที่นี่จุดเดียว',
                    en: 'Server address, token and error reading sit in one file, so a new reply format is one fix',
                  },
                  worksWith: ['server/internal/platform/httpx'],
                },
                {
                  name: 'roles.ts',
                  note: { th: 'ชื่อบทบาท และปุ่มไหนควรกดได้', en: 'Role names and which buttons are active' },
                  logo: 'typescript',
                  why: {
                    th: 'ใช้ทำปุ่มที่กดไม่ได้ให้จางลงเท่านั้น คนตัดสินสิทธิ์จริงยังเป็น server',
                    en: 'It only greys out buttons that would be refused. The server still makes the real decision',
                  },
                  worksWith: ['server/internal/platform/auth', 'server/internal/identity'],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'docker-compose.yml',
      note: { th: 'เปิดฐานข้อมูลอย่างเดียว หรือทั้งระบบ', en: 'Starts just the database or the full system' },
      logo: 'docker',
      why: {
        th: 'บังคับให้เลือกโหมดก่อนเปิดเสมอ กันเปิดระบบขึ้นมาแค่ครึ่งเดียวโดยไม่ตั้งใจ',
        en: 'A mode must be picked every time, so nobody starts half a system by mistake',
      },
      worksWith: ['server', 'client'],
    },
    {
      name: 'CLAUDE.md',
      note: { th: 'ภาพรวมระบบและกฎที่ใช้ทั้งสองฝั่ง', en: 'System overview and rules for both sides' },
      logo: 'claude',
      why: {
        th: 'กฎว่าหน้าเว็บห้ามคิดเงินต้องรู้ทั้งสองฝั่ง จึงอยู่ชั้นบนสุด ส่วนกฎเฉพาะของแต่ละฝั่งแยกไว้ข้างใน',
        en: 'The rule that the web never works out money matters to both sides, so it sits at the top. Side rules live inside',
      },
      worksWith: ['server/CLAUDE.md', 'client'],
    },
    {
      name: 'README.md',
      note: { th: 'วิธีเปิดระบบแบบพัฒนาและแบบครบชุด', en: 'How to start it for development or in full' },
      logo: 'markdown',
      worksWith: ['docker-compose.yml'],
    },
  ],
};
