export default {
  id: 'bidlow',
  name: 'BidLow',
  logo: 'jsonwebtokens',
  status: 'prototype',
  statusLabel: { th: 'ต้นแบบ', en: 'Prototype' },
  tag: {
    th: 'ต้นแบบระบบสินเชื่อที่มีทรัพย์ค้ำ สำหรับสามฝ่าย',
    en: 'Prototype for asset-backed loans between three parties',
  },
  question: {
    th: 'ใครเข้าระบบนี้ได้ และทำอะไรได้แค่ไหน',
    en: 'Who can use this system, and how much can they do?',
  },
  answer: { th: 'แยก 5 บทบาท แต่ละคนเห็นข้อมูลไม่เท่ากัน', en: 'Five roles, each seeing a different part.' },
  problem: {
    th: 'สินเชื่อที่มีทรัพย์ค้ำมีคนเกี่ยวข้องหลายฝ่าย ทั้งลูกหนี้ ผู้ประเมิน และนายทุน แต่ละฝ่ายควรเห็นข้อมูลไม่เท่ากัน และยอดจ่ายกับยอดค้างต้องตรงกันเสมอ',
    en: 'An asset-backed loan involves a borrower, an appraiser and an investor, and each should see different information. Paid and outstanding amounts also have to agree at all times.',
  },
  built: {
    th: 'ทำ API ด้วย Go สำหรับบัญชีผู้ใช้ ลูกหนี้ สัญญา และการชำระเงิน โดยคำนวณยอดค้างจากรายการจ่ายจริงแทนการเก็บยอดแยก ฝั่งหน้าเว็บมีหน้าเข้าสู่ระบบ สมัครสมาชิก และหน้าจัดการผู้ใช้ ส่วนหน้าของนายทุนยังไม่ได้ทำ',
    en: 'I built a Go API for accounts, borrowers, contracts and payments, with balances worked out from the payment records instead of stored separately. The web side has sign-in, sign-up and user management. The investor screens are not built yet.',
  },
  audience: {
    th: 'ออกแบบไว้สำหรับลูกหนี้ ผู้ประเมิน นายทุน และทีมดูแล',
    en: 'Designed for borrowers, appraisers, investors and support staff',
  },
  features: [
    { th: 'แยกสิทธิ์ 5 บทบาท ตั้งแต่ลูกหนี้ถึงผู้ดูแลสูงสุด', en: 'Five roles, from borrower to super admin' },
    {
      th: 'คำนวณเงินที่ฝั่ง server ที่เดียว ใช้เลขทศนิยมที่ไม่คลาดเคลื่อน',
      en: 'Money uses exact decimals and is calculated only on the server',
    },
    { th: 'หน้าจัดการผู้ใช้ เพิ่ม แก้ไข รีเซ็ตรหัสผ่าน และลบ', en: 'User admin: add, edit, reset password and delete' },
  ],
  stack: ['Go', 'chi', 'PostgreSQL', 'sqlc', 'JWT', 'Next.js', 'React', 'TanStack Query', 'Docker'],
  tools: ['go', 'react', 'nextdotjs', 'postgresql', 'docker'],
  flow: [],
  facts: [
    { value: '5', text: { th: 'บทบาทผู้ใช้ที่แยกสิทธิ์กัน', en: 'user roles with separate permissions' } },
    { value: '33', text: { th: 'ฟังก์ชันทดสอบฝั่ง Go', en: 'Go test functions' } },
  ],
  screens: [
    {
      id: 'bidlow-1',
      title: { th: 'หน้าจัดการผู้ใช้และบทบาทในระบบ', en: 'User and role management' },
      points: [
        {
          area: [57.59, 17.66, 9.66, 74.76],
          text: { th: 'แต่ละบัญชีมีบทบาทกำกับ', en: 'Every account has a role' },
        },
        {
          area: [83.98, 43.13, 14.22, 16.63],
          text: {
            th: 'แก้ไข รีเซ็ตรหัสผ่าน หรือลบ|จากแถวนั้นเลย',
            en: 'Edit, reset a password or delete, right on the row',
          },
        },
      ],
    },
    {
      id: 'bidlow-2',
      title: { th: 'เพิ่มบัญชีใหม่และเลือกบทบาท', en: 'Adding an account and choosing its role' },
      points: [
        {
          area: [33.3, 64.8, 33.4, 28.3],
          text: { th: 'เลือกได้ว่าบัญชีนี้เป็นใคร|จาก 5 บทบาท', en: 'Choose who this account is, from five roles' },
        },
        {
          area: [33.3, 47.6, 33.4, 17],
          text: { th: 'ไม่ต้องคิดรหัสเอง|ระบบสร้างรหัสชั่วคราวให้', en: 'Leave it blank to get a temporary password' },
        },
      ],
    },
    {
      id: 'bidlow-3',
      title: { th: 'เข้าสู่ระบบ สมัคร และดูรายชื่อบนมือถือ', en: 'Sign-in, sign-up and user list on a phone' },
      points: [
        {
          area: [36.9, 55.8, 26.2, 17],
          text: { th: 'ตอนสมัครเลือกได้|ว่าจะกู้เงินหรือเป็นนายทุน', en: 'Pick borrower or investor when signing up' },
        },
        {
          area: [68, 32.7, 28.7, 26],
          text: {
            th: 'บนมือถือ ตารางเปลี่ยนเป็นการ์ด|อ่านง่ายกว่า',
            en: 'On a phone the table turns into easy cards',
          },
        },
      ],
    },
  ],
};
