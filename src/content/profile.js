// Who I am: contact links, jobs, ways of working and smaller projects. Used by Home, About and Contact.
export const profile = {
  name: 'Nutthawut Phosrithong',
  thaiName: 'ณัฐวุฒิ โพธิ์ศรีทอง',
  email: 'nutthawut1.pho@gmail.com',
  cv: { th: '/cv/resumeV3-th.pdf', en: '/cv/resumeV3.pdf' },
  linkedin: 'https://www.linkedin.com/in/nutthawut-pho',
  github: 'https://github.com/oat1122',
  yearsOfExperience: '1.5',
};

// The job I am looking for, in every place that says it: `short` at the top of the home page, where my role stands
// just above it, `full` in the bar at the bottom and at the end of a page, and `invitation` on the Contact page.
export const lookingFor = {
  short: {
    th: 'เปิดรับงานประจำ Full-time|กรุงเทพฯ หรือ Remote',
    en: 'Open to full-time roles|Bangkok or remote',
  },
  full: {
    th: 'เปิดรับงานประจำ|Full-Stack Developer|กรุงเทพฯ หรือ Remote',
    en: 'Open to full-time|full-stack roles in Bangkok or remote',
  },
  invitation: {
    th: 'เปิดรับงานประจำ Full-Stack Developer ในกรุงเทพฯ หรือทำงานแบบ Remote',
    en: 'Open to full-time full-stack roles in Bangkok or remote.',
  },
};

