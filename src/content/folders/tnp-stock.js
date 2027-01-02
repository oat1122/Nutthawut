export default {
  root: 'tnp-stock',
  summary: {
    th: 'monorepo แยก API 13 โมดูล เว็บและแผนที่ 3D กับสคริปต์ deploy พร้อม rollback',
    en: 'Monorepo separating the 13-module API, web/3D app and auto-rollback deploy scripts',
  },
  reasons: [
    {
      title: {
        th: 'ทุกการเปลี่ยนยอดต้องผ่าน ledger.service.ts ที่เดียว',
        en: 'Every balance change goes through ledger.service.ts',
      },
      why: {
        th: 'ใบเบิก รับเข้า โอนย้าย จอง และตรวจนับเรียกฟังก์ชันเดียวกันที่เขียนแถวต่อท้ายลง stock_movements และปรับ stock_balances ใน transaction เดียว ยอดจึงไม่เพี้ยน',
        en: 'Issue requests, receipts, transfers, reservations and counts all call one transactional path that appends stock_movements and updates stock_balances together so quantities never drift',
      },
      price: {
        th: 'ไฟล์ ledger กลายเป็นจุดสำคัญที่ทุกโมดูลพึ่งพา จึงต้องคุมเทสต์ให้แน่นก่อนแก้ทุกครั้ง',
        en: 'The ledger becomes a critical shared path that every domain module depends on, requiring strict tests before edits',
      },
    },
    {
      title: {
        th: 'ไม่เก็บ migration ซ้ำกับ TNP-FormHelpers ERP',
        en: 'Zero duplicate DB migrations outside TNP-FormHelpers ERP',
      },
      why: {
        th: 'ระบบนี้ใช้ฐาน MariaDB และ SSO เดียวกับ ERP การให้ FormHelpers เป็นเจ้าของ schema เพียงที่เดียวช่วยกันปัญหาตารางชนหรือสคีมาแยกทางกัน',
        en: 'Sharing MariaDB and central SSO with the ERP means keeping schema ownership solely in FormHelpers prevents competing migrations and drift',
      },
      price: {
        th: 'เวลาเพิ่มคอลัมน์หรือตารางใหม่ต้องประสานการ release ข้ามสอง repo',
        en: 'New tables or columns must be coordinated across two repositories at release time',
      },
    },
    {
      title: {
        th: 'ซ่อนต้นทุนที่ชั้น interceptor กลางของ API',
        en: 'Redact costs in a global API interceptor',
      },
      why: {
        th: 'cost-redact.interceptor.ts ตั้งค่าฟิลด์ต้นทุนและราคาเป็น null ให้สิทธิ์ที่ไม่ใช่แอดมินหรือผู้จัดการโดยอัตโนมัติ แม้เผลอส่ง field ติดมาจาก query ก็ไม่หลุดถึงหน้าจอ',
        en: 'cost-redact.interceptor.ts sets cost and price fields to null for non-admin, non-manager roles before responses leave the server, preventing accidental leaks from any endpoint',
      },
      price: {
        th: 'ชื่อฟิลด์ต้นทุนใหม่ต้องลงทะเบียนให้ตรงกติกา เพื่อให้ interceptor จับได้ครบทุก endpoint',
        en: 'Any newly named cost field must follow the interceptor rules so nothing slips through unredacted',
      },
    },
  ],
  tree: [
    {
      name: 'apps/',
      note: {
        th: 'รวมฝั่ง API และเว็บแอปไว้ใน pnpm monorepo เดียว',
        en: 'API service and web app in one pnpm monorepo',
      },
      why: {
        th: 'แยกแอปชัดเจนแต่แชร์สคริปต์ typecheck และ release รอบเดียวกันได้ ไม่ต้องไล่จับคู่เวอร์ชัน API กับหน้าเว็บ',
        en: 'Keeps backend and frontend isolated while sharing typechecks and releasing together without version drift',
      },
      worksWith: ['pnpm-workspace.yaml', 'docker-compose.yml'],
      children: [
        {
          name: 'api/',
          note: {
            th: 'backend ด้วย NestJS 11, Fastify, Drizzle ORM และ Socket.io',
            en: 'Backend powered by NestJS 11, Fastify, Drizzle ORM and Socket.io',
          },
          logo: 'nestjs',
          worksWith: ['apps/web'],
          children: [
            {
              name: 'src/',
              note: {
                th: '13 domain module และโค้ดกลางสำหรับสิทธิ์และซ่อนต้นทุน',
                en: '13 domain modules plus shared auth and cost-redaction code',
              },
              logo: 'nestjs',
              worksWith: ['apps/api/test'],
              children: [
                {
                  name: 'ledger/',
                  note: {
                    th: 'หัวใจสมุดคุมยอด stock_movements และ stock_balances',
                    en: 'Core immutable stock_movements and stock_balances ledger',
                  },
                  logo: 'drizzle',
                  why: {
                    th: 'รวมการบันทึกความเคลื่อนไหวและการปรับยอดคงเหลือไว้ที่เดียว ไม่ให้โมดูลอื่นเขียนแก้ตารางยอดเองโดยตรง',
                    en: 'Centralizes every movement write and balance adjustment so no other module mutates quantities directly',
                  },
                  worksWith: [
                    'apps/api/src/requests',
                    'apps/api/src/receipts',
                    'apps/api/src/transfers',
                    'apps/api/src/reservations',
                    'apps/api/src/counts',
                  ],
                  children: [
                    {
                      name: 'ledger.service.ts',
                      note: {
                        th: 'เพิ่มแถวต่อท้ายและอัปเดตยอดใน DB transaction เดียว',
                        en: 'Appends ledger row and updates balance in one DB transaction',
                      },
                      logo: 'typescript',
                      worksWith: ['apps/api/src/stock', 'apps/api/test'],
                    },
                  ],
                },
                {
                  name: 'requests/',
                  note: { th: 'ใบเบิกของและขั้นตอนอนุมัติจ่าย', en: 'Issue requests and approval flow' },
                  logo: 'nestjs',
                  worksWith: ['apps/api/src/ledger', 'apps/api/src/stock'],
                },
                {
                  name: 'receipts/',
                  note: { th: 'รับของเข้าคลังและผูกใบขอซื้อ', en: 'Goods receiving linked to purchase requests' },
                  logo: 'nestjs',
                  worksWith: ['apps/api/src/ledger', 'apps/api/src/purchase'],
                },
                {
                  name: 'transfers/',
                  note: { th: 'โอนย้ายสต็อกระหว่างคลังและช่องเก็บ', en: 'Transfers between warehouses and bins' },
                  logo: 'nestjs',
                  worksWith: ['apps/api/src/ledger', 'apps/api/src/world'],
                },
                {
                  name: 'reservations/',
                  note: { th: 'จองวัตถุดิบผูกตามใบงานผลิต', en: 'Job-level material reservations' },
                  logo: 'nestjs',
                  worksWith: ['apps/api/src/ledger', 'apps/api/src/requests'],
                },
                {
                  name: 'counts/',
                  note: {
                    th: 'รอบตรวจนับสต็อกจริงและปรับยอดผ่าน ledger',
                    en: 'Physical stock counts reconciled through the ledger',
                  },
                  logo: 'nestjs',
                  worksWith: ['apps/api/src/ledger', 'apps/web/src/app/m'],
                },
                {
                  name: 'purchase/',
                  note: { th: 'ใบขอซื้อและติดตามของค้างรับ', en: 'Purchase requests and open deliveries' },
                  logo: 'nestjs',
                  worksWith: ['apps/api/src/receipts', 'apps/api/src/alerts'],
                },
                {
                  name: 'stock/',
                  note: {
                    th: 'ยอดคงเหลือ ประวัติเคลื่อนไหว และการแจ้งเตือนสด',
                    en: 'Balances, movement history and live updates',
                  },
                  logo: 'socketdotio',
                  worksWith: ['apps/api/src/ledger', 'apps/web/src/app'],
                },
                {
                  name: 'world/',
                  note: {
                    th: 'ข้อมูลโซน ชั้นวาง และช่องเก็บสำหรับแผนที่ 3D',
                    en: 'Zones, racks and bin positions for the 3D warehouse map',
                  },
                  logo: 'threedotjs',
                  worksWith: ['apps/web/src/app/warehouse', 'apps/api/src/transfers'],
                },
                {
                  name: 'alerts/',
                  note: { th: 'แจ้งเตือนของต่ำกว่าจุดสั่งซื้อ', en: 'Low-stock threshold alerts' },
                  logo: 'nestjs',
                  worksWith: ['apps/api/src/stock', 'apps/api/src/purchase'],
                },
                {
                  name: 'master/',
                  note: {
                    th: 'ข้อมูลหลักสินค้า หน่วยนับ และคลังจาก MariaDB กลาง',
                    en: 'Item, unit and warehouse masters from shared MariaDB',
                  },
                  logo: 'mariadb',
                  worksWith: ['apps/api/src/import', 'apps/api/src/stock'],
                },
                {
                  name: 'import/',
                  note: {
                    th: 'นำเข้าและส่งออก Excel พร้อมตรวจด้วย Zod',
                    en: 'Excel import/export validated with Zod',
                  },
                  logo: 'zod',
                  worksWith: ['apps/api/src/master'],
                },
                {
                  name: 'auth/',
                  note: {
                    th: 'เชื่อม SSO กลางและสิทธิ์จาก TNP-FormHelpers ERP',
                    en: 'Central SSO and role checks shared with TNP-FormHelpers ERP',
                  },
                  logo: 'fastify',
                  worksWith: ['apps/api/src/common'],
                },
                {
                  name: 'common/',
                  note: {
                    th: 'interceptor กฎตรวจข้อมูล และตัวช่วยกลาง',
                    en: 'Global interceptors, validation pipes and helpers',
                  },
                  logo: 'typescript',
                  children: [
                    {
                      name: 'cost-redact.interceptor.ts',
                      note: {
                        th: 'ตัดฟิลด์ต้นทุนเป็น null ให้สิทธิ์ที่ไม่ใช่แอดมิน/ผู้จัดการ',
                        en: 'Nulls cost fields for non-admin, non-manager roles',
                      },
                      logo: 'typescript',
                      worksWith: ['apps/api/src/auth', 'apps/api/test'],
                    },
                  ],
                },
              ],
            },
            {
              name: 'test/',
              note: { th: 'ชุดเทสต์ฝั่ง API 17 ชุด', en: '17 API test suites' },
              logo: 'typescript',
              why: {
                th: 'ครอบคลุมทั้งกฎ transaction ของสมุดคุมยอด สิทธิ์ และการตัดต้นทุนก่อน deploy ขึ้นเครื่องจริง',
                en: 'Covers ledger transaction rules, role access and cost redaction before every release',
              },
              worksWith: ['apps/api/src'],
            },
          ],
        },
        {
          name: 'web/',
          note: {
            th: 'หน้าเว็บด้วย Next.js 16, React 19, Tailwind CSS 4 และ TanStack Query',
            en: 'Web client with Next.js 16, React 19, Tailwind CSS 4 and TanStack Query',
          },
          logo: 'nextdotjs',
          worksWith: ['apps/api'],
          children: [
            {
              name: 'src/app/',
              note: {
                th: 'App Router แยกหน้าทำงานหลัก แผนที่ 3D และโหมดมือถือ',
                en: 'App Router pages for operations, 3D map and mobile mode',
              },
              logo: 'reactquery',
              worksWith: ['apps/api/src/stock'],
              children: [
                {
                  name: 'm/',
                  note: {
                    th: 'โหมดมือถือสำหรับสแกนบาร์โค้ดด้วย @zxing/browser และพิมพ์ฉลาก jsbarcode',
                    en: 'Mobile barcode scan mode (@zxing/browser) and jsbarcode label printing',
                  },
                  logo: 'react',
                  worksWith: ['apps/api/src/counts'],
                },
                {
                  name: 'warehouse/',
                  note: {
                    th: 'แผนที่คลังสินค้า 3D และเดินสำรวจด้วย Three.js / React Three Fiber',
                    en: '3D warehouse map and walkthrough using Three.js / React Three Fiber',
                  },
                  logo: 'threedotjs',
                  worksWith: ['apps/api/src/world'],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'scripts/',
      note: {
        th: 'สคริปต์ช่วยขึ้นระบบและดูแลเครื่องจริง',
        en: 'Scripts for releasing and maintaining production',
      },
      logo: 'docker',
      children: [
        {
          name: 'deploy.sh',
          note: {
            th: 'ดึง GHCR image สลับคอนเทนเนอร์ และ rollback เองหาก health check ไม่ผ่านใน 60 วินาที',
            en: 'Pulls GHCR images, swaps containers and auto-rolls back if health check fails within 60s',
          },
          logo: 'docker',
          why: {
            th: 'ให้เซิร์ฟเวอร์ดึงเฉพาะ image ที่ผ่าน CI แล้ว ลดความเสี่ยง build พังบนเครื่องจริงและย้อนรุ่นได้ทันใจ',
            en: 'Production only pulls pre-built CI images, keeping builds off the live box and enabling fast rollback',
          },
          worksWith: ['.github/workflows/deploy.yml', 'docker-compose.yml'],
        },
      ],
    },
    {
      name: '.github/workflows/deploy.yml',
      note: {
        th: 'CI/CD: typecheck → build GHCR Docker image → VPS deploy',
        en: 'CI/CD: typecheck, push GHCR Docker images and deploy to VPS',
      },
      logo: 'githubactions',
      worksWith: ['scripts/deploy.sh'],
    },
    {
      name: 'docker-compose.yml',
      note: {
        th: 'นิยามบริการ API และ Web ที่เชื่อมต่อ MariaDB กลาง',
        en: 'Service definitions for API and Web connected to shared MariaDB',
      },
      logo: 'docker',
      worksWith: ['apps', 'scripts/deploy.sh'],
    },
    {
      name: 'pnpm-workspace.yaml',
      note: { th: 'กำหนดโครงสร้าง pnpm monorepo', en: 'Defines the pnpm monorepo workspaces' },
      logo: 'markdown',
      worksWith: ['apps'],
    },
  ],
};
