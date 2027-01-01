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
- build สร้าง `sitemap.xml` (54 URL พร้อม `lastmod` และ `xhtml:link` `hreflang`), `robots.txt`, `llms.txt` และ `llms-full.txt`
  ลงใน `dist/` โดยดึงข้อมูลจาก `src/content/` ตรงๆ ไม่ต้องเขียนแยก
- หน้าที่เปิดให้ index ถูก build แยกภาษาเป็น 2 ชุดด้วย `withBuildLanguage` ใน [text.js](../../src/ui/text.js):
  ภาษาไทยอยู่ที่ `/` (`<html lang="th">`) และภาษาอังกฤษอยู่ที่ `/en/` (`<html lang="en">`) เพื่อไม่ให้ข้อความ 2 ภาษาปนกันใน URL เดียว
  ส่วน `404.html` มี 2 ภาษาในไฟล์เดียว (`data-dynamic-lang="true"`) และสลับภาษาจาก path หรือ `localStorage` ใน [boot.js](../../src/js/boot.js)
- ใน [addresses.mjs](../../scripts/lib/addresses.mjs) `rewriteAddresses` เติม `/en` หน้าลิงก์ภายในทั้งหมดของหน้าอังกฤษอัตโนมัติ
  ส่วนลิงก์กลับภาษาไทยในตัวสลับภาษาใช้ sentinel `href="/__th__..."` เพื่อกันไม่ให้ถูกเติม `/en` ซ้ำ
- `<title>` และ `<meta name="description">` ใช้ค่าของภาษาที่กำลัง build เท่านั้น (ห้ามใส่ attribute ลงในแท็ก `<title>`)
- ไฟล์ CSS ที่อ้างถึง `span` ภายในปุ่มหรือแท็บ (เช่น `tabs.css`, `stage.css`, `sidebar.css`) ต้องระวังว่าบนหน้าภาษาเดียว
  `text()` ไม่ห่อ `<span lang="...">` ให้อัตโนมัติแล้ว หากต้องมีสไตล์เฉพาะให้ใส่ `<span>` ตรงๆ ใน template หรือเลือกที่แท็ก `a`/`button`
