// Who I am: contact links, jobs, ways of working and smaller projects. Used by Home, About and Contact.
export const profile = {
  name: 'Nutthawut Phosrithong',
  thaiName: 'ณัฐวุฒิ โพธิ์ศรีทอง',
  email: 'nutthawut1.pho@gmail.com',
  cv: '/cv/resumeV3.pdf',
  linkedin: 'https://www.linkedin.com/in/nutthawut-phosrithong-a554312b1/',
  github: 'https://github.com/oat1122',
  yearsOfExperience: '1.5',
};

// The job I am looking for, in every place that says it: `short` at the top of the home page, where my role stands
// just above it, `full` in the bar at the bottom and at the end of a page, and `invitation` on the Contact page.
export const lookingFor = {
  short: {
    th: 'กำลังมองหางานเต็มเวลา|ในกรุงเทพฯ หรือทำงานทางไกล',
    en: 'Looking for a full-time job,|in Bangkok or remote',
  },
  full: {
    th: 'กำลังมองหางาน|Full-stack เต็มเวลา|ในกรุงเทพฯ หรือทำงานทางไกล',
    en: 'Looking for a full-time full-stack job,|in Bangkok or remote',
  },
  invitation: {
    th: 'เปิดรับงานประจำ Full-stack developer ในกรุงเทพฯ หรือทำงานทางไกล',
    en: 'Open to full-time full-stack roles, in Bangkok or remote.',
  },
};

