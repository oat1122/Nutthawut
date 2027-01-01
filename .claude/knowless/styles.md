# CSS และการตรวจหน้าตา

ตรวจเมื่อ 2027-01-01 จาก [src/css](../../src/css/main.css) และ [text.js](../../src/ui/text.js)

- สีและขนาดกลางอยู่ใน [tokens.css](../../src/css/base/tokens.css) ภาพวาดใน `src/images/drawings/` ใช้ตัวแปรชุดเดียวกัน
  จึงเปลี่ยนสีตามโหมดมืดได้
- กฎแบบ `.block tag` ชนะกฎแบบ `.block__part` เสมอ ถ้าสไตล์ของชิ้นส่วนไม่ขึ้น ให้เขียน `.block .block__part`
- จอมือถือและแท็บเล็กคือกว้างไม่เกิน 899px ค่าเดียวกันนี้อยู่ใน [media.js](../../src/js/core/media.js) ด้วย
  ต้องแก้พร้อมกัน
- ภาพหน้าจอติดอยู่ด้านบนของมือถือเฉพาะตอนถือแนวตั้ง ถ้าจอเตี้ยจะเลื่อนตามหน้า ไม่อย่างนั้นจะบังรายการ
  และการกดจุดจะพากลับไปที่ภาพ (`bringIntoView` ใน [stage.js](../../src/js/stage/stage.js))
- แถบบนและแถบล่างบังสิ่งที่เลื่อนไปหา จึงมี `scroll-padding` ใน [page.css](../../src/css/layout/page.css)
- ข้อความที่ผ่าน `text()` ใน [text.js](../../src/ui/text.js) จะถูกครอบด้วย `<span>` เสมอแม้ตอน build แยกภาษา (`/` และ `/en/`)
  เพื่อไม่ให้ `.nowrap` หรือ `.phrase` ข้างในกลายเป็น flex item แยกกันแล้วโดน `gap` แทรกกลางคำ (มีแค่ `404.html` ที่ยังมีทั้ง `<span lang="th">` และ `<span lang="en">`) กฎที่จับ `span` ทุกตัวจึงจะโดน `span` เหล่านี้ด้วย
- `@view-transition` ต้องอยู่ใน `boot.css` ถ้าอยู่ในไฟล์ที่โหลดทีหลัง Chrome จะยกเลิกการเปลี่ยนหน้าแบบนุ่มเป็นบางครั้ง
- ภาพหน้าจอที่มีรายการอยู่ข้างๆ (หน้าแรกและหน้าโปรเจกต์) ใช้กฎมือถือร่วมกันใน
  [stage-beside-list.css](../../src/css/components/stage-beside-list.css)
- skeleton loader แบบ 1:1 อยู่ที่ `src/ui/skeletons/`, [skeleton.css](../../src/css/components/skeleton.css) และ [skeleton.js](../../src/js/shell/skeleton.js)
  โดย [boot.js](../../src/js/boot.js) ตั้ง `data-skeleton="loading"` บน `<html>` ก่อนวาดภาพแรก (ข้ามเมื่อ `prefers-reduced-motion: reduce`)
  และซ่อน `.page-content` ด้วย `opacity: 0` แทน `display: none` เพื่อไม่ให้สคริปต์หน้าเว็บวัดขนาดผิดพลาด
  เติม `?skeleton=1` ท้าย URL เพื่อค้างหน้า skeleton ไว้ตรวจหน้าตาได้ (HTML ที่ build ไม่มี `data-skeleton` จึงปลอดภัยต่อ SEO และกรณีปิด JS)
  ห้ามใส่ `<h1>`, `<img>`, `<button>`, `<a>`, `id`, `data-action`, `data-screen`, `data-scene`, `data-result` หรือ `<span lang>` ในไฟล์ skeleton
