// The words and numbers of the Blood page. The code it shows is in src/content/blood/files.js, the notes are in
// src/content/blood/notes.js.
export const repository = 'https://github.com/oat1122/buku';

export const bloodLinks = {
  repository,
  server: `${repository}/tree/master/bukuserver-blood`,
  notes: `${repository}/tree/master/.claude/knowledge`,
  report: `${repository}/blob/master/bench/results/2026-12-28-full-backend.md`,
  language: 'https://blood-lang.org/',
  original: 'https://github.com/jarun/buku',
};

export const bloodWords = {
  seoTitle: {
    th: 'Blood — เขียนเซิร์ฟเวอร์ buku ใหม่ด้วยภาษา Blood และผลวัดความเร็ว',
    en: 'Blood — Rewriting the buku Server in Blood with Benchmarks',
  },
  description: {
    th: 'ผมเขียนเซิร์ฟเวอร์ของ buku ใหม่จาก Python เป็นภาษา Blood หน้านี้มีโค้ด ผลวัดความเร็ว และโน้ตปัญหาที่เจอ',
    en: 'I rewrote the buku web server from Python in the Blood language. Here are the code, the speed results and my notes.',
  },
  claim: { th: 'เขียนเซิร์ฟเวอร์ buku|ใหม่ด้วยภาษา Blood', en: 'Rewriting the buku server in Blood' },
  introduction: {
    th: 'buku เป็นโปรแกรมเก็บบุ๊กมาร์กที่เปิดโค้ดให้ใช้ฟรี เซิร์ฟเวอร์เดิมเป็น Python ส่วน Blood เป็นภาษาใหม่ที่ยังอยู่ในขั้น pre-alpha ผมอยากรู้ว่ามันทำแอปที่ใช้ได้จริงไหวหรือยัง เลย fork มาลอง',
    en: 'buku is a free, open-source bookmark manager with a web server in Python. Blood is a new language, still in pre-alpha. I wanted to know if it could run a real app yet, so I forked buku and tried.',
  },
  seeCode: { th: 'ดูโค้ด', en: 'Read the code' },
  openRepository: { th: 'เปิด repo บน GitHub', en: 'Open the repo on GitHub' },
  pause: { th: 'หยุดหรือเล่นภาพเคลื่อนไหว', en: 'Pause or play the animation' },
  heart: { th: 'รูปหัวใจที่กำลังเต้น เรียงจากตัวอักษรในโค้ดภาษา Blood', en: 'A beating heart made of letters from Blood code' },
  heartCaption: { th: 'ตัวอักษรทั้งหมดมาจาก snapshot.blood', en: 'Every letter is from snapshot.blood' },

  speed: { th: 'เร็วขึ้นแค่ไหน', en: 'How much faster it is' },
  speedNote: {
    th: 'ลองกับบุ๊กมาร์ก 10,000 รายการ ตัวเลขใต้ Python กับ Blood คือจำนวนคำขอที่ตอบได้ใน 1 วินาที',
    en: 'Tested with 10,000 bookmarks. The Python and Blood numbers are requests answered per second.',
  },
  task: { th: 'งาน', en: 'Task' },
  faster: { th: 'Blood เร็วกว่า', en: 'Blood is faster by' },
  times: (times) => ({ th: `${times} เท่า`, en: `${times}×` }),
  notTheLanguage: {
    th: 'ที่ต่างกันขนาดนี้ส่วนใหญ่ไม่ใช่เพราะภาษา ตัว Blood เก็บข้อมูลกับคำตอบไว้ในหน่วยความจำ แต่ตัว Python อ่านไฟล์ใหม่ทุกคำขอ รุ่นแรกที่ผมเขียนก็อ่านไฟล์ทุกครั้งเหมือนกัน ตอนนั้นอ่านทั้งรายการเร็วกว่าแค่ 2.8 เท่า',
    en: 'Most of that gap is not the language. The Blood server keeps the data and its answers in memory, and the Python one reads the file on every request. My first version read the file every time too, and it read the whole list only 2.8 times as fast.',
  },
  conditions: {
    th: 'วัดบน Apple M4 เครื่องเดียวกัน ต่อพร้อมกัน 8 การเชื่อมต่อ ฝั่ง Python ใช้ 1 worker',
    en: 'Both ran on the same Apple M4 with 8 connections. Python had one worker.',
  },
  fullReport: { th: 'รายงานผลวัด', en: 'Full report (in Thai)' },

  inside: { th: 'ข้างในทำงานยังไง', en: 'How it works inside' },

  code: { th: 'โค้ด', en: 'The code' },
  codeNote: (count) => ({
    th: `เลือกมา ${count} ไฟล์ กดคำอธิบายเหนือโค้ดเพื่อไปที่บรรทัดนั้น`,
    en: `I picked ${count} files. Press a description above the code to go to those lines.`,
  }),
  files: { th: 'ไฟล์', en: 'Files' },
  worthSeeing: { th: 'คำอธิบายโค้ด', en: 'About these lines' },
  lines: (from, to) => ({ th: `บรรทัด ${from}–${to}`, en: `Lines ${from}–${to}` }),
  copyFile: { th: 'คัดลอกไฟล์นี้', en: 'Copy this file' },
  copied: { th: 'คัดลอกโค้ดแล้ว', en: 'Code copied' },
  copyFailed: { th: 'คัดลอกไม่ได้ ลองเลือกข้อความเอง', en: 'Could not copy. Select the text instead.' },
  onGitHub: { th: 'ดูบน GitHub', en: 'View on GitHub' },
  everyFile: { th: 'ดูทุกไฟล์ใน repo', en: 'Every file in the repo' },

  notes: { th: 'Knowless โน้ตตอนติดปัญหา', en: 'Knowless, my notes from getting stuck' },
  notesNote: (count) => ({
    th: `Blood ยังใหม่ ค้นเน็ตแล้วแทบไม่เจอคำตอบ แก้อะไรได้ผมเลยจดเก็บไว้ใน repo ยกมาให้ดู ${count} เรื่อง`,
    en: `Blood is new and searching the web rarely helps, so I write down what I manage to fix. Here are ${count} of those notes.`,
  }),
  readNote: { th: 'อ่านโน้ตเต็ม', en: 'Full note (in Thai)' },
  everyNote: { th: 'ดูโน้ตทั้งหมด', en: 'All the notes' },

  tested: { th: 'ทดสอบอะไรไปแล้ว', en: 'What I tested' },
  limits: { th: 'อะไรที่ยังไม่ดี', en: 'What is not good yet' },
  credit: {
    th: 'buku เป็นผลงานของ Arun Prakash Jana และผู้ร่วมพัฒนา ใช้สัญญา GPLv3 โค้ดในหน้านี้ใช้สัญญาเดียวกัน',
    en: 'buku is made by Arun Prakash Jana and its contributors under the GPLv3. The code on this page has the same licence.',
  },
  originalProject: { th: 'โปรเจกต์ต้นฉบับ', en: 'The original project' },
  aboutLanguage: { th: 'เว็บของภาษา Blood', en: 'The Blood website' },
};

