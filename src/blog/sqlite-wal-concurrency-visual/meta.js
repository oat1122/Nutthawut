export default {
  title: {
    th: 'เทคนิค SQLite WAL Mode: อ่านพร้อมเขียนได้ยังไง และจุดตายที่ห้ามใช้บน NFS',
    en: 'SQLite WAL Mode Visually Explained: Concurrent Reads, Checkpoints & Traps',
  },
  summary: {
    th: 'เข้าใจการทำงานของ .db, .db-wal และ .db-shm แบบเห็นภาพด้วย 2 Demo ทดลองอ่านพร้อมเขียนและดูจังหวะ Checkpoint ที่ติดค้างเมื่อมี Reader เก่าเปิดอยู่',
    en: 'Visualize how SQLite WAL mode lets readers and one writer run concurrently, why checkpoints pause on pinned readers, and why network filesystems break WAL.',
  },
  date: '2026-12-14',
  updated: null,
  category: 'coding',
  tags: ['SQLite', 'WAL', 'Database', 'Backend'],
  readingMinutes: 4,
  ogImage: null,
  draft: false,
};
