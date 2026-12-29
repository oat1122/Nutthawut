// Siam City Chem: กล่องใบขอราคา
import { html } from '../../js/core/html.js';

const SCORE = { high: ['hi', 'สูง'], medium: ['md', 'กลาง'], low: ['lo', 'ต่ำ'], none: ['lo', 'ยังไม่ประเมิน'] };
const card = (code, time, who, sum, score, ind, on) => html`
  <div class="r old${on ? ' on' : ''}" style="flex: 0 0 139px">
    <div class="a"><span class="m">${code}</span><span>${time}</span></div>
    <b>${who}</b>
    <p>${sum}</p>
    <div class="pl">
      <span class="p ${SCORE[score][0]}">AI · ${SCORE[score][1]}</span>
      <span class="p ind">${ind}</span>
    </div>
  </div>
`;
/* ใบที่อยู่ในแท็บ "กำลังเสนอราคา" */
const QUOTING = [
  ['RFQ-2569-0139', 'เมื่อวาน', 'บจก. ไส้กรอกบ้านสวน', '2 รายการ · 600 กก.', 'high', 'เนื้อสัตว์แปรรูป', 1],
  ['RFQ-2569-0136', '3 วันก่อน', 'หจก. น้ำแข็งไสสายรุ้ง', '3 รายการ · 220 กก.', 'high', 'ขนมหวาน'],
  ['RFQ-2569-0135', '3 วันก่อน', 'บจก. เส้นหมี่ลุงดำ', '1 รายการ · 1 ตัน', 'medium', 'เส้นและแป้ง'],
  ['RFQ-2569-0133', '4 วันก่อน', 'บจก. โยเกิร์ตภูเขา', '2 รายการ · 350 กก.', 'medium', 'นมและโยเกิร์ต'],
  ['RFQ-2569-0130', '5 วันก่อน', 'บจก. แยมสวนผลไม้', '2 รายการ · 180 กก.', 'low', 'แยมและซอส'],
];
/* เปลี่ยนใบที่เปิดอยู่ทางขวา */
const open = (ui, d) => {
  const h = ui.$('.det .h'),
    ai = ui.$('.ai');
  h.querySelector('small').innerHTML = `<span class="m">${d.code}</span> · ${d.time}`;
  h.querySelector('h2').textContent = d.who;
  h.querySelector('h2').nextElementSibling.innerHTML = `${d.by} · <em>${d.mail}</em>`;
  h.querySelector('.sel').firstChild.data = d.status;
  ai.querySelector('p').textContent = d.ai || 'AI ยังไม่ได้สรุปคำขอนี้ อ่านข้อความลูกค้าและรายการสินค้าด้านล่างแทน';
  ai.querySelector('q').textContent = d.say;
  ai.querySelector('.pl').innerHTML =
    (d.score ? `<span class="l">โอกาสปิดการขาย ${SCORE[d.score][1]}</span>` : '') +
    '<span>จับคู่สินค้าครบทุกรายการ</span><span>ช่องทาง: เว็บไซต์</span>';
  ui.$('table tbody').innerHTML =
    '<tr><th>ลูกค้าเขียนว่า</th><th>AI จับคู่เป็น</th><th>ปริมาณ</th></tr>' +
    d.items
      .map(
        ([a, b, k, n]) => html`
          <tr>
            <td>“${a}”</td>
            <td><b>${b}</b><span class="m k">${k}</span></td>
            <td><span class="m">${n}</span> กก.</td>
          </tr>
        `,
      )
      .join('');
};
const D139 = {
  code: 'RFQ-2569-0139',
  time: 'เมื่อวาน',
  who: 'บจก. ไส้กรอกบ้านสวน',
  by: 'คุณต้นน้ำ ใจดี',
  mail: 'tonnam@example.com',
  status: 'กำลังเสนอราคา',
  score: 'high',
  ai: 'ลูกค้าไส้กรอกต้องการ 2 รายการ รวม 600 กก. ใช้ในไลน์ผลิตใหม่',
  say: 'ขอราคาพร้อมเอกสาร COA',
  items: [
    ['โซเดียมอีริทอร์เบต', 'Sodium Erythorbate', 'E316', '100'],
    ['ฟอสเฟตผสม', 'Sodium Tripolyphosphate', 'E451(i)', '500'],
  ],
};
const D142 = {
  code: 'RFQ-2569-0142',
  time: '09:12',
  who: 'บจก. ขนมปังนุ่มฟู',
  by: 'คุณมะลิ ใจฟู',
  mail: 'mali@example.com',
  status: 'ใหม่',
  score: 'high',
  ai: 'ลูกค้าเบเกอรี่ต้องการ 3 รายการ รวม 1.6 ตัน ส่งภายใน 2 สัปดาห์',
  say: 'ขอราคาส่งโรงงาน รอบแรกอยากได้ก่อนสิ้นเดือน',
  items: [
    ['กรดมะนาว', 'Citric Acid', 'E330', '500'],
    ['เบกกิ้งโซดา', 'Sodium Bicarbonate', 'E500(ii)', '1,000'],
    ['สารกันราขนมปัง', 'Calcium Propionate', 'E282', '100'],
  ],
};
const D141 = {
  code: 'RFQ-2569-0141',
  time: '08:40',
  who: 'บจก. กุ้งแช่แข็งทะเลฝัน',
  by: 'คุณคลื่น ใจเย็น',
  mail: 'kluen@example.com',
  status: 'ใหม่',
  say: 'ใช้กับกุ้งแช่แข็ง ขอตัวอย่างอย่างละ 1 กก. ก่อนได้ไหม',
  items: [
    ['Sodium Tripolyphosphate', 'Sodium Tripolyphosphate', 'E451(i)', '2,000'],
    ['Citric Acid', 'Citric Acid', 'E330', '1,000'],
  ],
};

