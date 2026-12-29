// The words of the home page.
import { profile } from '../profile.js';

export const homeWords = {
  factory: { th: 'ระบบที่ผมทำ|อยู่ในทุกชั้นของโรงงานนี้', en: 'My system runs|on every floor of this factory' },
  pauseDrawings: { th: 'หยุดหรือเล่นภาพต่อ', en: 'Pause or play the drawings' },
  factoryFloors: { th: 'ระบบที่ผมทำในแต่ละชั้นของโรงงาน', en: 'What my system does on each floor of the factory' },
  abilities: { th: 'ผมทำอะไรได้บ้าง', en: 'What I can do' },
  everyTool: { th: 'ดูเครื่องมือทั้งหมด', en: 'See every tool' },
  jobs: { th: 'ประสบการณ์และการศึกษา', en: 'Experience and education' },
  jobDetails: { th: 'อ่านรายละเอียด', en: 'Read the details' },
  strengths: { th: 'จุดแข็งของผม|ดูได้จากงานจริง', en: 'My strengths,|shown in real work' },
  howIWork: { th: 'อ่านวิธีทำงานของผม', en: 'Read how I work' },
  strengthsList: { th: 'จุดแข็งของผม', en: 'My strengths' },
  projectsBuilt: (count) => ({ th: `งานที่ทำมาแล้ว ${count} ชิ้น`, en: `${count} projects built so far` }),
  browseByType: { th: 'ค้นหาตามประเภทงาน', en: 'Browse by type' },
  allWork: { th: 'ดูผลงานทั้งหมด', en: 'See all my work' },
  sideProjects: { th: 'งานอื่นที่เคยทำ', en: 'Other things I have made' },
};

export const introduction = {
  role: {
    th: 'Full-Stack Developer ในกรุงเทพฯ|ดูแลทีมพัฒนา 3 คน',
    en: 'Full-Stack Developer in Bangkok,|looking after a dev team of three',
  },
  claim: {
    th: 'ผมเป็นคนทำระบบ ERP|ที่โรงงานเสื้อใช้ทุกวัน|ตั้งแต่รับออเดอร์จนออกบิล',
    en: 'I built the ERP a clothing factory uses every day, from first order to final bill.',
  },
  approach: {
    th: 'คุยกับคนที่ใช้งานจริง ออกแบบ เขียนโค้ด เปิดให้ใช้ แล้วปรับตามที่เขาบอก',
    en: 'I talk to the people who use it, design it, code it, launch it, then keep adjusting it from what they tell me.',
  },
  numbers: [
    { value: `~${profile.yearsOfExperience}`, text: { th: 'ปีในงาน|พัฒนาระบบ', en: 'years as a developer' } },
    { value: '~40', text: { th: 'คนเปิดใช้ ERP|ตัวนี้ทุกวัน', en: 'people use the ERP every day' } },
    { value: '10', text: { th: 'โมดูลใน ERP|ตั้งแต่ขายถึงบัญชี', en: 'ERP modules, from sales to accounting' } },
    { value: '3', text: { th: 'คนในทีมที่ผมดูแล', en: 'people in the team I look after' } },
  ],
};

// The factory drawing, from the top floor down. Drawings: src/images/drawings/floor-1.svg to floor-6.svg.
export const floors = [
  {
    name: { th: 'ฝ่ายขาย', en: 'Sales' },
    text: {
      th: 'รับลูกค้าใหม่ แบ่งให้เซลส์ และเตือนให้โทรตาม',
      en: 'Takes in new customers, shares them out, reminds reps to call',
    },
  },
  {
    name: { th: 'คิดราคา', en: 'Pricing' },
    text: { th: 'รับเรื่องขอราคา คำนวณต้นทุน ออกใบเสนอราคา', en: 'Price requests, cost calculator, quotations' },
  },
  {
    name: { th: 'วางแผน', en: 'Planning' },
    text: {
      th: 'ใบงานครบในใบเดียว แล้วลงปฏิทินตามกำลังผลิต',
      en: 'One complete worksheet, placed on the calendar by capacity',
    },
  },
  {
    name: { th: 'ฝ่ายผลิต', en: 'Production' },
    text: {
      th: 'ตามงานสกรีน DTF ซับลิเมชัน และปัก',
      en: 'Tracks screen printing, DTF, sublimation and embroidery',
    },
  },
  {
    name: { th: 'บัญชีและส่งของ', en: 'Accounts, delivery' },
    text: {
      th: 'ใบแจ้งหนี้ ใบส่งของ ใบเสร็จ ต่อกันเป็นชุด',
      en: 'Invoice, delivery note and receipt follow on from each other',
    },
  },
  {
    name: { th: 'ผมอยู่ชั้นนี้', en: 'I work down here' },
    text: {
      th: 'ดูแลฐานข้อมูล สิทธิ์ผู้ใช้ และเซิร์ฟเวอร์ให้ทุกชั้น',
      en: 'Database, access rights and servers for every floor',
    },
  },
];