/** Requests per second with 10,000 bookmarks, from the report in the repo. */
export const speeds = [
  { name: { th: 'อ่านทั้งรายการ', en: 'Read the whole list' }, times: 95, python: 53, blood: 5071 },
  { name: { th: 'อ่านลิงก์เดียว', en: 'Read one bookmark' }, times: 60, python: 2944, blood: 177056 },
  { name: { th: 'ค้นคำที่เจอบ่อย', en: 'Search a common word' }, times: 38, python: 26, blood: 1001 },
  { name: { th: 'อ่าน 20 ครั้ง เขียน 1 ครั้ง', en: 'Read 20 times, write once' }, times: 23, python: 2880, blood: 67549 },
  { name: { th: 'เปิดหน้าสถิติ', en: 'Open the statistics page' }, times: 6.6, python: 29, blood: 190 },
];

/** What the server does when somebody reads, saves, or uses the command. */
export const situations = [
  {
    th: 'พอหน้าเว็บขอรายการ เซิร์ฟเวอร์จะเช็กก่อนว่าไฟล์ bookmarks.db เปลี่ยนหรือเปล่า ถ้าไม่เปลี่ยนก็ส่งคำตอบที่เก็บไว้ในหน่วยความจำกลับไปเลย',
    en: 'When the page asks for the list, the server first checks whether bookmarks.db has changed. If it has not, the answer comes straight from memory.',
  },
  {
    th: 'ตอนบันทึกลิงก์จะเขียนลงไฟล์ให้เสร็จก่อน แล้วค่อยตอบว่าสำเร็จ',
    en: 'A new link is written to the file before the server says it was saved.',
  },
  {
    th: 'ส่วนคนที่ใช้คำสั่ง buku ใน terminal จะแก้ไฟล์โดยไม่ผ่านเซิร์ฟเวอร์ ผมเลยให้มันดูไฟล์ทุก 0.1 วินาที หน้าเว็บที่เปิดค้างไว้จะรู้ว่าข้อมูลเปลี่ยนในราว 60 ms',
    en: 'The buku command in a terminal changes the file without going through the server. So the server looks at the file every 0.1 seconds, and open pages hear about a change in about 60 ms.',
  },
];

export const tests = [
  {
    th: 'สั่ง kill เซิร์ฟเวอร์ 30 ครั้งตอนกำลังเขียน จาก 39,926 รายการไม่มีอันไหนหาย',
    en: 'I killed the server 30 times while it was writing. None of the 39,926 bookmarks were lost.',
  },
  {
    th: 'ยิงคำขอ 7.6 ล้านครั้งใน 3 นาที มีทั้งอ่าน เขียน และค้นหา ไม่มี error',
    en: 'It took 7.6 million requests in 3 minutes, a mix of reading, writing and searching, with no errors.',
  },
  {
    th: 'เทียบคำตอบกับตัว Python 1,886 ข้อ ตรงกัน 1,824 ข้อ อีก 62 ข้อผมตั้งใจให้ต่าง',
    en: 'I compared 1,886 answers with the Python server. 1,824 match, and I made the other 62 differ on purpose.',
  },
];

export const limits = [
  {
    th: 'ผมตั้งเป้าให้การค้นหาเร็วขึ้น 20 เท่า แต่ค้นบางส่วนของคำได้ 17 เท่า และ regex ได้ 18 เท่า',
    en: 'I wanted every search to be 20 times as fast. Searching inside words reached 17 and regex 18.',
  },
  {
    th: 'Blood ยังเป็น pre-alpha และตัวเขียน SQLite ก็ใหม่ ถ้าจะลองใช้ให้สำรองบุ๊กมาร์กก่อน',
    en: 'Blood is pre-alpha and its SQLite writer is new too. Back up your bookmarks before you try it.',
  },
  {
    th: 'ใช้ได้แค่ในเครื่องตัวเอง เพราะรับเฉพาะ 127.0.0.1 และเป็น HTTP ธรรมดา',
    en: 'It only works on your own computer: it listens on 127.0.0.1 and speaks plain HTTP.',
  },
  { th: 'ผมเคยรันแค่บน Mac ที่ใช้ชิป Apple', en: 'I have only run it on a Mac with Apple silicon.' },
];
