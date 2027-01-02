// The words of the home page.
import { profile } from '../profile.js';

export const homeWords = {
  factory: { th: 'ระบบที่ดูแล|ครอบคลุมทุกฝ่ายในโรงงาน', en: 'One system across|every department' },
  pauseDrawings: { th: 'เล่น/หยุดภาพเคลื่อนไหว', en: 'Play or pause animations' },
  factoryFloors: { th: 'ส่วนงานของระบบในแต่ละฝ่าย', en: 'What the system handles in each department' },
  abilities: { th: 'ทักษะและงานที่ทำ', en: 'Skills and areas' },
  everyTool: { th: 'เครื่องมือทั้งหมด', en: 'All tools' },
  jobs: { th: 'ประสบการณ์และการศึกษา', en: 'Experience and education' },
  jobDetails: { th: 'ดูรายละเอียด', en: 'Details' },
  strengths: { th: 'ตัวอย่างจากงานจริง', en: 'Work highlights' },
  howIWork: { th: 'วิธีทำงาน', en: 'How I work' },
  strengthsList: { th: 'ตัวอย่างจากงานจริง', en: 'Work highlights' },
  projectsBuilt: (count) => ({ th: `โปรเจกต์ทั้งหมด ${count} งาน`, en: `${count} projects` }),
  browseByType: { th: 'กรองตามเครื่องมือ', en: 'Browse projects' },
  allWork: { th: 'ดูทั้งหมด', en: 'View all' },
  sideProjects: { th: 'โปรเจกต์อื่น', en: 'Other projects' },
};

export const introduction = {
  role: {
    th: 'Full-Stack Developer · กรุงเทพฯ|ดูแลทีมพัฒนา 3 คน',
    en: 'Full-Stack Developer in Bangkok|Leading a 3-person dev team',
  },
  claim: {
    th: 'พัฒนา ERP, CRM, ระบบคลังสินค้า|และเครื่องมือ AI ที่ใช้จริงทุกวัน|ตั้งแต่รับออเดอร์จนออกบิล',
    en: 'Built and run ERP, CRM, warehouse|and AI systems from order to invoice.',
  },
  approach: {
    th: 'รับผิดชอบครบตั้งแต่เก็บโจทย์ ออกแบบฐานข้อมูล เขียนเว็บจนถึง Go/Rust/Blood และวางเซิร์ฟเวอร์ใช้งานจริง',
    en: 'Full-stack ownership from user requirements and schemas to web apps, Go/Rust/Blood systems, and production ops.',
  },
  numbers: [
    { value: `~${profile.yearsOfExperience}`, text: { th: 'ปีในงานพัฒนา', en: 'years experience' } },
    { value: '~40', text: { th: 'ผู้ใช้งานจริงต่อวัน', en: 'daily active users' } },
    { value: '10', text: { th: 'โมดูลใน ERP', en: 'ERP modules' } },
    { value: '3', text: { th: 'สมาชิกในทีมที่ดูแล', en: 'developers on my team' } },
  ],
};

// The factory drawing, from the top floor down. Drawings: src/images/drawings/floor-1.svg to floor-6.svg.
export const floors = [
  {
    name: { th: 'ฝ่ายขาย', en: 'Sales' },
    text: {
      th: 'รับลูกค้าใหม่ แจกงานให้เซลส์ และเตือนรอบติดตาม',
      en: 'Lead intake, sales assignment, follow-up reminders',
    },
  },
  {
    name: { th: 'คิดราคา', en: 'Pricing' },
    text: { th: 'ใบขอราคา คำนวณต้นทุน และใบเสนอราคา', en: 'Price requests, costing, quotations' },
  },
  {
    name: { th: 'วางแผน', en: 'Planning' },
    text: {
      th: 'ใบงานรวมสเปก และลงตารางผลิตตามกำลังเครื่อง',
      en: 'Consolidated worksheets and capacity-based scheduling',
    },
  },
  {
    name: { th: 'ฝ่ายผลิต', en: 'Production' },
    text: {
      th: 'ติดตามงานสกรีน DTF ซับลิเมชัน และปัก',
      en: 'Tracks screen print, DTF, sublimation and embroidery',
    },
  },
  {
    name: { th: 'บัญชีและส่งของ', en: 'Accounts & delivery' },
    text: {
      th: 'ใบแจ้งหนี้ ใบส่งของ และใบเสร็จต่อเนื่องกัน',
      en: 'Linked invoices, delivery notes and receipts',
    },
  },
  {
    name: { th: 'หลังบ้านและโครงสร้าง', en: 'Infrastructure' },
    text: {
      th: 'ดูแลฐานข้อมูล สิทธิ์การใช้งาน และเซิร์ฟเวอร์',
      en: 'Database, permissions and servers',
    },
  },
];