export const jobs = [
  {
    years: { th: '2025 ถึงปัจจุบัน', en: '2025 to now' },
    title: 'Full-Stack Developer, Thanaplus153',
    place: { th: 'บริษัทรับผลิตเสื้อ กรุงเทพฯ', en: 'Custom clothing maker, Bangkok' },
    text: {
      th: 'ทำ ERP ของโรงงานเสื้อเองทั้งระบบ ตอนนี้มี 10 โมดูล มีคนใช้ทุกวันราว 40 คน และผมดูแลทีมพัฒนา 3 คนด้วย',
      en: 'I built the ERP of a clothing factory myself. It now has ten modules, and about 40 people use it every day. I also look after a dev team of three.',
    },
    details: [
      {
        th: 'วางแผนผลิต: มีปฏิทินกับบอร์ดที่ลากงานได้ คิดคะแนนงานตามวิธีผลิต เซลส์กับผู้บริหารเห็นเลยว่าวันไหนงานแน่น',
        en: 'Production planning: a calendar and a board where jobs can be dragged. Jobs get points by production method, so sales and managers can see how full each day is',
      },
      {
        th: 'บัญชี: ใบเสนอราคาไปจนถึงใบเสร็จตามกฎหมายไทย กรอกข้อมูลเดิมกับเลขเอกสารให้เอง รองรับ VAT หัก ณ ที่จ่าย และมัดจำ',
        en: 'Accounting: quotation to receipt as Thai law requires, with known details and document numbers filled in, plus VAT, withholding tax and deposits',
      },
      {
        th: 'ลูกค้าใหม่: แจกจากกองกลางให้เซลส์ แยกที่อยู่ลงแต่ละช่องให้เอง และแต่ละคนเห็นเฉพาะที่มีสิทธิ์',
        en: 'New customers: handed out to sales from one shared list, addresses split into the right fields, and people see only what they are allowed to',
      },
      {
        th: 'งานขาย: เตือนให้โทรตาม เช็กลูกค้าซ้ำ และให้เซลส์สรุปงานของตัวเองได้',
        en: 'Sales: follow-up reminders, duplicate checks, and a work summary each rep can write',
      },
      {
        th: 'ใบงาน: แพทเทิร์น ผ้า คอ งานปัก และไซซ์อยู่ในใบเดียว ออกเป็น PDF ภาษาไทย',
        en: 'Worksheets: pattern, fabric, collar, embroidery and sizes on one sheet, exported as a Thai PDF',
      },
      {
        th: 'โมดูลอื่น: ติดตามงานผลิต รับเรื่องขอราคา คำนวณต้นทุน และกำหนดว่าใครดูหรือแก้อะไรได้',
        en: 'Other modules: production tracking, price requests, a cost calculator, and control over who sees or edits what',
      },
      {
        th: 'CI/CD: ตั้ง GitHub Actions ให้ 10 repo หลัก build นอก server แล้วให้ server แค่ดึงมาสลับ เว็บอื่นไม่ช้าตาม',
        en: 'CI/CD: GitHub Actions for the 10 main repositories. Builds run off the server, which only pulls and swaps, so other sites are not slowed',
      },
      {
        th: 'ย้าย server: พาเว็บและ API 23 ตัวไปเครื่องใหม่ทีละกลุ่ม ลองให้ผ่านก่อนสลับ DNS แล้วเทียบผลก่อนกับหลังทุกตัว',
        en: 'Server move: 23 sites and APIs taken to a new machine group by group, tried there before the DNS switch and compared before and after',
      },
      {
        th: 'ระบบอื่นในบริษัท: thana-ai ให้พนักงานถามข้อมูลบริษัทเป็นภาษาไทย CRM ของทีมขาย และระบบบัญชีตัวใหม่',
        en: 'Other systems here: thana-ai, where staff ask about company data in Thai, a sales CRM and a new accounting system',
      },
    ],
  },
  {
    years: { th: '2025 ถึงปัจจุบัน', en: '2025 to now' },
    tag: { th: 'ทำควบคู่กับงานแรก', en: 'Alongside the first job' },
    title: 'Full-Stack Developer, Seoprime-th',
    place: { th: 'บริษัทพัฒนาซอฟต์แวร์ กรุงเทพฯ', en: 'Software house, Bangkok' },
    text: {
      th: 'ทำรายงานเทียบเว็บลูกค้ากับคู่แข่งให้คนดูแลลูกค้าเรียกดูได้เอง ทำแชทบอต AI ช่วยตอบลูกค้า และดูแลงาน WordPress กับ SEO',
      en: 'I built reports that account managers can run themselves to compare a client with its competitors, and an AI chatbot that helps answer customers. I also do WordPress and SEO work.',
    },
    details: [
      { th: 'ส่งออกรายงานเป็น PDF และ Excel ได้', en: 'The reports export to PDF and Excel' },
      {
        th: 'ทำแชทบอตด้วย LangChain กับ OpenAI และทำต้นแบบ RAG ที่ตอบคำถามจากเอกสาร PDF ภาษาไทย',
        en: 'The chatbot runs on LangChain and OpenAI, and I made a RAG prototype that answers from Thai PDF documents',
      },
      {
        th: 'ปรับโครงสร้างเว็บ WordPress ของลูกค้า และดูว่าเว็บคู่แข่งทำอะไรไว้ เพื่อให้อันดับค้นหาดีขึ้น',
        en: "Improving clients' WordPress sites and studying competing sites, so that clients rank higher in search",
      },
    ],
  },
  {
    years: { th: '2024', en: '2024' },
    title: 'Web Developer Intern, Swift Dynamics',
    text: {
      th: 'ทำเว็บด้วย Astro แล้วใช้ Docker นำขึ้นเซิร์ฟเวอร์ เป็นงานแรกที่ได้ทำเองครบทุกขั้น',
      en: 'I built a website with Astro and put it on a server with Docker. It was the first job where I did every step myself.',
    },
  },
  {
    years: { th: 'ปริญญาตรี', en: 'Degree' },
    title: 'B.Sc. Computer Science',
    place: { th: 'มหาวิทยาลัยราชภัฏเพชรบูรณ์', en: 'Phetchabun Rajabhat University' },
    text: { th: 'วิทยาศาสตรบัณฑิต สาขาวิทยาการคอมพิวเตอร์ เกรด 3.37', en: 'GPA 3.37' },
  },
];