export const jobs = [
  {
    years: { th: '2025 – ปัจจุบัน', en: '2025 – present' },
    title: 'Full-Stack Developer and Team Lead, Thanaplus 153 (TNP)',
    place: { th: 'โรงงานผลิตเสื้อผ้าสั่งทำ กรุงเทพฯ', en: 'Custom clothing manufacturer, Bangkok' },
    text: {
      th: 'พัฒนา TNP-FormHelpers ERP (10 โมดูล ผู้ใช้งาน ~40 คน/วัน) พร้อมทำ CRM, ระบบคลัง, ระบบ AI, SSO, เว็บไซต์, CI/CD และดูแลทีมพัฒนา 3 คน',
      en: 'Built TNP-FormHelpers ERP for a garment factory (10 modules, ~40 daily users), plus CRM, stock, AI tools, SSO, websites, CI/CD and a 3-person dev team.',
    },
    details: [
      {
        th: 'นำทีม: แบ่งงานตามความถนัด โค้ชทีม และ review งานก่อนขึ้นใช้งาน เริ่มโปรเจกต์ไป 51 จาก 54 โปรเจกต์หลักของทีม (รวมทั้งหมด 111 repo เมื่อนับเว็บลูก AI ที่สร้างอัตโนมัติ 57 repo) และวางมาตรฐานโค้ดให้ทีมใช้ร่วมกัน',
        en: "Team lead: assign work by strengths, mentor developers and review changes before release. Started 51 of the team's 54 core projects (111 repos total including 57 auto-generated AI satellite site repos) and set shared coding standards",
      },
      {
        th: 'วางแผนผลิต: ปฏิทินและบอร์ดลากวาง คำนวณคะแนนโหลดงานตามวิธีผลิต เซลส์และผู้บริหารเห็นกำลังผลิตแต่ละวันได้ทันที',
        en: 'Production planning: drag-and-drop calendar and board scoring jobs by production method so sales and managers can see daily capacity',
      },
      {
        th: 'บัญชี: ใบเสนอราคาถึงใบเสร็จตามกฎหมายไทย รองรับ VAT หัก ณ ที่จ่าย และมัดจำ ตัว Accounting v2 ต่อฐานข้อมูลเดิมโดยไม่ต้อง migrate ข้อมูล',
        en: 'Accounting: Thai-compliant quotation-to-receipt workflow with VAT, withholding tax and deposits. Accounting v2 shares the existing database with zero migration',
      },
      {
        th: 'ลูกค้าใหม่: แจกลูกค้าจากคิวกลางให้เซลส์ แยกฟิลด์ที่อยู่อัตโนมัติ และจำกัดการมองเห็นตามสิทธิ์',
        en: 'Lead distribution: assigns customers from a shared pool, parses address fields, and enforces role-based visibility',
      },
      {
        th: 'งานขาย: ระบบเตือนรอบโทร เช็กลูกค้าซ้ำ และหน้าสรุปงานสำหรับเซลส์',
        en: 'Sales: follow-up reminders, duplicate detection, and rep work summaries',
      },
      {
        th: 'ใบงาน: รวมแพทเทิร์น ผ้า คอ งานปัก และไซซ์ไว้ในใบเดียว ส่งออกเป็น PDF ภาษาไทย',
        en: 'Worksheets: pattern, fabric, collar, embroidery and size breakdown in one sheet, exported as Thai PDF',
      },
      {
        th: 'โมดูลอื่น: ติดตามงานผลิต ใบขอราคา คำนวณต้นทุน ระบบสิทธิ์ และระบบ HR (ลงเวลา ลางาน) ที่ขึ้นใช้งานธันวาคม 2026',
        en: 'Other modules: production tracking, price requests, cost calculator, permissions, and an HR attendance/leave module shipped in December 2026',
      },
      {
        th: 'TNP Stock: ระบบคลังสินค้าและสต็อก (13 โมดูล NestJS, Next.js 16) ใช้บัญชีเคลื่อนไหวแบบ append-only ใน MariaDB transaction ซ่อนต้นทุนตามสิทธิ์ แผนที่คลัง 3D ด้วย Three.js สแกนบาร์โค้ดผ่านมือถือ และ CI/CD เช็กสุขภาพ 60 วินาทีพร้อม rollback อัตโนมัติ',
        en: 'TNP Stock: warehouse and stock management (13 NestJS domain modules, Next.js 16) with an append-only ledger in MariaDB transactions, role-based cost redaction, a 3D Three.js warehouse map, mobile barcode scanning, and 60s health-check auto-rollback CI/CD',
      },
      {
        th: 'thana-ai: ให้พนักงานถามข้อมูล ERP เป็นภาษาไทยตามสิทธิ์จริง พร้อมหน้าตอบ LINE ที่มี AI ร่างคำตอบ นำเข้าแชทเก่าราว 519,000 ข้อความ',
        en: 'thana-ai: Thai natural-language ERP queries scoped by database permissions, plus a unified LINE inbox with AI reply drafts (~519,000 historical messages imported)',
      },
      {
        th: 'THANAplus CRM: จัดเกรดลูกค้า คิวโทรประจำวัน และกันลูกค้าซ้ำ เปิดรายชื่อลูกค้าเร็วขึ้น 14 เท่า (วัดในเครื่องพัฒนา)',
        en: 'THANAplus CRM: customer grading, daily call queue and duplicate checks. Customer list loads 14× faster (measured locally)',
      },
      {
        th: 'LINE Sales Analysis: ให้ AI อ่านแชทลูกค้ากว่า 17,000 รายเพื่อวิเคราะห์สาเหตุที่ปิดงานไม่ได้ แม่นยำ 93% เทียบกับคนอ่านเอง (ทดสอบ 88 งาน)',
        en: 'LINE Sales Analysis: AI analysis across 17,000+ customer chats to identify lost-deal causes, matching human review on 93% of 88 jobs',
      },
      {
        th: 'SSO และหลังบ้าน Rust: ระบบ OAuth 2.0 SSO และจัดการผู้ใช้ส่วนกลางด้วย Go (chi + sqlc) กับ Next.js 16 เสริมการป้องกัน CSRF และ username probing (tnp-login-usermanager) พัฒนาหลังบ้านภายในใหม่บน Laravel for Rust (black-office, 224 commits, queue, scheduler, OCR และ deploy ผ่าน Caddy แบบไม่สะดุด) และเว็บอีคอมเมิร์ซสองภาษา (thana-premium, 133 commits, Astro + React + Rust/Axum/SeaORM)',
        en: 'SSO & Rust back-office: central Go (chi + sqlc) + Next.js 16 OAuth 2.0 SSO and user manager hardened against CSRF and username probing (tnp-login-usermanager), an internal back-office rebuilt on Laravel for Rust (black-office, 224 commits, queues, scheduler, OCR integration, zero-downtime Caddy deploys), and a bilingual e-commerce monorepo (thana-premium, 133 commits, Astro + React + Rust/Axum/SeaORM)',
      },
      {
        th: 'เว็บไซต์บริษัท: ทำ thanaplus.com ใหม่แทน WordPress พร้อมตัวออกแบบเสื้อ 3D และหลังบ้าน รวมถึงเว็บโรงงานอีก 13 เว็บที่เปิดใช้งานอยู่',
        en: 'Company websites: rebuilt thanaplus.com off WordPress with a 3D shirt designer and back office, plus 13 live factory sites',
      },
      {
        th: 'Server & CI/CD: ดูแล 2 เซิร์ฟเวอร์ (~40 เว็บและแอป) ย้าย 22 โดเมนในวันเดียวข้อมูลครบ และทำ SSO ใช้ร่วมกัน 5 ระบบ',
        en: 'Server & CI/CD: run 2 servers (~40 sites and apps), migrated 22 domains in a single day with zero data loss, and built shared SSO for 5 systems',
      },
      {
        th: 'CI/CD: ตั้ง GitHub Actions ให้ 10 repo หลัก build นอกเซิร์ฟเวอร์ แล้วดึง image มาสลับ ไม่ให้กระทบเว็บอื่นบนเครื่อง',
        en: 'CI/CD: GitHub Actions for the 10 main repos, building off-server so deployments only pull and swap without slowing other sites',
      },
    ],
  },
  {
    years: { th: '2025 – ปัจจุบัน', en: '2025 – present' },
    tag: { th: 'ทำควบคู่', en: 'Concurrent' },
    title: 'Full-Stack Developer, Seoprime-th',
    place: { th: 'เอเจนซี่ SEO', en: 'SEO agency' },
    text: {
      th: 'พัฒนา SEO Report เทียบเว็บลูกค้ากับคู่แข่งให้ทีมดูแลลูกค้าใช้งานเอง ทำแชทบอต AI และดูแลงาน WordPress กับ SEO',
      en: 'Built SEO Report for account managers to benchmark clients against competitors, built an AI chatbot, and handled WordPress and SEO work.',
    },
    details: [
      {
        th: 'SEO Report ตรวจเว็บ 72 หัวข้อ ติดตามคู่แข่งทุกคืน สรุปด้วย AI แล้วส่งออกเป็น PDF หรือลิงก์แชร์',
        en: 'SEO Report runs 72 site checks, tracks competitors nightly, generates AI summaries, and exports to PDF or shareable links',
      },
      {
        th: 'แชทบอตใช้ LangChain และ OpenAI พร้อมต้นแบบ RAG ตอบคำถามจากไฟล์ PDF ภาษาไทย',
        en: 'Built a LangChain/OpenAI chatbot plus a RAG prototype querying Thai PDF documents',
      },
      {
        th: 'ปรับโครงสร้าง WordPress และวิเคราะห์เว็บคู่แข่งเพื่อช่วยเพิ่มอันดับค้นหา',
        en: 'WordPress structural tuning and competitor analysis to improve search rankings',
      },
    ],
  },
  {
    years: { th: '2024', en: '2024' },
    title: 'Web Developer Intern, Swift Dynamics',
    text: {
      th: 'พัฒนาเว็บให้บริษัทผู้ผลิตด้วย Astro และ deploy ด้วย Docker เป็นงานแรกที่รับผิดชอบครบตั้งแต่เขียนโค้ดจนขึ้นเซิร์ฟเวอร์',
      en: 'Built a manufacturer website with Astro and deployed it via Docker — my first end-to-end production ship.',
    },
  },
  {
    years: { th: 'ปริญญาตรี', en: 'Degree' },
    title: 'B.Sc. Computer Science',
    place: { th: 'มหาวิทยาลัยราชภัฏเพชรบูรณ์', en: 'Phetchabun Rajabhat University' },
    text: { th: 'วิทยาศาสตรบัณฑิต สาขาวิทยาการคอมพิวเตอร์ GPA 3.37', en: 'GPA 3.37' },
  },
];