// What I work on. `drawing` is a file in src/images/drawings, `project` links to the project by its real name.
export const abilities = [
  {
    drawing: 'tile-1-web',
    title: { th: 'Frontend และ UI', en: 'Frontend and UI' },
    text: {
      th: 'บอร์ดลากวาง ปฏิทิน ฟอร์มซับซ้อน และแดชบอร์ด รองรับทั้งมือถือและคอม',
      en: 'Kanban boards, calendars, complex forms and dashboards for desktop and mobile',
    },
    tools: ['React', 'Next.js', 'TypeScript', 'Vue', 'Angular', 'Vite', 'Inertia.js', 'Tailwind CSS'],
    project: 'erp',
  },
  {
    drawing: 'tile-2-api',
    title: { th: 'Backend และ API', en: 'Backend and APIs' },
    text: {
      th: 'จัดการ business logic, สมุดคุมยอด และแยกสิทธิ์ตามบทบาทไว้ฝั่งเซิร์ฟเวอร์',
      en: 'Server-side business logic, transactional ledgers and role-based access control',
    },
    tools: ['Laravel', 'NestJS', 'Go', 'FastAPI', 'Fastify', 'Express', 'Django', 'Flask'],
    project: 'crm',
  },
  {
    drawing: 'tile-3-db',
    title: { th: 'ออกแบบฐานข้อมูล', en: 'Database design' },
    text: {
      th: 'ออกแบบ schema งานบัญชีและคลังสินค้า ทำ migration และเก็บ audit log',
      en: 'Schema design for billing and warehouse inventory ledgers, migrations and audit trails',
    },
    tools: ['PostgreSQL', 'MySQL', 'MariaDB', 'Prisma', 'Drizzle', 'Eloquent', 'SQLAlchemy'],
    project: 'accounting',
  },
  {
    drawing: 'tile-8-deploy',
    title: { th: 'เซิร์ฟเวอร์และ CI/CD', en: 'Servers and CI/CD' },
    text: {
      th: 'push แล้ว deploy อัตโนมัติแบบ zero-downtime พร้อม health check, rollback อัตโนมัติ, HTTPS และสำรองข้อมูลทุกคืน',
      en: 'Zero-downtime deploys on push with health-checked auto-rollback, HTTPS and nightly backups',
    },
    tools: ['GitHub Actions', 'Docker', 'Caddy', 'nginx', 'Linux VPS'],
    project: 'deploy-vps',
  },
  {
    drawing: 'tile-4-docs',
    title: { th: 'เอกสารและ PDF ภาษาไทย', en: 'Thai PDF documents' },
    text: {
      th: 'ใบเสนอราคาถึงใบเสร็จ รันเลขเอกสารอัตโนมัติ คำนวณ VAT และหัก ณ ที่จ่าย',
      en: 'Quotations to receipts with auto-numbering, VAT and withholding tax',
    },
    tools: ['Laravel', 'NestJS', 'PHP', 'JavaScript'],
    project: 'erp',
  },
  {
    drawing: 'tile-5-ai',
    title: { th: 'AI และ Chatbot', en: 'AI and chatbots' },
    text: {
      th: 'แชทบอตตอบลูกค้า AI gateway หลายผู้ให้บริการ และระบบค้นเอกสารภาษาไทยพร้อมอ้างอิงแหล่งที่มา',
      en: 'Support chatbots, multi-provider AI gateway and Thai RAG assistants with source citations',
    },
    tools: ['Claude', 'OpenAI', 'LangChain', 'RAG', 'Vercel AI SDK'],
    project: 'thana-ai',
  },
  {
    drawing: 'tile-6-data',
    title: { th: 'วิเคราะห์ข้อมูล', en: 'Data analysis' },
    text: {
      th: 'วิเคราะห์แชทขายใน LINE หาสาเหตุที่ปิดงานไม่ได้ และทำโมเดล classification',
      en: 'LINE sales chat analysis for lost deals, plus classification models',
    },
    tools: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Seaborn'],
    project: 'line-analysis',
  },
  {
    drawing: 'tile-7-seo',
    title: { th: 'SEO และ WordPress', en: 'SEO and WordPress' },
    text: {
      th: 'ตรวจสอบเว็บ เทียบคู่แข่ง และจัดลำดับจุดที่ต้องแก้',
      en: 'Site audits, competitor comparisons and prioritised fixes',
    },
    tools: ['WordPress', 'SEO', 'Next.js', 'Prisma', 'NextAuth'],
    project: 'report-seo',
  },
];

