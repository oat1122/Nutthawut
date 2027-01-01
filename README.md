# เว็บผลงานของ Nutthawut Phosrithong

เว็บสองภาษา (ไทย อังกฤษ) สร้างไฟล์แยก URL ชัดเจน 55 หน้า (ไทย 27 หน้า อังกฤษ 27 หน้าใต้ `/en/` และหน้า 404) เขียนด้วย HTML, CSS และ JavaScript
ไม่ได้ใช้ framework และไม่ต้องลง package เพิ่ม ใช้ [Node.js](https://nodejs.org) 22 ขึ้นไปอย่างเดียว

## เปิดดูในเครื่อง

```
npm run dev
```

แล้วเปิด <http://localhost:4321/Nutthawut/> แก้ไฟล์แล้วบันทึก หน้าเว็บจะเปลี่ยนให้เอง

| คำสั่ง | ทำอะไร |
| --- | --- |
| `npm run dev` | เปิดเว็บในเครื่อง และสร้างใหม่ทุกครั้งที่บันทึกไฟล์ |
| `npm run build` | สร้างเว็บทั้งหมดไว้ใน `dist/` |
| `npm test` | สร้างเว็บ แล้วตรวจลิงก์ รูป คำแปล และภาพหน้าจอทุกหน้า |
| `npm run lighthouse` | สร้างเว็บ แล้วตรวจ Lighthouse ทั้งมือถือและคอม (ใช้ `lighthouse` ใน `devDependencies`) |
| `npm run lighthouse:mobile` | ตรวจ Lighthouse เฉพาะมือถือ |
| `npm run lighthouse:desktop` | ตรวจ Lighthouse เฉพาะคอม |

## อะไรอยู่ที่ไหน

```
src/
  blog/         บทความ Blog แยกโฟลเดอร์ละเรื่อง (ไม่ใช้ .md): meta.js, th.html, en.html, style.css, script.js
  content/      ข้อความทั้งหมดของเว็บ ไทยคู่กับอังกฤษ
    pages/        ข้อความของหน้าแต่ละแบบ
    projects/     โปรเจกต์ละไฟล์: ชื่อ ปัญหาที่แก้ ฟีเจอร์ เครื่องมือ จุดที่ชี้ในภาพ
    blood/        หน้า Blood: รายชื่อไฟล์โค้ด โน้ต และสำเนาโค้ดภาษา Blood ใน code/
    folders/      โปรเจกต์ละไฟล์: โครงสร้างโฟลเดอร์และเหตุผลที่วางแบบนั้น
  ui/           HTML
    layout/       ส่วนที่เหมือนกันทุกหน้า: แถบบน เมนู แท็บ แถบล่าง ช่องค้นหา
    components/   ชิ้นส่วนที่ใช้หลายหน้า: ปุ่ม ไอคอน โลโก้ เวทีภาพหน้าจอ
    pages/        หน้าแต่ละแบบ (project.js ใช้กับโปรเจกต์ทั้ง 20 หน้า)
  css/          หน้าตา แบ่งโฟลเดอร์แบบเดียวกับ ui/
    base/         สี ขนาด ตัวอักษร
    drawings/     การเคลื่อนไหวของภาพวาดในหน้าแรกและหน้า Blood
  js/           สิ่งที่ขยับหรือกดได้ในเบราว์เซอร์
    core/         ของกลาง: ภาษา การจำค่าที่เลือก การคัดลอก ตัวช่วยเขียน HTML
    shell/        ส่วนที่มีทุกหน้า: โหมดมืด เมนู แท็บ ค้นหา ดูเต็มภาพ
    stage/        เวทีภาพหน้าจอ: กล้อง ตัวชี้ และตัวเล่นฉาก
    pages/        เฉพาะของแต่ละหน้า
  screens/      หน้าจอ 60 ภาพที่วาดใหม่จากโค้ดจริง ภาพละ 3 ไฟล์: .html .css .scene.js
  images/       โลโก้และภาพวาดที่ฝังในหน้าเว็บ
public/         ไฟล์ที่ส่งขึ้นเว็บตามเดิม: CV, ฟอนต์ (.woff2) และภาพนิ่งของหน้าจอ (`screens/` และ `screens-sm/`)
scripts/        build, dev, test และ lighthouse
dist/           ผลลัพธ์ สร้างใหม่ได้เสมอ ไม่ต้องแก้ และไม่อยู่ใน git
```

## แก้อะไร เปิดไฟล์ไหน

| อยากแก้ | เปิด |
| --- | --- |
| ชื่อ ตำแหน่ง อีเมล ประวัติงาน | `src/content/profile.js` |
| ข้อความหางานที่ขึ้นทุกหน้า | `lookingFor` ใน `src/content/profile.js` |
| ข้อความของหน้าไหน | `src/content/pages/<หน้า>.js` |
| การจัดวางของหน้าไหน | `src/ui/pages/<หน้า>.js` และ `src/css/pages/` |
| เนื้อหาของโปรเจกต์ | `src/content/projects/<ชื่อ>.js` |
| โครงสร้างโฟลเดอร์ของโปรเจกต์ | `src/content/folders/<ชื่อ>.js` |
| สี ขนาด ตัวอักษร | `src/css/base/tokens.css` |
| ข้อความและตัวเลขของหน้า Blood | `src/content/pages/blood.js` |
| ข้อความ บริการ บรีฟ และ FAQ หน้า Freelance | `src/content/pages/freelance.js` |
| การจัดวาง สไตล์ และการทำงานหน้า Freelance | `src/ui/pages/freelance.js`, `src/css/pages/freelance.css`, `src/js/pages/freelance.js` |
| ภาพโต๊ะทำงาน SVG หน้า Freelance | `src/images/drawings/freelance-desk.svg`, `src/css/drawings/freelance.css` |
| Schema.org JSON-LD, `llms.txt`, `robots.txt`, `hreflang` | `src/ui/layout/structured-data.js`, `src/ui/layout/llms.js`, `src/ui/layout/document.js`, `scripts/build.mjs` |
| ภาพแชร์โซเชียล Open Graph | `public/images/og-cover.png`, `public/images/og-freelance.png` |
| โค้ดและโน้ต Knowless ของหน้า Blood | `src/content/blood/` |
| หมวดหมู่ บทความ และแม่แบบ Blog | `src/blog/` (`categories.js`, `_template/`, `<slug>/`) |
| หน้ารวมและตัวอ่าน Blog | `src/ui/pages/blog.js`, `src/css/pages/blog.css`, `src/js/pages/blog.js` |
| ภาพหัวใจของหน้า Blood | `src/images/drawings/blood-heart.svg` และ `src/js/pages/blood/heart.js` |
| สีของหน้า Blood | `src/css/base/skin-blood.css` |
| CV | วางไฟล์ใหม่ทับ `public/cv/resumeV3-th.pdf` (ไทย) และ `resumeV3.pdf` (อังกฤษ) |

## รูปแบบโค้ด

ไฟล์ JS และ CSS จัดตาม [Prettier](https://prettier.io) ค่าอยู่ใน `.prettierrc.json` ส่วน HTML และ SVG เขียนบรรทัดละแท็ก

HTML ในไฟล์ JS เขียนใน ``html`…` `` จะขึ้นบรรทัดใหม่ตรงไหนก็ได้ ถ้าบรรทัดใหม่อยู่ติดแท็กหรือ `${ค่า}` จะไม่มีช่องว่างบนหน้าเว็บ
ถ้าอยู่กลางประโยคจะเป็นช่องว่างหนึ่งช่อง ใน `<pre>` ขึ้นบรรทัดตามที่เขียน

## ข้อความไทย

ในข้อความ เครื่องหมาย `|` คือจุดที่ให้ขึ้นบรรทัดใหม่ได้ ถ้าคำไทยคำไหนถูกตัดกลางคำ ให้เพิ่มใน
`src/content/whole-words.js`

## เพิ่มโปรเจกต์ใหม่

1. สร้าง `src/content/projects/<ชื่อ>.js` และ `src/content/folders/<ชื่อ>.js` โดยดูไฟล์ของโปรเจกต์อื่นเป็นแบบ
2. เพิ่ม `<ชื่อ>` ใน `src/content/projects/index.js`
3. วาดหน้าจออย่างน้อย 2 ภาพใน `src/screens/<ชื่อ>/` ขนาด 1280 × 800 เปิดไฟล์ `.html` ดูเดี่ยวๆ ได้เลย
4. ถ่ายภาพนิ่งของแต่ละหน้าจอเป็น `public/images/screens/<ชื่อ>-1.webp` ขนาด 1600 × 1000
5. เขียนฉากใน `<ชื่อ>-1.scene.js` ให้จำนวนเท่ากับ `points` ในไฟล์โปรเจกต์ คำสั่งที่ใช้ได้อยู่ใน
   `src/js/stage/scene-tools.js`
6. รัน `npm test` ถ้าขาดอะไร ข้อความจะบอกชื่อไฟล์

## เพิ่มบทความ Blog ใหม่

1. คัดลอกโฟลเดอร์ `src/blog/_template/` เป็น `src/blog/<ชื่อ-slug>/`
2. แก้ `meta.js` (ตั้ง `draft: false` เมื่อพร้อมเผยแพร่), เขียนเนื้อหาใน `th.html` กับ `en.html` และเพิ่มสไตล์/การทำงานเฉพาะบทความใน `style.css` กับ `script.js` (ไม่ใส่ `<h1>` และไม่ใช้ `data-action` ในบทความ; บล็อก Demo โต้ตอบให้ใส่ `data-md-ignore data-md-summary="..."` เพื่อให้ระบบสร้างไฟล์ `.md` ให้ AI อ่านได้อย่างสะอาด)
3. รัน `npm test` เพื่อสร้างหน้า `/blog/<ชื่อ-slug>/`, `/en/blog/<ชื่อ-slug>/` และไฟล์ Markdown คู่กัน (`/blog/<ชื่อ-slug>.md`, `/en/blog/<ชื่อ-slug>.md`) พร้อมตรวจลิงก์และตัวแปร CSS

## ข้อมูลในภาพหน้าจอ

ชื่อคน ลูกค้า ตัวเลข และเบอร์โทรในทุกภาพเป็นข้อมูลสมมติ repo นี้เป็นสาธารณะ อย่าใส่ข้อมูลจริงของลูกค้า
พนักงาน หรือ server ลงในไฟล์ใดๆ

## ขึ้นเว็บ

ครั้งแรกให้ทำตามลำดับนี้ ถ้ารวมโค้ดก่อนตั้งค่า เว็บจะเปิดไม่ได้จนกว่าจะตั้ง

1. ใน repo ไปที่ Settings → Pages → Source แล้วเลือก **GitHub Actions**
2. รวมโค้ดเข้า `main`

หลังจากนั้น `.github/workflows/pages.yml` จะตรวจทุก pull request และทุกครั้งที่โค้ดเข้า `main` จะสร้างเว็บ ตรวจ
แล้วขึ้น GitHub Pages ให้เอง ถ้าตรวจไม่ผ่าน เว็บเดิมจะยังอยู่
