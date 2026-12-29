// The words of the Tools page. The tools themselves are in src/content/tools.js.
export const toolsWords = {
  projects: (count) => ({ th: `${count} โปรเจกต์`, en: `${count} projects` }),
  description: {
    th: 'เครื่องมือที่ Nutthawut Phosrithong ใช้จริง และใช้ในโปรเจกต์ไหนบ้าง',
    en: 'The tools Nutthawut Phosrithong works with, and the projects each one was used in.',
  },
  title: { th: 'ใช้อะไร ทำอะไรมาแล้ว', en: 'What I use, and where' },
  note: (count) => ({
    th: `ช่องทึบคือจำนวนโปรเจกต์ที่ใช้จริง จากทั้งหมด ${count} โปรเจกต์ กดที่แถวเพื่อดูว่าใช้ที่ไหน`,
    en: `Filled squares show how many of my ${count} projects use it. Open a row to see which ones.`,
  }),
  others: { th: 'อย่างอื่นที่ใช้', en: 'Everything else' },
  othersNote: {
    th: 'นับจากหัวข้อ “สร้างด้วย” ในหน้าของแต่ละโปรเจกต์',
    en: 'Counted from the “Built with” list on each project page.',
  },
  usedOnce: { th: 'ใช้ในโปรเจกต์เดียว', en: 'Used in one project' },
};
