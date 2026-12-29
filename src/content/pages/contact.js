// The words of the Contact page.
export const contactWords = {
  to: { th: 'ถึง', en: 'To' },
  about: { th: 'เรื่อง', en: 'About' },
  openMailApp: { th: 'เปิดแอปอีเมล', en: 'Open email app' },
  copyMessage: { th: 'คัดลอกข้อความ', en: 'Copy message' },
  nothingIsSent: {
    th: 'ไม่มีอะไรถูกส่งจนกว่าคุณจะกดส่งในแอปอีเมลเอง',
    en: 'Nothing is sent until you press send in your own email app.',
  },
  description: {
    th: 'ติดต่อ Nutthawut Phosrithong ทางอีเมล LinkedIn หรือ GitHub',
    en: 'Contact Nutthawut Phosrithong by email, LinkedIn or GitHub.',
  },
  title: { th: 'เขียนมาคุยกันได้เลย', en: 'Write to me' },
  note: {
    th: 'เลือกเรื่อง แก้ข้อความได้ตามต้องการ|แล้วเปิดในแอปอีเมลของคุณ หรือคัดลอกไปวางเอง',
    en: 'Pick a topic and edit the message, then open it in your email app or copy it.',
  },
  cv: { th: 'เปิดเป็น PDF', en: 'Opens as a PDF' },
  linkedin: { th: 'ประวัติการทำงาน', en: 'Work history' },
  github: { th: 'oat1122', en: 'oat1122' },
  pickTopic: { th: 'เลือกเรื่อง', en: 'Pick a topic' },
  message: { th: 'ข้อความ', en: 'Message' },
  copied: { th: 'คัดลอกข้อความแล้ว นำไปวางในอีเมลได้เลย', en: 'Message copied. Paste it into your email.' },
  notCopied: {
    th: 'คัดลอกไม่ได้ ลองเลือกข้อความแล้วคัดลอกเอง',
    en: 'Could not copy. Select the text and copy it yourself.',
  },
};

// Ready-made messages. The visitor picks one and edits it.
export const mailTopics = [
  {
    name: { th: 'งานประจำ', en: 'A full-time job' },
    message: {
      th: 'เรียน คุณ Nutthawut\n\nบริษัทของเรากำลังหา Full-stack developer และสนใจผลงานของคุณ\n\nตำแหน่ง: \nบริษัท: \nรูปแบบการทำงาน: \nสะดวกคุยวันไหน: \n',
      en: 'Hi Nutthawut,\n\nWe are looking for a full-stack developer and liked your work.\n\nRole: \nCompany: \nOffice or remote: \nA good time to talk: \n',
    },
  },
  {
    name: { th: 'นัดให้พาดูผลงาน', en: 'A walk through your work' },
    message: {
      th: 'เรียน คุณ Nutthawut\n\nอยากให้พาดูโปรเจกต์: \nสะดวกคุยวันไหน: \n',
      en: 'Hi Nutthawut,\n\nCould you walk me through this project: \nA good time to talk: \n',
    },
  },
  {
    name: { th: 'เรื่องอื่น', en: 'Something else' },
    message: { th: 'เรียน คุณ Nutthawut\n\n', en: 'Hi Nutthawut,\n\n' },
  },
];
