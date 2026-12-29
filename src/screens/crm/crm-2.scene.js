// CRM ของทีมขาย: รายละเอียดลูกค้า
import { html } from '../../js/core/html.js';
export default {
  points: [
    {
      /* 1 ประวัติการคุยเพิ่มขึ้นทีละครั้ง ของเดิมไม่หาย */
      set(ui) {
        const l = ui.$$('.tm li');
        ui.gone([l[0], l[1]]);
      },
      async run(ui) {
        const l = ui.$$('.tm li'),
          add = async (li, below) => {
            const parts = [li.querySelector('i'), ...li.querySelector('div').children];
            await ui.flip(
              below,
              () => {
                ui.css(li, { display: '' });
                ui.hide(parts);
              },
              { ms: 480 },
            );
            await ui.show(parts, { from: 'up', ms: 300, gap: 110 });
          };
        /* มือถือ: เข้าใกล้ให้อ่านออก */
        await (ui.isSmall() ? ui.look([19.3, 60.33, 38, 38.04]) : ui.wait(300));
        await add(l[1], [l[2]]);
        await ui.wait(450);
        await add(l[0], [l[1], l[2]]);
        await ui.wait(200);
        /* ใคร เมื่อไร: ขีดไฮไลต์ไล่ลงมาทีละครั้ง */
        const w = l.map((li) => li.querySelector('.w'));
        ui.css(w, {
          width: 'fit-content',
          padding: '0 5px',
          marginLeft: '-5px',
          borderRadius: '4px',
          color: 'var(--ink2)',
          background: 'linear-gradient(#fde7a3,#fde7a3) 0 0/0% 100% no-repeat',
        });
        await ui.run(w, { backgroundSize: ['0% 100%', '100% 100%'] }, { ms: 420, gap: 330, keep: true });
        await ui.wait(800);
        ui.css(w, { backgroundPosition: '100% 0' });
        await ui.run(w, { backgroundSize: ['100% 100%', '0% 100%'] }, { ms: 300, keep: true });
        ui.css(w, { color: '' });
      },
    },
    {
      /* 2 กดติดตามแล้ว ต้องจดผลก่อน จึงเริ่มนับรอบใหม่ */
      set(ui) {
        const l = ui.$$('.tm li');
        ui.del(l[2]);
      },
      async run(ui) {
        const m = ui.$('aside').parentElement,
          rc = ui.$('.rc'),
          big = ui.$('.rc .big'),
          due = ui.$('.rc .du'),
          note = 'เจ้าของร้านเลือกผ้าสีกรมแล้ว รอดูราคา 30 ตัว';
        await ui.click('.rc .btn');
        const veil = ui.add(
          m,
          '<div style="position:absolute;inset:0;background:rgba(0,0,0,.1);z-index:50"></div>',
        );
        const box = ui.add(
          m,
          html`
            <div style="position: absolute; left: 416px; top: 262px; width: 448px; background: #fff;
                    border-radius: 14px;
                    box-shadow: 0 0 0 1px rgba(24,24,27,.1),0 18px 40px rgba(15,15,20,.16); z-index: 51;
                    overflow: hidden">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  stroke-width="2" stroke-linecap="round"
                  style="position: absolute; right: 16px; top: 16px; color: var(--ink2)">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
              <div style="padding: 16px 16px 14px">
                <b style="font-size: 16px; font-weight: 600; display: block; line-height: 1.3">
                  บันทึกผลการติดตาม
                </b>
                <p style="color: var(--ink2); margin: 10px 0 12px">
                  ติดตามลูกค้า <span style="font-weight: 500; color: var(--fg)">
                    ธนภัทร วงศ์ตะวัน
                  </span> แล้ว — บันทึกไว้แล้วระบบจะเริ่มนับรอบ recall ใหม่
                </p>
                <div style="font-weight: 500; margin-bottom: 5px">
                  บันทึกการติดตาม <span style="color: var(--primary)">*</span>
                </div>
                <div class="nt2"
                    style="height: 84px; border: 1px solid var(--border); border-radius: 10px;
                        padding: 8px 12px; font-size: 14.5px"></div>
              </div>
              <div style="display: flex; justify-content: flex-end; gap: 8px; padding: 12px 16px;
                      background: #fafafa; border-top: 1px solid var(--border)">
                <span class="btn o" style="height: 36px; padding: 0 14px; background: #fff">ยกเลิก</span>
                <span class="btn p ok" style="height: 36px; padding: 0 14px">ยืนยันการติดตาม</span>
              </div>
            </div>
          `,
        );
        await Promise.all([
          ui.look(box, { pad: 0.5 }),
          ui.run([veil], { opacity: [0, 1] }, { ms: 160 }),
          ui.show(box, { from: 'scale', ms: 220 }),
          ui.wait(560).then(() => ui.type(box.querySelector('.nt2'), note, { per: 30 })),
        ]);
        await ui.click(box.querySelector('.ok'), { after: 60 });
        await Promise.all([ui.leave(box, { ms: 160 }), ui.run([veil], { opacity: [1, 0] }, { ms: 160 })]);
        ui.del([veil, box]);
        /* บันทึกแล้วโผล่ในประวัติ */
        ui.add(
          '.tm ul',
          html`
            <li>
              <i></i>
              <div>
                <div class="h">
                  <b class="num">เลื่อนกำหนดติดตาม 13/12/2026 → 24/01/2027</b>
                  <span class="bdg red">เกินกำหนด 12 วัน</span>
                </div>
                <div class="w num">25/12/2026 10:12 น. · โดย มิ้นต์</div>
                <p>${note}</p>
              </div>
            </li>
          `,
          ui.$$('.tm li')[0],
        );
        ui.text('nav a:nth-of-type(3) .pill', '3');
        /* รอบใหม่เริ่มนับ */
        await Promise.all([ui.rest(), ui.look([72.11, 33.63, 26.25, 20.15])]);
        due.lastChild.data = 'ครบกำหนด 24/01/2027 · Grade A';
        await Promise.all([
          ui.tween(rc, { backgroundColor: '#e9f6ee', borderColor: '#bfe3cd' }, { ms: 420 }),
          ui.tween(big, { color: '#15803d' }, { ms: 300 }),
          ui.count(big, 30, { ms: 800, fmt: (n) => Math.round(n) + ' วัน' }),
        ]);
        await ui.ring(due, { pad: 2, hold: 650 });
      },
    },
  ],
};
