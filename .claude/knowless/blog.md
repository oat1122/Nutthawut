# หน้า Blog และบทความ HTML / CSS / JS แยกโฟลเดอร์

ตรวจเมื่อ 2027-01-01 จาก [src/blog/index.js](../../src/blog/index.js), [src/ui/pages/blog.js](../../src/ui/pages/blog.js),
[scripts/build.mjs](../../scripts/build.mjs) และ [scripts/test.mjs](../../scripts/test.mjs)

- บทความแต่ละเรื่องเก็บเป็นโฟลเดอร์ใต้ `src/blog/<slug>/` โดยไม่ใช้ไฟล์ `.md`:
  `meta.js`, `th.html`, `en.html` (จำเป็น) และ `style.css`, `script.js`, ภาพประกอบ `cover.png`/`fig-*.png` หรือไฟล์ประกอบอื่น (ตามต้องการ)
- ภาพปกและภาพในบทความ:
  - `src/blog/index.js` ตรวจจับภาพปกอัตโนมัติจาก `meta.cover` หรือไฟล์ `cover.webp`/`cover.png`/`cover.jpg`/`cover.jpeg` ในโฟลเดอร์บทความ อ่านขนาด `width`/`height` จริงแบบ zero-dependency และใช้เป็น `ogImage` / JSON-LD อัตโนมัติเมื่อไม่ได้ตั้ง `meta.ogImage`
  - ภาพปกแสดงบนการ์ดหน้ารวม `/blog/` (`.blog-card__cover`) และหัวบทความ `/blog/<slug>/` (`.blog-post__cover`) พร้อม `coverAlt` สองภาษา
  - ภาพในเนื้อหาใช้ `<figure class="blog-figure"><img ... width="..." height="..."><figcaption>...</figcaption></figure>` โดย `blog-markdown.js` แปลงเป็น Markdown `![alt](url)` + caption ให้อัตโนมัติ
  - มาตรฐานบทความใหม่จาก `weekend-blog-writer`: 4 ภาพต่อบทความ (ปก 1 + ในเนื้อหา 3) และกราฟิก/Demo โต้ตอบ 2–3 ตัวอย่าง เปิด PR เข้า `main` โดยตั้ง `draft: false` บน branch ของ PR (ไม่ push ตรงเข้า `main`)
- `src/blog/index.js` เป็น Node-only loader (ใช้ `node:fs` และ `node:url`) จะข้ามโฟลเดอร์ที่ขึ้นต้นด้วย `_` หรือ `.` (เช่น `_template/`)
  และข้ามบทความที่ `draft: true`
- หมวดหมู่เริ่มต้นอยู่ที่ [categories.js](../../src/blog/categories.js) มี 2 หมวดคือ `world` (ข่าว Tech / Tech News) และ `coding` (โค้ด & เทคนิค / Engineering)
- ทุกบทความถูก render ในกรอบเว็บหลัก (topbar, rail, sidebar, tabs, light/dark theme, สลับภาษา TH/EN, search, JSON-LD `Blog`/`BlogPosting`, `llms.txt`)
  โดย `data-page="blog"` ทำให้แท็บ Blog เปิดค้างและไฮไลต์ไว้ระหว่างอ่านบทความ และโหลด `style.css`/`script.js` เฉพาะของบทความนั้นจาก `/assets/blog/<slug>/`
- ตัวอ่านบทความกลาง [src/js/pages/blog-post.js](../../src/js/pages/blog-post.js) เพิ่มฟีเจอร์ให้อัตโนมัติทุกบทความ:
  - แถบความคืบหน้าการอ่าน (`.blog-progress` และตัวเลข `%` ใน `.blog-rail`)
  - สารบัญอัตโนมัติจาก `<h2>` (ใช้ `data-toc="..."` ตั้งชื่อย่อได้) แสดงเป็น sticky rail บนจอ >= 1220px และ `<details>` บนจอเล็ก
  - ปุ่มคัดลอกลิงก์บทความ
  - กล่องโค้ดแบบ IDE พร้อมปุ่มคัดลอกโค้ดสำหรับทุก `<pre>` (ระบุภาษาด้วย `<pre data-lang="CSS">` และไฮไลต์ด้วยคลาส `.tok-*` ได้)
- ไฟล์ `.md` สำหรับ AI สร้างอัตโนมัติอยู่เบื้องหลัง (`blog.md`, `en/blog.md`, `blog/<slug>.md`, `en/blog/<slug>.md`) จาก `meta.js`, `th.html`, `en.html` โดย [blog-markdown.js](../../src/ui/layout/blog-markdown.js) ไม่ต้องเขียนไฟล์ `.md` แยกด้วยมือ และไม่แสดงปุ่ม `.md` รกบนหน้า UI ของผู้อ่าน:
  - ใส่ `data-md-ignore` บนบล็อก UI โต้ตอบ/SVG/nav และใส่ `data-md-summary="..."` เพื่อแปลงเป็น blockquote สรุปใจความใน `.md`
  - ฝัง `<link rel="alternate" type="text/markdown">` ในหน้า `/blog/` และทุกหน้าบทความ และรวมลิงก์ `.md` ใน `llms.txt` / `llms-full.txt`
  - `scripts/test.mjs` ตรวจว่าไฟล์ `.md` ทุกหน้าไม่มี HTML ดิบหลุดนอก code fence และ `en/blog*.md` ไม่มีอักษรไทย
- ข้อควรระวังเวลาเขียน `th.html` / `en.html` / `style.css` / `script.js` ของบทความ:
  - ห้ามใส่ `<h1>` ในไฟล์ HTML ของบทความ เพราะ shell สร้าง `<h1>` จาก `meta.title` แล้ว ให้เริ่มที่ `<h2>`
  - ห้ามใส่ `data-action="..."` ในปุ่มของบทความ เพราะ [test.mjs](../../scripts/test.mjs) บังคับว่าทุก `data-action` ต้องลงทะเบียนใน `src/js/`
    ให้ใช้ `data-*` ของตัวเองแล้วผูกใน `script.js` พร้อมใส่ `type="button"` ทุกปุ่ม
  - ห้ามเขียน `${` หรือ `{{` ดิบๆ ใน `th.html`/`en.html` (ในตัวอย่างโค้ดให้ escape เป็น `&#36;{` และ `&#123;&#123;`) เพื่อไม่ให้ชนตัวตรวจ template leak
  - สโคป CSS ของบทความด้วย `.blog-post[data-post='<slug>']` และใช้ตัวแปร `--color-*` จาก `tokens.css` เพื่อให้โหมดมืดทำงานอัตโนมัติ
  - `test.mjs` ตรวจทั้ง `var(--...)` ใน `style.css` ของแต่ละบทความและตรวจว่าหน้า `/en/blog/...` ไม่มีอักษรไทยปนใน metadata
- การเปลี่ยน `src/blog/` ต้องรัน `npm run build` / `npm test` ใหม่ (และ `npm run dev` ดูโฟลเดอร์ `src/` ทั้งหมดอยู่แล้ว;
  หากเพิ่มบทความใหม่ขณะ `dev` ทำงานอยู่ `build.mjs` จะรันใน process แยกและเห็นโฟลเดอร์ใหม่อัตโนมัติ)
