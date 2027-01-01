// The words of the Contact page.
export const contactWords = {
  to: { th: 'ถึง', en: 'To' },
  about: { th: 'เรื่อง', en: 'About' },
  openMailApp: { th: 'เปิดแอปอีเมล', en: 'Open email app' },
  copyMessage: { th: 'คัดลอกข้อความ', en: 'Copy message' },
  nothingIsSent: {
    th: 'ยังไม่มีการส่งจนกว่าคุณจะกดส่งในแอปอีเมล',
    en: 'Nothing is sent until you click send in your email app.',
  },
  seoTitle: {
    th: 'ติดต่อณัฐวุฒิ โพธิ์ศรีทอง — จ้างงานฟรีแลนซ์หรือสมัครงานประจำ Full-Stack',
    en: 'Contact Nutthawut Phosrithong — Full-Time & Freelance Inquiries',
  },
  description: {
    th: 'ติดต่อณัฐวุฒิ โพธิ์ศรีทอง เพื่อคุยงานประจำ Full-Stack Developer หรือส่งบรีฟจ้างงานฟรีแลนซ์ทำเว็บ ระบบ ERP CRM AI และ SEO ทางอีเมล LinkedIn หรือ GitHub',
    en: 'Contact Nutthawut Phosrithong for full-time full-stack roles or freelance web, ERP, CRM, AI and SEO project briefs via email, LinkedIn or GitHub.',
  },
  title: { th: 'ติดต่อพูดคุย', en: 'Get in touch' },
  note: {
    th: 'เลือกหัวข้อและแก้ข้อความได้|แล้วเปิดในแอปอีเมลหรือคัดลอกส่งเอง',
    en: 'Pick a topic and edit the message, then open it in your email app or copy it.',
  },
  cv: { th: 'เปิดไฟล์ PDF', en: 'Opens PDF' },
  linkedin: { th: 'ประวัติการทำงาน', en: 'Experience' },
  github: { th: 'oat1122', en: 'oat1122' },
  pickTopic: { th: 'เลือกหัวข้อ', en: 'Pick a topic' },
  message: { th: 'ข้อความ', en: 'Message' },
  copied: { th: 'คัดลอกข้อความแล้ว', en: 'Message copied.' },
  notCopied: {
    th: 'คัดลอกไม่สำเร็จ กรุณาเลือกข้อความเพื่อคัดลอกเอง',
    en: 'Could not copy. Select and copy the text manually.',
  },
};

// Ready-made messages. The visitor picks one and edits it.
export const mailTopics = [
  {
    id: 'fulltime',
    name: { th: 'งานประจำ', en: 'Full-time role' },
    message: {
      th: 'เรียน คุณ Nutthawut\n\nทางบริษัทกำลังเปิดรับตำแหน่ง Full-Stack Developer และสนใจผลงานของคุณ\n\nตำแหน่ง: \nบริษัท: \nรูปแบบการทำงาน: \nช่วงเวลาที่สะดวกคุย: \n',
      en: 'Hi Nutthawut,\n\nWe are hiring for a full-stack developer and are interested in your work.\n\nRole: \nCompany: \nWork model (office/hybrid/remote): \nGood time to talk: \n',
    },
  },
  {
    id: 'freelance',
    name: { th: 'จ้างงานฟรีแลนซ์', en: 'Freelance project' },
    message: {
      th: 'เรียน คุณ Nutthawut\n\nสนใจจ้างงานฟรีแลนซ์สาย Tech อยากให้ช่วยประเมินขอบเขตงานครับ\n\nงานที่ต้องการ (เว็บ / ERP-CRM / AI / SEO / VPS / แก้ระบบเดิม): \nสถานะปัจจุบัน (เริ่มใหม่ / มีระบบเดิม): \nลิงก์เว็บหรือระบบเดิม (ถ้ามี): \nปัญหาหรือเป้าหมายหลัก: \nช่วงเวลาที่อยากเริ่ม: \nช่องทางติดต่อกลับ: \n',
      en: 'Hi Nutthawut,\n\nI would like to discuss a freelance project and get a scoped estimate.\n\nServices needed (web / ERP-CRM / AI / SEO / VPS / fixes): \nCurrent stage (new / existing system): \nExisting site or repo (optional): \nProblem or main goal: \nPreferred timeline: \nBest way to reach me: \n',
    },
  },
  {
    id: 'walkthrough',
    name: { th: 'นัดดูรายละเอียดโปรเจกต์', en: 'Project walkthrough' },
    message: {
      th: 'เรียน คุณ Nutthawut\n\nสนใจให้เล่าเพิ่มเติมเกี่ยวกับโปรเจกต์: \nช่วงเวลาที่สะดวกคุย: \n',
      en: 'Hi Nutthawut,\n\nI would like to walk through this project: \nGood time to talk: \n',
    },
  },
  {
    id: 'other',
    name: { th: 'เรื่องอื่น', en: 'Something else' },
    message: { th: 'เรียน คุณ Nutthawut\n\n', en: 'Hi Nutthawut,\n\n' },
  },
];
