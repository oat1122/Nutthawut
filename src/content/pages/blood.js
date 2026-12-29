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
  description: {
    th: 'ย้ายเซิร์ฟเวอร์ของ buku จาก Python มาเป็นภาษา Blood พร้อมโค้ดจริง ผลวัดความเร็ว และโน้ตปัญหาที่เจอ',
    en: 'Moving the buku web server from Python to the Blood language, with the real code, the speed results and the notes.',
  },
  claim: { th: 'ผ่าตัดเปลี่ยนหัวใจ|ให้แอป Python', en: 'I gave a Python app|a heart transplant' },
  introduction: {
    th: 'buku เป็นโปรแกรมเก็บบุ๊กมาร์กแบบโอเพนซอร์ส ผม fork มาแล้วเขียนเซิร์ฟเวอร์ใหม่จาก Python เป็น Blood ภาษาที่ยังเป็น pre-alpha เพื่อดูว่ารับแอปจริงไหวไหม และเร็วได้แค่ไหน',
    en: 'buku is an open-source bookmark manager. I forked it and rewrote its web server from Python in Blood, a language that is still pre-alpha, to see if it can carry a real app and how fast it gets.',
  },
  seeCode: { th: 'ดูโค้ด', en: 'Read the code' },
  openRepository: { th: 'เปิด repo บน GitHub', en: 'Open the repo on GitHub' },
  pause: { th: 'หยุดหรือเล่นภาพเคลื่อนไหว', en: 'Pause or play the animation' },

  heart: {
    th: 'หัวใจคือเซิร์ฟเวอร์ภาษา Blood มีเส้นเลือดต่อไปยังหน้าเว็บ ไฟล์ bookmarks.db และคำสั่ง buku',
    en: 'The heart is the Blood server. Its vessels lead to the web page, the file bookmarks.db and the buku command.',
  },
  choosePath: { th: 'เลือกว่าจะดูเส้นทางไหน', en: 'Choose a path to follow' },

  speed: { th: 'หนึ่งวินาทีเท่ากัน ใครตอบได้มากกว่า', en: 'One second each. Who answers more?' },
  speedNote: {
    th: 'จำนวนคำขอที่ตอบได้ใน 1 วินาที เมื่อมี 10,000 บุ๊กมาร์ก ความยาวของแถบเป็นสัดส่วนจริง',
    en: 'Requests answered in one second with 10,000 bookmarks. The bars are drawn to scale.',
  },
  chooseTask: { th: 'เลือกงานที่จะแข่ง', en: 'Choose a task' },
  raceAgain: { th: 'แข่งอีกครั้ง', en: 'Race again' },
  perSecond: { th: 'คำขอต่อวินาที', en: 'requests per second' },
  timesFaster: { th: 'เท่า', en: 'times as fast' },
  notTheLanguage: { th: 'ส่วนใหญ่ไม่ได้เร็วเพราะภาษา', en: 'Most of this is not the language' },
  notTheLanguageText: {
    th: 'ตัว Blood เก็บตารางและคำตอบที่เตรียมไว้ในหน่วยความจำ ส่วนตัว Python อ่านไฟล์ใหม่ทุกคำขอ รุ่นแรกที่ผมเขียนให้ Blood อ่านไฟล์ทุกครั้งเหมือนกัน อ่านทั้งรายการได้เร็วกว่าแค่ 2.8 เท่า',
    en: 'The Blood server keeps the table and its ready-made answers in memory, while the Python server reads the file again for every request. My first version in Blood read the file every time too, and was only 2.8 times as fast at reading the whole list.',
  },
  conditions: {
    th: 'วัดบน Apple M4 เครื่องเดียวกัน 8 การเชื่อมต่อ Python ใช้ 1 worker',
    en: 'Both ran on one Apple M4 with 8 connections and one Python worker.',
  },
  fullReport: { th: 'รายงานผลวัดทั้งหมด', en: 'The full report (in Thai)' },

  code: { th: 'เปิดโค้ดดูได้เลย', en: 'Open the code right here' },
  codeNote: (count) => ({
    th: `โค้ดจริง ${count} ไฟล์จาก repo ที่เปิดเป็นสาธารณะ กด “จุดที่น่าดู” แล้วจะพาไปที่บรรทัดนั้น`,
    en: `${count} real files from the public repo. Press a point worth seeing to jump to its lines.`,
  }),
  files: { th: 'ไฟล์', en: 'Files' },
  worthSeeing: { th: 'จุดที่น่าดู', en: 'Worth seeing' },
  lines: (from, to) => ({ th: `บรรทัด ${from}–${to}`, en: `Lines ${from}–${to}` }),
  copyFile: { th: 'คัดลอกไฟล์นี้', en: 'Copy this file' },
  copied: { th: 'คัดลอกโค้ดแล้ว', en: 'Code copied' },
  copyFailed: { th: 'คัดลอกไม่ได้ ลองเลือกข้อความเอง', en: 'Could not copy. Select the text instead.' },
  onGitHub: { th: 'ดูบน GitHub', en: 'View on GitHub' },
  everyFile: { th: 'ดูทุกไฟล์ใน repo', en: 'Every file in the repo' },

  notes: { th: 'Knowless สมุดของคนที่ยังรู้น้อย', en: 'Knowless, the notebook of someone who knows less' },
  notesNote: (count) => ({
    th: `Blood ใหม่มากจนค้นหาคำตอบแทบไม่เจอ ติดตรงไหนผมจึงจดอาการ สาเหตุ และวิธีแก้ไว้ใน repo นี่คือ ${count} เรื่องจากสมุดเล่มนั้น`,
    en: `Blood is so new that there are few answers to search for. So whenever I got stuck I wrote down the symptom, the cause and the fix in the repo. These are ${count} notes from it.`,
  }),
  symptom: { th: 'อาการ', en: 'Symptom' },
  cause: { th: 'สาเหตุ', en: 'Cause' },
  fix: { th: 'วิธีแก้', en: 'Fix' },
  readNote: { th: 'อ่านโน้ตต้นฉบับ', en: 'The original note (in Thai)' },
  everyNote: { th: 'ดูสมุดทั้งเล่ม', en: 'The whole notebook' },

  tested: { th: 'ลองทำให้พังแล้ว', en: 'I tried to break it' },
  limits: { th: 'ข้อจำกัดที่ยังมี', en: 'What still bites' },
  credit: {
    th: 'buku เป็นผลงานของ Arun Prakash Jana และผู้ร่วมพัฒนา ใช้สัญญา GPLv3 โค้ดที่แสดงในหน้านี้ใช้สัญญาเดียวกัน',
    en: 'buku is made by Arun Prakash Jana and its contributors under the GPLv3. The code on this page has the same licence.',
  },
  originalProject: { th: 'โปรเจกต์ต้นฉบับ', en: 'The original project' },
  aboutLanguage: { th: 'รู้จักภาษา Blood', en: 'About the Blood language' },
};

