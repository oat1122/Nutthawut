// The tools that have their own row on the Tools page and their own filter on the Work page.
// `id` is what a project lists under `tools`, and also the name of the logo.
// `matches` finds the same tool in the free text of a project's `stack`, so it is not counted twice.
export const mainTools = [
  {
    id: 'rust',
    name: { th: 'Rust', en: 'Rust' },
    matches: /^rust/i,
    text: {
      th: 'ใช้กับงานที่ต้องรันต่อเนื่องและเสถียร เช่น จัดการเทอร์มินัลหลายตัวพร้อมกัน หรือทำคิว GPU ให้ทั้งทีม',
      en: 'Used for long-running, reliable services such as managing multiple agent terminals or queueing GPUs for a team.',
    },
  },
  {
    id: 'go',
    name: { th: 'Go', en: 'Go' },
    matches: /^go$/i,
    text: {
      th: 'ใช้เขียน API เป็นหลัก โครงสร้างตรงไปตรงมา อ่านและเทสต์ง่าย',
      en: 'Mainly used for APIs — straightforward structure, easy to read and test.',
    },
  },
  {
    id: 'react',
    name: { th: 'React', en: 'React' },
    matches: /^react( \d+)?$/i,
    text: {
      th: 'ใช้ทำหน้าจอข้อมูลเยอะ เช่น ตาราง ฟอร์มหลายขั้นตอน บอร์ดลากวาง และหน้าแดชบอร์ดเรียลไทม์',
      en: 'Used for data-heavy UIs: tables, multi-step forms, drag-and-drop boards and real-time dashboards.',
    },
  },
  {
    id: 'nextdotjs',
    name: { th: 'Next.js', en: 'Next.js' },
    matches: /^next/i,
    text: {
      th: 'Frontend หลักของโปรเจกต์ช่วงหลัง ทั้งเว็บสาธารณะและระบบหลังบ้าน',
      en: 'Primary frontend for recent projects, covering both public sites and internal back offices.',
    },
  },
  {
    id: 'postgresql',
    name: { th: 'PostgreSQL', en: 'PostgreSQL' },
    matches: /postgres/i,
    text: {
      th: 'ใช้ทั้งเก็บข้อมูลหลัก คุมสิทธิ์ระดับแถว และค้นเอกสารด้วย pgvector ในฐานเดียว',
      en: 'Used for core storage, row-level access control and pgvector document search in one database.',
    },
  },
  {
    id: 'docker',
    name: { th: 'Docker และ CI/CD', en: 'Docker and CI/CD' },
    shortName: 'Docker',
    matches: /docker|github actions|ghcr/i,
    text: {
      th: 'build image บน GitHub Actions แล้วให้เซิร์ฟเวอร์ดึงมารัน เพื่อคุม environment ให้ตรงกันทุกครั้ง',
      en: 'Builds images in GitHub Actions and deploys them to servers for repeatable releases.',
    },
  },
  {
    id: 'claude',
    name: { th: 'AI และ Claude', en: 'AI and Claude' },
    shortName: 'AI',
    matches: /claude|codex|ollama|openrouter|onnx|langgraph|qwen|gemini|openai|\bAI\b/i,
    text: {
      th: 'ใช้ทั้งช่วยพัฒนาและฝังเป็นฟีเจอร์ในระบบ เช่น RAG ค้นเอกสาร ร่างคำตอบ และสรุปข้อมูลให้คนตรวจสอบ',
      en: 'Used both during development and inside products: document RAG, reply drafting and summaries for human review.',
    },
  },
];
