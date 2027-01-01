// The words around the content of a project. The projects themselves are in src/content/projects.
export const projectWords = {
  screens: {
    th: 'หน้าจอโปรเจกต์และจุดสำคัญในแต่ละภาพ',
    en: 'Project screens and key highlights',
  },
  problem: { th: 'ปัญหาที่แก้', en: 'Problem' },
  audience: { th: 'ผู้ใช้งาน: ', en: 'Users: ' },
  built: { th: 'สิ่งที่ทำ', en: 'Implementation' },
  features: { th: 'ความสามารถหลัก', en: 'Key features' },
  stack: { th: 'เทคโนโลยีที่ใช้', en: 'Tech stack' },
  flow: { th: 'การทำงานของระบบ', en: 'System flow' },
  numbers: { th: 'ข้อมูลสำคัญ', en: 'Key metrics' },
  otherProjects: { th: 'โปรเจกต์ก่อนหน้าและถัดไป', en: 'Previous and next project' },
  previous: { th: 'ก่อนหน้า', en: 'Previous' },
  next: { th: 'ถัดไป', en: 'Next' },
};

// The folder tree. What it says about each folder is in src/content/folders.
export const folderWords = {
  title: { th: 'โครงสร้างโปรเจกต์', en: 'Project structure' },
  folders: { th: 'โฟลเดอร์ของโปรเจกต์', en: 'Project folders' },
  openAll: { th: 'เปิดทั้งหมด', en: 'Expand all' },
  closeAll: { th: 'ปิดทั้งหมด', en: 'Collapse all' },
  whyHere: { th: 'เหตุผลที่ออกแบบแบบนี้', en: 'Design rationale' },
  whyApart: (name) => ({ th: `บทบาทของ ${name}`, en: `Why ${name} is separate` }),
  inside: { th: 'ภายในประกอบด้วย', en: 'Contains' },
  worksWith: { th: 'เชื่อมกับ', en: 'Connects to' },
  price: { th: 'ข้อจำกัด', en: 'Trade-off' },
};
