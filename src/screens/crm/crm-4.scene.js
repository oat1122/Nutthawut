// CRM ของทีมขาย: รายละเอียดคำขอราคา
import { html } from '../../js/core/html.js';

/* กล้องบนมือถือ: ล้างกรอบเดิมก่อน จะได้ซูมออกกว้างกว่ากรอบของจุดนั้นได้ */
const see = (ui, rc) => {
  ui.camera.look(null);
  ui.camera.look(rc);
};
const small = (ui) => ui.isSmall();
const doc = html`
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
      stroke-linecap="round" stroke-linejoin="round" style="color: var(--ink3)">
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8" />
  </svg>
`;

export default {
  points: [
    {
      /* 1 ฝ่ายผลิตเคาะราคารอบใหม่เข้ามา หน้านี้เปลี่ยนเอง แล้วมีขั้นต่อไปให้กด */
      set(ui) {
        const b = ui.$$('.bs .bdg')[0];
        ui.cls(b, 'blu', 'grn');
        b.textContent = 'แก้ไขรอทำราคา';
        ui.gone('.nx');
        ui.text('.pc .pl span', 'รอบที่ 1');
        ui.$$('.pc .v').forEach((v, i) => {
          v.firstChild.remove();
          ui.add(v, `<span>฿${[235, 410][i]}</span>`, v.firstChild);
        });
      },
      async run(ui) {
        const b = ui.$$('.bs .bdg')[0],
          v = ui.$$('.pc .v > span'),
          rd = ui.$('.pc .pl span'),
          nx = ui.$('.nx'),
          btn = ui.$$('.nx .btn'),
          em = ui.$('p.em'),
          ph = small(ui),
          baht = (n) => '฿' + Math.round(n);
        see(ui, ph ? [19.2, 15.8, 44.8, 29] : [19, 15.8, 45.4, 42]);
        await ui.wait(ph ? 700 : 450);
        /* ราคารอบที่ 2 */
        rd.textContent = 'รอบที่ 2';
        await Promise.all([
          ui.run([rd], { opacity: [0, 1] }, { ms: 300 }),
          ui.count(v[0], 215, { from: 235, ms: 700, fmt: baht }),
          ui.count(v[1], 390, { from: 410, ms: 700, fmt: baht }),
        ]);
        b.textContent = 'ได้ราคาแล้ว';
        ui.cls(b, 'grn', 'blu');
        ui.text('.bs small', 'ค้างในสถานะนี้ 0 วัน');
        ui.show(b, { from: 'fade', ms: 300 });
        /* แถบ ไปต่อ เลื่อนลงมา */
        if (ph) see(ui, [19.2, 15.8, 38.8, 24]);
        await Promise.all([
          ui.flip(
            '.cols',
            () => {
              ui.css(nx, { display: '' });
            },
            { ms: 520 },
          ),
          ui.show(nx, { from: 'down', ms: 460 }),
          ui.show(btn, { from: 'up', ms: 320, gap: 90 }),
        ]);
        await ui.click(btn[0], { stay: 200, after: 260 });
        /* ออกใบในระบบบัญชีแล้ว ใบกลับมาโผล่ที่การ์ดด้านขวา */
        see(ui, ph ? [64.6, 34, 34, 25] : [19, 19.4, 79.6, 38]);
        await Promise.all([ui.rest(), ui.wait(860)]);
        const say = document.createElement('span');
        say.style.cssText = 'align-self:center;font-size:13px;color:var(--ink3);margin-left:4px';
        say.textContent = 'ใบนี้มีใบเสนอราคาแล้ว บันทึกผลการขายที่การ์ดใบเสนอราคาด้านขวา';
        btn[2].replaceWith(say);
        const row = ui.add(
          em.parentElement,
          html`
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px;
                    border: 1px solid #d9d9de; border-radius: 10px; padding: 5px 12px; margin-top: 5px">
              <div>
                <div class="num"
                    style="display: flex; align-items: center; gap: 6px; font-weight: 600; line-height: 1.4">
                  ${doc}QT202612-0042
                </div>
                <div class="num" style="font-size: 13px; color: var(--ink3); line-height: 1.4">
                  ฿41,400 รวมทั้งใบ
                </div>
              </div>
              <span class="bdg neu">รอผล</span>
            </div>
          `,
          em,
        );
        em.remove();
        await Promise.all([ui.show(row, { from: 'up', ms: 420 }), ui.show(say, { from: 'fade', ms: 420 })]);
        await ui.ring(row, { pad: 3, hold: 1000 });
      },
    },
    {
      /* 2 เซลส์จดคำขอลูกค้า ฝ่ายผลิตตอบ และเปิดดูรูปเดียวกันได้เต็มจอ */
      set(ui) {
        const old = [
          ['ขอราคาสองแบบ โลโก้แมวเหมือนกันทั้งคู่', 'มิ้นต์ · 22/12/2026 16:40'],
          ['ปักสองจุด อกซ้ายกับหลังคอ', 'กร · 23/12/2026 09:15'],
        ];
        ui.$$('.no').forEach((n, i) => {
          n.querySelector('.hi').lastChild.data = 'ดูประวัติทั้งหมด';
          n.querySelector('.nb p').textContent = old[i][0];
          n.querySelector('.nb span').textContent = old[i][1];
        });
      },
      async run(ui) {
        const no = ui.$$('.no'),
          text = ui.first('.nb p'),
          who = ['มิ้นต์ · 23/12/2026 10:24', 'กร · 24/12/2026 14:05'];
        const put = async (i) => {
          const b = no[i].querySelector('.nb'),
            l = [...b.children];
          await ui.run(l, { opacity: [1, 0], transform: ['none', 'translateY(-6px)'] }, { ms: 160 });
          l[0].textContent = text[i];
          l[1].textContent = who[i];
          no[i].querySelector('.hi').lastChild.data = 'ดูประวัติทั้งหมด (2)';
          ui.run([b], { backgroundColor: ['#fdeeb5', '#f1f1f3'] }, { ms: 1500, ease: 'ease-in' });
          await ui.show(l, { from: 'right', ms: 320, gap: 70 });
        };
        await ui.wait(250);
        await put(0);
        await ui.wait(550);
        await put(1);
        await ui.wait(500);
        /* รูปที่แนบไว้ เปิดเต็มจอ */
        const tile = ui.$$('.im > div')[1];
        await ui.click(tile, { after: 0 });
        const X =
            'position:absolute;border-radius:99px;background:rgba(255,255,255,.15);color:#fff;display:flex;padding:8px',
          ic = (d, n) => html`
            <svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="${d}" />
            </svg>
          `;
        const lb = ui.add(
          ui.$('aside').parentElement,
          html`
            <div style="position: absolute; inset: 0; background: rgba(0,0,0,.9); z-index: 60">
              <div class="big" style="position: absolute; left: 320px; top: 80px; width: 640px; height: 640px"></div>
              <span class="xx" style="${X}; right: 16px; top: 16px">${ic('M18 6 6 18M6 6l12 12', 24)}</span>
              <span style="${X}; left: 16px; top: 378px">${ic('m15 18-6-6 6-6', 28)}</span>
              <span style="${X}; right: 16px; top: 378px">${ic('m9 18 6-6-6-6', 28)}</span>
              <span class="num"
                  style="position: absolute; left: 50%; bottom: 16px; transform: translateX(-50%);
                      border-radius: 99px; background: rgba(255,255,255,.15); color: #fff; padding: 3px 13px;
                      font-size: 14px">
                2 / 3
              </span>
            </div>
          `,
        );
        const big = lb.querySelector('.big'),
          pic = tile.querySelector('svg').cloneNode(true);
        pic.style.cssText = 'width:100%;height:100%;display:block';
        big.append(pic);
        ui.camera.look(null);
        await Promise.all([
          ui.show(lb, { from: 'fade', ms: 240 }),
          ui.show(big, { from: 'scale', ms: 420 }),
          ui.rest(),
          ui.wait(1650),
        ]);
        await ui.click(lb.querySelector('.xx'), { ms: 420, stay: 80, after: 0 });
        see(ui, [64.5, 47.4, 34.1, 50.4]);
        await Promise.all([ui.leave(lb, { ms: 200 }), ui.rest(), ui.wait(900)]);
        ui.del(lb);
      },
    },
  ],
};
