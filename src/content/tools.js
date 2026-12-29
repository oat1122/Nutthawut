// The tools that have their own row on the Tools page and their own filter on the Work page.
// `id` is what a project lists under `tools`, and also the name of the logo.
// `matches` finds the same tool in the free text of a project's `stack`, so it is not counted twice.
export const mainTools = [
  {
    id: 'rust',
    name: { th: 'Rust', en: 'Rust' },
    matches: /^rust/i,
    text: {
      th: 'หยิบมาใช้เมื่องานต้องรันนานและห้ามสะดุด เช่น คุมเทอร์มินัลหลายตัวพร้อมกัน หรือจัดคิว GPU ให้ทั้งทีม',
      en: 'My pick when something has to run for a long time without a hiccup, like driving many terminals at once or queueing a GPU for a whole team.',
    },
  },
  {
    id: 'go',
    name: { th: 'Go', en: 'Go' },
    matches: /^go$/i,
    text: {
      th: 'ใช้ทำ API เป็นหลัก โค้ดตรงไปตรงมา อ่านง่าย และเทสต์ง่าย',
      en: 'Mostly for APIs. The code is direct, easy to read and easy to test.',
    },
  },
  {
    id: 'react',
    name: { th: 'React', en: 'React' },
    matches: /^react( \d+)?$/i,
    text: {
      th: 'ใช้ทำหน้าจอทำงานที่มีข้อมูลเยอะ เช่น ตาราง ฟอร์มยาว บอร์ดลากวาง และหน้าที่ข้อมูลอัปเดตเอง',
      en: 'For work screens with a lot going on: tables, long forms, drag-and-drop boards and live views.',
    },
  },
  {
    id: 'nextdotjs',
    name: { th: 'Next.js', en: 'Next.js' },
    matches: /^next/i,
    text: {
      th: 'ใช้เป็นหน้าบ้านของระบบส่วนใหญ่ที่ทำช่วงหลัง ทั้งเว็บสาธารณะและหลังบ้าน',
      en: 'The front end of most systems I have built lately, both public sites and back offices.',
    },
  },
  {
    id: 'postgresql',
    name: { th: 'PostgreSQL', en: 'PostgreSQL' },
    matches: /postgres/i,
    text: {
      th: 'ไม่ได้ใช้แค่เก็บข้อมูล ยังใช้คุมสิทธิ์รายคน และค้นเอกสารด้วย pgvector ได้ในที่เดียว',
      en: 'More than storage: it can enforce who sees which row, and search documents with pgvector, all in one place.',
    },
  },
  {
    id: 'docker',
    name: { th: 'Docker และ CI/CD', en: 'Docker and CI/CD' },
    shortName: 'Docker',
    matches: /docker|github actions|ghcr/i,
    text: {
      th: 'ใช้ให้ระบบขึ้นเซิร์ฟเวอร์ได้เหมือนเดิมทุกครั้ง GitHub Actions build ให้ข้างนอก เซิร์ฟเวอร์แค่ดึงมารัน',
      en: 'So that a system goes onto the server the same way every time. GitHub Actions builds it elsewhere, and the server only pulls and runs it.',
    },
  },
  {
    id: 'claude',
    name: { th: 'AI และ Claude', en: 'AI and Claude' },
    shortName: 'AI',
    matches: /claude|codex|ollama|openrouter|onnx|langgraph|qwen|gemini|openai|\bAI\b/i,
    text: {
      th: 'ใช้ทั้งเป็นเพื่อนเขียนโค้ด และเป็นส่วนหนึ่งของระบบ เช่น ค้นเอกสาร ร่างคำตอบ และสรุปข้อมูลให้คนตรวจ',
      en: 'Both a coding partner and a part of the product: searching documents, drafting replies and summing up data for a person to check.',
    },
  },
];
