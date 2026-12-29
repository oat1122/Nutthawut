// Superlist: หน้าสินค้าของฝ่ายผลิต
import { html } from '../../js/core/html.js';

const tiny = (ui) => ui.isSmall();
const go = (ui, r) => {
  if (tiny(ui)) ui.camera.look(null);
  return ui.look(r);
};
/* สำเนาของตัวเลขลอยจากที่หนึ่งไปอีกที่ เพื่อบอกว่าค่านี้มาจากไหน */
const fly = async (ui, from, to, { ms = 620, x = 0 } = {}) => {
  if (ui.isInstant) return;
  const a = ui.box(from),
    b = ui.box(to),
    st = getComputedStyle(from);
  const c = ui.add(
    'screen-root',
    html`
      <b style="position: absolute; left: ${a.x}%; top: ${a.y}%; font-size: ${st.fontSize}; font-weight: 600;
              color: ${st.color}; white-space: nowrap; font-family: Anuphan,sans-serif;
              font-variant-numeric: tabular-nums; z-index: 5"></b>
    `,
  );
  c.textContent = (from.firstChild.data || from.textContent).trim();
  const dx = (b.x - a.x) * 12.8 + x,
    dy = (b.y - a.y) * 8;
  await ui.run(
    [c],
    [
      { transform: 'none', opacity: 1 },
      { transform: `translate(${dx * 0.92}px,${dy * 0.92}px)`, opacity: 1, offset: 0.8 },
      { transform: `translate(${dx}px,${dy}px)`, opacity: 0 },
    ],
    { ms, ease: 'cubic-bezier(.45,.05,.2,1)' },
  );
  c.remove();
};
const SELL = [240, 195, 165],
  baht = (n) => '฿' + n.toFixed(2);

export default {
  points: [
    {
      /* 1 ไล่จากสั่งน้อยไปสั่งเยอะ ราคาจากขั้นบนเลื่อนลงมาแล้วลดลง พร้อมบอกว่าถูกลงกี่เปอร์เซ็นต์ */
      set(ui) {
        ui.$$('.tr.r b, .tr.r em').forEach((e) => {
          e.innerHTML = `<span style="display:inline-block">${e.textContent}</span>`;
        });
        ui.hide(
          ui
            .$$('.tr.r')
            .slice(1)
            .flatMap((r) => [...r.children].slice(2)),
        );
      },
      async run(ui) {
        const small = tiny(ui),
          r = ui.$$('.tr.r'),
          at = (i) => ({
            price: r[i].querySelector('b span'),
            off: r[i].querySelector('em span'),
            n: r[i].firstElementChild,
          });
        await ui.wait(200);
        if (!small) await ui.to(at(0).n, { x: 0.2, y: 0.7, stay: 150 });
        else await ui.ring(at(0).price, { pad: 4, hold: 350 });
        for (const i of [1, 2]) {
          const { price, off, n } = at(i),
            from = SELL[i - 1],
            to = SELL[i],
            step = r[i].offsetTop - r[i - 1].offsetTop,
            pct = (p) => (p < SELL[0] ? '-' + ((1 - p / SELL[0]) * 100).toFixed(0) + '%' : '—');
          price.textContent = baht(from);
          off.textContent = pct(from);
          if (!small) await ui.to(n, { x: 0.2, y: 0.7, stay: 60 });
          ui.css(price.parentNode, { visibility: '' });
          await ui.run(
            [price],
            { transform: [`translateY(${-step}px)`, 'none'], opacity: [0.5, 1] },
            { ms: 420 },
          );
          ui.css(off.parentNode, { visibility: '' });
          await Promise.all([
            ui.count(price, to, { from, ms: 640, fmt: baht }),
            ui.count(off, to, { from, ms: 640, fmt: pct }),
            ui.run([off], { opacity: [0, 1] }, { ms: 200 }),
          ]);
          await ui.wait(i === 1 ? 260 : 150);
        }
        await ui.ring(at(2).off, { pad: small ? 4 : 5, hold: 1150 });
      },
    },
    {
      /* 2 ทุนต่ำสุดของแต่ละขั้นขึ้นสีเขียวทีละขั้น ใครเขียวมากสุดขึ้นช่องแรก แล้วค่อยดูว่าใครผลิตเร็วสุด */
      set(ui) {
        const [a, b] = ui.$$('.cp');
        ui.cls(ui.$$('.bst'), '', 'bst');
        ui.cls(a, '', 'g');
        ui.hide([a, b].flatMap((c) => [...c.children].slice(1)));
      },
      async run(ui) {
        const small = tiny(ui),
          [a, b] = ui.$$('.cp'),
          td = ui.$$('.sc tbody tr').map((r) => [...r.children]),
          win = [td[2][1], td[1][2], td[1][3]],
          lead = td[2][5];
        if (small) await go(ui, [41, 59, 38, 34.5]);
        else await ui.wait(150);
        for (const c of win) {
          ui.cls(c, 'bst');
          await Promise.all([
            ui.run([c], { color: ['#18181b', '#059669'] }, { ms: 250 }),
            ui.ring(c, { pad: 0, hold: 520 }),
          ]);
        }
        /* Lanmei Ware ถูกสุดสองขั้น: เลขเขียวสองตัวขึ้นไปที่ช่องสรุป */
        await ui.wait(120);
        await Promise.all([fly(ui, win[1], a.children[1]), fly(ui, win[2], a.children[1], { x: 52 })]);
        ui.cls(a, 'g');
        await Promise.all([
          ui.run([a], { backgroundColor: ['#fff', '#ecfdf5'] }, { ms: 260 }),
          ui.show([...a.children].slice(1), { ms: 280, gap: 60 }),
        ]);
        await ui.wait(small ? 450 : 350);
        if (small) await go(ui, [54.2, 59, 38, 34.5]);
        /* ระยะผลิต: สั้นสุดคือทองกวาว */
        await ui.ring(lead, { pad: 1, hold: 480 });
        await fly(ui, lead, b.children[2]);
        await ui.show([...b.children].slice(1), { ms: 280, gap: 60 });
        if (small) {
          await go(ui, [41, 58.9, 26.2, 10.4]);
          await ui.wait(400);
        } else await ui.ring(b, { pad: 2, hold: 900 });
      },
    },
  ],
};
