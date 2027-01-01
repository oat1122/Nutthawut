export default {
  title: {
    th: 'เทคนิค SQLite WAL Mode: อ่านพร้อมเขียนได้ยังไง และจุดตายที่ห้ามใช้บน NFS',
    en: 'SQLite WAL Mode Visually Explained: Concurrent Reads, Checkpoints & Traps',
  },
  summary: {
    th: 'เจาะการทำงานของ .db / .db-wal / .db-shm แบบเห็นภาพ, Demo อ่านพร้อมเขียนที่วิ่งอัตโนมัติ, Checkpoint Pinning, PRAGMA ชุดพร้อมใช้ production และ 3 กับดักที่ต้องเลี่ยง',
    en: 'Auto-running Rollback vs WAL concurrency simulator, interactive checkpoint pinning lab, copyable production PRAGMA starter pack, and the fatal NFS caveat.',
  },
  date: '2026-12-14',
  updated: null,
  category: 'coding',
  tags: ['SQLite', 'WAL', 'Database', 'Backend'],
  readingMinutes: 8,
  ogImage: null,
  draft: false,
};
