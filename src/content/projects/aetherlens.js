export default {
  id: 'aetherlens',
  name: 'AetherLens',
  logo: 'dotnet',
  status: 'prototype',
  statusLabel: { th: 'ต้นแบบ', en: 'Prototype' },
  tag: {
    th: 'แอป Windows ลากกรอบแปลภาษาไทยทับจุดเดิมบนหน้าจอด้วย AI ในเครื่อง',
    en: 'Windows screen-region OCR translator running local AI models via Ollama',
  },
  question: {
    th: 'ข้อความในเกมคัดลอกไม่ได้ จะแปลยังไง',
    en: "The text in a game can't be copied. How do I translate it?",
  },
  answer: { th: 'ลากกรอบทับ คำแปลไทยขึ้นตรงนั้นเลย', en: 'Drag a box over it and the Thai appears right there.' },
  problem: {
    th: 'เกมหรือโปรแกรมภาษาต่างประเทศหลายตัวคัดลอกข้อความไม่ได้ ต้องสลับหน้าต่างไปแปลเอง AetherLens จึงอ่านข้อความจากพื้นที่บนหน้าจอแล้วแสดงคำแปลทับจุดเดิม',
    en: 'Many games and desktop apps prevent copying text, forcing constant window switching. AetherLens captures a screen region, runs OCR and overlays the translation in place.',
  },
  built: {
    th: 'พัฒนาเป็นโปรแกรม Windows tray กดคีย์ลัดแล้วลากกรอบ จับภาพ อ่านข้อความด้วย Windows OCR และส่งให้โมเดลผ่าน Ollama ในเครื่อง คำแปลสตรีมลงหน้าต่างโปร่งใสตรงจุดเดิม โดยคุณภาพยังขึ้นกับขนาดโมเดลที่ใช้',
    en: 'Windows tray app triggered by hotkey: drag a box to capture, extract text with Windows OCR, and stream Thai translations from a local Ollama model onto a transparent overlay. Quality depends on the local model size.',
  },
  audience: {
    th: 'คนที่ใช้โปรแกรมหรือเล่นเกมภาษาต่างประเทศบน Windows',
    en: 'People using foreign-language apps or games on Windows',
  },
  features: [
    { th: 'คีย์ลัดลากกรอบแปลได้จากทุกหน้าต่าง', en: 'A shortcut starts a translation from any window' },
    { th: 'โหมดโฟกัสที่คลิกทะลุหน้าต่างคำแปลได้', en: 'Focus mode lets clicks pass through the overlay' },
    {
      th: 'ปรับขนาดตัวอักษร ความโปร่งใส และดู 6 คำแปลล่าสุด',
      en: 'Adjustable text size and opacity, plus the last 6 translations',
    },
  ],
  stack: ['C#', '.NET 8', 'WPF', 'Windows OCR', 'Ollama', 'Qwen2.5', 'Win32 API'],
  tools: ['claude'],
  flow: [
    { label: 'WPF', text: { th: 'ลากกรอบบริเวณที่จะแปล', en: 'Drag a box over the text' } },
    { label: 'Windows OCR', text: { th: 'อ่านข้อความจากภาพที่จับได้', en: 'Read text from the capture' } },
    { label: 'Ollama', text: { th: 'แปลเป็นไทยด้วยโมเดลในเครื่อง', en: 'Translate to Thai with a local model' } },
    { label: 'Overlay', text: { th: 'แสดงคำแปลทับจุดเดิมทีละคำ', en: 'Stream the text over the same spot' } },
  ],
  facts: [],
  screens: [
    {
      id: 'aetherlens-1',
      title: { th: 'คำแปลไทยทับข้อความในเกม', en: 'Thai over the text in a game' },
      points: [
        {
          area: [8.44, 63.63, 83.44, 22.06],
          text: {
            th: 'ไม่ต้องคัดลอก ลากกรอบแล้วคำแปลขึ้นทับตรงนั้น',
            en: 'No copying: drag a box and the translation appears right there',
          },
        },
        {
          area: [29.47, 55.81, 16.78, 6.06],
          text: {
            th: 'ปรับขนาดตัวอักษร|และความทึบของพื้นหลังได้',
            en: 'Change the text size and how solid the background is',
          },
        },
        {
          area: [55.65, 55.81, 7.71, 6.06],
          text: {
            th: 'กดโฟกัสแล้วเหลือแค่คำแปล|เล่นเกมต่อได้เลย',
            en: 'Press Focus to keep only the translation and play on',
          },
        },
        {
          area: [67.9, 87, 19.37, 12.44],
          text: {
            th: 'แอปรออยู่มุมจอ|อยากแปลเมื่อไรก็กดปุ่มลัด',
            en: 'The app waits in the corner until you press the shortcut',
          },
        },
      ],
    },
    {
      id: 'aetherlens-2',
      title: { th: 'หน้าตั้งค่า พร้อมคำแปลที่ผ่านมา', en: 'Settings, with the latest translations' },
      points: [
        {
          area: [41.2, 50.2, 37.5, 24.4],
          text: {
            th: 'คำแปลก่อนหน้ายังอยู่|เลื่อนกลับมาอ่านได้',
            en: 'Earlier translations stay, ready to read again',
          },
        },
        {
          area: [68.7, 16.4, 28.6, 26.4],
          text: {
            th: 'แปลด้วย AI ในเครื่องตัวเอง|ข้อความไม่ออกไปไหน',
            en: 'The AI runs on this PC, so the text stays here',
          },
        },
      ],
    },
  ],
};
