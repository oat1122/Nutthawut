// The words of the About page.
import { profile } from '../profile.js';

export const aboutWords = {
  introduction: {
    th: `ผมชื่อ${profile.thaiName} เป็น Full-Stack Developer ในกรุงเทพฯ ทำงานมาประมาณ ${profile.yearsOfExperience} ปี งานหลักคือ ERP ของโรงงานเสื้อ นอกจากนั้นก็ทำ CRM ให้ทีมขาย AI ให้พนักงานถามข้อมูลบริษัท และระบบรายงาน SEO`,
    en: `I'm Nutthawut, a full-stack developer in Bangkok with about ${profile.yearsOfExperience} years of experience. My main work is the ERP for a clothing factory. I have also built a CRM for a sales team, an AI assistant for company staff and an SEO reporting system.`,
  },
  title: { th: 'ฟังคนหน้างานก่อน|แล้วค่อยออกแบบระบบ', en: 'I listen first,|then design the system' },
  jobs: { th: 'ประสบการณ์และการศึกษา', en: 'Experience and education' },
  howIWork: { th: 'วิธีทำงานของผม', en: 'How I work' },
  sideProjects: { th: 'งานฟรีแลนซ์และโปรเจกต์ส่วนตัว', en: 'Freelance and personal projects' },
};
