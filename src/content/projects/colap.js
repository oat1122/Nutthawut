export default {
  id: 'colap',
  name: 'Colap',
  logo: 'rust',
  status: 'internal',
  statusLabel: { th: 'ใช้ภายใน', en: 'Internal tool' },
  tag: {
    th: 'API gateway กลางให้ทีมแชร์ GPU และโมเดล AI ร่วมกัน',
    en: 'Central gateway for sharing GPUs and AI models across a team',
  },
  question: { th: 'GPU มีไม่กี่เครื่อง ใครได้ใช้ก่อน', en: 'With limited GPUs, who runs next?' },
  answer: {
    th: 'แสดงคิวแบบเรียลไทม์ ทั้งคนที่ใช้งานอยู่ คนที่รอ และโหลดของแต่ละเครื่อง',
    en: 'Live queue showing active jobs, waiting users and machine load.',
  },
  problem: {
    th: 'ทีมใช้ทั้งโมเดลบน cloud GPU และโมเดล Claude, OpenAI, Gemini ที่แยกบัญชีและ key กัน อีกทั้ง GPU แต่ละเครื่องรับงานพร้อมกันได้จำกัด หากไม่มีตัวกลางงานยาวของคนเดียวจะขวางคนอื่นและติดตามยอดใช้ไม่ได้',
    en: 'The team mixes self-hosted cloud GPU models with Claude, OpenAI and Gemini across separate accounts and keys. Without a gateway, long GPU jobs block everyone else and usage is hard to track.',
  },
  built: {
    th: 'เขียน gateway ด้วย Rust ให้เรียกทุกโมเดลผ่าน endpoint เดียวด้วย API key ของแต่ละคน มี fair queue สลับคิวรายคนสำหรับโมเดล GPU และหน้าเว็บ React สำหรับแชท เปิด/ปิดเครื่อง GPU ดูคิว และยอดใช้งาน พร้อม graceful shutdown ตอน deploy',
    en: 'Built a Rust gateway exposing every model behind one endpoint with per-user keys and fair turn-taking queues for GPUs. A React app handles chat, GPU lifecycle, live queues and usage metrics, with graceful shutdown during deploys.',
  },
  audience: {
    th: 'ทีมในบริษัทที่ใช้ AI และแอดมินที่ดูแลเครื่อง GPU',
    en: 'Company staff who use AI, and the admins who run the GPU machines',
  },
  features: [
    {
      th: 'คิวแยกตามโมเดล สลับให้ทีละคน และจองหน่วยความจำ GPU ตามความยาวงาน',
      en: 'One queue per model that takes turns between people and reserves GPU memory by request length',
    },
    {
      th: 'key เดียวเรียกได้ทั้งโมเดลบน GPU และ Claude, OpenAI, Gemini, OpenRouter ตามที่แอดมินเปิดให้',
      en: 'One key for GPU models plus Claude, OpenAI, Gemini and OpenRouter, as far as the admin allows',
    },
    {
      th: 'เปิดเครื่อง GPU จากหน้าเว็บ ระบบลงโมเดลให้ และตั้งให้ปิดเองเมื่อไม่มีคนใช้ได้',
      en: 'Start a GPU from the web page, have the model installed, and let it stop itself when idle',
    },
    {
      th: 'จำกัดโมเดล จำนวนคำขอ token ต่อวัน และงบต่อเดือนได้ราย key',
      en: 'Per-key limits on models, request rate, daily tokens and monthly spend',
    },
    {
      th: 'แชทบนเว็บที่แนบไฟล์ ค้นเว็บ สร้างภาพ และตั้งเวลาให้ AI ทำงานได้',
      en: 'Web chat with file attachments, web search, image generation and scheduled AI tasks',
    },
  ],
  stack: ['Rust', 'Axum', 'Tokio', 'PostgreSQL', 'Redis', 'React', 'TypeScript', 'Python', 'Docker'],
  tools: ['rust', 'react', 'postgresql', 'docker', 'claude'],
  flow: [
    {
      label: 'React / Cline',
      text: { th: 'ทีมส่งคำขอพร้อม API key', en: 'The team sends requests with an API key' },
    },
    {
      label: 'Rust + Axum',
      text: { th: 'ตรวจ key สิทธิ์โมเดล และงบ', en: 'Checks key, allowed models and budget' },
    },
    {
      label: 'Fair queue',
      text: { th: 'เข้าคิวตามโมเดล สลับทีละคน', en: 'Queues per model, one person per turn' },
    },
    {
      label: 'Ollama / llama-server',
      text: { th: 'โมเดลบน cloud GPU ตอบกลับแบบสตรีม', en: 'The cloud GPU model streams its answer' },
    },
    {
      label: 'PostgreSQL + WebSocket',
      text: { th: 'เก็บยอดใช้งานและอัปเดตหน้าเว็บทันที', en: 'Stores usage and updates the page live' },
    },
  ],
  facts: [
    { value: '215', text: { th: 'commit ทั้งหมดมาจากบัญชีตัวเอง', en: 'commits, all from my account' } },
    { value: '929', text: { th: 'เทสต์ฝั่ง Rust', en: 'Rust tests in the backend' } },
    { value: '35', text: { th: 'ตารางใน PostgreSQL', en: 'PostgreSQL tables' } },
    { value: '19', text: { th: 'หน้าในเว็บแอป', en: 'pages in the web app' } },
  ],
  screens: [
    {
      id: 'colap-1',
      title: { th: 'ภาพรวมโมเดล คิว GPU และยอดใช้งาน', en: 'Models, GPU queue and usage' },
      points: [
        {
          area: [58.91, 8.75, 39.61, 67.38],
          text: {
            th: 'ใครใช้อยู่ ใครรอ|และเครื่องเต็มแค่ไหน',
            en: 'Who is running, who is waiting, how full it is',
          },
        },
        {
          area: [18.98, 58.91, 39.61, 17.22],
          text: {
            th: 'ลิงก์เดียว|เรียกได้ทุกโมเดลที่เปิดให้',
            en: 'One address reaches every model you are allowed to use',
          },
        },
        {
          area: [18.98, 76.5, 79.53, 22.12],
          phoneArea: [19, 76.5, 39.9, 22.1],
          text: { th: 'แต่ละคนเห็นว่า|ตัวเองใช้ไปเท่าไร', en: 'Everyone can see how much they have used' },
        },
      ],
    },
    {
      id: 'colap-2',
      title: { th: 'คำขอมาจากไหน ไปโมเดลไหน จบที่เครื่องไหน', en: 'Where each request comes from and goes' },
      points: [
        {
          area: [35.2, 14.2, 31.1, 23.4],
          text: { th: 'คิวสลับให้ทีละคน|แล้วเลือกเครื่องให้เอง', en: 'People take turns, then a machine is picked' },
        },
        {
          area: [20, 44.6, 77.5, 51.8],
          phoneArea: [54.3, 44.9, 43, 37.1],
          text: { th: 'เส้นยิ่งหนา|คำขอยิ่งวิ่งไปทางนั้นมาก', en: 'Thicker lines carry more requests' },
        },
      ],
    },
    {
      id: 'colap-3',
      title: { th: 'แชท AI ที่ทำหน้าเว็บให้ดูได้ทันที', en: 'AI chat that builds a page you can open' },
      points: [
        {
          area: [67.9, 37.4, 32, 36.2],
          text: { th: 'หน้าเว็บที่ AI ทำเสร็จ|เปิดดูข้างแชทได้เลย', en: 'The finished page opens beside the chat' },
        },
        {
          area: [25.3, 21.9, 41.9, 27.3],
          phoneArea: [25.5, 22.2, 25.6, 17.6],
          text: { th: 'บอกว่า AI ค้นเว็บกี่ครั้ง|และเขียนไปกี่ไฟล์', en: 'Shows how often it searched and wrote files' },
        },
      ],
    },
  ],
};
