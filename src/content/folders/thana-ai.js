export default {
  root: 'thana-ai',
  summary: {
    th: 'เว็บ API และงานไฟล์แยกกัน คุยผ่านสัญญากลางชุดเดียว',
    en: 'Web, API and file work are split and talk through one shared contract',
  },
  reasons: [
    {
      title: { th: 'ให้ฐานข้อมูลกันสิทธิ์ ไม่ฝากไว้กับ AI', en: 'The database guards access, not the AI' },
      why: {
        th: 'AI อ่าน ERP ด้วยบัญชีฐานข้อมูลตามบทบาทของคนถาม ถ้าเขียนคำสั่งเกินสิทธิ์ ฐานข้อมูลก็ไม่ส่งข้อมูลให้',
        en: "The AI reads the ERP with a database account for the asker's role. If it asks for too much, the database returns nothing.",
      },
      price: {
        th: 'เพิ่มตารางหรือบทบาทใหม่ ต้องกำหนดสิทธิ์ให้ครบทุกครั้ง',
        en: 'Every new table or role needs its access written out',
      },
    },
    {
      title: {
        th: 'AI เตรียมให้ คนกดยืนยันก่อนลง ERP',
        en: 'AI prepares, a person approves before the ERP changes',
      },
      why: {
        th: 'ไม่มีเครื่องมือให้ AI กดอนุมัติเอง ถ้าอ่านแชทลูกค้าผิด ข้อมูลจะค้างอยู่ที่หน้ายืนยัน ไม่ลง ERP',
        en: 'The AI has no tool to approve. If it misreads a customer chat, the data stops at the approval page.',
      },
      price: {
        th: 'ต้องมีคนตรวจทุกใบ งานส่วนนี้จึงไม่จบเองอัตโนมัติ',
        en: 'Someone checks each one, so this part never runs fully on its own',
      },
    },
    {
      title: { th: 'ทั้งสามส่วนใช้สัญญากลางชุดเดียว', en: 'All three parts share one contract' },
      why: {
        th: 'เว็บ API และ worker เขียนคนละภาษา type กับเทสต์ที่อิงไฟล์กลาง ช่วยจับจุดที่ไม่ตรงกันก่อนขึ้นใช้จริง',
        en: 'Web, API and worker use different languages. Types and tests built on the shared files catch mismatches before release.',
      },
      price: {
        th: 'แก้ข้อมูลช่องเดียว ก็ต้องแก้สัญญาและสร้าง type ใหม่',
        en: 'Changing one field means editing the contract and regenerating types',
      },
    },
  ],
  tree: [
    {
      name: 'web/',
      note: { th: 'หน้าเว็บที่พนักงานใช้ แสดงผลอย่างเดียว', en: 'The web app staff use, display only' },
      logo: 'nextdotjs',
      why: {
        th: 'เว็บไม่ต่อฐานข้อมูลและไม่ถือกุญแจ AI ทุกอย่างขอผ่าน api การเช็กสิทธิ์กับเครดิตจึงไม่กระจายมาอยู่ที่หน้าจอ',
        en: 'The web has no database access and no AI keys. It asks the API for everything, so access and credit checks never spread into screens.',
      },
      worksWith: ['api', 'contracts/openapi'],
      children: [
        {
          name: 'src/',
          note: { th: 'โค้ดหน้าเว็บทั้งหมด', en: 'All front-end code' },
          logo: 'react',
          worksWith: ['web/e2e'],
          children: [
            {
              name: 'features/',
              note: { th: 'แยกตามเรื่องงาน 53 โฟลเดอร์', en: '53 folders, one per area of work' },
              logo: 'react',
              why: {
                th: 'หน้าจอ คำแปล และเทสต์ของเรื่องเดียวกันอยู่ด้วยกัน จะแก้ LINE ก็เปิดโฟลเดอร์เดียว ไม่ต้องไล่หาตามชนิดไฟล์',
                en: 'Screens, translations and tests of one topic sit together. To change LINE, open one folder instead of hunting by file type.',
              },
              worksWith: ['web/src/lib'],
              children: [
                {
                  name: 'chat/',
                  note: { th: 'แชทถามข้อมูลบริษัทและการ์ดคำตอบ', en: 'Company data chat and its answer cards' },
                  why: {
                    th: 'api ส่งคำตอบมาทีละส่วน หน้านี้แค่วาดเป็นตาราง กราฟ หรือการ์ด จึงไม่ต้องเรียก AI จากเบราว์เซอร์',
                    en: 'The API streams the answer and this folder only draws tables, charts and cards, so the browser never calls the AI.',
                  },
                  worksWith: ['api/internal/llm', 'web/src/lib'],
                },
                {
                  name: 'line/',
                  note: { th: 'โต๊ะตอบลูกค้า LINE พร้อมร่างจาก AI', en: 'LINE customer desk with AI drafts' },
                  why: {
                    th: 'ร่างของ AI อยู่ในการ์ดที่เขียนชัดว่ายังไม่ส่ง พนักงานกดใช้แล้วแก้ก่อนได้ จึงไม่ปนกับข้อความที่ส่งไปแล้ว',
                    en: 'AI drafts sit in a card marked as not sent. Staff press to use and edit them, so drafts never mix with sent messages.',
                  },
                  worksWith: ['web/src/lib'],
                },
              ],
            },
            {
              name: 'lib/',
              note: {
                th: 'ตัวเรียก API และ type ที่สร้างจากสัญญากลาง',
                en: 'API client and types made from the contract',
              },
              logo: 'typescript',
              why: {
                th: 'type สร้างจาก contracts ห้ามแก้มือ ถ้าสัญญาเปลี่ยนแล้วหน้าไหนยังใช้ของเก่า TypeScript จะฟ้องก่อนขึ้นจริง',
                en: 'Types come from contracts and are never edited by hand. If a screen still uses the old shape, TypeScript complains before release.',
              },
              worksWith: ['contracts/openapi'],
            },
          ],
        },
        {
          name: 'e2e/',
          note: { th: 'เทสต์หน้าจริงใน Chrome กับ API จำลอง', en: 'Tests real pages in Chrome with a fake API' },
          why: {
            th: 'รันได้โดยไม่ต้องมี server หรือ AI และจับได้ทันทีถ้าหน้าไหนเรียก AI ที่เสียเงินโดยไม่มีใครกด',
            en: 'Runs with no server and no AI, and catches any page that makes a paid AI call nobody clicked for.',
          },
          worksWith: ['web/src/features', 'web/src/lib'],
        },
      ],
    },
    {
      name: 'api/',
      note: { th: 'API หลักภาษา Go ที่เว็บเรียกตัวเดียว', en: 'The one API the web calls, written in Go' },
      logo: 'go',
      why: {
        th: 'สิทธิ์ เครดิต และการเรียก AI ผ่านที่นี่ที่เดียว ถ้าให้เว็บหรือ worker ทำเองด้วย จะมีจุดที่ลืมเช็ก',
        en: 'Access, credits and AI calls all pass through here. If the web or worker did it too, a check would be missed somewhere.',
      },
      worksWith: ['web', 'worker', 'db', 'contracts/openapi'],
      children: [
        {
          name: 'cmd/',
          note: { th: 'จุดเริ่มของแต่ละโปรแกรม', en: 'Entry point of each program' },
          why: {
            th: 'ตรงนี้แค่ต่อส่วนต่าง ๆ เข้าด้วยกัน กฎของงานอยู่ใน internal หลายโปรแกรมจึงใช้กฎชุดเดียวได้ ไม่ต้องคัดลอก',
            en: 'This only wires parts together. The rules live in internal, so several programs share them without copies.',
          },
          worksWith: ['api/internal'],
          children: [
            {
              name: 'erpsync/',
              note: {
                th: 'คัดลอกข้อมูล ERP เข้า PostgreSQL ตลอดเวลา',
                en: 'Keeps a live copy of the ERP in PostgreSQL',
              },
              why: {
                th: 'AI กับหน้าจออ่านจากสำเนา ไม่ไปถามฐานข้อมูลจริงของ ERP คำถามหนัก ๆ จึงไม่ทำให้ระบบที่ใช้ทำงานอยู่ช้าลง',
                en: 'The AI and screens read the copy, not the real ERP database, so heavy questions do not slow the system people work in.',
              },
              worksWith: ['api/internal/erp', 'db'],
            },
          ],
        },
        {
          name: 'internal/',
          note: { th: 'กฎของงาน หนึ่งโฟลเดอร์ต่อหนึ่งเรื่อง', en: 'Business rules, one folder per topic' },
          logo: 'go',
          why: {
            th: 'ชื่อไฟล์ขึ้นต้นด้วยชื่อเรื่อง และไม่มีไฟล์ utils รวม ค้นคำว่า erp ก็เจอครบ ไม่ต้องเดาว่าอยู่ไฟล์ไหน',
            en: 'File names start with the topic and there is no shared utils file. Search for erp and it is all there.',
          },
          worksWith: ['db/queries'],
          children: [
            {
              name: 'erp/',
              note: { th: 'อ่านข้อมูล ERP ตามสิทธิ์ของคนถาม', en: "Reads ERP data within the asker's access" },
              logo: 'postgresql',
              why: {
                th: 'แต่ละบทบาทมีบัญชีฐานข้อมูลของตัวเอง AI ถามเกินสิทธิ์ก็ไม่ได้ข้อมูล ไม่ต้องหวังให้ prompt คอยห้าม',
                en: 'Each role has its own database account. The AI gets nothing beyond it, with no need to trust a prompt.',
              },
              worksWith: ['api/cmd/erpsync', 'api/internal/platform'],
              children: [
                {
                  name: 'erp_policy.go',
                  note: { th: 'กำหนดว่าบทบาทไหนเห็นข้อมูลอะไร', en: 'Says which role sees which data' },
                  logo: 'go',
                  why: {
                    th: 'จะให้ใครเห็นเพิ่มหรือน้อยลงแก้ที่ไฟล์นี้ไฟล์เดียว แล้วกลายเป็นสิทธิ์ในฐานข้อมูล ไม่ต้องไล่แก้ทีละหน้าจอ',
                    en: 'Widen or narrow access in this one file and it becomes database rights, instead of edits screen by screen.',
                  },
                  worksWith: ['api/cmd/erpsync'],
                },
              ],
            },
            {
              name: 'erpwrite/',
              note: { th: 'เขียนกลับ ERP หลังมีคนกดยืนยัน', en: 'Writes to the ERP after a person approves' },
              why: {
                th: 'แยกจาก erp ที่อ่านอย่างเดียว ปิดการเขียนทีละชนิดได้โดยไม่กระทบการอ่าน และ AI กดอนุมัติเองไม่ได้',
                en: 'Kept apart from the read-only erp folder. Each kind of write can be turned off alone, and the AI cannot approve.',
              },
              worksWith: ['api/internal/erp', 'api/internal/llm'],
            },
            {
              name: 'llm/',
              note: {
                th: 'ต่อ Claude และ OpenRouter ไว้ที่เดียว',
                en: 'One place that talks to Claude and OpenRouter',
              },
              logo: 'claude',
              why: {
                th: 'แชท บล็อก เว็บ สไลด์ และ LINE เรียก AI ผ่านตัวนี้ เปลี่ยนผู้ให้บริการก็แก้ที่เดียว ไม่ต้องไล่แก้ทุกเรื่อง',
                en: 'Chat, blog, sites, slides and LINE all call AI through it, so a provider change is made once.',
              },
              worksWith: ['api/internal/platform'],
            },
            {
              name: 'platform/',
              note: {
                th: 'ตัวต่อฐานข้อมูล คิว แคช และที่เก็บไฟล์',
                en: 'Adapters for database, queue, cache and files',
              },
              why: {
                th: 'ในนี้ห้ามมีกฎของงาน ไม่งั้นจะกลายเป็นที่รวมของจิปาถะที่ทุกเรื่องต้องพึ่ง แก้ทีก็กระทบหมด',
                en: 'No business rules allowed here. Otherwise it turns into a junk drawer that every topic depends on.',
              },
              worksWith: ['compose.yaml', 'contracts/openapi'],
            },
          ],
        },
      ],
    },
    {
      name: 'worker/',
      note: { th: 'งานไฟล์ที่ใช้เวลานาน เขียนด้วย Python', en: 'Slow file work, in Python' },
      logo: 'python',
      why: {
        th: 'อ่าน PDF หรือสร้าง PowerPoint ใช้เวลานาน แยกมารอในคิวแล้ว api ยังตอบแชทของคนอื่นได้ตามปกติ',
        en: "Reading a PDF or building a PowerPoint takes time. Queued here, the API keeps answering everyone else's chats.",
      },
      worksWith: ['api', 'contracts/jobs'],
      children: [
        {
          name: 'src/',
          note: { th: 'โค้ดของ worker', en: 'Worker code' },
          logo: 'python',
          worksWith: ['contracts/jobs'],
          children: [
            {
              name: 'thana_worker/',
              note: {
                th: 'หยิบงานจากคิว ทำเสร็จแล้วส่งผลกลับ',
                en: 'Takes jobs from the queue and sends results back',
              },
              logo: 'natsdotio',
              why: {
                th: 'worker ไม่แตะฐานข้อมูล ส่งผลให้ api เป็นคนบันทึก ตารางจึงมีเจ้าของเดียว ไม่มีสองส่วนเขียนทับกัน',
                en: 'The worker never touches the database. The API saves the result, so the tables have one owner and no clashing writes.',
              },
              worksWith: ['contracts/jobs', 'api/internal/platform'],
            },
          ],
        },
      ],
    },
    {
      name: 'contracts/',
      note: { th: 'สัญญากลางระหว่างเว็บ API และ worker', en: 'Shared contract between web, API and worker' },
      why: {
        th: 'สามส่วนเขียนคนละภาษา ถ้าไม่มีไฟล์กลาง ฝั่งหนึ่งเปลี่ยนชื่อข้อมูล อีกฝั่งจะไปพังตอนมีคนใช้งานจริง',
        en: 'Three parts, three languages. Without shared files, a renamed field on one side breaks the other in front of users.',
      },
      worksWith: ['web', 'api', 'worker'],
      children: [
        {
          name: 'openapi/',
          note: { th: 'สัญญาเว็บกับ API แยก 59 ไฟล์ตามเรื่อง', en: 'Web to API contract in 59 files by topic' },
          logo: 'openapiinitiative',
          why: {
            th: 'ไฟล์รวมยาวเกือบแสนบรรทัด จึงแก้ในไฟล์ย่อยแล้วให้ script รวม และมีเทสต์เช็กว่า API จริงตรงกับสัญญา',
            en: 'The merged file is almost 100,000 lines, so edits go in small files that a script joins. A test checks the real API against it.',
          },
          worksWith: ['web/src/lib', 'api/cmd'],
        },
        {
          name: 'jobs/',
          note: { th: 'รูปแบบข้อความของงานในคิว', en: 'Message format for each queued job' },
          logo: 'json',
          why: {
            th: 'Go กับ Python คุยกันผ่านคิวเท่านั้น ไฟล์นี้จึงบอกว่าแต่ละงานต้องส่งอะไรไป และได้อะไรกลับ',
            en: 'Go and Python only talk through the queue. These files say what each job sends and what comes back.',
          },
          worksWith: ['worker/src/thana_worker', 'api/internal'],
        },
      ],
    },
    {
      name: 'db/',
      note: { th: 'โครงตารางและคำสั่ง SQL', en: 'Table structure and SQL' },
      logo: 'postgresql',
      why: {
        th: 'มีแค่ Go ที่แก้ตารางได้ เว็บกับ worker ห้ามต่อฐานข้อมูลตรง จึงไม่มีใครเปลี่ยนตารางโดยที่ api ไม่รู้',
        en: "Only Go may change tables. The web and worker cannot connect directly, so no table changes behind the API's back.",
      },
      worksWith: ['api'],
      children: [
        {
          name: 'migrations/',
          note: { th: 'ประวัติการแก้ตาราง 474 ไฟล์ เรียงตามเลข', en: '474 numbered table changes' },
          why: {
            th: 'ก่อนขึ้นจริงจะลองเดินหน้า ถอยกลับ แล้วเดินหน้าใหม่บนฐานว่าง ถ้าเวอร์ชันใหม่มีปัญหาจะได้ถอยได้',
            en: 'Before release each one is applied, rolled back and applied again on an empty database, so a bad version can be undone.',
          },
          worksWith: ['db/queries'],
        },
        {
          name: 'queries/',
          note: { th: 'SQL ที่ sqlc แปลงเป็นโค้ด Go', en: 'SQL that sqlc turns into Go code' },
          why: {
            th: 'เขียน SQL ตรง ๆ ไม่ผ่าน ORM ถ้าตารางเปลี่ยนแล้วลืมสร้างโค้ดใหม่ การตรวจก่อนขึ้นจริงจะไม่ผ่าน',
            en: 'Plain SQL, no ORM. If a table changes and the code is not regenerated, the release check fails.',
          },
          worksWith: ['db/migrations', 'api/internal'],
        },
      ],
    },
    {
      name: 'docs/',
      note: { th: 'สเปกงาน บันทึกการตัดสินใจ และภาพหน้าจอ', en: 'Specs, decisions and screenshots' },
      logo: 'markdown',
      why: {
        th: 'สเปกกับข้อที่ตัดสินใจแล้วเก็บไว้ใน repo กลับมาดูได้ว่าตกลงกันไว้แบบไหน ไม่ต้องไล่อ่านแชทเก่า',
        en: 'Specs and settled decisions stay in the repo, so what was agreed can be checked without digging through old chats.',
      },
      worksWith: ['.claude'],
    },
    {
      name: '.claude/',
      note: { th: 'กฎของโปรเจกต์สำหรับ AI ที่ช่วยเขียนโค้ด', en: 'Project rules for the AI tools that help code' },
      logo: 'claude',
      why: {
        th: 'มี AI มากกว่าหนึ่งตัวช่วยเขียน กฎจึงเก็บต้นฉบับไว้ที่นี่ที่เดียว ไม่งั้นแต่ละตัวจะวางไฟล์กันคนละแบบ',
        en: 'More than one AI tool helps here, so the rules have one original. Otherwise each would lay files out its own way.',
      },
      worksWith: ['CLAUDE.md'],
      children: [
        {
          name: 'knowledge/',
          note: {
            th: 'บทเรียนจากบั๊กและวิธีที่ได้ผล กว่า 580 เรื่อง',
            en: 'Over 580 notes on bugs and fixes that worked',
          },
          logo: 'markdown',
          why: {
            th: 'เจอปัญหาแล้วจดอาการ สาเหตุ และวิธีแก้ เรื่องละไฟล์ งานถัดไปค้นเจอก่อนลงมือ ไม่ต้องเสียเวลาซ้ำ',
            en: 'Each note records symptom, cause and fix. The next task finds it by search instead of losing the time again.',
          },
          worksWith: ['CLAUDE.md'],
        },
      ],
    },
    {
      name: 'CLAUDE.md',
      note: { th: 'คู่มือเริ่มงาน วิธีรัน เทสต์ และข้อห้าม', en: 'Start here: how to run, test and what not to do' },
      logo: 'claude',
      why: {
        th: 'บอกคำสั่งของแต่ละส่วนและลำดับตอนแก้ตารางหรือสัญญา คนที่เพิ่งเข้ามาจึงไม่ต้องเดาว่าต้องสร้างไฟล์ไหนใหม่',
        en: "It lists each part's commands and the order for table or contract changes, so newcomers need not guess what to regenerate.",
      },
      worksWith: ['.claude', 'contracts', 'db'],
    },
    {
      name: 'compose.yaml',
      note: {
        th: 'เปิดฐานข้อมูล คิว แคช และที่เก็บไฟล์ในเครื่อง',
        en: 'Runs database, queue, cache and file storage locally',
      },
      logo: 'docker',
      why: {
        th: 'สั่งครั้งเดียวได้บริการครบชุดในเครื่อง ลองงานที่ต้องผ่านคิวหรืออัปไฟล์ได้เลย โดยไม่ไปยุ่งกับระบบจริง',
        en: 'One command starts every service on a laptop, so queued jobs and uploads can be tried without touching the live system.',
      },
      worksWith: ['db', 'api/internal/platform'],
    },
  ],
};
