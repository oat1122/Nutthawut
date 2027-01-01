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
  ปัจจุบันถูกห่อไว้ใน `<template data-page-skeleton data-skeleton-css="...">` และ `boot.js` / `skeleton.js` จะเปิดใช้และโหลด `assets/skeleton.css`
  เฉพาะเมื่อมี `?skeleton=1` ใน URL เพื่อไม่ให้หน่วง FCP/LCP และไม่เพิ่ม DOM ให้ผู้เข้าชมปกติ
  ห้ามใส่ `<h1>`, `<img>`, `<button>`, `<a>`, `id`, `data-action`, `data-screen`, `data-scene`, `data-result` หรือ `<span lang>` ในไฟล์ skeleton
- `scripts/lib/styles.mjs` ย่อ CSS แบบรักษาช่องว่างก่อน `:` เพื่อไม่ให้ descendant pseudo-class อย่าง `.language-switch :is(...)` เสีย
- ปุ่มปิดแท็บ `.tabs__item button` ต้องมีขนาดอย่างน้อย `24px × 24px` ตามเกณฑ์ Lighthouse `target-size` บนจอคอม
- ใน [blog.css](../../src/css/pages/blog.css) ค่า `--color-good` โหมดสว่างใช้ `#166534` เพื่อให้ contrast บนพื้นเขียวอ่อนผ่านเกณฑ์ ≥ 4.5:1
- ปุ่ม `.stage__enlarge` มี `<span>` ที่ซ่อนบนมือถือ จึงต้องให้ `aria-label` (`words.fullPicture`) ตรงกับข้อความที่มองเห็น (`words.viewFullSize`) ทั้งไทยและอังกฤษเพื่อผ่าน `label-content-name-mismatch`
