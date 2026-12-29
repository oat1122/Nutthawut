// The Blood files that the Blood page shows. The code itself is in ./code, copied as it is from this commit.
// `points` are lines worth seeing: [first, last].
export const commit = 'f34a1ef882dbab9cc231186f5c06e474a0428723';

export const bloodFiles = [
  {
    path: 'store/snapshot.blood',
    about: { th: 'คำตอบ JSON ที่เตรียมไว้ในหน่วยความจำ', en: 'The JSON answers, ready in memory' },
    points: [
      {
        lines: [18, 32],
        text: {
          th: 'สร้าง JSON ของทั้งตารางครั้งเดียว และจำว่าแต่ละแถวเริ่มและจบตรงไหน',
          en: 'Writes the JSON of the whole table once, and remembers where each row starts and stops',
        },
      },
      {
        lines: [49, 56],
        text: { th: 'ขอแถวเดียวก็แค่ตัดช่วงนั้นออกมาส่ง', en: 'One bookmark is just a slice of that text' },
      },
    ],
  },
  {
    path: 'store/vault.blood',
    about: { th: 'รู้ได้อย่างไรว่าข้อมูลเก่าแล้ว', en: 'How it knows that its data is old' },
    points: [
      {
        lines: [48, 57],
        text: {
          th: 'จำสภาพไฟล์ก่อนอ่าน ถ้ามีคนเขียนแทรกระหว่างนั้น ครั้งหน้าจะอ่านใหม่เอง',
          en: 'Notes the state of the file before reading, so a write in between only causes another read',
        },
      },
      {
        lines: [59, 70],
        text: {
          th: 'ข้อมูลเพิ่งเปลี่ยน อ่านแถวเดียวจากไฟล์ถูกกว่าโหลดใหม่ทั้งตาราง',
          en: 'Right after a change, reading one row is cheaper than loading the whole table again',
        },
      },
    ],
  },
  {
    path: 'web/changes.blood',
    about: { th: 'บอกทุกหน้าที่เปิดอยู่เมื่อข้อมูลเปลี่ยน', en: 'Tells every open page about a change' },
    points: [
      {
        lines: [18, 29],
        text: {
          th: 'ดูไฟล์ทุก 0.1 วินาที แต่ถ้าไม่มีใครเปิดหน้าอยู่ก็ไม่ทำอะไร',
          en: 'Looks at the file every 0.1 seconds, and does nothing when no page is open',
        },
      },
    ],
  },
  {
    path: 'store/write.blood',
    about: { th: 'เขียน แก้ และลบใน SQLite', en: 'Writes, changes and deletes in SQLite' },
    points: [
      {
        lines: [52, 69],
        text: {
          th: 'ลบแล้วเลื่อนเลขที่เหลือขึ้นมา ใน transaction เดียว',
          en: 'Deletes rows and closes the gaps in the numbers, in one transaction',
        },
      },
    ],
  },
  {
    path: 'store/search/find.blood',
    about: { th: 'ค้นหาและจัดอันดับผล', en: 'Searches and ranks the results' },
    points: [
      {
        lines: [29, 51],
        text: {
          th: 'ให้คะแนนตามจำนวนคำที่เจอ แล้วเรียงด้วยการแยกลงถัง ไม่ต้อง sort',
          en: 'Scores each row by the words it has, then puts them in buckets instead of sorting',
        },
      },
    ],
  },
  {
    path: 'store/search/unicode.blood',
    about: { th: 'ให้ regex นับตัวอักษรแบบเดียวกับ Python', en: 'Makes regex count letters like Python' },
    points: [
      {
        lines: [3, 27],
        text: {
          th: 'สร้างตารางตัวอักษรเอง เพราะ Python ไม่นับสระและวรรณยุกต์ไทยเป็นตัวอักษร',
          en: 'Builds its own table of letters, because Python does not count Thai vowel and tone marks',
        },
      },
    ],
  },
  {
    path: 'store/live.blood',
    about: { th: 'ทางเดียวที่ทุกส่วนใช้เข้าถึงข้อมูล', en: 'The only way to the data for every other part' },
    points: [
      {
        lines: [3, 15],
        text: {
          th: 'ข้อมูลอยู่หลัง Mutex ตัวเดียว ทุกฟังก์ชันต้องขอก่อนใช้',
          en: 'The data sits behind one Mutex, and every function has to ask for it',
        },
      },
    ],
  },
  {
    path: 'store/live_tests.blood',
    about: { th: 'test ของที่เก็บข้อมูลและการค้นหา', en: 'Tests of the store and the search' },
    points: [
      {
        lines: [17, 43],
        text: {
          th: 'test เดียวไล่ตั้งแต่เพิ่ม แก้ สลับ จนถึงลบ บนไฟล์ชั่วคราวจริง',
          en: 'One test adds, changes, swaps and deletes on a real temporary file',
        },
      },
    ],
  },
  {
    path: 'main.blood',
    about: { th: 'จุดเริ่มต้นของเซิร์ฟเวอร์', en: 'Where the server starts' },
    points: [
      {
        lines: [59, 65],
        text: {
          th: 'ประกอบทุกชิ้นเข้าด้วยกันที่เดียว เปลี่ยนชิ้นไหนก็แก้ตรงนี้',
          en: 'Every part is put together here, so this is the place to swap one',
        },
      },
      {
        lines: [84, 102],
        text: {
          th: 'งานช้าไปอยู่กับ worker 8 ตัว คำขออื่นจึงไม่ต้องรอ',
          en: 'Slow work goes to 8 workers, so other requests do not wait',
        },
      },
    ],
  },
];
