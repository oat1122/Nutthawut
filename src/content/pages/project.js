// The words around the content of a project. The projects themselves are in src/content/projects.
export const projectWords = {
  screens: {
    th: 'ภาพของโปรเจกต์นี้ และจุดที่น่าดูในแต่ละภาพ',
    en: 'Pictures of this project and what to look at in each',
  },
  problem: { th: 'ทำมาเพื่อแก้อะไร', en: 'What it fixes' },
  audience: { th: 'ใครใช้: ', en: 'Who uses it: ' },
  built: { th: 'ทำอะไรไปบ้าง', en: 'What I built' },
  features: { th: 'ใช้ทำอะไรได้', en: 'What it can do' },
  stack: { th: 'สร้างด้วย', en: 'Built with' },
  flow: { th: 'แต่ละส่วนทำงานต่อกันยังไง', en: 'How the parts work together' },
  numbers: { th: 'ตัวเลขของงานนี้', en: 'In numbers' },
  otherProjects: { th: 'โปรเจกต์ก่อนหน้าและถัดไป', en: 'Previous and next project' },
  previous: { th: 'ก่อนหน้า', en: 'Previous' },
  next: { th: 'ถัดไป', en: 'Next' },
};

// The folder tree. What it says about each folder is in src/content/folders.
export const folderWords = {
  title: { th: 'วางโครงสร้างแบบนี้ เพราะอะไร', en: 'How it is laid out, and why' },
  folders: { th: 'โฟลเดอร์ของโปรเจกต์', en: 'Project folders' },
  openAll: { th: 'เปิดหมด', en: 'Open all' },
  closeAll: { th: 'ปิดหมด', en: 'Close all' },
  whyHere: { th: 'ทำไมวางแบบนี้', en: 'Why it is here' },
  whyApart: (name) => ({ th: `ทำไม ${name} ถึงแยกออกมา`, en: `Why ${name} stands apart` }),
  inside: { th: 'ข้างในมี', en: 'Inside' },
  worksWith: { th: 'ทำงานคู่กับ', en: 'Works with' },
  price: { th: 'แลกกับ', en: 'The price' },
};
