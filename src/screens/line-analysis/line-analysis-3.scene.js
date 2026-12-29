// LINE Sales Analysis: หน้าแอดมิน ลูกค้าทักมาตอนไหน และพลาดเรื่องไหนบ่อย
import { html } from '../../js/core/html.js';

const DAY = ['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.', 'อา.'],
  PALE = 'rgb(238, 244, 252)';
/* one square = one hour of one weekday; the darker, the more customers wrote. The number is read back
   from the colour with the page's own formula */
const squares = (ui) =>
  ui.$$('#grid > span:not(.hh):not(.dd)').map((e, i) => {
    const c = e.style.background || e.style.backgroundColor,
      share = (255 - parseInt(c.slice(4), 10)) / 213;
    return { e, c, d: Math.floor(i / 24), h: i % 24, n: Math.round(75 * ((share - 0.08) / 0.92) ** 2) };
  });
const label = (s) =>
  `${DAY[s.d]} ${s.h}:00–${s.h + 1}:00 · ${s.d < 5 && s.h >= 9 && s.h < 18 ? 'ในเวลาทำการ' : 'นอกเวลาทำการ'} · ทักมา ${s.n} ราย`;

export default {
  points: [
    {
      /* 1 หลังหกโมงเย็นดูเหมือนว่าง แต่พอนับทีละชั่วโมงกลับเข้มไปถึงสี่ทุ่ม */
      set(ui) {
        const all = squares(ui);
        ui.root.cells = all;
        ui.css(
          all.filter((s) => s.h > 17).map((s) => s.e),
          { background: PALE },
        );
        ui.css('#sel', { boxShadow: 'none' });
        ui.html('#pt', 'แตะหรือชี้ที่ช่องเพื่อดูจำนวน');
      },
      async run(ui) {
        const all = ui.root.cells,
          at = (d, h) => all[d * 24 + h],
          card = ui.$('#heat');
        let on = null;
        ui.css(card, { position: 'relative' });
        const pick = (s) => {
          if (s === on) return;
          if (on) ui.css(on.e, { boxShadow: 'none' });
          on = s;
          ui.css(s.e, { boxShadow: 'inset 0 0 0 2.5px #0d2038' });
          ui.html('#pt', `<b>${label(s)}</b>`);
        };
        await ui.wait(250);
        await Promise.all(
          [18, 19, 20, 21, 22, 23].map(async (h, i) => {
            await ui.wait(i * 190);
            await ui.run(
              all.filter((s) => s.h === h).map((s) => s.e),
              (e) => ({ backgroundColor: [PALE, all.find((s) => s.e === e).c] }),
              { ms: 420, gap: 18, keep: true },
            );
          }),
        );
        /* the square under the pointer is the chosen one, as on the real page */
        const glide = async (s, ms) => {
          let go = true;
          const cur = ui.pointer.element,
            near = all.filter((x) => x.h > 17).map((x) => ({ x, r: x.e.getBoundingClientRect() }));
          await Promise.all([
            ui.to(s.e, { ms, stay: 60 }).then(() => {
              go = false;
            }),
            (async () => {
              for (let i = 0; go && i < 90 && !ui.isInstant; i++) {
                await ui.wait(30);
                const p = cur.getBoundingClientRect(),
                  f = near.find(
                    ({ r }) => p.left >= r.left && p.left <= r.right && p.top >= r.top && p.top <= r.bottom,
                  );
                if (f && (on || f.x.h === 18)) pick(f.x);
              }
            })(),
          ]);
          pick(s);
        };
        const tip = async (s, hold) => {
          const b = ui.box(s.e),
            c = ui.box(card),
            t = ui.add(
              card,
              html`
                <div style="position: absolute; z-index: 5; right: 8px; white-space: nowrap; background: #fff;
                        border: 1px solid #8a8a86; border-radius: 4px; padding: 3px 8px; font-size: 13px;
                        line-height: 1.45; color: #2b2b28; box-shadow: 0 3px 8px rgba(0,0,0,.18)">
                  ${label(s)}
                </div>
              `,
            );
          ui.css(t, { top: (b.y - c.y) * 8 + (s.d > 4 ? -36 : 44) + 'px' });
          await ui.show(t, { from: 'fade', ms: 120 });
          await ui.wait(hold);
          ui.del(t);
        };
        await glide(at(0, 18), 480);
        await glide(at(0, 21), 900);
        await tip(at(0, 21), 1250);
        await glide(at(6, 21), 760);
        await tip(at(6, 21), 1250);
      },
    },
    {
      /* 2 เปิดหัวข้อออกมา แล้วนับงานที่พบปัญหาแต่ละเรื่อง */
      set(ui) {
        const box = ui.$('#issues'),
          title = box.querySelector('.t'),
          body = ui.add(box, '<div class="bd2" style="overflow:hidden;height:0"></div>');
        [...box.children].forEach((e) => {
          if (e !== title && e !== body) body.append(e);
        });
        ui.css(body.firstElementChild, { margin: '4px 0 7px', fontSize: '14px', color: '#66655f' });
        ui.css(title.querySelector('svg'), { transform: 'none' });
        ui.$$('.ir div:first-child small').forEach((e) => {
          ui.html(
            e,
            html`
              พบปัญหานี้ <span><span class="n">0</span> งาน</span> · <span class="pc">0.0</span>
              % ของงานที่ได้ราคา
            `,
          );
        });
        ui.camera.look([2.2, 64.4, 28, 7.8]); /* ตอนเริ่มมีแค่หัวข้อที่ยังพับอยู่ */
      },
      async run(ui) {
        const body = ui.$('.bd2'),
          title = ui.$('#issues .t'),
          n = ui.$$('.ir .n'),
          pc = ui.$$('.ir .pc'),
          full = [412, 286, 171],
          quoted = 2310;
        await ui.click(title, { x: 0.21, y: 0.6, still: true, after: 0 });
        ui.camera.look([2.6, 73.8, 23.2, 21.8]);
        await Promise.all([
          ui.tween(title.querySelector('svg'), { transform: 'rotate(180deg)' }, { ms: 200 }),
          ui.tween(body, { height: body.scrollHeight + 'px' }, { ms: 340 }),
        ]);
        ui.css(body, { height: '' });
        ui.rest();
        /* every job adds one to each of its problems, so the most frequent one keeps counting longest */
        const steps = ui.isInstant ? 1 : 60;
        for (let i = 1; i <= steps; i++) {
          const job = 412 * (1 - (1 - i / steps) ** 1.7);
          full.forEach((f, k) => {
            const v = Math.min(f, Math.round(job));
            n[k].textContent = v;
            pc[k].textContent = ((v / quoted) * 100).toFixed(1);
          });
          await ui.wait(33);
        }
        for (const [i, e] of n.entries()) await ui.ring(e.parentNode, { pad: 1, hold: i ? 480 : 800 });
      },
    },
  ],
};
