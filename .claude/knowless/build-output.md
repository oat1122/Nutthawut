# ไฟล์ที่เข้า build

ตรวจเมื่อ 2026-12-29 จาก [build.mjs](../../scripts/build.mjs) และ [files.mjs](../../scripts/lib/files.mjs)

- `dist/` มาจาก `src/` กับ `public/` ทั้งหมด ไฟล์ที่ build ไม่ได้เขียนจะถูกลบตอนท้าย จึงห้ามแก้ใน `dist/`
- ที่อยู่ใน template เขียนจากรากเว็บ เช่น `/work/erp/` แล้ว build เปลี่ยนเป็นที่อยู่แบบ `../../work/erp/`
  เพราะ GitHub Pages วางเว็บไว้ในโฟลเดอร์ `/Nutthawut/` มีแต่หน้า 404 ที่ใช้ที่อยู่เต็ม
- ไฟล์ CSS ใหม่ต้องเพิ่ม `@import` ใน [main.css](../../src/css/main.css) ไม่อย่างนั้น `npm test` จะแจ้ง
- `src/js/boot.js` และ `src/css/boot.css` ถูกฝังใน `<head>` ทุกหน้า เพราะต้องมีก่อนวาดภาพแรก
- ที่อยู่ของเว็บเวอร์ชันก่อนอยู่ใน `redirects` ของ [site.js](../../src/content/site.js)
- `npm run dev` สร้างเว็บใน process แยก เพราะ Node จำ module ที่โหลดแล้ว ถ้าแก้ไฟล์ใน `scripts/` ต้องเปิด dev ใหม่
- CV มีสองไฟล์ตามภาษา อยู่ที่ `cv` ใน [profile.js](../../src/content/profile.js) ลิงก์ที่ต่างกันตามภาษาให้ใช้ `hrefTo`
  ใน [text.js](../../src/ui/text.js) ซึ่งเขียน `data-href-th` กับ `data-href-en` และ build แปลงที่อยู่ให้ทั้งคู่
