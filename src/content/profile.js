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
      th: 'พัฒนา TNP-FormHelpers ERP (10 โมดูล ผู้ใช้งาน ~40 คน/วัน) พร้อมทำ CRM, ระบบ AI, เว็บไซต์, CI/CD และดูแลทีมพัฒนา 3 คน',
      en: 'Built TNP-FormHelpers ERP for a garment factory (10 modules, ~40 daily users), plus CRM, AI tools, websites, CI/CD and a 3-person dev team.',
    },
    details: [
      {
        th: 'นำทีม: แบ่งงานตามความถนัด โค้ชทีม และ review งานก่อนขึ้นใช้งาน เริ่มโปรเจกต์ไป 51 จาก 54 โปรเจกต์ของทีม และวางมาตรฐานโค้ดให้ทีมใช้ร่วมกัน',
        en: "Team lead: assign work by strengths, mentor developers and review changes before release. Started 51 of the team's 54 projects and set shared coding standards",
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
      th: 'ตอนฝึกงานใช้ Astro กับ Docker งาน ERP ใช้ Laravel กับ React งานถัดมาขยายไป Next.js, NestJS, Go, Python และ Rust',
      en: 'Started with Astro and Docker, built the ERP on Laravel and React, then moved across Next.js, NestJS, Go, Python and Rust as projects demanded.',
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
    icon: 'icon-game',
    title: { th: 'Game Hub', en: 'Game Hub' },
    text: {
      th: 'เว็บเกมทำ Tier List เปิดแผ่นป้ายทายภาพ และทายเสียง',
      en: 'Web games for tier lists, picture reveals and sound guessing',
    },
  },
  {
    icon: 'icon-shop',
    title: { th: 'ร้านค้าออนไลน์', en: 'Online shops' },
    text: {
      th: 'หน้าร้าน Next.js เชื่อมต่อ Backend 3 แบบ: NestJS, Go และ Laravel',
      en: 'Next.js storefronts tested against NestJS, Go and Laravel backends',
    },
  },
  {
    icon: 'icon-house',
    title: { th: 'เว็บอสังหาริมทรัพย์', en: 'Property listings' },
    text: {
      th: 'เว็บรวมประกาศขายและเช่า พัฒนาด้วย Next.js และ TanStack Query',
      en: 'Sales and rental listings built with Next.js and TanStack Query',
    },
  },
  {
    icon: 'icon-finger',
    title: { th: 'ดึงข้อมูลสแกนนิ้วเข้า HR', en: 'Fingerprint sync for HR' },
    text: {
      th: 'สคริปต์ Python ดึงเวลาเข้าออกงานจากเครื่องสแกนนิ้วแบบเรียลไทม์ส่งเข้าระบบ HR',
      en: 'Python service streaming fingerprint scanner logs into an HR system in real time',
    },
  },
  {
    icon: 'icon-link',
    title: { th: 'ระบบย่อลิงก์และสร้าง QR', en: 'URL shortener & QR' },
    text: { th: 'เขียนด้วย Go พร้อมหน้าสถิติการใช้งาน', en: 'Built in Go with click statistics' },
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