// What I can do. `drawing` is a file in src/images/drawings, `project` is where the skill was used.
export const abilities = [
  {
    drawing: 'tile-1-web',
    title: { th: 'หน้าเว็บที่ใช้แล้วไม่งง', en: 'Screens people find easy' },
    text: {
      th: 'บอร์ดลากวาง ปฏิทิน ฟอร์ม และแดชบอร์ด ใช้ได้ทั้งมือถือและคอม',
      en: 'Drag-and-drop boards, calendars, forms and dashboards, on phone and desktop',
    },
    tools: ['React', 'Next.js', 'TypeScript', 'Vue', 'Angular', 'Vite', 'Inertia.js', 'Tailwind CSS'],
    project: 'erp',
    link: { th: 'ใช้จริงใน ERP โรงงาน', en: 'Used in the factory ERP' },
  },
  {
    drawing: 'tile-2-api',
    title: { th: 'หลังบ้านและ API', en: 'Back ends and APIs' },
    text: {
      th: 'กฎของงานอยู่ฝั่งเซิร์ฟเวอร์ แต่ละคนเห็นและแก้ได้เท่าที่มีสิทธิ์',
      en: 'Business rules stay on the server, and people see and change only what they are allowed to',
    },
    tools: ['Laravel', 'NestJS', 'Go', 'FastAPI', 'Fastify', 'Express', 'Django', 'Flask'],
    project: 'crm',
    link: { th: 'ใช้จริงใน CRM ฝ่ายขาย', en: 'Used in the sales CRM' },
  },
  {
    drawing: 'tile-3-db',
    title: { th: 'ออกแบบฐานข้อมูล', en: 'Database design' },
    text: {
      th: 'วางตารางให้ตรงกับขั้นตอนงานจริง และเก็บประวัติการแก้ไขไว้ย้อนดู',
      en: 'Tables that follow how the work really goes, with a history of every change',
    },
    tools: ['PostgreSQL', 'MySQL', 'MariaDB', 'Prisma', 'Drizzle', 'Eloquent', 'SQLAlchemy'],
    project: 'accounting',
    link: { th: 'ดูระบบบัญชีรุ่นใหม่', en: 'See the new accounting system' },
  },
  {
    drawing: 'tile-8-deploy',
    title: { th: 'เซิร์ฟเวอร์และ CI/CD เบื้องต้น', en: 'Servers and basic CI/CD' },
    text: {
      th: 'push โค้ดแล้วขึ้นเว็บให้เอง มี HTTPS สำรองข้อมูลทุกคืน และถอยกลับเวอร์ชันก่อนได้',
      en: 'A push updates the site, with HTTPS, nightly backups and a way back to the last version',
    },
    tools: ['GitHub Actions', 'Docker', 'Caddy', 'nginx', 'Linux VPS'],
    project: 'deploy-vps',
    link: { th: 'ดูงานเซิร์ฟเวอร์และ CI/CD', en: 'See the server and CI/CD work' },
  },
  {
    drawing: 'tile-4-docs',
    title: { th: 'เอกสารและ PDF ภาษาไทย', en: 'Thai documents and PDFs' },
    text: {
      th: 'ใบเสนอราคาไปจนถึงใบเสร็จ เลขเอกสารรันเอง คิด VAT และหัก ณ ที่จ่ายให้',
      en: 'Quotation to receipt, with running numbers, VAT and withholding tax worked out',
    },
    tools: ['Laravel', 'NestJS', 'PHP', 'JavaScript'],
    project: 'erp',
    link: { th: 'ใช้จริงใน ERP โรงงาน', en: 'Used in the factory ERP' },
  },
  {
    drawing: 'tile-5-ai',
    title: { th: 'ผู้ช่วย AI สำหรับงานจริง', en: 'AI assistants for real work' },
    text: {
      th: 'แชทบอตช่วยตอบลูกค้า และ AI ที่ตอบเรื่องงานเป็นภาษาไทย พร้อมบอกที่มา',
      en: 'Support chatbots, and an AI that answers work questions in Thai and names its source',
    },
    tools: ['Claude', 'OpenAI', 'LangChain', 'RAG', 'Vercel AI SDK'],
    project: 'thana-ai',
    link: { th: 'ใช้จริงใน AI ของบริษัท', en: 'Used in the company AI' },
  },
  {
    drawing: 'tile-6-data',
    title: { th: 'วิเคราะห์ข้อมูล', en: 'Data analysis' },
    text: {
      th: 'อ่านแชทขายใน LINE เพื่อหาว่าเสียลูกค้าเพราะอะไร และทำโมเดลจำแนกข้อมูล',
      en: 'Reads LINE sales chats to find why customers leave, and trains classification models',
    },
    tools: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Seaborn'],
    project: 'line-analysis',
    link: { th: 'ดูงานวิเคราะห์แชท LINE', en: 'See the LINE chat analysis' },
  },
  {
    drawing: 'tile-7-seo',
    title: { th: 'SEO และ WordPress', en: 'SEO and WordPress' },
    text: {
      th: 'ตรวจเว็บ เทียบกับคู่แข่ง แล้วบอกว่าควรแก้อะไรก่อน',
      en: 'Audits a site, compares it with competitors and says what to fix first',
    },
    tools: ['WordPress', 'SEO', 'Next.js', 'Prisma', 'NextAuth'],
    project: 'report-seo',
    link: { th: 'ใช้จริงในรายงาน SEO', en: 'Used in the SEO reports' },
  },
];

