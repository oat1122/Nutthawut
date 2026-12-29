// CRM ของทีมขาย: สมุดโน้ต คิวกลาง
import { html } from '../../js/core/html.js';

const TICK = html`
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"
      stroke-linecap="round" stroke-linejoin="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
`;
/* สีของป้ายคิวตามจำนวนวันที่รอ: วันนี้เขียว ไม่เกิน 2 วันสีกลาง เกินนั้นแดง */
const pill = (e, d) => {
  const c = d < 1 ? ['#EAF7EE', '#1B7A45'] : d < 3 ? ['#F4F0EA', '#5C564D'] : ['#FBE3DF', '#B23A2B'];
  e.textContent = d < 1 ? 'เข้าใหม่วันนี้' : `รอ ${d} วัน`;
  e.style.background = c[0];
  e.style.color = c[1];
};
const toast = (ui, text, at) =>
  ui.add(
    ui.$('aside').parentElement,
    html`
      <div style="position: absolute; ${at}; z-index: 60; display: flex; align-items: center; gap: 9px;
              height: 46px; padding: 0 18px 0 14px; border-radius: 12px; background: #ecfdf3;
              border: 1px solid #bfe9d0; color: #0b7a3e; font-weight: 600; font-size: 14.5px;
              white-space: nowrap; box-shadow: 0 10px 26px rgba(15,15,20,.13)">
        <svg width="19" height="19" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" fill="currentColor" />
          <path d="m8 12.3 2.8 2.8L16.2 9.5" fill="none" stroke="#fff" stroke-width="2.2"
              stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        ${text}
      </div>
    `,
  );
const fold = (ui, rows, o) => {
  ui.css(rows, { overflow: 'hidden' });
  return ui.tween(rows, { height: '0px', opacity: '0', borderBottomWidth: '0px' }, { ms: 460, ...o });
};
/* กล้องบนมือถือ: ล้างกรอบเดิมก่อน จะได้ซูมออกกว้างกว่ากรอบของจุดนั้นได้ */
const see = (ui, rc) => {
  ui.camera.look(null);
  ui.camera.look(rc);
};
const clear = (ui) => {
  ui.$$('.cb.on').forEach((e) => {
    e.classList.remove('on');
    e.textContent = '';
  });
  ui.gone('.bk');
};