export const waysOfWorking = [
  {
    title: { th: 'ทำแล้วเอาไปให้ลองใช้', en: 'I bring it back for people to try' },
    text: {
      th: 'ผมถามก่อนว่าติดตรงไหน ทำเสร็จก็เอากลับไปให้ลอง แล้วปรับจนคนที่ใช้งานจริงบอกว่าใช้ได้',
      en: "I ask what gets in people's way, build something, take it back for them to try, and adjust it until they say it works.",
    },
  },
  {
    title: { th: 'ทำเองได้ทั้งระบบ', en: 'I can build every part' },
    text: {
      th: 'ออกแบบฐานข้อมูล ทำหลังบ้านกับหน้าเว็บ เอาขึ้นเซิร์ฟเวอร์ แล้วคอยแก้เวลามีปัญหา ERP โรงงานเสื้อผมก็ทำเองแบบนี้',
      en: 'I design the database, build the back end and the web pages, put it on a server, and fix it when there is a problem. I built the factory ERP that way, on my own.',
    },
  },
  {
    title: { th: 'เปลี่ยนเครื่องมือตามงานได้', en: 'I change tools to suit the job' },
    text: {
      th: 'ตอนฝึกงานใช้ Astro กับ Docker พอมาทำ ERP ก็ใช้ Laravel กับ React งานหลังจากนั้นใช้ Next.js, NestJS, Go, Python และ Rust',
      en: 'As an intern I used Astro and Docker. For the ERP I used Laravel and React. Since then I have built things with Next.js, NestJS, Go, Python and Rust.',
    },
  },
  {
    title: { th: 'ดูแลทีม และยังเขียนโค้ดเอง', en: 'I look after a team and still code' },
    text: {
      th: 'ผมดูแลทีมพัฒนา 3 คน และยังเป็นคนเขียนโค้ดหลักของ ERP อยู่',
      en: 'I look after a dev team of three and am still the main developer of the ERP.',
    },
  },
];

// `icon` is a drawing in src/images/drawings.
export const sideProjects = [
  {
    icon: 'icon-game',
    title: { th: 'Game Hub', en: 'Game Hub' },
    text: {
      th: 'เว็บเกม มีจัดอันดับ เปิดแผ่นป้ายทายภาพ และทายเสียง',
      en: 'A site for making tier lists and playing picture and sound guessing games',
    },
  },
  {
    icon: 'icon-shop',
    title: { th: 'ร้านค้าออนไลน์', en: 'Online shops' },
    text: {
      th: 'หน้าร้าน Next.js ที่ลองต่อกับหลังบ้านสามแบบ คือ NestJS, Go และ Laravel',
      en: 'Next.js storefronts, tried with three back ends: NestJS, Go and Laravel',
    },
  },
  {
    icon: 'icon-house',
    title: { th: 'เว็บอสังหาริมทรัพย์', en: 'Property listings' },
    text: {
      th: 'รวมประกาศขายและเช่า ทำด้วย Next.js กับ TanStack Query',
      en: 'Listings site built with Next.js and TanStack Query',
    },
  },
  {
    icon: 'icon-finger',
    title: { th: 'เครื่องสแกนนิ้วกับงาน HR', en: 'Fingerprint data for HR' },
    text: {
      th: 'ดึงข้อมูลจากเครื่องสแกนนิ้วแบบเรียลไทม์ส่งต่อให้ระบบ HR เขียนด้วย Python',
      en: 'Reads a fingerprint scanner in real time and passes the data to an HR system, in Python',
    },
  },
  {
    icon: 'icon-link',
    title: { th: 'ย่อลิงก์และสร้าง QR', en: 'Short links and QR codes' },
    text: { th: 'มีสถิติการใช้งานให้ดูด้วย เขียนด้วย Go', en: 'Also keeps usage statistics. Written in Go' },
  },
  {
    icon: 'icon-chart',
    title: { th: 'ฝึกวิเคราะห์ข้อมูล', en: 'Data practice' },
    text: {
      th: 'แยกชนิดมะเร็งสมอง วิเคราะห์ข้อมูล Titanic พรีเมียร์ลีก และรถ F1 และทำแดชบอร์ด Netflix ด้วย Power BI',
      en: 'Classifying brain cancer types, analysing Titanic, Premier League and F1 car data, and a Netflix dashboard in Power BI',
    },
  },
];