// A claim, its proof, and the part of a project screen that shows it (left, top, width, height in percent).
export const strengths = [
  {
    project: 'erp',
    name: { th: 'ERP โรงงานเสื้อ', en: 'Clothing factory ERP' },
    screen: 'erp-1',
    area: [1.6, 30.8, 53.9, 55.7],
    phoneArea: [1.7, 38.4, 41.3, 37.2],
    claim: { th: 'ทำระบบใหญ่เองได้ตั้งแต่ต้นจนจบ', en: 'I build whole systems, start to finish' },
    proof: {
      th: 'อย่างปฏิทินผลิตในภาพ ผมออกแบบฐานข้อมูล เขียนหลังบ้าน ทำหน้าจอ แล้วเปิดให้โรงงานใช้จริง',
      en: 'Take the production calendar in the picture. I designed its database, wrote the back end, built the screen and launched it at the factory.',
    },
    link: { th: 'ดู ERP โรงงาน', en: 'See the factory ERP' },
  },
  {
    project: 'crm',
    name: { th: 'CRM ทีมขาย', en: 'Sales CRM' },
    screen: 'crm-1',
    area: [19.3, 30.96, 56.25, 58.75],
    phoneArea: [19.8, 38.2, 39.2, 33.6],
    claim: { th: 'ฟังคนใช้งานก่อน แล้วค่อยเขียนโค้ด', en: 'I listen to users before I code' },
    proof: {
      th: 'เดิมทีมขายจดโน้ตลูกค้าได้ช่องเดียว ของใหม่ทับของเก่า CRM ตัวนี้เลยเก็บไว้ทุกครั้งที่คุย และเรียงคนที่เลยวันโทรนานสุดขึ้นก่อน',
      en: 'Sales notes used to be overwritten with every save. This CRM keeps a note of every call and puts the most overdue customers first.',
    },
    link: { th: 'ดู CRM ของทีมขาย', en: 'See the sales CRM' },
  },
  {
    project: 'accounting',
    name: { th: 'ระบบบัญชี', en: 'Accounting system' },
    screen: 'accounting-1',
    area: [48.7, 43.4, 49.3, 46.1],
    phoneArea: [72.2, 43.4, 26, 33],
    claim: { th: 'เข้าใจงานเอกสารและบัญชีไทย', en: 'I know Thai business paperwork' },
    proof: {
      th: 'ใบเสนอราคา ใบแจ้งหนี้ ใบส่งของ และใบเสร็จต่อกันเป็นชุด คิด VAT หัก ณ ที่จ่าย และมัดจำให้ด้วย',
      en: 'Quotation, invoice, delivery note and receipt follow on from each other, with VAT, withholding tax and deposits worked out.',
    },
    link: { th: 'ดูระบบบัญชี', en: 'See the accounting system' },
  },
  {
    project: 'thana-ai',
    name: { th: 'AI ผู้ช่วยในบริษัท', en: 'Company AI assistant' },
    screen: 'thana-ai-1',
    area: [25.3, 8, 48.2, 50.5],
    phoneArea: [25.4, 27.8, 31, 30.8],
    claim: { th: 'เอา AI มาช่วยงานจริงในบริษัทได้', en: 'I put AI to practical use' },
    proof: {
      th: 'พนักงานพิมพ์ถามยอดขายเป็นภาษาไทยได้เลย คำตอบบอกที่มาของข้อมูล และแต่ละคนเห็นเท่าที่มีสิทธิ์',
      en: 'Staff ask about sales in plain Thai. Answers show where the figures came from, and people see only what they are allowed to.',
    },
    link: { th: 'ดู AI ของบริษัท', en: 'See the company AI' },
  },
  {
    project: 'report-seo',
    name: { th: 'ระบบรายงาน SEO', en: 'SEO reports' },
    screen: 'report-seo-1',
    area: [45.55, 58.16, 52.97, 40.71],
    claim: { th: 'งานต้องใช้อะไร ก็เรียนเพิ่มจนทำได้', en: 'I learn whatever the job needs' },
    proof: {
      th: 'ERP ผมเขียนด้วย Laravel กับ React ส่วนระบบรายงาน SEO ในภาพเริ่มจาก Next.js ตอนนี้กำลังย้ายหลังบ้านไปใช้ Rust',
      en: 'I wrote the ERP in Laravel and React. The SEO system in the picture started in Next.js, and I am now moving its back end to Rust.',
    },
    link: { th: 'ดูระบบรายงาน SEO', en: 'See the SEO reports' },
  },
];
