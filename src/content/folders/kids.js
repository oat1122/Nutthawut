export default {
  root: 'Kids Practice',
  summary: {
    th: 'สอง repo เว็บกับเซิร์ฟเวอร์ คุยกันผ่านสัญญา API',
    en: 'Two repos, web and server, joined by one API contract',
  },
  reasons: [
    {
      title: { th: 'เขียนสัญญา API ก่อนเขียนโค้ด', en: 'The API contract comes before code' },
      why: {
        th: 'โค้ดรับคำขอใน Go กับ type ของเว็บสร้างจากไฟล์สัญญา ถ้าเปลี่ยนชื่อช่องแล้วแก้ไม่ครบ จะฟ้องตั้งแต่ตอน compile',
        en: 'Go handlers and web types are generated from the contract, so a half-done rename fails at compile time.',
      },
      price: {
        th: 'แก้สัญญาแล้วต้องคัดลอกไปอีก repo และสร้างโค้ดใหม่ทั้งสองฝั่ง',
        en: 'Every change is copied to the other repo and both sides regenerate',
      },
    },
    {
      title: { th: 'ฟังเสียงเปียโนที่เซิร์ฟเวอร์', en: 'The server listens for the piano' },
      why: {
        th: 'รอบที่เปิดไมค์ เวลาซ้อมคิดจากเสียงที่ส่งขึ้นมา หน้าเว็บส่งตัวเลขมาทับไม่ได้ ดาวจึงมาจากการซ้อมที่ได้ยินจริง',
        en: 'With the mic on, time comes from the uploaded sound. The page cannot overwrite it, so stars follow real practice.',
      },
      price: {
        th: 'ต้องอัปโหลดเสียงของเด็ก จึงต้องมีหน้าให้พ่อแม่ลบ และลบเองเมื่อครบ 14 วัน',
        en: 'Audio is uploaded, so parents can delete it and it expires after 14 days',
      },
    },
    {
      title: { th: 'แยกหน้าของเด็กกับหน้าของพ่อแม่', en: 'Child pages and parent pages are apart' },
      why: {
        th: 'ด่าน PIN อยู่ที่ layout ของพ่อแม่จุดเดียว หน้าใหม่ที่เพิ่มในโฟลเดอร์นั้นติด PIN ทันที ไม่ต้องใส่ทีละหน้า',
        en: 'The PIN gate sits in the parent layout, so any page added to that folder is locked from the start.',
      },
      price: {
        th: 'ชิ้นส่วนที่ใช้ทั้งสองฝั่งต้องย้ายออกไปไว้ที่ components',
        en: 'Parts used by both sides have to move out to components',
      },
    },
  ],
  tree: [
    {
      name: 'Kids-Practice-Api/',
      note: { th: 'เซิร์ฟเวอร์ Go คิดกติกาของบ้าน ดาว และเวลา', en: 'Go server for house rules, stars and time' },
      logo: 'go',
      why: {
        th: 'กติกาทั้งหมดคิดที่นี่ที่เดียว มือถือของลูกกับของพ่อแม่จึงเห็นดาวและเวลาเหลือเท่ากัน',
        en: 'Rules are worked out here only, so both phones show the same stars and time left.',
      },
      worksWith: ['Kids-Practice-App'],
      children: [
        {
          name: 'api/',
          note: { th: 'สัญญาระหว่างเว็บกับเซิร์ฟเวอร์', en: 'The contract between web and server' },
          logo: 'openapiinitiative',
          why: {
            th: 'คำขอที่ไม่ตรงสัญญาถูกตีกลับก่อนถึงโค้ดหลัก handler จึงไม่ต้องตรวจรูปแบบข้อมูลซ้ำเอง',
            en: 'Requests that break the contract are refused first, so handlers do not repeat those checks.',
          },
          worksWith: ['Kids-Practice-Api/internal/api', 'Kids-Practice-App/api'],
          children: [
            {
              name: 'openapi.yaml',
              note: { th: 'รายการ endpoint และรูปแบบข้อมูลทั้งหมด', en: 'Every endpoint and data shape' },
              logo: 'openapiinitiative',
              why: {
                th: 'endpoint ใหม่ลงไฟล์นี้ก่อน ระหว่างที่ยังไม่ได้ทำให้ตอบ 501 เว็บกับเซิร์ฟเวอร์จึงเริ่มงานพร้อมกันได้',
                en: 'New endpoints land here first and answer 501 until built, so both sides can start at once.',
              },
              worksWith: ['Kids-Practice-App/src/lib'],
            },
          ],
        },
        {
          name: 'cmd/',
          note: { th: 'จุดเริ่มของแต่ละโปรแกรม', en: 'One entry point per program' },
          logo: 'go',
          why: {
            th: 'ตอน build ของจริงหยิบแค่ cmd/api โปรแกรมเทรนกับวัดผลเสียงจึงไม่ติดขึ้นเซิร์ฟเวอร์ไปด้วย',
            en: 'The production build takes cmd/api only, so training tools never ship to the server.',
          },
          children: [
            {
              name: 'api/',
              note: { th: 'เซิร์ฟเวอร์หลัก กับตัวส่งแจ้งเตือน', en: 'Main server plus the notification worker' },
              logo: 'go',
              worksWith: ['Kids-Practice-Api/internal/api', 'Kids-Practice-Api/internal/push'],
            },
            {
              name: 'listen-train/',
              note: {
                th: 'เทรนตัวแยกเสียงเปียโนจากคลิปที่ติดป้ายแล้ว',
                en: 'Trains the piano detector on labelled clips',
              },
              logo: 'go',
              worksWith: ['Kids-Practice-Api/internal/listen'],
            },
            {
              name: 'listen-eval/',
              note: { th: 'สอบตัวแยกเสียงแล้วเขียนผลลงเอกสาร', en: 'Tests the detector and writes the report' },
              logo: 'go',
              why: {
                th: 'เรียกโค้ดฟังเสียงชุดเดียวกับเซิร์ฟเวอร์ คะแนนที่ได้จึงเป็นของตัวที่ใช้งานจริง ไม่ใช่ของตัวทดลองแยก',
                en: 'It calls the same listening code as the server, so the score belongs to what really runs.',
              },
              worksWith: ['Kids-Practice-Api/internal/listen', 'Kids-Practice-Api/docs/listen-eval.md'],
            },
          ],
        },
        {
          name: 'internal/',
          note: { th: 'โค้ดหลักของเซิร์ฟเวอร์ แยกตามหน้าที่', en: 'Core server code, split by job' },
          logo: 'go',
          why: {
            th: 'รับคำขอ ฐานข้อมูล ฟังเสียง และแจ้งเตือน แยก package กัน เครื่องมือเทรนจึงใช้ตัวฟังเสียงได้โดยไม่ต้องเปิดเว็บ',
            en: 'Requests, data, listening and push are separate packages, so training tools reuse listening without the web server.',
          },
          children: [
            {
              name: 'api/',
              note: { th: 'รับคำขอ แยกไฟล์ตามฟีเจอร์ มีเทสต์วางคู่', en: 'Handlers per feature, tests beside them' },
              logo: 'go',
              why: {
                th: 'เทสต์ชุดนี้ยิงกับ PostgreSQL จริง บั๊กเรื่องหักดาวซ้ำหรือขอพร้อมกันจึงเจอก่อนขึ้นจริง',
                en: 'These tests hit a real PostgreSQL, so double-spent stars show up before release.',
              },
              worksWith: [
                'Kids-Practice-Api/api',
                'Kids-Practice-Api/internal/db',
                'Kids-Practice-Api/internal/listen',
              ],
            },
            {
              name: 'db/',
              note: { th: 'คำสั่ง SQL และโค้ดที่ sqlc สร้างให้', en: 'SQL and the Go code sqlc generates' },
              logo: 'postgresql',
              children: [
                {
                  name: 'migrations/',
                  note: { th: 'ประวัติโครงตาราง ฝังไปกับโปรแกรม', en: 'Table history, built into the program' },
                  logo: 'postgresql',
                  why: {
                    th: 'เซิร์ฟเวอร์รันไฟล์ที่ค้างก่อนเปิดรับคำขอ โค้ดใหม่จึงไม่ไปเจอตารางแบบเก่า',
                    en: 'Pending files run before the server takes requests, so new code never meets old tables.',
                  },
                },
                {
                  name: 'queries.sql',
                  note: {
                    th: 'SQL ที่เขียนเอง ต้นทางของโค้ดเรียกฐานข้อมูล',
                    en: 'Hand-written SQL the data code comes from',
                  },
                  logo: 'postgresql',
                  why: {
                    th: 'sqlc เทียบ SQL กับ migrations ให้ ถ้าคอลัมน์หายหรือชนิดไม่ตรงจะรู้ก่อนรัน',
                    en: 'sqlc checks it against the migrations, so a missing column is caught before running.',
                  },
                  worksWith: ['Kids-Practice-Api/internal/db/migrations'],
                },
              ],
            },
            {
              name: 'listen/',
              note: { th: 'ฟังคลิปเสียงแล้วตอบว่าเป็นเปียโนไหม', en: 'Hears a clip and says if it is a piano' },
              logo: 'onnx',
              why: {
                th: 'ถ้าโมเดลเปิดไม่ขึ้น เซิร์ฟเวอร์ยังทำงาน คลิปถูกเก็บเป็น "ไม่ทราบ" แทนที่ทั้งระบบจะล่ม',
                en: 'If the model fails to load the server still runs and marks clips unknown.',
              },
              worksWith: ['Kids-Practice-Api/internal/api'],
            },
            {
              name: 'push/',
              note: { th: 'ส่งแจ้งเตือนเข้ามือถือ พลาดแล้วลองใหม่', en: 'Sends phone alerts and retries failures' },
              logo: 'go',
              why: {
                th: 'คำขอของลูกกับแจ้งเตือนถูกบันทึกพร้อมกัน แล้ว worker ค่อยส่ง เน็ตล่มตอนนั้นแจ้งเตือนก็ไม่หาย',
                en: 'The request and its alert are saved together, then a worker sends it, so an outage loses nothing.',
              },
              worksWith: ['Kids-Practice-Api/internal/db', 'Kids-Practice-App/public'],
            },
          ],
        },
        {
          name: 'docs/',
          note: { th: 'เหตุผลที่เลือก และผลทดสอบเสียง', en: 'Decisions and audio test results' },
          logo: 'markdown',
          why: {
            th: 'กติกาอย่างซ้อมเกินเป้าได้อะไร หรือเก็บเสียงกี่วัน อ่านจากโค้ดอย่างเดียวไม่รู้ว่าตั้งใจหรือพลาด',
            en: 'Code alone cannot tell whether a rule, like how long audio is kept, is meant or a mistake.',
          },
          children: [
            {
              name: 'decisions.md',
              note: { th: 'บันทึกการตัดสินใจ ทำแบบไหนและเพราะอะไร', en: 'Decision log: what was chosen and why' },
              logo: 'markdown',
              worksWith: ['Kids-Practice-Api/api/openapi.yaml'],
            },
            {
              name: 'listen-eval.md',
              note: { th: 'ผลสอบตัวฟังเสียง พร้อมจุดที่ยังพลาด', en: 'Detector results, weak spots included' },
              logo: 'markdown',
              why: {
                th: 'บอกตรงว่าเสียงทีวีปนแล้วจับเปียโนได้น้อยลง คนตั้งเกณฑ์จึงรู้ว่าควรเชื่อแค่ไหน',
                en: 'It says plainly that TV noise lowers detection, so limits are set with that known.',
              },
              worksWith: ['Kids-Practice-Api/cmd/listen-eval'],
            },
          ],
        },
        {
          name: 'README.md',
          note: { th: 'วิธีรัน สร้างโค้ดจากสัญญา และเทสต์', en: 'How to run, regenerate code and test' },
          logo: 'markdown',
        },
      ],
    },
    {
      name: 'Kids-Practice-App/',
      note: { th: 'เว็บที่ติดตั้งเป็นแอปได้ ทั้งฝั่งลูกและพ่อแม่', en: 'Installable web app for child and parent' },
      logo: 'nextdotjs',
      why: {
        th: 'แยก repo แล้วขึ้นเว็บใหม่ได้โดยไม่ต้องหยุดเซิร์ฟเวอร์ที่กำลังรับเสียงซ้อม',
        en: 'With its own repo, the web can be released while the server keeps taking practice audio.',
      },
      worksWith: ['Kids-Practice-Api'],
      children: [
        {
          name: 'api/',
          note: { th: 'สำเนาสัญญา และสคริปต์สร้าง type', en: 'Contract copy and the type generator' },
          logo: 'openapiinitiative',
          why: {
            th: 'มีสำเนาติด repo ไว้ จึงสร้าง type และ build เว็บได้โดยไม่ต้องมี repo ของเซิร์ฟเวอร์อยู่ข้างกัน',
            en: 'With a copy here, the web can generate types and build without the server repo.',
          },
          worksWith: ['Kids-Practice-Api/api/openapi.yaml', 'Kids-Practice-App/src/lib'],
        },
        {
          name: 'src/',
          note: { th: 'โค้ดหน้าเว็บทั้งหมด', en: 'All front-end code' },
          logo: 'typescript',
          why: {
            th: 'หน้าจอ ชิ้นส่วน และกติกา แยกสามชั้น กติกาจึงเทสต์ได้โดยไม่ต้องเปิดเบราว์เซอร์',
            en: 'Pages, parts and rules are three layers, so rules are tested without a browser.',
          },
          children: [
            {
              name: 'app/',
              note: { th: 'หน้าเว็บ แยกตามคนใช้', en: 'Pages, split by who uses them' },
              logo: 'nextdotjs',
              children: [
                {
                  name: 'kid/',
                  note: {
                    th: 'หน้าของลูก: แผน ซ้อม เกม โจทย์ รางวัล',
                    en: 'Child pages: plan, practice, games, rewards',
                  },
                  logo: 'react',
                  worksWith: ['Kids-Practice-App/src/components', 'Kids-Practice-App/src/lib'],
                },
                {
                  name: 'parent/',
                  note: { th: 'หน้าของพ่อแม่ ต้องใส่ PIN ก่อน', en: 'Parent pages, behind a PIN' },
                  logo: 'react',
                  why: {
                    th: 'layout ไฟล์เดียวเช็ก PIN ให้ทุกหน้า และล็อกเองเมื่อไม่มีคนแตะ ลูกหยิบเครื่องไปก็อนุมัติเวลาเองไม่ได้',
                    en: 'One layout checks the PIN for all pages and locks when idle, so a child cannot approve their own time.',
                  },
                  worksWith: ['Kids-Practice-App/src/components'],
                },
              ],
            },
            {
              name: 'components/',
              note: { th: 'ชิ้นส่วนหน้าจอ แยกโฟลเดอร์ตามเรื่อง', en: 'Screen parts, one folder per topic' },
              logo: 'react',
              why: {
                th: 'ภาพโจทย์ที่พ่อแม่เห็นตอนแต่งข้อสอบ เป็นชิ้นเดียวกับที่ลูกเห็นตอนทำ จึงไม่มีทางหน้าตาต่างกัน',
                en: 'The quiz picture parents preview is the same part the child sees, so the two cannot differ.',
              },
              worksWith: ['Kids-Practice-App/src/app/kid', 'Kids-Practice-App/src/app/parent'],
            },
            {
              name: 'lib/',
              note: {
                th: 'กติกาฝั่งเว็บและการเรียก API มีเทสต์วางคู่',
                en: 'Web rules and API calls, tests alongside',
              },
              logo: 'typescript',
              worksWith: ['Kids-Practice-App/api'],
              children: [
                {
                  name: 'chunks.ts',
                  note: { th: 'คิวส่งเสียงซ้อมขึ้นเซิร์ฟเวอร์', en: 'Queue that uploads practice audio' },
                  logo: 'typescript',
                  why: {
                    th: 'คลิปพักไว้ในเครื่องจนเซิร์ฟเวอร์ตอบรับ เน็ตหลุดกลางรอบแล้วส่งต่อได้ ลูกไม่ต้องซ้อมใหม่',
                    en: 'Clips wait on the phone until the server confirms, so a dropout does not cost the child a round.',
                  },
                  worksWith: ['Kids-Practice-App/public/worklets', 'Kids-Practice-Api/internal/listen'],
                },
              ],
            },
          ],
        },
        {
          name: 'public/',
          note: {
            th: 'ไฟล์ที่เบราว์เซอร์โหลดตรง: ออฟไลน์ อัดเสียง',
            en: 'Files loaded directly: offline and recorder',
          },
          why: {
            th: 'ตัวทำงานออฟไลน์กับตัวอัดเสียงเบราว์เซอร์เรียกด้วยที่อยู่ไฟล์ตรง ๆ ถ้ารวมไปกับโค้ดหน้าเว็บจะโหลดไม่เจอ',
            en: 'The browser loads the offline worker and recorder by address, so they cannot be bundled with the pages.',
          },
          worksWith: ['Kids-Practice-App/src/lib'],
          children: [
            {
              name: 'worklets/',
              note: { th: 'อัดเสียงดิบจากไมค์ แยกจากหน้าจอ', en: 'Records raw mic audio off the page thread' },
              worksWith: ['Kids-Practice-App/src/lib/chunks.ts'],
            },
          ],
        },
        {
          name: 'docs/',
          note: {
            th: 'แบบหน้าจอ คำที่ใช้กับเด็ก และหลักฐานการทดสอบ',
            en: 'Screen designs, child wording, test evidence',
          },
          logo: 'markdown',
          why: {
            th: 'คำศัพท์และกติกาข้อความมีที่เดียว หน้าของลูกกับของพ่อแม่จึงเรียกดาว เวลาเล่น และเป้าด้วยคำเดียวกัน',
            en: 'Wording has one home, so child and parent pages use the same words for stars, play time and goals.',
          },
          worksWith: ['Kids-Practice-App/src/app'],
        },
      ],
    },
  ],
};
