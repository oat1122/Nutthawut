// The words of the Work page.
export const workWords = {
  seoTitle: {
    th: 'ผลงาน 20 โปรเจกต์ ERP, CRM, AI, SEO และเว็บไซต์ — ณัฐวุฒิ โพธิ์ศรีทอง',
    en: 'Work: 20 ERP, CRM, AI, SEO & Web Projects — Nutthawut Phosrithong',
  },
  filterByTool: { th: 'กรองตามเครื่องมือ', en: 'Filter by tool' },
  all: { th: 'ทั้งหมด', en: 'All' },
  openProject: { th: 'เปิดโปรเจกต์', en: 'Open project' },
  websites: { th: 'เว็บไซต์ที่เปิดใช้งานจริง', en: 'Live websites' },
  website: { th: 'เว็บไซต์', en: 'Website' },
  purpose: { th: 'รายละเอียด', en: 'Description' },
  madeWith: { th: 'เทคโนโลยี', en: 'Stack' },
  description: (count) => ({
    th: `ผลงาน ${count} โปรเจกต์ของ Nutthawut Phosrithong ทั้ง ERP, CRM, ระบบบัญชี, AI และเครื่องมือภายใน`,
    en: `${count} projects by Nutthawut Phosrithong: ERP, CRM, accounting, AI and internal tools.`,
  }),
  note: (count) => ({
    th: `${count} โปรเจกต์ ส่วนใหญ่เป็นระบบภายในที่เปิดโค้ดไม่ได้ หน้าจอจึงจำลองขึ้นใหม่จากระบบจริงด้วยข้อมูลสมมติ`,
    en: `${count} projects. Most are private internal systems, so screens are recreated from real systems with sample data.`,
  }),
};
