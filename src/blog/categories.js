// Categories for the Blog section. Order here controls the filter bar order on /blog/.
export const blogCategories = [
  {
    id: 'world',
    name: { th: 'ข่าว Tech', en: 'Tech News' },
    short: { th: 'ข่าว Tech', en: 'Tech News' },
    description: {
      th: 'สรุปข่าวสาย Dev ภาษาออกใหม่ เครื่องมือ และความเคลื่อนไหวที่น่าจับตา',
      en: 'Curated developer news, language releases, and engineering shifts worth tracking.',
    },
  },
  {
    id: 'coding',
    name: { th: 'โค้ด & เทคนิค', en: 'Engineering' },
    short: { th: 'โค้ด & เทคนิค', en: 'Engineering' },
    description: {
      th: 'เจาะลึกเทคนิคเขียนโค้ด ระบบฐานข้อมูล คอมไพเลอร์ และ UI พร้อมตัวอย่างลองเล่นได้จริง',
      en: 'Practical engineering deep dives into compilers, runtimes, databases, and UI with live demos.',
    },
  },
];

export const categoryById = (id) => {
  const category = blogCategories.find((item) => item.id === id);
  if (!category) throw new Error(`Unknown blog category "${id}". Expected one of: ${blogCategories.map((c) => c.id).join(', ')}`);
  return category;
};