export const waysOfWorking = [
  {
    title: { th: 'ทำและปรับจากผู้ใช้จริง', en: 'Ship and iterate with users' },
    text: {
      th: 'เริ่มจากปัญหาที่เจอหน้างาน ทำเวอร์ชันแรกให้ลองใช้ แล้วปรับแก้ตาม feedback จนใช้งานได้จริง',
      en: 'Start from the actual workflow bottleneck, ship a working version for review, and iterate from feedback.',
    },
  },
  {
    title: { th: 'รับผิดชอบได้ทั้งระบบ', en: 'Full-stack ownership' },
    text: {
      th: 'ออกแบบฐานข้อมูล เขียน Backend ทำ Frontend ขึ้นเซิร์ฟเวอร์ และดูแลแก้ปัญหาหลังเปิดใช้ TNP-FormHelpers ERP ทำในรูปแบบนี้ครบทุกชั้น',
      en: 'Database design, backend, frontend, deployment and ongoing fixes — TNP-FormHelpers ERP was built end to end this way.',
    },
  },
  {
    title: { th: 'เลือกเครื่องมือตามงาน', en: 'Right tool for the job' },
    text: {
      th: 'ตอนฝึกงานใช้ Astro กับ Docker งาน ERP ใช้ Laravel กับ React ก่อนขยายไป Next.js, NestJS, Go, Python, Rust รวมถึงภาษา Blood สำหรับงานระดับระบบและเครื่องมือ API',
      en: 'Started with Astro and Docker, built the ERP on Laravel and React, then moved across Next.js, NestJS, Go, Python, Rust and Blood (systems and API tooling) as projects demanded.',
    },
  },
  {
    title: { th: 'ดูแลทีมและยังเขียนโค้ดเอง', en: 'Hands-on team lead' },
    text: {
      th: 'ดูแลทีมพัฒนา 3 คน ควบคู่กับเป็นคนเขียนโค้ดหลักของระบบ ERP',
      en: 'Manage a 3-person dev team while remaining the primary developer on the ERP.',
    },
  },
];