// A claim, its proof, and the part of a project screen that shows it (left, top, width, height in percent).
export const strengths = [
  {
    project: 'erp',
    screen: 'erp-1',
    area: [1.6, 30.8, 53.9, 55.7],
    phoneArea: [1.7, 38.4, 41.3, 37.2],
    claim: { th: 'ทำระบบใหญ่ได้เองตั้งแต่ต้นจนจบ', en: 'End-to-end delivery of core systems' },
    proof: {
      th: 'ปฏิทินผลิตในภาพนี้ออกแบบฐานข้อมูล เขียน Backend ทำ Frontend และเปิดใช้จริงที่โรงงาน',
      en: 'Designed the database, built the backend and frontend, and shipped this production calendar to the factory.',
    },
  },
  {
    project: 'crm',
    screen: 'crm-1',
    area: [19.3, 30.96, 56.25, 58.75],
    phoneArea: [19.8, 38.2, 39.2, 33.6],
    claim: { th: 'เก็บ requirement จากผู้ใช้จริงก่อนออกแบบ', en: 'Requirements before code' },
    proof: {
      th: 'เดิมโน้ตลูกค้ามีช่องเดียว บันทึกใหม่ทับของเก่า จึงเปลี่ยนมาเก็บเป็น timeline และเรียงคิวโทรจากรายที่เลยกำหนดนานสุด',
      en: 'Notes used to overwrite on save. Now every call is logged on a timeline and the most overdue leads surface first.',
    },
  },
  {
    project: 'accounting',
    screen: 'accounting-1',
    area: [48.7, 43.4, 49.3, 46.1],
    phoneArea: [72.2, 43.4, 26, 33],
    claim: { th: 'เข้าใจระบบเอกสารและบัญชีไทย', en: 'Thai billing and tax workflows' },
    proof: {
      th: 'เชื่อมใบเสนอราคา ใบแจ้งหนี้ ใบส่งของ และใบเสร็จต่อเนื่องกัน รองรับ VAT หัก ณ ที่จ่าย และเงินมัดจำ',
      en: 'Linked quotations, invoices, delivery notes and receipts with VAT, withholding tax and deposits.',
    },
  },
  {
    project: 'thana-ai',
    screen: 'thana-ai-1',
    area: [25.3, 8, 48.2, 50.5],
    phoneArea: [25.4, 27.8, 31, 30.8],
    claim: { th: 'นำ AI ไปใช้กับงานภายในบริษัท', en: 'Practical AI inside operations' },
    proof: {
      th: 'พนักงานพิมพ์ถามยอดขายเป็นภาษาไทยได้ คำตอบระบุแหล่งข้อมูล และจำกัดตามสิทธิ์ของแต่ละคน',
      en: 'Staff query sales in Thai, get cited answers, and stay strictly within their database permissions.',
    },
  },
  {
    project: 'report-seo',
    screen: 'report-seo-1',
    area: [45.55, 58.16, 52.97, 40.71],
    claim: { th: 'เรียนรู้ stack ใหม่ได้ตามโจทย์งาน', en: 'Picking up new stacks as needed' },
    proof: {
      th: 'TNP-FormHelpers ERP ใช้ Laravel กับ React ส่วน SEO Report เริ่มด้วย Next.js และกำลังย้าย Backend ไปเป็น Rust',
      en: 'TNP-FormHelpers ERP uses Laravel and React; SEO Report started on Next.js and is migrating its backend to Rust.',
    },
  },
];
