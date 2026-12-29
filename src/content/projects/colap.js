export default {
  id: 'colap',
  name: 'Colap',
  logo: 'rust',
  status: 'internal',
  statusLabel: { th: 'ใช้ภายใน', en: 'Internal tool' },
  tag: {
    th: 'Gateway กลางให้ทั้งทีมใช้ GPU และโมเดล AI ร่วมกัน',
    en: 'A gateway that lets a whole team share GPUs and AI models',
  },
  question: { th: 'GPU มีไม่กี่เครื่อง ใครได้ใช้ก่อน', en: 'There are only a few GPUs. Who goes next?' },
  answer: {
    th: 'ดูคิวได้เลย ว่าใครใช้อยู่ ใครรอ|และเครื่องเต็มแค่ไหน',
    en: 'The queue shows who is running, who is waiting and how full each machine is.',
  },
  problem: {
    th: 'ทีมใช้ทั้งโมเดลที่รันเองบน cloud GPU และโมเดลของ Claude, OpenAI, Gemini ซึ่งแต่ละที่แยกบัญชีและ key กัน GPU เครื่องหนึ่งก็รับงานพร้อมกันได้จำกัด ถ้าไม่มีตัวกลาง งานยาวของคนเดียวอาจทำให้คนอื่นต้องรอ และดูไม่ออกว่าใครใช้ไปเท่าไร',
    en: "The team uses models it runs on cloud GPUs as well as Claude, OpenAI and Gemini, and each of those comes with its own account and key. One GPU can only take a few requests at a time, so without something in the middle one person's long job can hold everyone up and nobody can see who used what.",
  },
  built: {
    th: 'เขียน gateway ด้วย Rust ให้ทีมเรียกทุกโมเดลผ่าน URL เดียวด้วย API key ของตัวเอง คำขอที่ไปโมเดลบน GPU จะเข้าคิวแบบสลับทีละคนก่อนส่งต่อ มีหน้าเว็บ React ไว้แชท เปิดปิดเครื่อง GPU และดูคิวกับยอดใช้งานที่อัปเดตตลอด ส่วนตอน deploy ตัวเก่าจะตอบคำขอที่ค้างอยู่ให้จบก่อนแล้วค่อยปิด',
    en: 'I wrote a gateway in Rust so the team calls every model through one URL with their own API key, and requests for the GPU models wait in a queue that takes turns between people. A React web app covers chat, starting and stopping GPU machines, and live queue and usage views. During a deploy the old copy finishes the answers it is giving before it exits.',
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
