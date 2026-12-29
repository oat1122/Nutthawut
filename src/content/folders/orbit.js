export default {
  root: 'Orbit',
  summary: {
    th: 'หลังบ้าน Go หน้าเว็บ Next.js คุยกันผ่านรหัส error ชุดเดียว',
    en: 'Go behind, Next.js in front, one shared list of error codes',
  },
  reasons: [
    {
      title: { th: 'Publish แค่สลับลิงก์ ไม่ก๊อปไฟล์', en: 'Publishing switches a link, files are never copied' },
      why: {
        th: 'แต่ละชุดมีโฟลเดอร์ของตัวเอง ย้อนกลับจึงแค่ชี้ลิงก์ไปชุดเดิม ไม่ต้องอัปใหม่',
        en: 'Each release has its own folder, so going back only points the link at the old one',
      },
      price: {
        th: 'ไฟล์ชุดเก่ากินที่ดิสก์ จึงเก็บไว้แค่ 10 ชุดล่าสุด',
        en: 'Old releases take disk space, so only the last 10 are kept',
      },
    },
    {
      title: {
        th: 'หลังบ้านส่งแค่รหัส ข้อความไทยอยู่ฝั่งเว็บ',
        en: 'The backend sends codes, the web owns the wording',
      },
      why: {
        th: 'แก้คำบนหน้าจอได้โดยไม่ต้อง deploy หลังบ้าน และถ้าเพิ่มรหัสแล้วลืมแปล ฝั่งเว็บจะ build ไม่ผ่าน',
        en: 'Wording changes need no backend deploy, and a code without a translation fails the web build',
      },
      price: {
        th: 'เพิ่ม error หนึ่งตัวต้องแก้สองฝั่ง และรันตัวสร้างไฟล์ก่อน',
        en: 'A new error means editing both sides and running the generator',
      },
    },
    {
      title: { th: 'แยกโฟลเดอร์ Go ตามเรื่อง ไม่ใช่ตามชั้น', en: 'Go folders follow the topic, not the layer' },
      why: {
        th: 'เรื่องโดเมนอยู่ใน domain ที่เดียวตั้งแต่ route จนถึงการตรวจ DNS แก้เรื่องเดียวไม่ต้องไล่เปิดหลายโฟลเดอร์',
        en: 'Everything about domains, from routes to DNS checks, is in one folder',
      },
      price: {
        th: 'ต้องคอยดูทิศทางการ import ไม่ให้สองเรื่องเรียกวนกัน',
        en: 'Import direction needs care so two topics never call each other in a loop',
      },
    },
  ],
  tree: [
    {
      name: 'cmd/',
      note: { th: 'จุดเริ่มของโปรแกรมฝั่ง Go', en: 'Where the Go programs start' },
      logo: 'go',
      why: {
        th: 'ตัวที่รันบนเครื่องจริงกับเครื่องมือตอนพัฒนาอยู่คนละโฟลเดอร์ image ที่ขึ้นจริงจึงมีแค่ตัวที่ต้องใช้',
        en: 'The server and the developer tool are separate programs, so only the server ships',
      },
      worksWith: ['internal'],
      children: [
        {
          name: 'orbit-api/',
          note: { th: 'API กับงานเบื้องหลัง รันในโปรแกรมเดียว', en: 'API and background jobs in one program' },
          logo: 'go',
          why: {
            th: 'งานเบื้องหลังใช้คิวใน PostgreSQL ที่มีอยู่แล้ว เลยไม่ต้องดูแล server อีกตัวเพื่อรันงาน',
            en: 'Jobs queue in the PostgreSQL already there, so no second server is needed',
          },
          worksWith: ['internal/deploy', 'internal/domain', 'internal/site', 'internal/platform'],
        },
        {
          name: 'gen-ts/',
          note: { th: 'สร้างรายการรหัส error ให้ฝั่งเว็บ', en: 'Writes the error code list for the web' },
          logo: 'go',
          why: {
            th: 'ถ้าพิมพ์รายการเองสองที่ วันหนึ่งจะไม่ตรงกัน ตัวนี้อ่านจาก Go แล้วเขียนไฟล์ให้ฝั่งเว็บ',
            en: 'Two hand-typed lists would drift apart, so one is generated from the other',
          },
          worksWith: ['internal/platform/apierr', 'web/lib'],
        },
      ],
    },
    {
      name: 'internal/',
      note: { th: 'โค้ดหลังบ้าน แยกโฟลเดอร์ตามเรื่อง', en: 'Backend code, one folder per topic' },
      logo: 'go',
      why: {
        th: 'แยกตามเรื่องแทนที่จะแยกตามชั้น แก้เรื่องไหนก็เปิดโฟลเดอร์นั้น ไม่ต้องไล่ทั้งระบบ',
        en: 'Split by topic instead of by layer, so one change stays in one folder',
      },
      worksWith: ['cmd/orbit-api', 'db/queries'],
      children: [
        {
          name: 'deploy/',
          note: { th: 'หัวใจของระบบ จากไฟล์ที่อัปจนขึ้นเว็บจริง', en: 'The core, from uploaded files to a live site' },
          logo: 'go',
          why: {
            th: 'ทุกอย่างที่แตะไฟล์ของเว็บอยู่ที่นี่ที่เดียว ถ้ากระจายไปหลายที่ จะมีทางที่ข้ามการตรวจไฟล์ได้',
            en: 'All file handling is here, so no other path can skip the checks',
          },
          worksWith: ['internal/platform/db', 'deploy/caddy', 'test-site'],
          children: [
            {
              name: 'validate.go',
              note: {
                th: 'ตรวจว่ามี index.html และขนาดไม่เกินเพดาน',
                en: 'Checks for index.html and the size limits',
              },
              logo: 'go',
              why: {
                th: 'นับขนาดจากไฟล์ที่แตกออกมาจริง ไม่เชื่อตัวเลขในหัวไฟล์ zip เพราะเขียนเป็นเท่าไรก็ได้',
                en: 'Counts the unpacked files, because a zip can claim any size',
              },
            },
            {
              name: 'preview.go',
              note: { th: 'ลิงก์ดูก่อนขึ้นจริงของแต่ละชุด', en: 'A preview link for each release' },
              logo: 'go',
              why: {
                th: 'แต่ละชุดมีที่อยู่ของตัวเอง ส่งให้ลูกค้าดูได้โดยไม่ต้องมีบัญชี และไม่ชนกับเว็บที่ใช้งานอยู่',
                en: 'Each release has its own address, so a customer can look without an account',
              },
              worksWith: ['deploy/caddy'],
            },
            {
              name: 'link.go',
              note: { th: 'สลับชุดที่ใช้งานจริงตอนกด Publish', en: 'Switches the live release on publish' },
              logo: 'go',
              why: {
                th: 'สลับแค่ลิงก์เดียว คนเข้าเว็บจึงไม่เจอหน้าที่ไฟล์มาไม่ครบ และย้อนกลับได้ด้วยวิธีเดียวกัน',
                en: 'Only one link moves, so visitors never see half-copied files',
              },
            },
          ],
        },
        {
          name: 'domain/',
          note: {
            th: 'ผูกโดเมน ตรวจ DNS และตอบ Caddy เรื่อง HTTPS',
            en: 'Domains, DNS checks and HTTPS answers',
          },
          logo: 'go',
          why: {
            th: 'Caddy ถามที่นี่ก่อนออกใบรับรอง HTTPS ทุกครั้ง โดเมนแปลกหน้าที่ชี้มาจึงขอใบรับรองไม่ได้',
            en: 'Caddy asks here before every certificate, so unknown domains get none',
          },
          worksWith: ['deploy/caddy', 'internal/deploy'],
        },
        {
          name: 'site/',
          note: { th: 'ข้อมูลไซต์และสมาชิกของแต่ละไซต์', en: 'Sites and the members of each site' },
          logo: 'go',
          why: {
            th: 'สร้างไซต์กับผูกโดเมนในขั้นตอนเดียว พังกลางทางก็ยกเลิกทั้งก้อน จึงไม่มีไซต์ค้างที่ไม่มีโดเมน',
            en: 'A site and its domain are created together or not at all',
          },
          worksWith: ['internal/domain', 'internal/deploy', 'internal/auth'],
        },
        {
          name: 'auth/',
          note: { th: 'ล็อกอิน และสิทธิ์รายไซต์', en: 'Sign-in and per-site roles' },
          logo: 'go',
          why: {
            th: 'สิทธิ์อยู่ที่เดียว ทุกเรื่องเรียกตัวเดียวกัน เพิ่มหน้าใหม่ไม่ต้องเขียนการตรวจสิทธิ์ขึ้นมาอีกชุด',
            en: 'One place for permission checks, so new pages do not write their own',
          },
          worksWith: ['internal/platform/db'],
        },
        {
          name: 'analytics/',
          note: { th: 'ยอดผู้ชม นับจาก access log ของ Caddy', en: 'Visitor counts from Caddy access logs' },
          logo: 'go',
          why: {
            th: 'นับจาก log ที่มีอยู่แล้ว ไม่ต้องฝังสคริปต์หรือคุกกี้ในเว็บลูกค้า แลกกับไม่รู้เวลาที่อยู่ในหน้า',
            en: 'Counts from logs that already exist, so client sites need no script or cookie. Time on page stays unknown',
          },
          worksWith: ['deploy/caddy', 'internal/platform/db'],
        },
        {
          name: 'platform/',
          note: { th: 'ของกลางที่ทุกเรื่องใช้ร่วมกัน', en: 'Shared parts every topic uses' },
          logo: 'go',
          why: {
            th: 'ของที่ไม่ใช่เรื่องของไซต์หรือโดเมนแยกมาไว้ที่นี่ ไม่งั้นแต่ละเรื่องจะต่อฐานข้อมูลและตอบ error คนละแบบ',
            en: 'Without it each topic would handle the database and errors its own way',
          },
          worksWith: ['cmd/orbit-api'],
          children: [
            {
              name: 'apierr/',
              note: { th: 'รายการรหัส error ทั้งหมดของระบบ', en: 'Every error code in the system' },
              logo: 'go',
              why: {
                th: 'ไม่รู้จัก HTTP เลย งานเบื้องหลังกับ API จึงใช้ error ชุดเดียวกันได้',
                en: 'Knows nothing about HTTP, so jobs and the API share the same errors',
              },
              worksWith: ['cmd/gen-ts', 'web/lib/api-errors-th.ts'],
            },
            {
              name: 'db/',
              note: { th: 'โค้ด Go ที่ sqlc สร้างจากไฟล์ SQL', en: 'Go code that sqlc makes from the SQL' },
              logo: 'postgresql',
              why: {
                th: 'ห้ามแก้มือ เพราะสร้างใหม่ทับทุกครั้ง อยากเปลี่ยนต้องแก้ที่ไฟล์ SQL ต้นทาง',
                en: 'Never edited by hand, since it is rebuilt from the SQL each time',
              },
              worksWith: ['db/queries', 'db/migrations'],
            },
          ],
        },
      ],
    },
    {
      name: 'db/',
      note: { th: 'SQL ทั้งหมดของระบบ', en: 'All SQL in the system' },
      logo: 'postgresql',
      why: {
        th: 'SQL อยู่ในไฟล์ .sql จริง ไม่ฝังในโค้ด Go คำสั่งที่เขียนชื่อคอลัมน์ผิดจึงรู้ตั้งแต่ตอนสร้างโค้ด',
        en: 'SQL lives in real .sql files, so a wrong column name shows up when code is generated',
      },
      worksWith: ['internal/platform/db'],
      children: [
        {
          name: 'migrations/',
          note: { th: 'ไฟล์เปลี่ยนโครงสร้างตาราง เรียงตามลำดับ', en: 'Schema changes, in order' },
          logo: 'postgresql',
          why: {
            th: 'กฎสำคัญอยู่ในฐานข้อมูลด้วย เช่น หนึ่งไซต์มีชุดที่ใช้งานจริงได้ชุดเดียว โค้ดพลาดก็ยังไม่หลุด',
            en: 'Key rules sit in the database too, such as one live release per site',
          },
          worksWith: ['internal/platform/db'],
        },
        {
          name: 'queries/',
          note: { th: 'คำสั่ง SQL ที่ sqlc แปลงเป็นโค้ด Go', en: 'SQL that sqlc turns into Go' },
          logo: 'postgresql',
          why: {
            th: 'อ่านและแก้เป็น SQL ตรง ๆ แล้วได้ฟังก์ชัน Go ที่รู้ชนิดข้อมูลครบ ไม่ต้องเขียนตัวแปลงเอง',
            en: 'Write plain SQL, get typed Go functions back',
          },
          worksWith: ['internal/platform/db'],
        },
      ],
    },
    {
      name: 'web/',
      note: { th: 'หน้าเว็บที่ทีมใช้จัดการไซต์', en: 'The dashboard the team works in' },
      logo: 'nextdotjs',
      why: {
        th: 'แยกจากหลังบ้านคนละ image แก้หน้าจอหรือข้อความได้โดยไม่ต้องแตะตัวที่ดูแลเว็บลูกค้า',
        en: 'A separate image, so screens change without touching the part that runs customer sites',
      },
      worksWith: ['cmd/gen-ts', 'deploy'],
      children: [
        {
          name: 'app/',
          note: { th: 'หน้าจอทั้งหมด โฟลเดอร์ตรงกับ URL', en: 'All screens, folders match the URL' },
          logo: 'nextdotjs',
          worksWith: ['web/lib'],
          children: [
            {
              name: '(app)/',
              note: { th: 'หน้าหลังล็อกอินที่มีเมนูข้าง', en: 'Signed-in pages with the sidebar' },
              logo: 'nextdotjs',
              why: {
                th: 'เมนูข้างเขียนไว้ที่ layout เดียว ทุกหน้าในกลุ่มนี้ได้เมนูเดียวกันโดยไม่ต้องใส่ซ้ำ',
                en: 'One layout holds the sidebar for every page in the group',
              },
              worksWith: ['web/app/_components', 'web/lib'],
            },
            {
              name: '(full)/',
              note: { th: 'หน้าแก้โค้ดแบบเต็มจอ', en: 'The full-screen code editor' },
              logo: 'nextdotjs',
              why: {
                th: 'layout ของ Next.js ซ้อนกันได้แต่ถอดออกไม่ได้ หน้าที่ไม่ต้องการเมนูข้างจึงต้องอยู่คนละกลุ่ม',
                en: 'Next.js layouts can be nested but not removed, so this page needs its own group',
              },
              worksWith: ['web/app/_components', 'web/lib'],
            },
            {
              name: '_components/',
              note: { th: 'ชุด UI กลาง ปุ่ม การ์ด ป้ายสถานะ', en: 'The shared UI kit' },
              logo: 'react',
              why: {
                th: 'สีกับสถานะประกาศที่เดียว ไม่งั้นคำว่า published แต่ละหน้าจะหน้าตาไม่เหมือนกัน',
                en: 'Colours and statuses are set once, so "published" looks the same everywhere',
              },
              worksWith: ['web/AGENTS.md'],
            },
          ],
        },
        {
          name: 'lib/',
          note: { th: 'ตัวเรียก API และตัวแปลข้อความ', en: 'API calls and wording helpers' },
          logo: 'typescript',
          why: {
            th: 'หน้าจอเรียก API ผ่านที่นี่ที่เดียว เพราะฝั่ง server ต้องส่ง cookie ต่อเองทุกครั้ง ลืมที่ไหนที่นั่นหลุดล็อกอิน',
            en: 'Server pages must pass the cookie on, so every call goes through one place',
          },
          worksWith: ['internal/platform/apierr', 'web/app'],
          children: [
            {
              name: 'api-errors-th.ts',
              note: { th: 'คำแปลไทยของทุกรหัส error', en: 'Thai text for every error code' },
              logo: 'typescript',
              why: {
                th: 'ต้องมีคำแปลครบทุกรหัส ขาดตัวเดียว TypeScript ฟ้องทันที คนใช้จึงไม่เจอรหัสดิบบนหน้าจอ',
                en: 'A missing translation is a type error, so users never see a raw code',
              },
              worksWith: ['cmd/gen-ts', 'internal/platform/apierr'],
            },
          ],
        },
        {
          name: 'AGENTS.md',
          note: { th: 'กติกาหน้าเว็บสำหรับคนและ AI', en: 'Web rules for people and AI agents' },
          logo: 'markdown',
          why: {
            th: 'มีรายชื่อชิ้นส่วน UI ที่มีอยู่แล้ว อ่านก่อนแก้จะได้ไม่สร้างปุ่มแบบใหม่ซ้ำของเดิม',
            en: 'Lists the UI parts that exist, so nobody builds a second button',
          },
          worksWith: ['web/app/_components'],
        },
      ],
    },
    {
      name: 'deploy/',
      note: { th: 'ทุกอย่างที่ใช้ขึ้นเครื่องจริง', en: 'Everything needed to run in production' },
      logo: 'docker',
      why: {
        th: 'แยกจาก internal/deploy ที่ดูแลการขึ้นเว็บของลูกค้า โฟลเดอร์นี้ใช้ขึ้นตัว Orbit เอง',
        en: 'This ships Orbit itself, while internal/deploy ships customer sites',
      },
      worksWith: ['cmd/orbit-api', 'web'],
      children: [
        {
          name: 'caddy/',
          note: {
            th: 'ตั้งค่า Caddy ให้เสิร์ฟเว็บลูกค้าพร้อม HTTPS',
            en: 'Caddy settings for customer sites and HTTPS',
          },
          logo: 'caddy',
          why: {
            th: 'อ่านไฟล์จากลิงก์ที่ฝั่ง Go สลับไว้ เพิ่มเว็บใหม่จึงไม่ต้องแก้ config หรือ restart',
            en: 'Follows the links Go switches, so a new site needs no config change',
          },
          worksWith: ['internal/domain', 'internal/deploy/link.go', 'internal/analytics'],
        },
      ],
    },
    {
      name: 'test-site/',
      note: { th: 'เว็บตัวอย่างที่รู้คำตอบล่วงหน้า', en: 'A sample site with a known answer' },
      why: {
        th: 'ใช้ทดสอบตัวสร้าง sitemap ว่าต้องได้ครบ 10 หน้า ถ้าหน้าไหนหลุดหรือเกินมา test จะไม่ผ่าน',
        en: 'The sitemap test must find exactly 10 pages here',
      },
      worksWith: ['internal/deploy'],
    },
    {
      name: 'CLAUDE.md',
      note: { th: 'คู่มือหลัก รวมข้อตกลงและเหตุผลของระบบ', en: 'Main guide with decisions and reasons' },
      logo: 'markdown',
      why: {
        th: 'คนหรือ AI ที่เข้ามาใหม่อ่านไฟล์เดียวก็รู้ว่าอะไรตกลงกันแล้ว ไม่ต้องถามหรือรื้อเรื่องเดิม',
        en: 'A newcomer reads one file to learn what is already settled',
      },
      worksWith: ['web/AGENTS.md'],
    },
  ],
};
