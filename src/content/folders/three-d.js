export default {
  root: '3d',
  summary: { th: 'แยกตัวดูโมเดล ชิ้นงาน และงานลูกค้าออกจากกัน', en: 'Viewer, models and customer work kept apart' },
  reasons: [
    {
      title: { th: 'ชิ้นงานห้ามรู้จักตัวดูโมเดล', en: 'A model may not know about the viewer' },
      why: {
        th: 'ชิ้นงานเรียกได้แค่ three กับไฟล์ในโฟลเดอร์ตัวเอง จึงหยิบชิ้นเดียวกันไปใช้ทั้งในตัวดูและในเว็บนำเสนอได้',
        en: 'A model may use only three and its own folder, so the same model works in the viewer and in a presentation',
      },
      price: {
        th: 'ของที่ชิ้นงานใช้เหมือนกัน ต้องเขียนซ้ำในแต่ละโฟลเดอร์',
        en: 'Things that models have in common are written again in each folder',
      },
    },
    {
      title: { th: 'หาชิ้นงานใหม่เองจากชื่อไฟล์', en: 'Find new models by file name' },
      why: {
        th: 'วางไฟล์ให้ถูกชื่อก็ขึ้นในช่องเลือกทันที ไม่มีรายชื่อกลางให้ลืมเพิ่ม หรือให้หลายคนแก้ชนกัน',
        en: 'Put a correctly named file in and it shows in the picker. There is no list to forget or to clash over',
      },
      price: {
        th: 'ตั้งชื่อผิดนิดเดียวชิ้นงานจะไม่ขึ้น และไม่มีข้อความเตือน',
        en: 'One wrong letter and the model is missing, with no message',
      },
    },
    {
      title: { th: 'แยกเว็บนำเสนอเป็นแพ็กเกจของลูกค้าแต่ละราย', en: 'One package per customer presentation' },
      why: {
        th: 'แต่ละรายมี React และข้อความของตัวเอง build แยกกัน งานที่ยังทำไม่เสร็จจึงไม่ทำให้งานของรายอื่นขึ้นเว็บไม่ได้',
        en: 'Each has its own React app and copy and builds alone, so unfinished work never blocks another customer',
      },
      price: {
        th: 'ไลบรารีของแต่ละแพ็กเกจต้องคอยอัปเดตแยกกัน',
        en: 'Each package has its own libraries to keep up to date',
      },
    },
  ],
  tree: [
    {
      name: 'src/',
      note: { th: 'เว็บตัวดูโมเดล ใช้ได้กับทุกชิ้นงาน', en: 'The model viewer, used for every piece' },
      logo: 'vite',
      why: {
        th: 'แสง พื้นหลัง และการถอดชิ้นส่วนอยู่ที่นี่ที่เดียว ชิ้นงานใหม่จึงมีแค่รูปทรงกับวัสดุ',
        en: 'Light, background and taking apart all live here, so a new model is only shape and material',
      },
      worksWith: ['works', 'client-project'],
      children: [
        {
          name: 'viewer/',
          note: { th: 'ชิ้นส่วนของตัวดู แยกไฟล์ละหน้าที่', en: 'Parts of the viewer, one job per file' },
          logo: 'threedotjs',
          why: {
            th: 'เว็บนำเสนอของลูกค้าหยิบไปใช้บางไฟล์ได้ ถ้ารวมเป็นก้อนเดียวจะต้องลากช่องเลือกและปุ่มไปด้วย',
            en: 'Customer presentations borrow single files. As one lump, the picker and buttons would come along too',
          },
          worksWith: ['client-project/src/stage'],
          children: [
            {
              name: 'work-catalog.ts',
              note: { th: 'หาโมเดลใหม่เองจากชื่อไฟล์', en: 'Finds new models by file name' },
              logo: 'vite',
              why: {
                th: 'รับทั้งโมเดลที่เขียนด้วยโค้ดและไฟล์จาก Blender ผ่านช่องทางเดียว ตัวดูจึงไม่ต้องรู้ว่าทำมาจากอะไร',
                en: 'It takes models written in code and files from Blender the same way, so the viewer need not know which',
              },
              worksWith: ['works/sample-knot', 'blender/export_glb.py'],
            },
            {
              name: 'create-stage.ts',
              note: { th: 'จัดฉาก กล้อง และสลับชิ้นงาน', en: 'Sets the scene and camera, swaps models' },
              logo: 'threedotjs',
              why: {
                th: 'กล้องปรับระยะตามขนาดโมเดลเอง ชิ้นงานจึงใช้ขนาดจริงได้ ไม่ต้องย่อให้พอดีจอ',
                en: 'The camera adjusts to the model size, so pieces keep their true size instead of being scaled to fit',
              },
              worksWith: ['src/viewer/work-catalog.ts'],
            },
            {
              name: 'dark-stage.ts',
              note: { th: 'ฉากพื้นเข้มสำหรับชิ้นงานที่มีแสงในตัว', en: 'Dark stage for pieces that glow' },
              logo: 'threedotjs',
              worksWith: ['client-project/src/stage'],
            },
            {
              name: 'render-pipeline.ts',
              note: { th: 'ขั้นตอนวาดภาพและแสงฟุ้ง', en: 'Draws the picture and the soft glow' },
              logo: 'threedotjs',
            },
            {
              name: 'exploded-parts.ts',
              note: { th: 'ขยับชิ้นส่วนแยกออกจากกันและประกอบกลับ', en: 'Moves the parts away and back again' },
              logo: 'threedotjs',
              why: {
                th: 'เส้นทางของแต่ละชิ้นเขียนไว้ในโมเดล ไฟล์นี้แค่เล่นตาม จึงใช้กับสินค้าอื่นได้โดยไม่ต้องแก้',
                en: 'Each part carries its own path in the model and this file only plays it, so other products need no change',
              },
              worksWith: ['src/viewer/part-labels.ts', 'client-project/src/stage'],
            },
            {
              name: 'part-labels.ts',
              note: { th: 'ป้ายชื่อและเส้นชี้ไปที่ชิ้นส่วน', en: 'Part names and pointer lines' },
              logo: 'typescript',
              worksWith: ['src/viewer/exploded-parts.ts'],
            },
          ],
        },
        {
          name: 'main.ts',
          note: { th: 'ต่อปุ่ม แถบเลื่อน และช่องเลือกเข้ากับฉาก', en: 'Connects the button, slider and picker' },
          logo: 'typescript',
          worksWith: ['src/viewer'],
        },
      ],
    },
    {
      name: 'works/',
      note: { th: 'ชิ้นงานทั่วไป โฟลเดอร์ละชิ้น', en: 'General pieces, one folder each' },
      logo: 'threedotjs',
      why: {
        th: 'ESLint ห้ามชิ้นงานเรียกไฟล์นอกโฟลเดอร์ตัวเอง ลบหรือย้ายชิ้นหนึ่งออกจึงไม่ทำให้ชิ้นอื่นพัง',
        en: 'ESLint stops a piece from using files outside its folder, so removing one never breaks another',
      },
      worksWith: ['src/viewer/work-catalog.ts', 'eslint.config.js'],
      children: [
        {
          name: 'sample-knot/',
          note: { th: 'ตัวอย่างโมเดลที่เขียนด้วยโค้ดล้วน', en: 'Sample model written only in code' },
          logo: 'threedotjs',
          why: {
            th: 'มีไว้เป็นต้นแบบให้ลอก เห็นวิธีตั้งชื่อไฟล์และสิ่งที่ต้องส่งออกครบในไฟล์สั้น ๆ ไฟล์เดียว',
            en: 'A pattern to copy: one short file shows the naming and what a model must provide',
          },
          worksWith: ['src/viewer/work-catalog.ts'],
        },
      ],
    },
    {
      name: 'client-project/',
      note: { th: 'งานของลูกค้าหนึ่งราย (เปลี่ยนชื่อโฟลเดอร์ไว้)', en: 'Work for one customer (folder renamed here)' },
      logo: 'react',
      why: {
        th: 'รวมโมเดลและเว็บนำเสนอของรายเดียวไว้ด้วยกัน เรียกใช้ตัวดูโมเดลได้ แต่ห้ามตัวดูเรียกกลับ',
        en: "One customer's model and presentation stay together. It may use the viewer, never the other way round",
      },
      worksWith: ['src/viewer', 'deploy'],
      children: [
        {
          name: '01/',
          note: { th: 'โมเดลของงานชิ้นแรก แยกตามเลขงาน', en: 'Model for the first job, filed by number' },
          logo: 'threedotjs',
          why: {
            th: 'ขนาดทุกชิ้นอยู่ในไฟล์เดียวเป็นมิลลิเมตร ลูกค้าขอปรับขนาดจึงแก้ตัวเลขที่เดียว',
            en: 'All sizes sit in one file in millimetres, so a size change from the customer is one edit',
          },
          worksWith: ['client-project/src/stage'],
        },
        {
          name: 'src/',
          note: { th: 'เว็บนำเสนอ 12 ฉาก เล่าไปตามการเลื่อน', en: 'A 12-scene presentation told by scrolling' },
          logo: 'react',
          children: [
            {
              name: 'show/',
              note: { th: 'ลำดับฉากและระบบเลื่อน', en: 'Scene order and scrolling' },
              logo: 'typescript',
              why: {
                th: 'ตำแหน่งการเลื่อนเป็นตัวกำหนดทุกอย่าง ข้อความ กล้อง และแสงจึงขยับพร้อมกัน เลื่อนย้อนกลับก็ยังตรง',
                en: 'Scroll position decides everything, so text, camera and light move together, even backwards',
              },
              worksWith: ['client-project/src/scenes', 'client-project/src/stage'],
            },
            {
              name: 'scenes/',
              note: { th: 'ข้อความและปุ่มของแต่ละฉาก', en: 'Text and buttons for each scene' },
              logo: 'react',
              why: {
                th: 'แยกฉากละไฟล์ แก้ข้อความหรือปุ่มของฉากหนึ่งได้ โดยไม่ต้องแตะฉากอื่นหรือโค้ดเวที 3D',
                en: 'One file per scene, so its text or buttons change without touching other scenes or the 3D stage',
              },
              worksWith: ['client-project/src/show', 'client-project/src/content'],
            },
            {
              name: 'stage/',
              note: { th: 'เวที 3D เวทีเดียวที่อยู่หลังทุกฉาก', en: 'One 3D stage behind every scene' },
              logo: 'threedotjs',
              why: {
                th: 'สร้างครั้งเดียวแล้วเปลี่ยนท่าตามฉาก ถ้าสร้างใหม่ทุกฉากภาพจะกระตุก และเครื่องที่ไม่รองรับ 3D จะเห็นภาพนิ่งแทน',
                en: 'Built once and posed per scene, since rebuilding would stutter. Devices without 3D get a still picture',
              },
              worksWith: ['src/viewer/dark-stage.ts', 'src/viewer/exploded-parts.ts', 'client-project/01'],
            },
            {
              name: 'content/',
              note: { th: 'ข้อความทั้งหมดของเว็บนำเสนอ', en: 'All the wording of the presentation' },
              logo: 'typescript',
              worksWith: ['client-project/src/scenes'],
            },
          ],
        },
      ],
    },
    {
      name: 'blender/',
      note: { th: 'สคริปต์ที่รันในโปรแกรม Blender', en: 'Script that runs inside Blender' },
      logo: 'python',
      why: {
        th: 'ให้สคริปต์ส่งออกแทนการกดเมนูเอง ทุกโมเดลจึงใช้ค่าเดียวกันและไฟล์ไปอยู่ถูกโฟลเดอร์',
        en: 'A script exports instead of clicking menus, so every model gets the same settings and lands in the right folder',
      },
      worksWith: ['src/viewer/work-catalog.ts', 'works'],
      children: [
        {
          name: 'export_glb.py',
          note: {
            th: 'แปลงไฟล์ Blender เป็นไฟล์ที่เว็บเปิดได้',
            en: 'Turns a Blender file into one the web can open',
          },
          logo: 'python',
        },
      ],
    },
    {
      name: 'deploy/',
      note: { th: 'เตรียมเว็บนำเสนอขึ้นออนไลน์', en: 'Gets presentations ready to go online' },
      why: {
        th: 'รู้จักแค่แพ็กเกจที่บอกว่าจะเปิดเป็นลิงก์อะไร เพิ่มลูกค้ารายใหม่จึงไม่ต้องแก้สคริปต์',
        en: 'It only looks for packages that name their link, so a new customer needs no script change',
      },
      worksWith: ['client-project', '.github/workflows/deploy.yml'],
      children: [
        {
          name: 'build-presentations.mjs',
          note: {
            th: 'build ทุกงานนำเสนอ แยกลิงก์ละโฟลเดอร์',
            en: 'Builds each presentation into its own folder',
          },
          why: {
            th: 'งานไหน build ไม่ผ่านจะข้ามไปและแจ้งไว้ งานที่เหลือยังขึ้นได้ตามปกติ',
            en: 'One that fails is skipped and reported, and the rest still go online',
          },
          worksWith: ['client-project'],
        },
      ],
    },
    {
      name: '.claude/',
      note: { th: 'กฎและบทเรียนสำหรับ AI ที่ช่วยเขียน', en: 'Rules and lessons for the AI helper' },
      logo: 'claude',
      why: {
        th: 'แยกกฎตามเรื่อง AI จึงอ่านเฉพาะที่ต้องใช้ และมีตัวตรวจที่ไม่ยอมให้จบงานทั้งที่โค้ดยังผิด',
        en: 'Rules are divided by topic so the AI reads only what it needs, and a check stops it from finishing with broken code',
      },
      worksWith: ['eslint.config.js', 'CLAUDE.md'],
      children: [
        {
          name: 'rules/',
          note: { th: 'โครงสร้างโปรเจกต์และขั้นตอนนำขึ้นเว็บ', en: 'Project structure and publishing steps' },
          logo: 'markdown',
          worksWith: ['deploy'],
        },
        {
          name: 'knowledge/',
          note: { th: 'ปัญหา 3 เรื่องที่เคยแก้แล้ว พร้อมสาเหตุ', en: 'Three solved problems and their causes' },
          logo: 'markdown',
          why: {
            th: 'เป็นปัญหาที่หาสาเหตุยาก เช่น ภาพ 3D หายหรือมีจุดดำ จดไว้เพื่อไม่ต้องไล่หาใหม่',
            en: 'Hard ones to trace, such as a vanishing 3D picture or dark specks, written down so nobody hunts twice',
          },
          worksWith: ['src/viewer/render-pipeline.ts'],
        },
        {
          name: 'hooks/verify.sh',
          note: { th: 'ตรวจชนิดข้อมูลและกฎโค้ดก่อน AI จบงาน', en: 'Type and lint check before the AI may finish' },
          worksWith: ['eslint.config.js'],
        },
      ],
    },
    {
      name: '.github/workflows/deploy.yml',
      note: { th: 'สั่ง build และอัปขึ้นเว็บเมื่อ push โค้ด', en: 'Builds and publishes when code is pushed' },
      logo: 'githubactions',
      why: {
        th: 'เครื่องกลางเป็นคนทำทุกครั้ง ผลที่ขึ้นเว็บจึงไม่ขึ้นกับว่าเครื่องของใครลงอะไรไว้',
        en: "A shared machine does it every time, so the result never depends on what is on someone's PC",
      },
      worksWith: ['deploy'],
    },
    {
      name: 'eslint.config.js',
      note: { th: 'กฎโค้ด รวมถึงกฎห้ามเรียกข้ามโฟลเดอร์', en: 'Code rules, including the folder borders' },
      why: {
        th: 'ทำให้เส้นแบ่งโฟลเดอร์เป็นกฎที่เครื่องตรวจได้ ไม่ใช่แค่ข้อตกลงที่ลืมกันได้',
        en: 'It turns the folder borders into something a machine checks, not a promise people forget',
      },
      worksWith: ['works'],
    },
    {
      name: 'CLAUDE.md',
      note: { th: 'จุดเริ่มอ่าน บอกคำสั่งและชี้ไปหากฎแต่ละเรื่อง', en: 'Where to start: commands and links to rules' },
      logo: 'markdown',
      worksWith: ['.claude/rules'],
    },
  ],
};
