export default {
  id: 'tnp-stock',
  name: 'TNP Stock',
  logo: 'nestjs',
  status: 'production',
  statusLabel: { th: 'ใช้งานจริง', en: 'In production' },
  tag: {
    th: 'ระบบบริหารคลังสินค้าพร้อมสมุดคุมยอดที่แก้ย้อนหลังไม่ได้ แผนที่คลัง 3D และสแกนบาร์โค้ดมือถือ',
    en: 'Inventory system with an immutable movement ledger, 3D warehouse map and mobile barcode scanning',
  },
  question: {
    th: 'ยอดสต็อกหายหรือแก้ย้อนหลังได้ จะตรวจยังไงให้มั่นใจ',
    en: 'If stock counts drift or get edited, how can you trust them?',
  },
  answer: {
    th: 'บันทึกทุกการเข้าออกเป็นรายการต่อท้ายที่แก้ย้อนหลังไม่ได้ แล้วปรับยอดใน transaction เดียว',
    en: 'Record every movement as an append-only row and update balances in the same transaction.',
  },
  problem: {
    th: 'คลังสินค้าของโรงงานต้องทำงานเชื่อมกับระบบ TNP-FormHelpers ERP เดิม แต่หากปล่อยให้แก้ตัวเลขคงเหลือตรง ๆ ยอดจะคลาดเคลื่อน ตรวจสอบย้อนหลังไม่ได้ และข้อมูลต้นทุนสินค้าอาจรั่วไปถึงสิทธิ์พนักงานทั่วไป',
    en: 'The factory warehouse shares master data with TNP-FormHelpers ERP, yet letting users edit balances directly causes count drift, weak audit trails and accidental exposure of unit costs to non-manager roles.',
  },
  built: {
    th: 'พัฒนาเป็น pnpm monorepo แยก apps/api (NestJS 11, Fastify, Drizzle ORM, Zod, Socket.io) และ apps/web (Next.js 16, React 19, Tailwind CSS 4, TanStack Query, Three.js / React Three Fiber) ใช้ฐาน MariaDB และ SSO กลางร่วมกับ TNP-FormHelpers ERP โดยให้ FormHelpers เป็นเจ้าของ schema จึงไม่มี migration ซ้ำใน repo นี้ พร้อม deploy อัตโนมัติผ่าน GitHub Actions → GHCR → VPS และตรวจ health check 60 วินาทีพร้อม rollback อัตโนมัติ',
    en: 'Built as a pnpm monorepo with apps/api (NestJS 11, Fastify, Drizzle ORM, Zod, Socket.io) and apps/web (Next.js 16, React 19, Tailwind CSS 4, TanStack Query, Three.js / React Three Fiber). It shares MariaDB and central SSO with TNP-FormHelpers ERP, which owns the schema so this repo carries zero duplicate migrations. Releases run through GitHub Actions to GHCR and swap on the VPS with a 60-second health check and automatic rollback.',
  },
  audience: {
    th: 'เจ้าหน้าที่คลังสินค้า ฝ่ายจัดซื้อ ผู้จัดการ และฝ่ายผลิตที่เบิกของตามใบงาน',
    en: 'Warehouse staff, purchasing, managers and production teams issuing parts against jobs',
  },
  features: [
    {
      th: 'สมุดคุมยอด stock_movements แบบเพิ่มต่อท้ายเท่านั้น และอัปเดต stock_balances ใน DB transaction เดียวกันผ่าน ledger.service.ts',
      en: 'Append-only stock_movements ledger that updates stock_balances atomically inside one DB transaction via ledger.service.ts',
    },
    {
      th: 'cost-redact.interceptor.ts แปลงฟิลด์ต้นทุนและราคาเป็น null อัตโนมัติสำหรับสิทธิ์ที่ไม่ใช่แอดมินหรือผู้จัดการก่อนส่งคำตอบออกจาก API',
      en: 'cost-redact.interceptor.ts automatically redacts cost and price fields to null for non-admin, non-manager roles before responses leave the API',
    },
    {
      th: 'ครบทุกขั้นตอนคลัง: แดชบอร์ด ยอดคงเหลือ ใบเบิก รับเข้า โอนย้ายคลัง จองของตามใบงาน ตรวจนับสต็อก และใบขอซื้อ',
      en: 'Full warehouse workflow: dashboard, stock balance, issue requests, receiving, transfers, job reservations, physical counts and purchase requests',
    },
    {
      th: 'แผนที่คลังสินค้า 3D แบบเดินสำรวจได้ (Three.js / React Three Fiber) แสดงระดับของบนชั้นวางแต่ละโซน',
      en: 'Interactive 3D warehouse map and walkthrough (Three.js / React Three Fiber) showing rack fill levels by zone',
    },
    {
      th: 'โหมดมือถือ (/m) สแกนบาร์โค้ดด้วย @zxing/browser พิมพ์ฉลากด้วย jsbarcode และนำเข้า/ส่งออก Excel',
      en: 'Mobile barcode scanning (/m) with @zxing/browser, barcode label printing with jsbarcode, and Excel import/export',
    },
  ],
  stack: [
    'NestJS 11',
    'Fastify',
    'Next.js 16',
    'React 19',
    'TanStack Query',
    'Three.js',
    'Drizzle ORM',
    'MariaDB',
    'Socket.io',
    'Zod',
    'Tailwind CSS 4',
    'Docker',
    'GitHub Actions',
  ],
  tools: ['react', 'nextdotjs', 'docker'],
  flow: [
    {
      label: 'Next.js / Mobile',
      text: {
        th: 'เบิก จ่าย โอนย้าย นับสต็อก หรือสแกนบาร์โค้ดบนมือถือ',
        en: 'Staff submit requests, counts or mobile barcode scans',
      },
    },
    {
      label: 'NestJS + Zod',
      text: {
        th: 'ตรวจข้อมูลเข้า สิทธิ์ และ SSO กลางจาก ERP',
        en: 'Validates input, roles and central ERP SSO',
      },
    },
    {
      label: 'Ledger TX',
      text: {
        th: 'เพิ่มแถว stock_movements และอัปเดตยอดคงเหลือใน transaction เดียว',
        en: 'Appends stock_movements and updates stock_balances atomically',
      },
    },
    {
      label: 'Cost Redact',
      text: {
        th: 'ซ่อนต้นทุนเป็น null สำหรับสิทธิ์ทั่วไปก่อนตอบกลับ',
        en: 'Nulls cost fields for non-manager roles before responding',
      },
    },
    {
      label: 'Socket.io + 3D',
      text: {
        th: 'อัปเดตแดชบอร์ดและแผนที่คลัง 3D แบบเรียลไทม์',
        en: 'Pushes live changes to dashboards and the 3D warehouse map',
      },
    },
  ],
  facts: [
    { value: '153', text: { th: 'commit ในคลังโค้ด', en: 'commits in the repository' } },
    {
      value: '13',
      text: {
        th: 'NestJS domain module (alerts, counts, import, ledger, master, purchase, receipts, requests, reservations, stock, transfers, world, auth)',
        en: 'NestJS domain modules (alerts, counts, import, ledger, master, purchase, receipts, requests, reservations, stock, transfers, world, auth)',
      },
    },
    { value: '17', text: { th: 'ชุดเทสต์ฝั่ง API (apps/api/test/)', en: 'API test suites (apps/api/test/)' } },
    {
      value: '60s',
      text: {
        th: 'ช่วงตรวจ health check พร้อม rollback อัตโนมัติตอน deploy',
        en: 'health-check auto-rollback window on production deploy',
      },
    },
  ],
  screens: [
    {
      id: 'tnp-stock-1',
      title: {
        th: 'ภาพรวมสต็อกและสมุดคุมยอดที่แก้ย้อนหลังไม่ได้',
        en: 'Stock overview and immutable movement ledger',
      },
      points: [
        {
          area: [18.75, 11.25, 79.38, 17.5],
          text: {
            th: 'การ์ดสรุปแจ้งเตือนของใกล้หมด|ใบเบิกรอดำเนินการ ยอดเคลื่อนไหววันนี้ และ SKU ที่ใช้งาน',
            en: 'KPI cards for low-stock alerts, pending requests, today’s movements and active SKUs',
          },
        },
        {
          area: [18.75, 31.25, 50.63, 64.0],
          text: {
            th: 'แถว stock_movements แก้ย้อนหลังไม่ได้|แยกป้าย IN / OUT / TRANSFER / RESERVE',
            en: 'Immutable stock_movements rows tagged IN, OUT, TRANSFER or RESERVE',
          },
        },
        {
          area: [71.25, 31.25, 26.88, 64.0],
          text: {
            th: 'ตัวอย่างการซ่อนต้นทุนตามสิทธิ์|ผู้จัดการเห็นราคา พนักงานทั่วไปเห็นค่าที่ถูกตัดออก',
            en: 'Role-based cost redaction preview: managers see cost while staff see redacted values',
          },
        },
      ],
    },
    {
      id: 'tnp-stock-2',
      title: {
        th: 'แผนที่คลัง 3D และโหมดสแกนบาร์โค้ดบนมือถือ',
        en: '3D warehouse map and mobile barcode scan',
      },
      points: [
        {
          area: [18.75, 11.25, 53.75, 84.0],
          text: {
            th: 'แผนที่ชั้นวาง 3D โซน A1–C3|แสดงระดับของคงเหลือในแต่ละช่อง',
            en: 'Isometric 3D rack zone map (A1–C3) showing current fill levels',
          },
        },
        {
          area: [74.38, 11.25, 23.75, 84.0],
          text: {
            th: 'หน้าสแกนบาร์โค้ดมือถือ (/m)|อัปเดตยอดตรวจนับทันทีที่สแกน',
            en: 'Mobile barcode scan frame (/m) updating the count live',
          },
        },
      ],
    },
  ],
  screenNote: {
    th: 'วาดจากหน้าจอระบบจริง ตัวเลขและรหัสสินค้าในภาพเป็นข้อมูลตัวอย่าง',
    en: 'Redrawn from the real application using sample/mock figures and SKUs.',
  },
};