export default {
  points: [
    {
      /* 1 กดแท็บ "ใหม่": ใบที่ยังไม่ได้ตอบเข้ามาเรียงทีละใบ ครบเท่าตัวเลขบนแท็บ */
      set(ui) {
        const t = ui.$$('.tabs a');
        ui.cls(t[0], '', 'on');
        ui.cls(t[1], 'on');
        ui.gone('.list .r');
        QUOTING.forEach((q) => ui.add('.list', card(...q)));
        open(ui, D139);
      },
      async run(ui) {
        const t = ui.$$('.tabs a'),
          old = ui.$$('.old'),
          rows = ui.$$('.list .r:not(.old)');
        /* กรอบต้องเห็นทั้งแท็บและใบทั้งสี่ */
        await Promise.all([
          ui.look([21.7, 16.6, 28, 82.6]),
          ui.wait(250).then(() => ui.click(t[0], { y: 0.45 })),
        ]);
        ui.cls(t[1], '', 'on');
        ui.cls(t[0], 'on');
        await ui.leave(old, { ms: 150 });
        ui.del(old);
        open(ui, D142);
        rows.forEach((r) => {
          r.style.display = '';
          r.style.visibility = 'hidden';
        });
        await Promise.all([
          ui.show(rows, { from: 'up', ms: 380, gap: 230 }),
          ui.show('.det', { from: 'up', ms: 350 }),
        ]);
        await ui.ring(t[0].querySelector('i'), { pad: 4, hold: 800 });
        await ui.to(rows[0], { x: 0.72, y: 0.5 });
        await ui.wait(300);
      },
    },
    {
      /* 2 ของที่ลูกค้าขอเข้ามาทีละบรรทัดในใบเดียว: ชื่อที่ลูกค้าเรียก, สินค้าในระบบ, ปริมาณ (ทั้งบรรทัดมาพร้อมกัน
         เพราะของจริงไม่มี AI จับคู่ให้เห็นสด ๆ) */
      set(ui) {
        const [head, ...rows] = ui.$$('.it tr'),
          w = [...head.children].map((c) => c.offsetWidth);
        [...head.children].forEach((c, i) => {
          c.style.width = w[i] + 'px';
        });
        ui.hide(rows);
      },
      async run(ui) {
        const rows = ui.$$('.it tr').slice(1),
          chip = ui.$$('.ai .pl span')[1];
        await ui.wait(150);
        for (const r of rows) {
          const n = r.children[2].querySelector('.m'),
            qty = +n.textContent.replace(/,/g, '');
          await Promise.all([ui.show(r, { from: 'up', ms: 420 }), ui.count(n, qty, { ms: 620 })]);
          await ui.wait(180);
        }
        await ui.wait(200);
        await ui.ring(chip, { pad: 4, hold: 1000 });
      },
    },
    {
      /* 3 ใบตัวอย่างมีสรุปครบตามแบบ แต่ใบที่ลูกค้าส่งเข้ามาจริงยังไม่มีสรุปและคะแนน */
      set(ui) {
        /* เรียง "ใหม่ล่าสุด" ใบที่ยังไม่มีคะแนนจึงอยู่ตามเวลาได้ */
        ui.$('.head .sel').firstChild.data = 'ใหม่ล่าสุด';
        const p = ui.$$('.list .r')[1].querySelector('.p');
        p.className = 'p lo';
        p.textContent = 'AI · ยังไม่ประเมิน';
      },
      async run(ui) {
        const rows = ui.$$('.list .r'),
          ai = ui.$('.ai');
        await ui.wait(200);
        await ui.ring(ai.querySelector('p'), { hold: 750 });
        await ui.ring(ai.querySelector('.l'), { pad: 4, hold: 600 });
        /* ใบถัดไปกับช่องสรุปอยู่ในกรอบเดียวกัน แล้วค่อยกลับมาที่ช่องสรุป */
        await Promise.all([
          ui.look([22, 37.7, 76.2, 25]),
          ui.wait(250).then(() => ui.click(rows[1], { x: 0.8, y: 0.5, still: true })),
        ]);
        ui.cls(rows[0], '', 'on');
        ui.cls(rows[1], 'on');
        open(ui, D141);
        await ui.show(['.det .h', '.ai', '.it', '.act'], { from: 'up', ms: 350 });
        await ui.wait(450);
        await ui.look([49.45, 37.7, 48.75, 18.84]);
        await ui.ring(ai.querySelector('p'), { hold: 1300 });
      },
    },
  ],
};
