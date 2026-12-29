// colap: ทราฟฟิก คำขอเดินทางจากโปรแกรมไปถึงเครื่องอย่างไร
import { html } from '../../js/core/html.js';

const narrow = (ui) => ui.isSmall();
const T = (x, y) => `translate(${x}px, ${y}px)`,
  at = (ui, s) => {
    const p = ui.box('.pipe'),
      b = ui.box(s);
    return { x: (b.x - p.x) * 12.8, y: (b.y - p.y) * 8, w: b.w * 12.8, h: b.h * 8 };
  };
/* one waiting request; the colour says who sent it */
const dot = (ui, c) =>
  ui.add(
    '.pipe',
    html`
      <span class="dt"
          style="position: absolute; left: 0; top: 0; z-index: 3; width: 18px; height: 18px;
              border-radius: 50%; background: var(--${c}); color: #fff; display: grid; place-items: center;
              visibility: hidden">
        <svg style="width: 12px; height: 12px; stroke-width: 2.5"><use href="#me" /></svg>
      </span>
    `,
  );
const machine = (ui, n, c, x, y) =>
  ui.add(
    '.pipe',
    html`
      <span class="bd num mc"
          style="position: absolute; left: 0; top: 0; transform: ${T(x, y)}; padding: 0 7px; background: #fff">
        <svg style="width: 13px; height: 13px; color: var(--blue)"><use href="#srv" /></svg>
        ${n}
        <i style="width: 8px; height: 8px; border-radius: 50%; background: var(--${c})"></i>
      </span>
    `,
  );
const busy = (ui, run, wait) => {
  const q = ui.$$('.st')[1];
  ui.text(q.querySelector('.v'), `${run}/8`);
  ui.html(q.querySelector('.nn'), `ตอนนี้กำลังตอบ ${run}<br>รอ ${wait}`);
};
const same = (ui, n) => ui.html(ui.$$('.st')[2].querySelector('.nn'), `อยู่เดิม ${n}<br>ย้ายเครื่อง 118`);
/* the flow chart: names and bars stand in three columns, lines go from one to the next */
const flow = (ui) => {
  const l = ui.$$('.sk > rect'),
    t = ui.$$('.sk > text'),
    p = ui.$$('.sk path');
  return {
    bars: [l.slice(0, 7), l.slice(7, 14), l.slice(14)],
    names: [t.slice(0, 7), t.slice(7, 14), t.slice(14)],
    lines: [p.slice(0, 19), p.slice(19)],
  };
};

