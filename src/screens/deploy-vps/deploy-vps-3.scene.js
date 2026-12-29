// ย้าย server ทีละกลุ่ม: กลุ่ม 3
import { html } from '../../js/core/html.js';

const phone = () => innerWidth < 700,
  ROWS = 48250,
  num = (n) => Math.round(n).toLocaleString('en-US');
const TICK =
    '<svg class="ic" width="14" height="14" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  SMALL = html`
    <svg class="ic" width="13" height="13" viewBox="0 0 24 24"
        style="margin: 2px auto 0; stroke-width: 3.4; color: var(--ok); visibility: hidden">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  `;
/* the line lies there faintly first and gets its colour when something really goes along it */
const ways = (ui, ids) =>
  ids.forEach((id) => {
    const p = ui.$(id),
      g = p.cloneNode();
    g.removeAttribute('id');
    g.style.opacity = 0.22;
    p.before(g);
    ui.hide(p);
  });
const go = async (ui, id, ms = 400) => {
  const p = ui.$(id),
    mk = (n) => document.createElementNS(p.namespaceURI, n),
    m = mk('mask'),
    c = mk('path'),
    k = 'way-' + p.id;
  Object.entries({ id: k, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 1280, height: 800 }).forEach(
    ([a, v]) => m.setAttribute(a, v),
  );
  c.setAttribute('d', p.getAttribute('d'));
  c.style.cssText = 'stroke:#fff;stroke-width:16;fill:none';
  m.append(c);
  p.before(m);
  p.setAttribute('mask', `url(#${k})`);
  ui.css(p, { visibility: '' });
  await ui.draw(c, { ms });
  p.removeAttribute('mask');
  ui.del(m);
};
/* small things that go along a straight line one after the other: people (round) or data (square) */
const flow = async (ui, x0, x1, y, { n = 3, gap = 260, ms = 620, square } = {}) => {
  const l = Array.from({ length: n }, () =>
    ui.add(
      'screen-body',
      html`
        <i style="position: absolute; left: 0; top: 0; width: 12px; height: 12px;
                border-radius: ${square ? 2 : 6}px; border: 2px solid #fff; background: var(--a);
                box-shadow: 0 0 0 1.5px var(--a); opacity: 0"></i>
      `,
      '#data-label',
    ),
  );
  await ui.run(
    l,
    {
      transform: [x0, x0 + (x1 - x0) * 0.12, x0 + (x1 - x0) * 0.88, x1].map(
        (x) => `translate(${x - 6}px,${y - 6}px)`,
      ),
      opacity: [0, 1, 1, 0],
      offset: [0, 0.12, 0.88, 1],
    },
    { ms, gap, ease: 'linear' },
  );
  ui.del(l);
};
/* which of the 7 steps group 3 is on */
const step = (ui, n) => {
  for (let i = 1; i <= 7; i++) {
    const e = ui.$('#stp-' + i);
    ui.cls(e, i < n ? 'done' : i === n ? 'cur' : '', 'done cur');
    ui.html(e.querySelector('.n'), i < n ? TICK : String(i));
  }
  ui.$('#steps .hd').firstChild.data = `กลุ่ม 3 อยู่ขั้นที่ ${n} จาก 7`;
};
const side = (ui, b, s) => {
  ui.text('#new-g3 .nm b', b);
  ui.text('#new-g3 .nm span', s);
};
/* people still go to the old server */
const before = (ui) => {
  ways(ui, ['#l-dns-3-new', '#l-data-3']);
  ui.hide('#back-label');
  const [a, b] = ui.$$('#sw-3 span');
  ui.cls(a, 'sel');
  ui.cls(b, '', 'sel');
  const o = ui.$('#l-dns-3-old');
  ui.css(o, { stroke: 'var(--a)', strokeWidth: 2, strokeDasharray: 'none' });
  o.setAttribute('marker-end', 'url(#d3-arA)');
};

