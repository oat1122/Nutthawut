// Categories for the Blog section. Order here controls the filter bar order on /blog/.
export const blogCategories = [
  {
    id: 'world',
    name: { th: 'อัพเดทวงการ Tech', en: 'World Tech Updates' },
    short: { th: 'อัพเดทโลก', en: 'World' },
    description: {
      th: 'สรุปข่าวสาร เครื่องมือ และทิศทางเทคโนโลยีที่น่าสนใจจากทั่วโลก',
      en: 'Curated news, tooling releases, and engineering shifts from around the world.',
    },
  },
  {
    id: 'coding',
    name: { th: 'เทคนิคการเขียนโค้ด', en: 'Coding Techniques' },
    short: { th: 'เทคนิคโค้ด', en: 'Coding' },
    description: {
      th: 'บทความลงลึกเรื่อง HTML, CSS, JavaScript และแนวคิดการออกแบบระบบพร้อมตัวอย่างโต้ตอบได้',
      en: 'Practical deep dives into HTML, CSS, JavaScript, and system design with interactive demos.',
    },
  },
];

export const categoryById = (id) => {
  const category = blogCategories.find((item) => item.id === id);
  if (!category) throw new Error(`Unknown blog category "${id}". Expected one of: ${blogCategories.map((c) => c.id).join(', ')}`);
  return category;
};