/** The ways through the drawing. `id` is also in src/css/drawings/blood-heart.css. */
export const paths = [
  {
    id: 'read',
    name: { th: 'อ่านรายการ', en: 'Read the list' },
    steps: [
      { th: 'หน้าเว็บขอรายการ', en: 'The page asks for the list' },
      {
        th: 'เซิร์ฟเวอร์เช็กว่าไฟล์เปลี่ยนไหม ถ้าไม่ ก็ใช้คำตอบในหน่วยความจำ',
        en: 'The server checks if the file has changed. If not, it uses the answer in memory',
      },
      { th: 'ส่งคำตอบกลับทันที', en: 'The answer goes straight back' },
    ],
  },
  {
    id: 'write',
    name: { th: 'บันทึกลิงก์', en: 'Save a link' },
    steps: [
      { th: 'หน้าเว็บส่งลิงก์ใหม่', en: 'The page sends a new link' },
      { th: 'เซิร์ฟเวอร์เขียนลง bookmarks.db ให้เสร็จก่อน', en: 'The server writes it to bookmarks.db first' },
      { th: 'แล้วค่อยตอบว่าสำเร็จ', en: 'Only then does it say that it worked' },
    ],
  },
  {
    id: 'command',
    name: { th: 'แก้ผ่านคำสั่ง buku', en: 'Use the buku command' },
    steps: [
      { th: 'คำสั่ง buku เขียนลงไฟล์โดยตรง', en: 'The buku command writes to the file itself' },
      { th: 'เซิร์ฟเวอร์ดูไฟล์ทุก 0.1 วินาที จึงเห็นว่าเปลี่ยน', en: 'The server looks at the file every 0.1 seconds and notices' },
      { th: 'หน้าที่เปิดอยู่รู้ข่าวในราว 60 ms', en: 'Every open page hears about it in about 60 ms' },
    ],
  },
];

/** Requests per second with 10,000 bookmarks, from the report in the repo. */
export const races = [
  { name: { th: 'อ่านทั้งรายการ', en: 'Read the whole list' }, python: 53, blood: 5071, times: '95' },
  { name: { th: 'อ่านลิงก์เดียว', en: 'Read one bookmark' }, python: 2944, blood: 177056, times: '60' },
  { name: { th: 'ค้นคำที่พบบ่อย', en: 'Search a common word' }, python: 26, blood: 1001, times: '38' },
  { name: { th: 'อ่าน 20 ครั้ง เขียน 1 ครั้ง', en: 'Read 20 times, write once' }, python: 2880, blood: 67549, times: '23' },
  { name: { th: 'หน้าสถิติ (ต่างน้อยสุด)', en: 'Statistics page (smallest gap)' }, python: 29, blood: 190, times: '6.6' },
];

export const tests = [
  {
    value: '0 / 39,926',
    text: {
      th: 'รายการที่หาย หลังสั่ง kill เซิร์ฟเวอร์ 30 ครั้งระหว่างเขียน',
      en: 'bookmarks lost after killing the server 30 times while it was writing',
    },
  },
  {
    value: '7.6M',
    text: { th: 'คำขอใน 3 นาที อ่าน เขียน ค้นหาปนกัน ไม่มี error', en: 'requests in 3 minutes of reading, writing and searching, with no errors' },
  },
  {
    value: '1,824 / 1,886',
    text: { th: 'คำตอบตรงกับตัว Python อีก 62 ต่างกันโดยตั้งใจ', en: 'answers match the Python server. The other 62 differ on purpose' },
  },
];

export const limits = [
  { th: 'การค้นหา 2 แบบไม่ถึงเป้า 20 เท่า: ค้นบางส่วนของคำได้ 17 เท่า และ regex ได้ 18 เท่า', en: 'Two searches missed my goal of 20 times: inside words reaches 17 and regex 18.' },
  { th: 'Blood ยังเป็น pre-alpha และตัวเขียน SQLite ก็ใหม่ ต้องสำรองบุ๊กมาร์กก่อนใช้', en: 'Blood is pre-alpha and its SQLite writer is new too, so back up your bookmarks first.' },
  { th: 'ใช้ในเครื่องตัวเองเท่านั้น เพราะรับเฉพาะ 127.0.0.1 และเป็น HTTP ธรรมดา', en: 'It is for your own computer only: it listens on 127.0.0.1 and speaks plain HTTP.' },
  { th: 'เคยรันแค่บน Mac ที่ใช้ชิป Apple', en: 'I have only run it on a Mac with Apple silicon.' },
];