export default {
  points: [
    {
      /* 1 หยุดรับข้อมูลครู่เดียว ส่งข้อมูลรอบสุดท้าย นับจนเท่ากัน แล้วสวิตช์ DNS ถึงเลื่อนไปเครื่องใหม่ */
      set(ui) {
        before(ui);
        step(ui, 4);
        side(ui, 'ลองผ่านแล้ว', 'รอข้อมูลรอบสุดท้าย');
        ui.html(
          '#data-label',
          '<b style="font-weight:600">ข้อมูลรอบสุดท้าย</b><br><span class="n3">ยังไม่ได้ส่ง</span>',
        );
        ui.add(
          'screen-body',
          html`
            <div class="lab hint" style="left: 488px; width: 304px; text-align: center; top: 311px">
              ยังไม่สลับ รอให้ข้อมูลเท่ากันก่อน
            </div>
          `,
          '#data-label',
        );
      },
      async run(ui) {
        const n = ui.$('.n3'),
          old = ui.$('#l-dns-3-old'),
          back = ui.$('#back-label'),
          [a, b] = ui.$$('#sw-3 span');
        await flow(ui, 546, 452, 356, { n: 3, gap: 230, ms: 480 });
        /* writing stops on the old side for a moment, so nothing changes while it is copied */
        ui.text(back, 'หยุดครู่เดียว');
        ui.css(old, { stroke: 'var(--l2)' });
        old.removeAttribute('marker-end');
        await Promise.all([
          ui.show(back, { from: 'fade', ms: 240 }),
          ui.tween('#old-g3 .tiles', { opacity: '0.4' }, { ms: 300 }),
        ]);
        await Promise.all([
          go(ui, '#l-data-3', 420),
          flow(ui, 452, 828, 427, { n: 8, gap: 185, ms: 720, square: true }),
          ui.wait(380).then(() => ui.count(n, ROWS, { ms: 1500, fmt: (x) => `ส่งแล้ว ${num(x)} แถว` })),
        ]);
        ui.html(n, `<span style="color:var(--ok);font-weight:600">${num(ROWS)} = ${num(ROWS)}</span>`);
        ui.leave('.hint', { ms: 200 }).catch(() => {});
        await ui.ring('#data-label', { pad: 3, hold: 780 });
        /* equal on both sides: now the sign may turn */
        step(ui, 5);
        const t = ui.add(
          '#sw-3',
          '<i style="position:absolute;left:0;top:0;width:50%;height:100%;background:var(--a)"></i>',
          a,
        );
        ui.css([a, b], { position: 'relative', background: 'none' });
        await Promise.all([
          ui.tween(t, { left: '91px' }, { ms: 460, ease: 'cubic-bezier(.5,.05,.2,1)' }),
          ui.tween(a, { color: 'rgb(106, 110, 118)' }, { ms: 300 }),
          ui.tween(b, { color: 'rgb(255, 255, 255)' }, { ms: 300 }),
        ]);
        ui.del(t);
        ui.cls(a, '', 'sel');
        ui.cls(b, 'sel');
        ui.css([a, b], { position: '', background: '', color: '' });
        ui.css(old, { stroke: '', strokeWidth: '', strokeDasharray: '' });
        old.setAttribute('marker-end', 'url(#d3-arT)');
        ui.text(back, 'ถอยกลับได้');
        await go(ui, '#l-dns-3-new', 320);
        side(ui, 'ลองผ่านแล้ว', 'คนเข้าเว็บกำลังย้ายตามมา');
        await Promise.all([
          flow(ui, 734, 828, 356, { n: 5, gap: 230, ms: 480 }),
          ui.show(back, { from: 'fade', ms: 300 }),
        ]);
        ui.text(n, 'นับแล้วเท่ากันสองฝั่ง');
      },
    },
    {
      /* 2 เปิดบนเครื่องใหม่ครบ 16 ตัว เข้าไปลองเองทีละตัว ระหว่างนั้นคนยังเข้าเครื่องเดิม */
      set(ui) {
        before(ui);
        step(ui, 2);
        side(ui, 'กำลังเปิดทีละตัว', 'ยังไม่มีคนเข้าเครื่องนี้');
        ui.html('#data-label', '<b style="font-weight:600">ข้อมูลรอบสุดท้าย</b><br>ยังไม่ถึงขั้นนี้');
        ui.css('#data-label', { color: 'var(--t3)' });
        ui.$$('#new-g3 .site').forEach((e) => {
          ui.css(e, { borderStyle: 'dashed', borderColor: 'var(--a2)', background: 'none' });
          ui.css(e.firstElementChild, { borderColor: 'transparent' });
          ui.add(e, SMALL);
        });
      },
      async run(ui) {
        const t = ui.$$('#new-g3 .site'),
          v = t.map((e) => e.lastElementChild),
          small = phone(),
          here = [16, 77.6, 27.2, 19.2];
        /* visitors keep going to the old server the whole time */
        const people = flow(ui, 546, 452, 356, { n: 11, gap: 480, ms: 560 });
        const work = async () => {
          await ui.wait(260);
          ui.look(small ? [64.6, 39.2, 32.2, 19.2] : [1.6, 38.4, 96.8, 60]).catch(() => {});
          await ui.wait(small ? 640 : 480);
          for (const e of t) {
            ui.css(e, { borderStyle: '', borderColor: '', background: '' });
            ui.css(e.firstElementChild, { borderColor: '' });
            await ui.wait(48);
          }
          step(ui, 3);
          side(ui, 'เปิดครบแล้ว เข้าไปลองเอง', 'ยังไม่มีคนเข้าเครื่องนี้');
          await ui.wait(420);
          for (let i = 0; i < 16; i++) {
            ui.text('#new-g3 .nm b', `ลองผ่าน ${i + 1} จาก 16`);
            ui.show(v[i], { from: 'scale', ms: 160 }).catch(() => {});
            await ui.wait(i < 3 ? 220 : 95);
          }
          await ui.wait(260);
          side(ui, 'ลองผ่านแล้วครบ 16 ตัว', 'ยังไม่มีคนเข้าเครื่องนี้');
          if (small) await ui.look(here);
          step(ui, 4);
          await ui.wait(150);
          await ui.ring(small ? '#stp-3' : '#sw-3', { pad: small ? -3 : 5, hold: 1000 });
        };
        await Promise.all([people, work()]);
      },
    },
  ],
};
