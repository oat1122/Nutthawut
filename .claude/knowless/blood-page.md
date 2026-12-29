# หน้า Blood

ตรวจเมื่อ 2026-12-29 จาก [blood.js](../../src/ui/pages/blood.js) และ [skin-blood.css](../../src/css/base/skin-blood.css)

- หน้าไหนมี `skin` จะได้ `data-skin` บน `<html>` ธีมจึงเปลี่ยนทั้งแถบบน เมนู และเนื้อหา โดยหน้าอื่นไม่เปลี่ยน
  โหมดสว่างและมืดของหน้านี้เป็นพื้นเข้มทั้งคู่ โลโก้จึงใช้ `--logo-dark` เสมอ
- โค้ดใน [code/](../../src/content/blood/code/README.md) คัดลอกตรงตัวจาก oat1122/buku ห้ามจัดรูปแบบหรือแก้
  ถ้าคัดลอกใหม่ ต้องแก้ `commit` และเลขบรรทัดใน [files.js](../../src/content/blood/files.js) พร้อมกัน
- `npm test` ห้ามมี `${` ใน HTML แต่ภาษา Blood ใช้ `${` ในข้อความ
  [blood-code.js](../../src/ui/components/blood-code.js) จึงเขียน `$` เป็น `&#36;`
- เส้นเลือดทุกเส้นมี `pathLength="100"` จังหวะอยู่ใน [blood-heart.css](../../src/css/drawings/blood-heart.css)
  ถ้าเพิ่มช่วงของเส้นทาง ต้องมี `@keyframes` ที่จบตามจำนวนช่วง (2 = 50%, 3 = 33.3%, 4 = 25%)
- ตัวเลขความเร็วมาจากรายงาน `bench/results/2026-12-28-full-backend.md` ใน repo buku ชุด 10,000 รายการ
- แถบ Browser ที่ถูกซ่อนเล่นแค่ราว 1 เฟรมต่อวินาที ให้ตรวจการเคลื่อนไหวใน headless Chrome
