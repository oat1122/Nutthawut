# หน้า Freelance และ SEO / AIO / GEO

ตรวจเมื่อ 2027-01-01 จาก [freelance.js](../../src/ui/pages/freelance.js), [structured-data.js](../../src/ui/layout/structured-data.js),
[llms.js](../../src/ui/layout/llms.js) และ [document.js](../../src/ui/layout/document.js)

- หน้า `/freelance/` (“สารพัดรับจ้างสาย Tech”) ใช้แนวทางประเมินราคาตามขอบเขตงานจริง (ไม่ใส่เรตตัวเลขตายตัวในหน้าเว็บและ JSON-LD)
  และเชื่อมบรีฟต่อไปยัง `/contact/?topic=freelance#content` ผ่าน `session.set('freelanceBrief', { th, en })`
- ปุ่มส่งต่อไปหน้าติดต่อใน `src/js/pages/freelance.js` อ่าน `href` จาก `<a href="/contact/" data-brief-contact>` ใน HTML
  ห้ามเขียน `'/contact/'` ตรงๆ ใน JS เพราะ GitHub Pages อยู่ใต้ `/Nutthawut/`
- แยก URL ตามภาษาเต็มรูปแบบ: ไทยอยู่ที่ `/` และอังกฤษอยู่ที่ `/en/` ทุกหน้าที่มีคู่ภาษาใส่ self-referencing `canonical`
  และ `hreflang="th"`, `hreflang="en"`, `hreflang="x-default"` (ชี้ `x-default` ไปที่ `/en/...`) ทั้งใน `<head>` และ `sitemap.xml`
- ไฟล์ [structured-data.js](../../src/ui/layout/structured-data.js) สร้าง `@graph` JSON-LD แยกตามภาษา (`lang`) ต่อหน้า
  (`Person`, `WebSite`, `BreadcrumbList`, `ProfessionalService`, `FAQPage`, `ItemList`, `SoftwareApplication`, `SoftwareSourceCode`)
  โดยทุก URL ใน `canonical`, `og:image`, `twitter:image`, JSON-LD และ `llms.txt` ใช้ `site.url` เต็มเสมอ
- หน้า `/en/freelance/` ใช้การ์ด OG ภาษาอังกฤษ `public/images/og-freelance-en.png` แยกจาก `og-freelance.png` ของภาษาไทย
- `npm test` ตรวจครบทั้ง 79 หน้า: ไม่ให้มี `<span lang="en">` บนหน้าไทยและ `<span lang="th">` บนหน้าอังกฤษ,
  ห้ามมีอักษรไทยใน `<title>` / `description` / `og:*` ของหน้า `/en/`, ห้ามลิงก์ภายในของหน้า `/en/` หลุดกลับไป URL ภาษาไทย,
  ตรวจ `hreflang` คู่กันครบ, JSON-LD, `og:image`, `og:image:type`, `theme-color`, ห้ามช่องว่างซ้ำใน `<title>` / `description`,
  และ `robots.txt` / `llms.txt` / `llms-full.txt`
- `plain()` ใน [text.js](../../src/ui/text.js) แปลง `|` เป็นช่องว่างแล้วยุบช่องว่างซ้ำพร้อม `trim()` เพื่อกัน triple spaces ใน `<title>`
  และ [document.js](../../src/ui/layout/document.js) มี `trimDescription()` ตัดคำอธิบายให้กระชับไม่เกิน 160 ตัวอักษร รวมถึงเพิ่ม `sitemap` link, `og:image:type` และ `theme-color`
- ใน [structured-data.js](../../src/ui/layout/structured-data.js) เพิ่ม `mainEntity` ใน `ProfilePage`, `operatingSystem: 'Web'` ใน `SoftwareApplication`,
  และ `mainEntityOfPage` (`WebPage`), `timeRequired`, `wordCount` ใน `BlogPosting`
- [lighthouse.mjs](../../scripts/lighthouse.mjs) เสิร์ฟ `dist/robots.txt` ที่ path `/robots.txt` ของ local server ด้วย เพื่อให้ตรวจผ่านจริงแบบเดียวกับที่ GitHub Pages ทำ
- `404.html` ต้องมี `<meta name="description">` ภาษาไทยยาวอย่างน้อย 20 ตัวอักษรตามเกณฑ์ใน [test.mjs](../../scripts/test.mjs)
- เมนูหลักมี 7 รายการแล้ว `.rail` ใช้ `overflow-y: auto` และ `.phone-nav` ใช้ `overflow-x: auto` พร้อมซ่อน scrollbar
  เพื่อไม่ให้ตัดรายการบนจอคอมที่เตี้ยหรือมือถือแคบ
- เมื่อเพิ่ม `--var` ที่ใช้ใน SVG อย่าง `--fd-fill` หรือ `--fd-stroke` ต้องนิยามค่าเริ่มต้นใน CSS ด้วย (แม้มี fallback ใน `var()`)
  เพราะ [test.mjs](../../scripts/test.mjs) เช็กว่าทุก `var(--...)` มีการประกาศค่าไว้
- ใน [whole-words.js](../../src/content/whole-words.js) คำที่ขึ้นต้นเหมือนกันให้เรียงคำยาวไว้ก่อนเสมอ