export default {
  points: [
    {
      /* 1 วันผ่านไป ป้ายวันรอเปลี่ยนสีเอง เห็นรายที่รอนานแล้วกดรับได้เลย */
      set(ui) {
        clear(ui);
        ui.$$('.rw').forEach((r) => pill(r.children[4].firstElementChild, 0));
      },
      async run(ui) {
        const rows = ui.$$('.rw'),
          wait = [0, 0, 1, 2, 4, 5, 9],
          p = rows.map((r) => r.children[4].firstElementChild),
          me = rows[4];
        ui.css(p, { transition: 'background-color .25s,color .25s' });
        await ui.wait(350);
        for (let d = 1; d < 10; d++) {
          p.forEach((e, i) => {
            if (wait[i] >= d) pill(e, d);
          });
          await ui.wait(d < 5 ? 260 : 70);
        }
        await ui.wait(250);
        await ui.click(me.querySelector('.take'), { after: 160 });
        const t = toast(ui, 'รับลีดเข้าดูแลแล้ว', 'right:22px;top:345px');
        ui.text(ui.$$('.ss b')[0], '6');
        ui.text(ui.$$('.ss b')[5], '5');
        ui.text('.ft b', '6');
        await Promise.all([ui.show(t, { from: 'right', ms: 320 }), fold(ui, [me]), ui.rest()]);
        ui.del(me);
        await ui.wait(1500);
        await ui.leave(t, { to: 'right' });
        ui.del(t);
      },
    },
    {
      /* 2 ติ๊กสามราย แถบด้านล่างนับให้ แล้วส่งให้คนเดียวในครั้งเดียว */
      set(ui) {
        clear(ui);
      },
      async run(ui) {
        const m = ui.$('aside').parentElement,
          rows = ui.$$('.rw'),
          pick = rows.slice(2, 5),
          n = ui.$('.bk b').firstChild,
          phone = m.getRootNode().host.parentElement.clientWidth < 600;
        if (phone) {
          see(ui, [19, 57, 31, 33]);
          await ui.wait(380);
        }
        for (const [i, r] of pick.entries()) {
          const c = r.children[0];
          await ui.to(c, { ms: i ? 220 : 340, stay: 10 });
          await ui.tap();
          c.classList.add('on');
          c.innerHTML = TICK;
          n.data = `เลือก ${i + 1} รายการ `;
          if (!i) {
            ui.css('.bk', { display: '' });
            ui.show('.bk > div', { from: 'up', ms: 300 });
          }
        }
        if (phone) see(ui, [35, 65.5, 30, 33]);
        await ui.click('.bk .btn', { ms: 480, stay: 90, after: 0 });
        const who = [
            ['มินตรา ใจดี', 4],
            ['ธีรเดช พูนสุข', 9],
            ['อรอุมา แก้วใส', 2],
          ],
          row = (t, k, w) => html`
            <div class="op"
                style="display: flex; align-items: center; justify-content: space-between; height: 40px;
                    padding: 0 12px; border: 1px solid var(--border); border-radius: 10px; font-weight: ${w}">
              ${t}
              <span style="background: var(--s2); color: var(--ink3); border-radius: 99px; padding: 1px 9px;
                      font-size: 13px; font-weight: 500">
                รอติดตามครั้งแรก ${k}
              </span>
            </div>
          `;
        const veil = ui.add(
          m,
          '<div style="position:absolute;inset:0;background:rgba(0,0,0,.1);z-index:50"></div>',
        );
        const box = ui.add(
          m,
          html`
            <div style="position: absolute; left: 416px; top: 236px; width: 448px; background: #fff;
                    border-radius: 14px;
                    box-shadow: 0 0 0 1px rgba(24,24,27,.1),0 18px 40px rgba(15,15,20,.16); z-index: 51;
                    overflow: hidden">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  stroke-width="2" stroke-linecap="round"
                  style="position: absolute; right: 16px; top: 17px; color: var(--ink2)">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
              <div style="padding: 16px">
                <b style="font-size: 16px; font-weight: 600; display: block; line-height: 1.3;
                        margin-bottom: 14px">
                  มอบหมาย 3 รายการให้พนักงานขาย
                </b>
                <div style="display: grid; gap: 5px">
                  ${row('รับเองทั้งหมด (กฤษณะ พนาไพร)', 3, 600)}
                  <div style="display: flex; align-items: center; gap: 10px; margin: 3px 0; font-size: 13px;
                          font-weight: 600; color: var(--ink4)">
                    <i style="flex: 1; height: 1px; background: var(--border)"></i>
                    หรือส่งให้คนอื่น
                    <i style="flex: 1; height: 1px; background: var(--border)"></i>
                  </div>
                  ${who.map((w) => row(w[0], w[1], 500)).join('')}
                </div>
              </div>
              <div style="display: flex; justify-content: flex-end; gap: 8px; padding: 12px 16px;
                      background: #fafafa; border-top: 1px solid var(--border)">
                <span class="btn o" style="height: 36px; padding: 0 14px; background: #fff">ยกเลิก</span>
                <span class="btn p ok" style="height: 36px; padding: 0 14px; opacity: .5">มอบหมาย</span>
              </div>
            </div>
          `,
        );
        const op = box.querySelectorAll('.op')[3];
        const b = ui.box(box);
        see(ui, [b.x - 0.6, b.y - 1, b.w + 1.2, b.h + 2]);
        await Promise.all([
          ui.wait(780),
          ui.run([veil], { opacity: [0, 1] }, { ms: 160 }),
          ui.show(box, { from: 'scale', ms: 220 }),
        ]);
        await ui.click(op, { x: 0.3, still: true, stay: 60, after: 0 });
        ui.css(op, { borderColor: 'var(--primary)', background: 'var(--brand-soft)' });
        ui.css(box.querySelector('.ok'), { opacity: '' });
        await ui.wait(60);
        await ui.click(box.querySelector('.ok'), { stay: 90, after: 0 });
        ui.gone('.bk');
        ui.text(ui.$$('.ss b')[0], '4');
        ui.text(ui.$$('.ss b')[5], '3');
        ui.text('.ft b', '4');
        const t = toast(ui, 'มอบหมาย 3 รายการแล้ว', phone ? 'left:424px;top:572px' : 'left:560px;top:600px');
        see(ui, phone ? [19.4, 42.8, 31, 35] : [19, 42.4, 45.9, 39]);
        await Promise.all([
          ui.leave([veil, box], { ms: 160 }),
          ui.rest(),
          ui.wait(780),
          ui.show(t, { from: 'right', ms: 320 }),
          ui.wait(300).then(() => fold(ui, pick, { gap: 60 })),
        ]);
        ui.del([veil, box, ...pick]);
        await ui.wait(650);
        await ui.leave(t);
        ui.del(t);
      },
    },
  ],
};
