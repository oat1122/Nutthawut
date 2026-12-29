// The words of the Work page.
export const workWords = {
  filterByTool: { th: 'กรองตามเครื่องมือ', en: 'Filter by tool' },
  all: { th: 'ทั้งหมด', en: 'All' },
  openProject: { th: 'เปิดโปรเจกต์นี้', en: 'Open this project' },
  websites: { th: 'เว็บที่เปิดให้คนทั่วไปเข้าได้', en: 'Public websites' },
  website: { th: 'เว็บ', en: 'Website' },
  purpose: { th: 'ทำไว้เพื่อ', en: 'What it is for' },
  madeWith: { th: 'ทำด้วย', en: 'Made with' },
  description: (count) => ({
    th: `ผลงาน ${count} โปรเจกต์ของ Nutthawut Phosrithong ทั้ง ERP, CRM, บัญชี, AI และเครื่องมือภายใน`,
    en: `${count} projects by Nutthawut Phosrithong: ERP, CRM, accounting, AI and internal tools.`,
  }),
  note: (count) => ({
    th: `${count} โปรเจกต์ เกือบทั้งหมดเปิดโค้ดให้ดูไม่ได้ จึงวาดหน้าจอขึ้นใหม่ตามโค้ดจริง และใช้ข้อมูลสมมติ`,
    en: `${count} projects. The code of most is private, so the screens are redrawn from it with made-up data.`,
  }),
};
