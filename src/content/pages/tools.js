// The words of the Tools page. The tools themselves are in src/content/tools.js.
export const toolsWords = {
  seoTitle: {
    th: 'เครื่องมือและ Tech Stack ที่ใช้จริง — ณัฐวุฒิ โพธิ์ศรีทอง',
    en: 'Tech Stack & Tools Used in Production — Nutthawut Phosrithong',
  },
  projects: (count) => ({ th: `${count} โปรเจกต์`, en: `${count} projects` }),
  description: {
    th: 'เครื่องมือที่ Nutthawut Phosrithong ใช้จริง และใช้ในโปรเจกต์ไหนบ้าง',
    en: 'The tools Nutthawut Phosrithong works with, and the projects each one was used in.',
  },
  title: { th: 'เครื่องมือที่ใช้งานจริง', en: 'Tools and usage' },
  note: (count) => ({
    th: `จำนวนโปรเจกต์ที่ใช้งานจริงจากทั้งหมด ${count} โปรเจกต์ กดแต่ละแถวเพื่อดูรายชื่อ`,
    en: `Filled squares show how many of the ${count} projects use each tool. Click a row to see the list.`,
  }),
  others: { th: 'เครื่องมืออื่นๆ', en: 'Other tools' },
  othersNote: {
    th: 'นับจากหัวข้อ “เทคโนโลยีที่ใช้” ในหน้าแต่ละโปรเจกต์',
    en: 'Counted from “Tech stack” on each project page.',
  },
  usedOnce: { th: 'ใช้ใน 1 โปรเจกต์', en: 'Used in 1 project' },
};
