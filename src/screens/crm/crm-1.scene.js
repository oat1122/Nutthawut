// CRM ของทีมขาย: แดชบอร์ด
import { html } from '../../js/core/html.js';
export default {
  points: [
    {
      /* 1 คิวเรียงจากคนที่เลยกำหนดนานสุด แล้วโทรคนแรก */
      set(ui) {
        const q = ui.$('.card.q'),
          rows = ui.$$('.card.q .row');
        [3, 5, 1, 0, 4, 2].forEach((i) => q.append(rows[i]));
        ui.css('.card.q', { position: 'relative' });
      },
      async run(ui) {
        const q = ui.$('.card.q'),
          rows = ui.$$('.card.q .row'),
          by = (n) => rows.find((r) => r.textContent.includes(n)),
          order = ['ธนภัทร', 'พิมพ์ชนก', 'อนุชา', 'กมลชนก', 'ศุภกร', 'ณิชา'].map(by);
        await ui.wait(350);
        await ui.flip(rows, () => order.forEach((r) => q.append(r)), { ms: 800 });
        await ui.ring(order[0].querySelector('.bdg'), { hold: 750 });
        await ui.click(order[0].querySelector('.btn.p'));
        const veil = ui.add(
          q,
          '<div style="position:absolute;inset:0;background:rgba(24,24,27,.38);border-radius:inherit"></div>',
        );
        const box = ui.add(
          q,
          html`
            <div style="position: absolute; left: 50%; top: 56px; width: 440px; margin-left: -220px;
                    background: #fff; border-radius: 16px; padding: 20px 22px;
                    box-shadow: 0 18px 40px rgba(15,15,20,.2)">
              <b style="font-size: 17px">บันทึกผลการติดตาม</b>
              <p style="color: var(--ink2); margin: 2px 0 12px">
                ติดตามลูกค้า <b style="color: var(--fg)">ธนภัทร วงศ์ตะวัน</b> แล้ว
              </p>
              <div style="font-weight: 600; font-size: 13px; margin-bottom: 5px">
                บันทึกการติดตาม <i style="color: var(--primary); font-style: normal">*</i>
              </div>
              <div class="nt"
                  style="height: 66px; border: 1px solid var(--border); border-radius: 10px;
                      padding: 8px 12px; font-size: 15px"></div>
              <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px">
                <span class="btn o" style="height: 38px; padding: 0 16px">ยกเลิก</span>
                <span class="btn p ok" style="height: 38px; padding: 0 16px">ยืนยันการติดตาม</span>
              </div>
            </div>
          `,
        );
        await Promise.all([
          ui.run([veil], { opacity: [0, 1] }, { ms: 200 }),
          ui.show(box, { from: 'up', ms: 300 }),
        ]);
        await ui.type(box.querySelector('.nt'), 'สนใจเสื้อทีม 120 ตัว ขอดูตัวอย่างผ้าก่อน', { per: 38 });
        await ui.click(box.querySelector('.ok'));
        ui.del([veil, box]);
        await ui.leave(order[0], { ms: 260 });
        await ui.flip(order.slice(1), () => ui.gone(order[0]), { ms: 460 });
        ui.text('.st.dk .v', '3');
        await ui.wait(500);
      },
    },
    {
      /* 2 งานค้างทั้งหมดในมือ นับใหม่ทุกครั้งที่เปิด */
      set(ui) {
        ui.text('.st .v', '0');
      },
      async run(ui) {
        const v = ui.$$('.st .v'),
          n = ui.first('.st .v');
        await Promise.all(v.map((e, i) => ui.count(e, n[i], { ms: 900 + i * 160 })));
        await ui.to(v[0], { y: 0.6 });
        await ui.ring(v[0].closest('.st'), { pad: 4, hold: 900 });
      },
    },
  ],
};