export default {
  points: [
    {
      /* 1 คนหนึ่งส่งรัว คนที่มาทีหลังได้แทรกตามรอบ แล้วแต่ละคนกลับไปเครื่องเดิมของตัวเอง */
      set(ui) {
        ui.css('.pipe', { position: 'relative' });
        busy(ui, 6, 0);
        same(ui, '1,412');
        const c = at(ui, ui.$$('.st')[2]),
          v = at(ui, ui.$$('.st .v')[2]);
        machine(ui, 1, 'blue', c.x + c.w - 63, v.y + 4);
        machine(ui, 2, 'orange', c.x + c.w - 63, v.y + 31);
      },
      async run(ui) {
        const c = at(ui, ui.$$('.st')[1]),
          v = at(ui, ui.$$('.st .v')[1]),
          y = v.y + 8,
          slot = (i) => T(c.x + c.w - 30 - i * 19.5, y),
          [m1, m2] = ui.$$('.mc');
        let q = [];
        const order = (l, ms = 320) => {
          q = l;
          return Promise.all(l.map((d, i) => ui.tween(d, { transform: slot(i) }, { ms })));
        };
        const come = (c1, i) => {
          const d = dot(ui, c1);
          d.style.transform = slot(i);
          ui.show(d, { from: 'left', ms: 220 }).catch(() => {});
          return d;
        };
        await ui.wait(150);
        /* one person sends three in a row */
        const a = [];
        for (let i = 0; i < 3; i++) {
          a.push(come('blue', i));
          busy(ui, 6, i + 1);
          await ui.wait(190);
        }
        await ui.wait(260);
        /* two others come later: each is served before the first person's second request */
        const b = come('orange', 3);
        busy(ui, 6, 4);
        await ui.wait(330);
        await order([a[0], b, a[1], a[2]]);
        await ui.wait(90);
        const e = come('aqua', 4);
        busy(ui, 6, 5);
        await ui.wait(330);
        await order([a[0], b, e, a[1], a[2]]);
        await ui.wait(260);
        /* a place gets free: the first in line goes to the machine that already knows this conversation */
        const go = async (m, left, n) => {
          busy(ui, 5, q.length);
          await ui.wait(170);
          const d = q[0],
            to = at(ui, m),
            rest = q.slice(1);
          busy(ui, 6, rest.length);
          await Promise.all([
            ui.tween(d, { transform: T(to.x + to.w - 20, to.y + 2) }, { ms: 560 }),
            ui.wait(130).then(() => order(rest)),
          ]);
          const col = d.style.background;
          ui.del(d);
          ui.css(m, { boxShadow: `0 0 0 2px ${col}` });
          same(ui, n);
          await ui.wait(140);
        };
        await go(m1, 4, '1,413');
        await go(m2, 3, '1,414');
        await ui.wait(800);
        await ui.leave([...ui.$$('.dt'), m1, m2], { ms: 320 });
        ui.del('.dt');
        ui.del('.mc');
      },
    },
    {
      /* 2 เส้นค่อย ๆ ไหลจากโปรแกรมไปโมเดล ไปเครื่อง แล้วชี้เทียบเส้นหนากับเส้นบาง */
      set(ui) {
        const f = flow(ui),
          n = narrow(ui);
        ui.hide([...f.lines[1], ...f.bars[2], ...f.names[2]]);
        if (!n) {
          ui.hide([...f.lines[0], ...f.bars[1], ...f.names[1]]);
          f.names[0].forEach((t) => ui.text(t.querySelector('tspan'), '0'));
        }
        ui.css(ui.$('.sk').parentElement, { position: 'relative' });
      },
      async run(ui) {
        const f = flow(ui),
          n = narrow(ui),
          real = ui.first('.sk tspan'),
          up = (l, k) =>
            l.forEach((t, i) => ui.count(t.querySelector('tspan'), real[k + i], { ms: 760 }).catch(() => {}));
        const column = (i) => {
          up(f.names[i], i * 7);
          return Promise.all([
            ui.show(f.bars[i], { from: 'fade', ms: 260 }),
            ui.show(f.names[i], { from: 'fade', ms: 260 }),
          ]);
        };
        await ui.wait(120);
        if (!n) {
          up(f.names[0], 0);
          await Promise.all([ui.draw(f.lines[0], { ms: 700, gap: 12 }), ui.wait(520).then(() => column(1))]);
        }
        await Promise.all([ui.draw(f.lines[1], { ms: 700, gap: 28 }), ui.wait(520).then(() => column(2))]);
        await ui.wait(120);
        /* pointing at a line shows who sent how many to where */
        const tip = async (x, y, mx, my, way, num, hold) => {
          const p = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          p.setAttribute('cx', x);
          p.setAttribute('cy', y);
          p.setAttribute('r', 1);
          p.setAttribute('fill', 'none');
          ui.$('.sk').append(p);
          const was = ui.root.querySelector('.tp');
          await ui.to(p, { x: 0.5, y: 0.5, stay: 40 });
          if (was) ui.del(was);
          const box = ui.$('.sk').parentElement,
            o = ui.box(box),
            s = ui.box('.sk');
          const t = ui.add(
            box,
            html`
              <div class="tp num"
                  style="position: absolute; z-index: 4; left: ${(s.x - o.x) * 12.8 + mx + 9}px;
                      top: ${(s.y - o.y) * 8 + my + 9}px; padding: 7px 12px; border-radius: 12px;
                      background: oklch(1 0 0 / 94%); border: 1px solid var(--gbs);
                      box-shadow: 0 8px 24px -8px oklch(0 0 0 / 22%); font-size: 14px; line-height: 20px;
                      white-space: nowrap">
                <b style="font-weight: 500">${way}</b>
                <div class="m">${num} คำขอ</div>
              </div>
            `,
          );
          p.remove();
          await ui.show(t, { from: 'fade', ms: 160 });
          await ui.wait(hold);
        };
        if (n) {
          await tip(598, 172, 628, 179.9, 'typhoon-30b → เครื่อง 1 · A100', 694, 1100);
          await tip(600, 247, 628, 231, 'typhoon-30b → เครื่อง 3 · L4', 244, 1250);
        } else {
          await tip(276, 40, 306, 46.9, 'Cline → gemma4-12b-coder', 612, 1100);
          await tip(389, 292.5, 306, 206.2, 'Cline → claude-sonnet', 74, 1250);
        }
        await Promise.all([ui.leave('.tp', { ms: 220 }), ui.rest()]);
        ui.del('.tp');
      },
    },
  ],
};
