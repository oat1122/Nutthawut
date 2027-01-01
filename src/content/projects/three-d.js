export default {
  id: 'three-d',
  name: '3D Product Viewer',
  logo: 'threedotjs',
  status: 'prototype',
  statusLabel: { th: 'ต้นแบบ', en: 'Prototype' },
  tag: {
    th: 'เว็บแสดงสินค้าต้นแบบ 3D หมุนดูและถอดแยกชิ้นส่วนได้',
    en: 'Interactive 3D product prototype viewer with exploded views',
  },
  question: {
    th: 'ของยังไม่ผลิต จะให้ลูกค้าเห็นข้างในได้ยังไง',
    en: "It isn't made yet. How can a customer see inside?",
  },
  answer: { th: 'หมุนดูและถอดชิ้นส่วนได้บนเว็บ', en: 'They can turn it and take it apart on the web.' },
  problem: {
    th: 'สินค้าที่ยังไม่ผลิตจริงอธิบายโครงสร้างภายในและแสงไฟด้วยภาพนิ่งได้ยาก งานนี้ช่วยให้ลูกค้าหมุนดูและถอดชิ้นส่วนก่อนตัดสินใจผลิต',
    en: 'Unmanufactured products are hard to showcase with flat photos, especially internal parts and lighting. This viewer lets clients inspect them interactively before committing to production.',
  },
  built: {
    th: 'พัฒนา viewer กลางที่ตรวจจับไฟล์โมเดลใหม่จากชื่อไฟล์ พร้อมแถบเลื่อนแยกชิ้นส่วนและป้ายกำกับ ต่อยอดเป็นเว็บนำเสนอสินค้าแบบเลื่อนทีละฉากและวิดีโอเปิดตัวที่ render จากโค้ด',
    en: 'Built a reusable viewer discovering models by filename with an exploded-view slider and callout labels, extended into a 12-scene scroll presentation and code-rendered launch clip.',
  },
  audience: { th: 'ใช้นำเสนอสินค้าต้นแบบให้ลูกค้าดู', en: 'For presenting product prototypes to customers' },
  features: [
    { th: 'แถบเลื่อนถอดชิ้นส่วน พร้อมเส้นชี้และชื่อแต่ละชิ้น', en: 'Take-apart slider with a label for each part' },
    { th: 'เว็บนำเสนอ 12 ฉาก เลื่อนดูและเปลี่ยนโหมดไฟได้', en: '12-scene presentation with switchable light modes' },
    { th: 'มีภาพนิ่งแทนเมื่อเครื่องเปิด WebGL ไม่ได้', en: 'Still images take over when WebGL is not available' },
  ],
  stack: [
    'Three.js',
    'TypeScript',
    'React',
    'Motion',
    'Vite',
    'Blender',
    'WebGL',
    'FFmpeg',
    'GitHub Actions',
  ],
  tools: ['react', 'docker'],
  flow: [],
  facts: [{ value: '12', text: { th: 'ฉากในเว็บนำเสนอ', en: 'scenes in the presentation' } }],
  screens: [
    {
      id: 'three-d-1',
      title: { th: 'ชิ้นงานที่ถอดแยกทุกส่วน', en: 'A piece taken fully apart' },
      points: [
        {
          area: [37.7, 8.4, 34.6, 82.1],
          text: {
            th: 'แยกให้เห็นข้างในครบ|ทั้งที่ยังไม่ได้ผลิต',
            en: 'Every inside part is on show, before anything is made',
          },
        },
        {
          area: [1.7, 87.4, 38.3, 9.6],
          text: {
            th: 'เลื่อนแถบเพื่อแยกชิ้น|กดปุ่มเพื่อประกอบกลับ',
            en: 'Slide to take it apart, press to put it back together',
          },
        },
        {
          area: [73, 37.9, 21, 49],
          text: { th: 'ทุกชิ้นมีชื่อ พร้อมคำอธิบายสั้น ๆ', en: 'Every part has its name and a short note' },
        },
        {
          area: [0.9, 1.5, 24.6, 8.5],
          text: { th: 'เปลี่ยนไปดูชิ้นงานอื่นได้จากช่องนี้', en: 'Switch to another piece from this box' },
        },
      ],
    },
    {
      id: 'three-d-2',
      title: { th: 'โคมไฟตัวเดิม ตอนประกอบเสร็จ', en: 'The same lamp, put back together' },
      points: [
        {
          area: [28.6, 7.4, 43, 43],
          text: {
            th: 'หมุนดูได้รอบชิ้น|เห็นทั้งสี ผิววัสดุ และแสงไฟ',
            en: 'Turn it around to see colour, material and light',
          },
        },
        {
          area: [1.7, 86.8, 38.6, 10.8],
          text: { th: 'กดปุ่มเดียว|ชิ้นส่วนแยกออกจากกันให้ดู', en: 'One button takes the parts apart' },
        },
      ],
    },
  ],
};
