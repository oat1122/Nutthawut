export default {
  title: {
    th: 'เจาะอัลกอริทึม Rate Limiting: Token Bucket vs Sliding Window ด้วยภาพเคลื่อนไหว',
    en: 'Rate Limiting Visualized: Token Bucket, Leaky Bucket & Sliding Window',
  },
  summary: {
    th: 'ยิง Burst ทดลองสดเทียบ 4 อัลกอริทึม Rate Limit (Fixed Window, Sliding Window, Token Bucket, Leaky Bucket), เห็นกับตาว่า Fixed Window เจอ Boundary Spike ได้อย่างไร พร้อมโค้ด Redis Lua และ Response Headers',
    en: 'Fire live traffic bursts to compare 4 rate-limiting algorithms (Fixed Window, Sliding Window, Token Bucket, Leaky Bucket), witness the boundary-spike flaw firsthand, and grab atomic Redis Lua code.',
  },
  date: '2027-01-02',
  updated: null,
  category: 'coding',
  tags: ['API', 'Rate Limiting', 'Redis', 'Backend'],
  readingMinutes: 7,
  cover: 'cover.jpg',
  coverAlt: {
    th: 'ภาพประกอบถังใสบรรจุเหรียญ Token สีเหลืองปล่อยคำขอสีเขียวผ่านประตูและดีดคำขอส่วนเกินออก',
    en: 'Illustration of a glass token bucket filled with amber discs allowing green spheres through while deflecting excess red spheres',
  },
  ogImage: null,
  draft: false,
};
