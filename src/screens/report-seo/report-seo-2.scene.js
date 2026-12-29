// SEO Prime: รายงานที่ลูกค้าเห็น ยอดคนเข้าเว็บกับคำค้นที่ขยับ
import { html } from '../../js/core/html.js';
import { whole } from '../../js/stage/scene-parts.js';

/* runs fn(0..1) frame by frame, or only the end when motion is off */
const glide = async (ui, ms, fn) => {
  const n = ui.isInstant ? 0 : Math.round(ms / 20);
  for (let i = 1; i <= n; i++) {
    const t = i / n;
    fn(t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
    await ui.wait(16);
  }
  fn(1);
};
const chart = (ui) => {
  const s = ui.$('#cone > svg'),
    p = [...s.querySelectorAll('path')],
    f = (c) => p.find((x) => (x.getAttribute('stroke') || x.getAttribute('fill')) === c);
  return {
    s,
    line: f('#6c68e8'),
    area: f('url(#g)'),
    band: f('#31fb4c'),
    dash: f('#059669'),
    zone: s.querySelector('rect'),
    word: [...s.querySelectorAll('text')].find((x) => x.textContent === 'คาดการณ์'),
    rule: s.querySelector('line[stroke="#9592ff"]'),
    dot: s.querySelector('circle'),
    tip: ui.$('#cone > div'),
  };
};
const big = (ui) => ui.$$('#traffic b.num'); /* ล่าสุด, ตั้งแต่, คาดการณ์ */

/* คำค้นเทียบ 7 วันก่อน: อันดับวันนี้เท่าเดิม ต่างที่อันดับเดิม */
const UP = 'm5 12 7-7 7 7M12 19V5',
  DOWN = 'M12 5v14M19 12l-7 7-7-7';
const row = (now, name, was, note) => {
  const up = was > now,
    top = now <= 3;
  return html`
    <span class="rk" style="background: ${top ? '#31fb4c' : '#eeedff'}">
      <span style="font-size: 13px; color: ${top ? '#2f2f2f' : '#475569'}">อันดับ</span>
      <b class="num">${now}</b>
    </span>
    <span style="flex: 1; min-width: 0; line-height: 1.4">
      <span style="display: block; font-weight: 500; white-space: nowrap">${name}</span>
      <span class="cap num" style="white-space: nowrap">เดิมอันดับ ${was}${note ? ' · ' + note : ''}</span>
    </span>
    <span class="b ${up ? 'g' : 'bd'} num" style="gap: 3px; font-weight: 600; padding: 0 9px; height: 26px">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"
          stroke-linecap="round" stroke-linejoin="round">
        <path d="${up ? UP : DOWN}" />
      </svg>
      ${Math.abs(was - now)}
    </span>
  `;
};

/* การ์ดสี่ใบด้านบนเทียบช่วงเดียวกับรายการคำค้น */
const cards = (ui, chips, caps) =>
  ui.$$('.kpi').forEach((k, i) => {
    k.querySelector('.b.num').lastChild.data = chips[i];
    k.querySelector('.cap[style*="margin-top"]').textContent = caps[i];
  });

export default {
  points: [
    {
      /* 1 เส้นคนเข้าเว็บวิ่งมาถึงวันนี้พร้อมตัวเลข แล้วกางช่วงคาดการณ์ต่อไปอีก 30 วัน */
      set(ui) {
        const c = chart(ui),
          [now, since, next] = big(ui);
        ui.hide([c.line, c.area, c.band, c.dash, c.zone, c.word, c.rule, c.dot, c.tip, next]);
        ui.text(now, '2,140');
        ui.text(since, '+0%');
      },
      async run(ui) {
        const c = chart(ui),
          [now, since, next] = big(ui),
          all = c.line.getTotalLength(),
          X0 = 40,
          X1 = 297.6;
        /* where the line stands at every x */
        const at = Array.from({ length: 401 }, (_, i) => c.line.getPointAtLength((all * i) / 400)),
          y = (x) => (at.find((p) => p.x >= x - 0.01) || at[400]).y;
        ui.css([c.line, c.area, c.dot], { visibility: '' });
        /* the two numbers above the chart move with the line, so they belong in the picture */
        if (innerWidth >= 700) ui.camera.look([23.2, 37.4, 47.4, 55]);
        await glide(ui, 1900, (t) => {
          const x = X0 + (X1 - X0) * t,
            cut = `inset(-14px ${((1 - t) * 100).toFixed(2)}% -14px -14px)`,
            v = t === 1 ? 3720 : ((292 - y(x)) * 4400) / 280;
          c.line.style.clipPath = c.area.style.clipPath = t === 1 ? '' : cut;
          c.dot.setAttribute('cx', x);
          c.dot.setAttribute('cy', y(x));
          now.textContent = whole(v);
          since.textContent = `+${Math.max(0, Math.round((v / 2140 - 1) * 100))}%`;
        });
        ui.show(c.rule, { from: 'fade', ms: 260 });
        await ui.show(c.tip, { from: 'fade', ms: 260 });
        await ui.wait(420);
        /* from here on it is a guess: the green part opens to the right */
        ui.css([c.zone, c.band, c.dash, next], { visibility: '' });
        ui.show(c.word, { from: 'fade', ms: 900 });
        await glide(ui, 1500, (t) => {
          const cut = t === 1 ? '' : `inset(-6px ${((1 - t) * 100).toFixed(2)}% -6px 0)`,
            v = 3720 + 127 * t;
          for (const e of [c.zone, c.band, c.dash]) e.style.clipPath = cut;
          next.textContent = `~${whole(v)} (+${((v / 3720 - 1) * 100).toFixed(1)}%)`;
        });
        if (innerWidth < 700) ui.camera.look([40.8, 50, 31.5, 30]);
        await ui.to(c.s, { x: 562 / 586, y: 49 / 318, stay: 0 });
        const NS = 'http://www.w3.org/2000/svg',
          put = (n, a) => {
            const e = document.createElementNS(NS, n);
            for (const k in a) e.setAttribute(k, a[k]);
            c.s.insertBefore(e, c.dot);
            return e;
          };
        put('line', { x1: 564, x2: 564, y1: 12, y2: 292, stroke: '#9592ff', 'stroke-dasharray': '3 4' });
        const end = put('circle', {
          cx: 564,
          cy: 47.2,
          r: 5.5,
          fill: '#fff',
          stroke: '#059669',
          'stroke-width': 2.5,
        });
        ui.html(
          c.tip,
          html`
            23 ม.ค. 2027 <b style="font-weight: 600; margin-left: 6px">~3,847 คน</b> <span style="opacity: .8;
                    margin-left: 4px">
              (3.6K–4.1K)
            </span>
          `,
        );
        ui.css(c.tip, { left: '554px', top: '82px' });
        await Promise.all([
          ui.show(c.tip, { from: 'right', ms: 260 }),
          ui.run([end], { opacity: [0, 1] }, { ms: 160 }),
        ]);
        await ui.wait(1100);
      },
    },
    {
      /* 2 เปลี่ยนช่วงเวลาเป็น 30 วัน แล้วรายการคำค้นสลับที่ใหม่: ขึ้นอยู่บน ตกอยู่ล่าง */
      set(ui) {
        const r = ui.$$('#movers .mv'),
          box = r[0].parentNode,
          [d7, d30] = ui.$$('#period span');
        ui.cls(d7, 'on');
        ui.cls(d30, '', 'on');
        r.forEach((e) => {
          e.was = e.innerHTML;
        });
        ui.gone([r[3], r[5]]);
        ui.html(r[2], row(14, 'ผ้ากันเปื้อนปักชื่อร้าน', 18));
        ui.html(r[1], row(7, 'เสื้อพนักงานคาเฟ่', 10));
        ui.html(r[0], row(3, 'ผ้ากันเปื้อนบาริสต้า', 5, 'ติด Top 3 แล้ว'));
        ui.html(r[4], row(24, 'หมวกบาริสต้า', 23));
        const a = ui.add(box, `<div class="mv">${row(18, 'เสื้อยืดสกรีนโลโก้', 16)}</div>`),
          b = ui.add(box, `<div class="mv">${row(27, 'ถุงผ้าพิมพ์ลาย', 26)}</div>`);
        box.append(r[2], r[1], r[0], a, r[4], b, r[3], r[5]);
        ui.text(ui.$$('#movers .cap.num')[0], 'เทียบกับ 7 วันก่อน · ขึ้น 9 คำ ลง 5 คำ');
        cards(ui, ['+1.6%', 'ดีขึ้น 0.8', '2 คำ', '1'], ['vs 7 วันก่อน', 'จาก 15.0', 'vs 7 วันก่อน', 'vs 7 วันก่อน']);
      },
      async run(ui) {
        const list = ui.$$('#movers .mv')[0].parentNode,
          [r2, r1, r0, a, r4, b, r3, r5] = [...list.children],
          [d7, d30] = ui.$$('#period span'),
          phone = innerWidth < 700;
        if (!phone) ui.camera.look([68, 7, 31, 71]);
        await ui.click(d30, { ms: 700, stay: 80, after: 0 });
        ui.cls(d7, '', 'on');
        ui.cls(d30, 'on');
        cards(
          ui,
          ['+5.7%', 'ดีขึ้น 3.4', '6 คำ', '3'],
          ['vs 30 วันก่อน', 'จาก 17.6', 'vs 30 วันก่อน', 'vs 30 วันก่อน'],
        );
        if (phone) await ui.look([72.6, 44.8, 26, 23.4]);
        ui.text(ui.$$('#movers .cap.num')[0], 'เทียบกับ 30 วันก่อน · ขึ้น 17 คำ ลง 6 คำ');
        await ui.leave([a, b], { to: 'left', ms: 200 });
        const stay = [r0, r1, r2, r4],
          fresh = [r3, r5];
        const glided = ui.flip(
          stay,
          () => {
            ui.gone([a, b]);
            list.append(r0, r1, r2, r3, r4, r5);
            stay.forEach((e) => ui.html(e, e.was));
            ui.css(fresh, { display: '' });
          },
          { ms: 780 },
        );
        await Promise.all([
          glided,
          ui.show(fresh, { from: 'right', ms: 420, gap: 90 }),
          ui.run(
            stay.map((e) => e.lastElementChild),
            { transform: ['scale(.7)', 'scale(1.08)', 'none'] },
            { ms: 520, gap: 60 },
          ),
        ]);
        await ui.rest();
        if (!phone) await ui.look([72.6, 37.2, 26, 55]);
        await ui.ring(r0, { pad: 2, hold: 1150 });
        await ui.ring(r3, { pad: 2, hold: 1250 });
      },
    },
  ],
};