// `icon` is a drawing in src/images/drawings.
export const sideProjects = [
  {
    icon: 'icon-link',
    title: { th: 'bruno-blood', en: 'bruno-blood' },
    text: {
      th: 'ไคลเอนต์ทดสอบ API โอเพนซอร์สที่เขียนใหม่จาก Bruno 4.4.0 ด้วยภาษา Blood พร้อม UI แบบ GPU: เปิดแอป 126–143 ms, ใช้ RAM ว่าง 58–60 MB และยิง 1,000 คำขอเร็วขึ้น 50 เท่า',
      en: 'Public open-source API client rewritten from Bruno 4.4.0 in Blood with a GPU UI: 126–143 ms startup, 58–60 MB idle RAM and 50× faster 1,000-request batch',
    },
  },
  {
    icon: 'icon-shop',
    title: { th: 'Kitly', en: 'Kitly' },
    text: {
      th: 'แอปเดสก์ท็อปวางแพทเทิร์นเสื้อพิมพ์ซับลิเมชัน (Rust core + Electron + React) เรขาคณิตระดับมิลลิเมตร polygon nesting ตรวจ preflight 3 ระดับ และส่งออก SVG/PDF สเกล 1:1',
      en: 'Desktop app for sublimation jersey layout (Rust core + Electron + React) with mm-precision geometry, polygon nesting, 3-level preflight and 1:1 SVG/PDF export',
    },
  },
  {
    icon: 'icon-house',
    title: { th: 'astro-gg', en: 'astro-gg' },
    text: {
      th: 'เทมเพลตเริ่มต้น Astro 7 เน้น SEO (โอเพนซอร์ส) ใช้ Preact islands, Tailwind v4, DaisyUI 5, JSON-LD, Lighthouse CI, Playwright e2e พร้อมคู่มือภาษาไทย',
      en: 'Public Astro 7 SEO starter with Preact islands, Tailwind v4, DaisyUI 5, JSON-LD, Lighthouse CI, Playwright e2e and a Thai guide',
    },
  },
  {
    icon: 'icon-game',
    title: { th: 'Game Hub และเว็บเดโม', en: 'Game Hub & web demos' },
    text: {
      th: 'เว็บเกมทำ Tier List เปิดแผ่นป้ายทายภาพและเสียง หน้าร้าน Next.js เชื่อม Backend 3 แบบ (NestJS, Go, Laravel) และเว็บประกาศอสังหาฯ ด้วย Next.js + TanStack Query',
      en: 'Web games for tier lists, picture reveals and sound guessing; Next.js storefronts against NestJS, Go and Laravel backends; and property listings built with Next.js and TanStack Query',
    },
  },
  {
    icon: 'icon-finger',
    title: { th: 'สแกนนิ้ว HR และเครื่องมือ Go', en: 'HR sync & Go utilities' },
    text: {
      th: 'สคริปต์ Python ดึงเวลาเข้าออกงานจากเครื่องสแกนนิ้วเข้า HR แบบเรียลไทม์ และระบบย่อลิงก์พร้อมสร้าง QR ด้วย Go กับหน้าสถิติการใช้งาน',
      en: 'Real-time Python service streaming fingerprint scanner logs into an HR system, plus a Go URL shortener and QR generator with click statistics',
    },
  },
  {
    icon: 'icon-chart',
    title: { th: 'โปรเจกต์ Data และ BI', en: 'Data & BI projects' },
    text: {
      th: 'จำแนกชนิดมะเร็งสมอง วิเคราะห์ข้อมูล Titanic, พรีเมียร์ลีก, F1 และแดชบอร์ด Netflix บน Power BI',
      en: 'Brain cancer classification, Titanic/Premier League/F1 analysis, and a Netflix Power BI dashboard',
    },
  },
];
