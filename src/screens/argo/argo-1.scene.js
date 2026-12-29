// Argo: บอร์ดที่วางเทอร์มินัลของเอเจนต์กับการ์ดงานไว้ด้วยกัน
import { html } from '../../js/core/html.js';

/* every line of a terminal becomes its own piece, so output can arrive line by line and push the status
   line down */
const lines = (ui, pre) => {
  const a = pre.innerHTML.split('\n');
  ui.html(pre, a.map((x, i) => `<span>${x}${i < a.length - 1 ? '\n' : ''}</span>`).join(''));
  return [...pre.children];
};
const out = (ui, l, gap = 70) => ui.show(l, { from: 'fade', ms: 90, gap });

export default {
  points: [
    {
      /* 1 สั่งงาน Tester แล้วมันเจอคำถาม: กรอบเหลือง ป้าย และตัวนับด้านบนขึ้นพร้อมกัน */
      set(ui) {
        const c = ui.$$('.card.con')[2],
          [a, z] = c.querySelectorAll('pre'),
          l = lines(ui, a),
          pill = c.querySelector('.pill');
        ui.html(l[0], '<b>&gt; <span class="in"></span></b>\n');
        ui.gone(l.slice(1));
        ui.gone(c.querySelector('.ask'));
        ui.hide(z);
        ui.css(c, { outlineColor: 'transparent' });
        ui.cls(pill, '', 'q');
        ui.html(pill, '<i></i>พร้อม');
        ui.gone(ui.$$('.glass.cap')[1].firstElementChild);
      },
      async run(ui) {
        const c = ui.$$('.card.con')[2],
          [a, z] = c.querySelectorAll('pre'),
          l = [...a.children],
          pill = c.querySelector('.pill'),
          top = ui.$$('.glass.cap')[1].firstElementChild;
        const st = (g, s) =>
          ui.html(z, `<span class="bl">${g}</span> <span class="k">Thinking… (esc to cancel, ${s}s)</span>`);
        await ui.wait(150);
        await ui.type(l[0].querySelector('.in'), 'รันเทสต์หน้าชำระเงินบนจอมือถือ', { per: 34 });
        ui.html(pill, '<i></i>กำลังทำงาน');
        ui.cls(pill, 'w');
        st('⠋', 1);
        ui.css(z, { visibility: '' });
        await ui.wait(420);
        st('⠹', 2);
        await out(ui, l.slice(1, 3));
        await ui.wait(180);
        await out(ui, l.slice(3));
        st('⠧', 3);
        await ui.wait(620);
        /* the question arrives, and everything that says "waiting" changes with it */
        ui.html(z, '<span class="y">⠏</span> <span class="k">Waiting for user confirmation…</span>');
        ui.html(pill, '<i></i>รอคุณตอบ');
        ui.cls(pill, 'q', 'w');
        const glow = ui.add(
          c,
          html`
            <div style="position: absolute; inset: 0; border-radius: 16px;
                    box-shadow: inset 0 0 0 4px var(--needs),inset 0 0 26px rgb(245 184 61/.45); opacity: 0"></div>
          `,
        );
        await Promise.all([
          out(ui, c.querySelector('.ask')),
          ui.tween(c, { outlineColor: '#f5b83d' }, { ms: 200 }),
          ui.show(top, { from: 'fade', ms: 200 }),
          ui.run([glow], { opacity: [0, 1, 1, 0], offset: [0, 0.15, 0.5, 1] }, { ms: 1100, ease: 'linear' }),
        ]);
        ui.del(glow);
        await ui.ring(pill, { hold: 900 });
      },
    },
    {
      /* 2 สองเทอร์มินัลพิมพ์ผลของตัวเองพร้อมกัน แล้วเทียบโค้ดกับความเห็นของตัวตรวจ */
      set(ui) {
        const [b, r] = ui
          .$$('.card.con')
          .slice(0, 2)
          .map((c) => lines(ui, c.querySelector('pre')));
        ui.html(
          b[5],
          html`
            <span class="add">   18 +  <span class="say">
                const fee = subtotal &gt;= 1500 ? 0 : 60
              </span>       </span>
            &#10;
          `,
        );
        ui.html(
          r[5],
          `<span class="k">•</span> <span class="say">ยอด 1,500 บาทพอดีได้ส่งฟรีถูกต้องแล้ว</span>&#10;`,
        );
        ui.text(b[12].querySelector('.k'), '(38s · ↓ 1.2k tokens)');
        ui.text(r[12].querySelectorAll('.k')[1], '(14s • esc to interrupt)');
        ui.gone(b.slice(2, 12));
        ui.gone(r.slice(2, 12));
      },
      async run(ui) {
        const [b, r] = ui
            .$$('.card.con')
            .slice(0, 2)
            .map((c) => [...c.querySelector('pre').children]),
          bs = b[12].querySelector('.k'),
          rs = r[12].querySelectorAll('.k')[1];
        const clock = async () => {
          for (let i = 1; i <= 4; i++) {
            await ui.wait(800);
            ui.text(bs, `(${38 + i}s · ↓ ${['1.4', '1.7', '1.9', '2.1'][i - 1]}k tokens)`);
            ui.text(rs, `(${14 + i}s • esc to interrupt)`);
          }
        };
        const left = async () => {
          await ui.wait(250);
          await out(ui, [b[2], b[3], b[7]]);
          await ui.wait(160);
          await out(ui, b.slice(4, 7), 130);
          await ui.wait(480);
          await out(ui, [b[8], b[11]]);
          await ui.wait(420);
          await out(ui, b.slice(9, 11), 260);
        };
        const right = async () => {
          await ui.wait(700);
          await out(ui, r.slice(2, 5), 130);
          await ui.wait(520);
          await out(ui, r.slice(5, 8), 170);
          await ui.wait(480);
          await out(ui, r.slice(8, 12), 130);
        };
        await Promise.all([left(), right(), clock()]);
        await ui.wait(150);
        await ui.ring(b[5].querySelector('.say'), { pad: 3, hold: 850 });
        await ui.ring(r[5].querySelector('.say'), { pad: 3, hold: 950 });
      },
    },
    {
      /* 3 ลากการ์ดของ Tester ไปช่องกำลังทำ แล้วเห็นเทอร์มินัลของ Tester อยู่ข้างกัน */
      set(ui) {
        const [a, b] = ui.$$('.kcol'),
          kc = (t) => ui.$$('.kc').find((x) => x.textContent.includes(t));
        ui.del(kc('แถบบอกยอดที่ขาด'));
        a.insertBefore(kc('เทสต์จอมือถือ'), a.lastElementChild);
        ui.css([a, b], { overflow: 'visible' });
        ui.text(b.querySelector('.kh .mut'), '1/1');
        ui.text(ui.$$('.ph .mut')[1], 'เสร็จ 2 จาก 5');
      },
      async run(ui) {
        const [a, b] = ui.$$('.kcol'),
          card = ui.$$('.kc').find((x) => x.textContent.includes('เทสต์จอมือถือ')),
          add = b.lastElementChild;
        let line;
        await ui.wait(150);
        await Promise.all([
          ui.drag(card, add, { x: 0.55, y: 0.3, tx: 0.5, ty: 1.1, ms: 850 }),
          (async () => {
            await ui.wait(1250);
            line = ui.add(
              b,
              '<div style="height:3px;margin:-4px 4px 1px;border-radius:2px;background:var(--accent)"></div>',
              add,
            );
          })(),
        ]);
        await ui.tap();
        ui.del(line);
        await ui.flip(
          [card, add, a.lastElementChild],
          () => {
            b.insertBefore(card, add);
            ui.css(card, { transform: '', zIndex: '' });
          },
          { ms: 320 },
        );
        ui.text(a.querySelector('.kh .mut'), '1/1');
        ui.text(b.querySelector('.kh .mut'), '2/2');
        await ui.wait(250);
        await ui.rest();
        await ui.look(innerWidth < 700 ? [21.6, 50.7, 78, 41.7] : [5.7, 50.7, 94, 41.7]);
        await ui.ring(card.querySelector('.row.mut'), { hold: 800 });
        await ui.ring(ui.$$('.card.con')[2].querySelector('.ch b'), { hold: 1000 });
      },
    },
  ],
};
