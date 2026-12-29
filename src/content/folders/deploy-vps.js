export default {
  root: 'deploy-vps',
  summary: {
    th: 'คู่มือ ไฟล์ตั้งค่า และบทเรียนของ server อยู่ใน repo เดียว',
    en: 'The guide, the settings and the lessons for the servers, in one repo',
  },
  reasons: [
    {
      title: { th: 'server แค่ดึงไปรัน ไม่ build เอง', en: 'The server pulls and runs, it does not build' },
      why: {
        th: 'build กินหน่วยความจำมาก ถ้าทำบน server เว็บอื่นในเครื่องจะช้าไปด้วย เลยให้ GitHub Actions build แล้วส่ง image มาแทน',
        en: 'Builds need a lot of memory, and on the server they slow every other site. GitHub Actions builds and sends an image instead.',
      },
      price: {
        th: 'ช่วงที่ GitHub ล่ม ระบบส่วนใหญ่ขึ้นของใหม่ไม่ได้ ทำได้แค่ถอยกลับ',
        en: 'While GitHub is down, most systems cannot ship anything new, only go back',
      },
    },
    {
      title: { th: 'หนึ่งแอป หนึ่งไฟล์ตั้งค่าใน Caddy', en: 'One app, one Caddy file' },
      why: {
        th: 'เพิ่มหรือแก้เว็บหนึ่งก็เปิดไฟล์เดียว ไม่ต้องเลื่อนหาในไฟล์ใหญ่ที่มีทุกเว็บรวมกัน',
        en: 'Adding or changing a site means opening one file, not searching a big file that holds them all',
      },
      price: {
        th: 'Caddy โหลดทุกไฟล์พร้อมกัน ต้องตรวจทั้งชุดก่อน reload ทุกครั้ง',
        en: 'Caddy loads all files together, so the whole set is checked before every reload',
      },
    },
    {
      title: { th: 'แก้ปัญหาเสร็จ จดเป็นไฟล์ทันที', en: 'Fix a problem, then write it down right away' },
      why: {
        th: 'บางเรื่องใช้เวลาหาสาเหตุนาน พอมีไฟล์ไว้ เจออีกก็ค้นจากอาการแล้วแก้ตามได้เลย',
        en: 'Some causes take a long time to find. With a file for each, the next time starts from the symptom.',
      },
      price: {
        th: 'ต้องแบ่งเวลาเขียนทุกครั้ง และคอยแก้ไฟล์ที่ไม่ตรงกับของจริงแล้ว',
        en: 'It takes time after every fix, and old notes need correcting when things change',
      },
    },
  ],
  tree: [
    {
      name: 'caddy/',
      note: { th: 'ไฟล์ตั้งค่าเว็บใน Caddy แยกตามแอป 43 ไฟล์', en: '43 Caddy files, split by app' },
      logo: 'caddy',
      why: {
        th: 'Caddy รับคนเข้าเว็บทุกโดเมนและขอ HTTPS ให้เอง ไฟล์ใน repo เป็นสำเนาของบน server เครื่องหายก็ยังมีชุดนี้',
        en: 'Caddy takes visitors for every domain and gets HTTPS by itself. These are copies of the files on the server.',
      },
      worksWith: [
        '.claude/knowledge/caddy-config-sync.md',
        '.claude/rules/naming.md',
        '.claude/rules/server-safety.md',
      ],
    },
    {
      name: '.claude/',
      note: {
        th: 'กฎและบทเรียนที่คนกับ AI อ่านก่อนแตะ server',
        en: 'Rules and lessons that people and AI read first',
      },
      logo: 'claude',
      why: {
        th: 'มี AI ช่วยทำงาน แต่ละรอบ AI จำเรื่องเก่าไม่ได้ เลยเก็บไว้เป็นไฟล์ใน repo ให้เปิดอ่านก่อนเริ่ม',
        en: 'AI helps with the work and remembers nothing between sessions, so what it must know is kept as files',
      },
      worksWith: ['CLAUDE.MD', 'deploy-guide.md'],
      children: [
        {
          name: 'rules/',
          note: { th: 'กฎ 4 เรื่องที่ใช้ทุกครั้ง', en: '4 rules used every time' },
          logo: 'markdown',
          why: {
            th: 'แยกไฟล์ตามเรื่อง จะแก้ server จะเขียนคู่มือ หรือจะตั้งชื่อไฟล์ ก็เปิดเฉพาะเรื่องนั้น',
            en: 'One file per subject: server work, writing, naming, notes',
          },
          worksWith: ['CLAUDE.MD'],
          children: [
            {
              name: 'server-safety.md',
              note: {
                th: 'ก่อนแก้ให้สำรอง แล้วเช็กทุกเว็บก่อนและหลัง',
                en: 'Back up first, check every site before and after',
              },
              logo: 'markdown',
              why: {
                th: 'server เครื่องเดียวมีหลายเว็บ แก้จุดเดียวอาจกระทบเว็บอื่น ส่วนงานที่ย้อนไม่ได้อย่างลบข้อมูล ต้องถามคนก่อน',
                en: 'One server holds many sites, so one change can touch others. Anything that cannot be undone needs a person to say yes.',
              },
              worksWith: ['caddy', '.claude/knowledge/cutover-verify-compares-title.md'],
            },
            {
              name: 'runbook-style.md',
              note: { th: 'วิธีเขียนคู่มือให้ทำตามได้จริง', en: 'How to write a guide that works' },
              logo: 'markdown',
              why: {
                th: 'คำสั่งทุกบรรทัดต้องรันได้จริง ถ้าของบนเครื่องไม่ตรงกับคู่มือ ก็แก้คู่มือในรอบนั้นเลย',
                en: 'Every command must run as written. If the server differs from the guide, the guide is fixed right then.',
              },
              worksWith: ['deploy-guide.md'],
            },
            {
              name: 'knowledge-log.md',
              note: { th: 'อ่านก่อนทำ จดหลังแก้', en: 'Read before, write after' },
              logo: 'markdown',
              why: {
                th: 'ทุกเรื่องใช้หัวข้อชุดเดียวกัน คืออาการ สาเหตุ วิธีแก้ และวันที่ เอาข้อความ error ไปค้นก็เจอ',
                en: 'Every note has the same parts: symptom, cause, fix, date. Searching the error text finds it.',
              },
              worksWith: ['.claude/knowledge'],
            },
            {
              name: 'naming.md',
              note: { th: 'ตั้งชื่อไฟล์ให้รู้ว่าเรื่องอะไรก่อนเปิด', en: 'File names that say what is inside' },
              logo: 'markdown',
              why: {
                th: 'ไฟล์ Caddy ใช้ชื่อแอป ไม่ใช้ชื่อโดเมน เพราะแอปเดียวมีได้หลายโดเมน',
                en: 'Caddy files use the app name, not the domain, because one app can have several domains',
              },
              worksWith: ['caddy'],
            },
          ],
        },
        {
          name: 'knowledge/',
          note: { th: 'บทเรียน 41 เรื่อง ไฟล์ละเรื่อง', en: '41 lessons, one per file' },
          logo: 'markdown',
          why: {
            th: 'เก็บปัญหาที่เคยเสียเวลาหามาแล้ว เจออาการเดิมอีกก็เปิดอ่านแล้วแก้ตามได้ ไม่ต้องเริ่มหาใหม่',
            en: 'Problems that already took time to solve. When the same symptom returns, the fix is here.',
          },
          worksWith: ['.claude/rules/knowledge-log.md', 'deploy-guide.md'],
          children: [
            {
              name: 'INDEX.md',
              note: { th: 'สารบัญ บอกอาการของแต่ละเรื่องสั้น ๆ', en: 'Index with the symptom of each lesson' },
              logo: 'markdown',
              why: {
                th: 'อ่านหน้าเดียวก็รู้ว่าเคยเจออะไรมาแล้ว จากนั้นค่อยเปิดเฉพาะเรื่องที่เกี่ยว',
                en: 'One page shows what has come up before, then only the related file needs opening',
              },
              worksWith: ['.claude/rules/knowledge-log.md'],
            },
            {
              name: 'vps-hangs-during-onbox-next-build.md',
              note: { th: 'ทำไม server ถึงไม่ควร build เอง', en: 'Why the server should not build' },
              logo: 'docker',
              why: {
                th: 'build เว็บใหญ่บน server กินหน่วยความจำจนเว็บอื่นช้าตาม เรื่องนี้เป็นเหตุผลที่ย้ายการ build ไปทำข้างนอก',
                en: 'Building a large site used up the memory and slowed the others. This is why builds moved off the server.',
              },
              worksWith: ['deploy-guide.md'],
            },
            {
              name: 'caddy-config-sync.md',
              note: {
                th: 'เทียบไฟล์ Caddy ใน repo กับบน server',
                en: 'Compares Caddy files in the repo and on the server',
              },
              logo: 'caddy',
              why: {
                th: 'บางทีแก้แล้วเว็บไม่เปลี่ยน เพราะแก้ไว้แค่ฝั่งเดียว คำสั่งในนี้ไล่เทียบให้ทีละไฟล์',
                en: 'Sometimes a fix does nothing because only one side was edited. The command here compares file by file.',
              },
              worksWith: ['caddy'],
            },
            {
              name: 'cutover-verify-compares-title.md',
              note: { th: 'เช็กเว็บต้องดูชื่อหน้าด้วย', en: 'Checking a site means checking its title too' },
              why: {
                th: 'เคสที่ทุกโดเมนขึ้นหน้าเว็บเดียวกันหมดก็ยังตอบว่าปกติ ต้องเทียบชื่อหน้าก่อนกับหลังถึงจะจับได้',
                en: 'If every domain shows the same page, each still answers normally. Only the page title gives it away.',
              },
              worksWith: ['.claude/rules/server-safety.md', 'caddy'],
            },
            {
              name: 'caddy-cert-waits-for-dns.md',
              note: { th: 'HTTPS จะมาหลัง DNS ย้ายแล้ว', en: 'HTTPS arrives after DNS has moved' },
              logo: 'caddy',
              why: {
                th: 'ก่อน DNS ย้าย ยังขอใบรับรองไม่ผ่าน ซึ่งปกติ รอแล้วผ่านเอง จดไว้จะได้ไม่ไปแก้ของที่ไม่ได้เสีย',
                en: 'Before DNS moves the certificate request fails, which is normal. Noted so nobody fixes what is not broken.',
              },
              worksWith: ['caddy', 'migration-to-v2.md'],
            },
            {
              name: 'new-host-resolver-caches-old-ip.md',
              note: {
                th: 'ย้าย DNS แล้ว แอปยังเรียกเครื่องเก่า',
                en: 'DNS moved, but the app still calls the old server',
              },
              why: {
                th: 'เครื่องใหม่ยังจำที่อยู่เดิมไว้อีกไม่กี่นาที รอให้หมดอายุก่อนแล้วค่อย restart แอป',
                en: 'The new server remembers the old address for a few minutes. Wait, then restart the app.',
              },
              worksWith: ['migration-to-v2.md'],
            },
            {
              name: 'next-public-env-must-be-build-arg.md',
              note: {
                th: 'ค่าบางตัวของ Next.js ต้องใส่ตั้งแต่ตอน build',
                en: 'Some Next.js settings must be given at build time',
              },
              logo: 'nextdotjs',
              why: {
                th: 'ใส่ทีหลังแล้วหน้าเว็บเปิดได้แต่ข้อมูลว่าง ฝั่ง server ก็ไม่มี error ให้ดู เลยต้องส่งค่าไปตอนสร้าง image',
                en: 'Set later, the page opens with no data and the server logs no error, so the value goes in with the image',
              },
              worksWith: ['deploy-guide.md'],
            },
          ],
        },
      ],
    },
    {
      name: 'scripts/',
      note: { th: 'สคริปต์เล็ก ๆ ที่ใช้ซ้ำตอนดูแล server', en: 'Small scripts reused in server work' },
      why: {
        th: 'งานที่พิมพ์มือแล้วพลาดง่ายเก็บเป็นสคริปต์ เช่น ตัวที่เฝ้า DNS ช่วงย้ายโดเมนแทนคน',
        en: 'Steps that are easy to get wrong by hand, such as watching DNS while a domain moves',
      },
      worksWith: ['deploy-guide.md', 'apps'],
      children: [
        {
          name: 'env-upsert.sh',
          note: {
            th: 'เติมค่าในไฟล์ตั้งค่า โดยไม่แสดงค่าบนจอ',
            en: 'Fills in settings without showing them on screen',
          },
          why: {
            th: 'ค่าลับจะได้ไม่ไปค้างใน log และเก็บไฟล์เดิมไว้ก่อนแก้ทุกครั้ง ใส่ผิดก็เอาของเก่ากลับมาได้',
            en: 'Secrets stay out of logs, and the old file is kept each time in case a value is wrong',
          },
          worksWith: ['CLAUDE.MD', '.claude/rules/server-safety.md'],
        },
        {
          name: 'wp-search-replace.php',
          note: {
            th: 'เปลี่ยนชื่อเว็บในฐานข้อมูล WordPress',
            en: 'Changes the site address inside a WordPress database',
          },
          logo: 'php',
          why: {
            th: 'WordPress เก็บบางค่าพร้อมความยาวข้อความ แทนที่ตรง ๆ แล้วค่าจะพัง ตัวนี้แกะออกมาแก้แล้วเก็บกลับให้ถูก',
            en: 'WordPress stores some values with their length, so a plain replace breaks them. This unpacks, edits and repacks.',
          },
          worksWith: ['apps'],
        },
      ],
    },
    {
      name: 'apps/',
      note: {
        th: 'compose กับสคริปต์สำรองข้อมูลของแอป WordPress',
        en: 'Compose file and backup script of a WordPress app',
      },
      logo: 'docker',
      why: {
        th: 'ตัวที่รันจริงอยู่บน server ตรงนี้เก็บสำเนาไว้ จะได้เห็นว่าแก้อะไรไปบ้างจากประวัติใน git',
        en: 'The live files are on the server. The copy here shows in git what changed.',
      },
      worksWith: ['deploy-guide.md', 'scripts/wp-search-replace.php'],
    },
    {
      name: 'deploy-guide.md',
      note: {
        th: 'คู่มือหลัก แต่ละระบบอยู่ตรงไหน ขึ้นยังไง',
        en: 'The main guide: where each system is and how it ships',
      },
      logo: 'markdown',
      why: {
        th: 'เขียนเหตุผลไว้ข้างคำสั่งด้วย เพราะถ้ามีแค่คำสั่ง คนที่มาทำต่อจะไม่รู้ว่าขั้นไหนข้ามไม่ได้',
        en: 'Commands come with a reason, so the next person knows which steps cannot be skipped',
      },
      worksWith: ['caddy', '.claude/rules/runbook-style.md', '.claude/knowledge'],
    },
    {
      name: 'migration-to-v2.md',
      note: { th: 'แผนและบันทึกตอนย้ายไป server ใหม่', en: 'Plan and log of the move to a new server' },
      logo: 'markdown',
      why: {
        th: 'ระบบที่ใช้ฐานข้อมูลร่วมกันย้ายพร้อมกัน ลองบนเครื่องใหม่ก่อนแล้วค่อยสลับ DNS ถ้ามีปัญหาก็ย้ายข้อมูลกลับแล้วชี้ DNS คืน',
        en: 'Systems sharing a database move together. Each group is tried on the new server before DNS switches. If something breaks, the data goes back and DNS points to the old server again.',
      },
      worksWith: [
        'deploy-guide.md',
        '.claude/knowledge/new-host-resolver-caches-old-ip.md',
        '.claude/knowledge/caddy-cert-waits-for-dns.md',
      ],
    },
    {
      name: 'identity-cutover.md',
      note: {
        th: 'ลำดับเปลี่ยนระบบล็อกอินที่ 5 ระบบใช้ร่วมกัน',
        en: 'Order for changing the login that 5 systems share',
      },
      logo: 'markdown',
      why: {
        th: 'แต่ละระบบรับการล็อกอินได้ทั้งแบบเก่าและแบบใหม่ก่อน แล้วค่อยสลับ คนที่ล็อกอินค้างอยู่จะได้ไม่หลุด',
        en: 'Each system accepts the old and new login first, then the switch happens, so nobody signed in is thrown out',
      },
      worksWith: ['deploy-guide.md'],
    },
    {
      name: 'CLAUDE.MD',
      note: { th: 'กฎสั้น ๆ ที่ AI อ่านทุกครั้งก่อนเริ่มงาน', en: 'Short rules the AI reads before each session' },
      logo: 'claude',
      why: {
        th: 'เรื่องที่พลาดแล้วแก้ยากอยู่ในไฟล์นี้ เช่น ห้ามใส่รหัสผ่านลงในคำสั่ง และต้องตรวจ Caddy ก่อน reload',
        en: 'Mistakes that are hard to undo: no passwords in commands, and check Caddy before a reload',
      },
      worksWith: ['.claude/rules/server-safety.md', 'scripts/env-upsert.sh'],
    },
  ],
};
