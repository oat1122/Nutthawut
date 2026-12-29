export default {
  id: 'deploy-vps',
  name: 'Server & CI/CD',
  logo: 'docker',
  status: 'production',
  statusLabel: { th: 'ใช้งานจริง', en: 'In production' },
  tag: {
    th: 'push โค้ดแล้วขึ้นเว็บให้เอง พร้อมคู่มือดูแล server',
    en: 'Push code and the site updates itself, with a guide for the servers',
  },
  question: {
    th: 'แก้โค้ดเสร็จแล้ว|เว็บจริงเปลี่ยนตามยังไง',
    en: 'The code is ready. How does it reach the live site?',
  },
  answer: {
    th: 'push ทีเดียว ระบบ build แล้วขึ้นเว็บให้เอง ถ้าพลาดก็ถอยกลับได้',
    en: 'One push builds it and puts it live, with a way back if something goes wrong.',
  },
  problem: {
    th: 'เว็บและระบบหลายตัวใช้ server เครื่องเดียวกัน เดิมแก้โค้ดทีไร server ต้อง build เองทุกครั้ง บางรอบหน่วยความจำเต็ม เว็บอื่นในเครื่องก็ช้าตามไปหมด อีกเรื่องคือปัญหาบางอย่างใช้เวลาหาสาเหตุนาน ถ้าไม่ได้จดไว้ เจออีกรอบก็ต้องเริ่มหาใหม่',
    en: 'Many sites and systems shared one server, and every code change was built on that same machine. Some builds used up the memory and slowed every other site. Some problems also took a long time to track down, and without notes the search would start again from zero.',
  },
  built: {
    th: 'ตั้ง GitHub Actions ให้ 10 repo หลัก พอ push เข้า branch หลักก็ build เป็น Docker image ให้เอง ส่วน server แค่ดึงมาสลับ เช็กว่าแอปตอบไหม และถอยกลับเวอร์ชันก่อนได้ ทุกโดเมนเข้าผ่าน Caddy ที่ขอ HTTPS ให้เอง ส่วนตอนย้ายไป server ใหม่ ทำทีละกลุ่ม ลองบนเครื่องใหม่ให้ผ่านก่อน แล้วค่อยสลับ DNS สคริปต์กับคู่มือส่วนใหญ่เขียนโดยมี Claude ช่วย',
    en: 'I set up GitHub Actions for the 10 main repositories: a push to the main branch builds a Docker image, and the server only pulls it, swaps it in and checks that the app answers, with the previous version to go back to. All domains go through Caddy, which gets HTTPS certificates by itself. For the move to a new server, I worked group by group and tried each one there before switching DNS. Most of the scripts and the guide were written with help from Claude.',
  },
  audience: {
    th: 'ทีมพัฒนาที่ push โค้ด และคนที่ต้องเข้าไปดูแล server ต่อ',
    en: 'Developers who push code, and whoever looks after the servers next',
  },
  features: [
    {
      th: 'push แล้ว build ให้เอง ถ้าไม่ผ่านก็ไม่ขึ้นเว็บจริง',
      en: 'Every push to the main branch is built, and a failed build never goes live',
    },
    {
      th: 'ขึ้นแล้วแอปไม่ตอบ ถอยกลับเวอร์ชันก่อนให้เอง ใน 8 repo',
      en: 'If the new version does not answer, 8 of the repos go back by themselves',
    },
    {
      th: 'เพิ่มโดเมนใหม่ด้วยไฟล์ Caddy ไฟล์เดียว HTTPS มาเอง',
      en: 'A new domain needs one Caddy file, and HTTPS comes by itself',
    },
    {
      th: 'สำรองฐานข้อมูลหลักทุกคืน แล้วส่งสำเนาไปเก็บนอก server',
      en: 'The main database is backed up every night, with a copy kept off the server',
    },
    {
      th: 'เข้า server ด้วย SSH key เท่านั้น ปิดการใช้รหัสผ่าน',
      en: 'Servers are reached by SSH key only, with password login off',
    },
  ],
  stack: [
    'GitHub Actions',
    'Docker Compose',
    'GHCR',
    'Caddy',
    'Linux (Ubuntu)',
    'Bash',
    'SSH',
    'DNS',
    'rclone',
  ],
  tools: ['docker'],
  flow: [
    { label: 'Git push', text: { th: 'ส่งโค้ดเข้า branch หลัก', en: 'Code lands on the main branch' } },
    {
      label: 'GitHub Actions',
      text: { th: 'build นอก server ถ้าไม่ผ่านก็หยุด', en: 'Builds off the server, stops if it fails' },
    },
    { label: 'GHCR', text: { th: 'เก็บ image แยกตาม commit', en: 'Keeps one image per commit' } },
    {
      label: 'Docker Compose',
      text: { th: 'ดึง image มาสลับ เช็กว่าแอปตอบไหม', en: 'Pulls, swaps, checks the app answers' },
    },
    {
      label: 'Caddy',
      text: { th: 'รับคนเข้าเว็บผ่าน HTTPS ส่งต่อให้แอป', en: 'Takes visitors over HTTPS to the app' },
    },
  ],
  facts: [
    {
      value: '17',
      text: { th: 'repo ที่ตั้ง GitHub Actions เอง', en: 'repositories where I set up GitHub Actions' },
    },
    {
      value: '31',
      text: {
        th: 'วินาทีที่ server ใช้อัปเดต API ของ CRM เดิม build เอง 11 นาที',
        en: 'seconds for the server to update the CRM API, down from 11 minutes when it also did the build',
      },
    },
    {
      value: '23',
      text: {
        th: 'เว็บและ API ที่ย้ายไป server ใหม่ในวันเดียว',
        en: 'sites and APIs moved to a new server in one day',
      },
    },
    {
      value: '41',
      text: {
        th: 'บทเรียนที่จดไว้ จะได้ไม่ต้องหาคำตอบซ้ำ',
        en: 'lessons written down, so no answer is searched for twice',
      },
    },
  ],
  screens: [
    {
      id: 'deploy-vps-1',
      title: { th: 'จาก push ถึงเว็บจริง', en: 'From push to the live site' },
      points: [
        {
          area: [24.2, 57, 43.6, 37],
          phoneArea: [24.2, 57, 25.2, 37],
          text: {
            th: 'แอปไม่ตอบ ก็ถอยกลับตัวก่อนให้เอง',
            en: 'If the app does not answer, the previous version comes back',
          },
        },
        {
          area: [65.2, 11.4, 32.9, 34.2],
          text: {
            th: 'ผ่านครบทั้ง 2 งาน ถึงจะขึ้น server',
            en: 'Both jobs must pass before anything reaches the server',
          },
        },
      ],
    },
    {
      id: 'deploy-vps-2',
      title: { th: 'server เครื่องเดียว หลายเว็บ', en: 'One server, many sites' },
      points: [
        {
          area: [18.8, 16, 22, 38.5],
          text: {
            th: 'ทุกเว็บเข้าทางนี้ แล้ว HTTPS มาเอง',
            en: 'Every site comes in here, and HTTPS comes by itself',
          },
        },
        {
          area: [73.2, 71, 25.1, 26.6],
          text: {
            th: 'สำรองทุกคืน แล้วส่งสำเนาไปเก็บนอก server',
            en: 'Backed up every night, with a copy kept off the server',
          },
        },
      ],
    },
    {
      id: 'deploy-vps-3',
      title: { th: 'ย้าย server ทีละกลุ่ม', en: 'Moving to a new server, group by group' },
      points: [
        {
          area: [34.4, 37.3, 31.2, 23.2],
          text: {
            th: 'ข้อมูลเท่ากันสองฝั่งแล้ว ค่อยสลับ DNS',
            en: 'DNS is switched only when the data matches on both sides',
          },
        },
        {
          area: [16, 77.6, 27.2, 19.2],
          text: {
            th: 'ลองเองให้ผ่านก่อน ตอนที่ยังไม่มีคนเข้า',
            en: 'Tried and passed before any visitor is sent there',
          },
        },
      ],
    },
  ],
  screenNote: {
    th: 'แผนภาพจากการตั้งค่าจริง ชื่อระบบเป็นชื่อสมมติ',
    en: 'Drawn from the real setup, with made-up system names.',
  },
};
