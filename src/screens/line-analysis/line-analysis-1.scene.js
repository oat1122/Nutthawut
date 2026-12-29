// LINE Sales Analysis: ภาพรวมงานขาย
import { html } from '../../js/core/html.js';
export default {
  points: [
    {
      /* 1 สามเรื่อง คิดยอดของแต่ละเรื่อง เรียงจากมากไปน้อย แล้วบวกเป็นยอดรวม */
      set(ui) {
        const f = ui.$$('.f');
        ui.$('.two > .card:first-child').insertBefore(f[2], f[0]);
        ui.css(f, { background: '#fff' });
        ui.hide('.f .no');
        ui.css('.f .bar i', { transformOrigin: 'left', transform: 'scaleX(0)' });
        f.forEach((r) => {
          r.querySelector('.amt').firstChild.data = '฿0';
        });
        ui.text('.fh div span', 'รวมราว ฿0 ต่อปี');
      },
      async run(ui) {
        const f = ui.$$('.f'),
          card = f[0].parentNode,
          rows = [f[1], f[2], f[0]],
          val = [420, 310, 180],
          sum = ui.$('.fh div span'),
          k = (n) => '฿' + Math.round(n) + 'K';
        await ui.wait(300);
        await Promise.all(
          rows.map((r, i) => {
            const a = r.querySelector('.amt').firstChild,
              b = r.querySelector('.bar i');
            return Promise.all([
              ui.tween(b, { transform: 'none' }, { ms: 1000 }),
              ui.count(
                {
                  set textContent(t) {
                    a.data = t;
                  },
                  get textContent() {
                    return a.data;
                  },
                  nodeType: 1,
                },
                val[i],
                { ms: 1000, fmt: k },
              ),
            ]);
          }),
        );
        await ui.wait(250);
        await ui.flip(rows, () => rows.forEach((r) => card.insertBefore(r, ui.$('.ff'))), { ms: 700 });
        let was = 0;
        for (const [i, r] of rows.entries()) {
          await Promise.all([
            ui.show(r.querySelector('.no'), { from: 'scale', ms: 300 }),
            ui.count(sum, was + val[i], { from: was, ms: 480, fmt: (n) => 'รวมราว ' + k(n) + ' ต่อปี' }),
          ]);
          was += val[i];
        }
        await ui.ring(sum, { hold: 850 });
        ui.css(rows[0], { transition: 'background-color .15s' });
        await ui.to(rows[0].querySelector('strong'), { x: 0.8, y: 0.6, stay: 0 });
        ui.css(rows[0], { background: '#f4f3ef' });
        await ui.wait(500);
      },
    },
    {
      /* 2 เปลี่ยนกลุ่มลูกค้า แล้วเลขปิดได้ใน 100 คำนวณใหม่ทันที */
      async run(ui) {
        const tg = ui.$$('.tg span'),
          k = ui.$$('.k'),
          one = (n) => n.toFixed(1),
          num = (n) => n.toLocaleString('en-US'),
          up = (i, t) => {
            k[i].querySelector('.kr > .num').lastChild.data = ' ' + t;
          };
        /* ป้าย, ทักมา, ปิดได้ใน 100, เดิม, ปิดได้กี่งาน, ยอดขาย, โตกี่ %, ราคาต่องาน, แท่งกราฟเหลือกี่ส่วน */
        const group = [
          ['ลูกค้าทั้งหมด', 4800, 15.8, 14.2, 758, '฿9.4M', 12, '฿8,200', 1],
          ['ลูกค้าใหม่', 3650, 12.1, 11.5, 443, '฿4.8M', 8, '฿7,600', 0.51],
          ['ลูกค้าเก่า', 1150, 27.4, 22.9, 315, '฿4.6M', 17, '฿9,100', 0.49],
        ];
        const big = k[2].querySelector('b'),
          v = big.firstChild;
        ui.css(big, { width: 'fit-content' });
        ui.css('.card svg g', {
          transformBox: 'fill-box',
          transformOrigin: 'bottom',
          transition: 'transform .45s',
        });
        let at = 15.8;
        const pick = async (i) => {
          await ui.click(tg[i], { still: true, after: 0 });
          ui.cls(tg, '', 'on');
          ui.cls(tg[i], 'on');
          const [name, lead, rate, was, jobs, sale, more, price, part] = group[i],
            base = `ฐาน ${num(lead)} ราย`;
          k.forEach((c, n) => ui.text(c.querySelector('small'), n === 3 ? `ฐาน ${num(jobs)} ราย` : base));
          ui.text(k[0].querySelector('b'), sale);
          k[1].querySelector('b').firstChild.data = num(lead);
          ui.text(k[3].querySelector('b'), price);
          up(0, `+${more}% จากปีก่อน`);
          up(2, 'เดิม ' + one(was));
          ui.text('.meta', `12 เดือนล่าสุด · เทียบ 12 เดือนก่อน · ${name} · ${num(lead)} ราย · ผลออกแล้ว 97%`);
          ui.text('.say b', `${sale} เพิ่มขึ้น ${more}%`);
          ui.$('.ph .d').lastChild.data = ` · ${num(lead)} งาน`;
          ui.css('.card svg g', { transform: `scaleY(${part})` });
          const from = at;
          at = rate;
          await ui.count(
            {
              nodeType: 1,
              set textContent(t) {
                v.data = t;
              },
            },
            rate,
            { from, ms: 480, fmt: one },
          );
        };
        await ui.look([49.7, 7.4, 24.9, 37.3]);
        await pick(1);
        await ui.wait(600);
        await pick(2);
        await ui.ring(big, { hold: 850 });
        await pick(0);
      },
    },
    {
      /* 3 แท่งขึ้นทีละเดือน แล้วชี้ดูรายละเอียดของเดือน */
      set(ui) {
        ui.hide('.card svg g');
      },
      async run(ui) {
        const g = ui.$$('.card svg g');
        await ui.grow(g, { axis: 'y', ms: 600, gap: 48 });
        const box = ui.$('.two > .card:last-child');
        ui.css(box, { position: 'relative' });
        const tip = ui.add(
          box,
          html`
            <div style="position: absolute; top: 140px; width: 236px; background: #fff;
                    border: 1px solid #e4e2d9; border-radius: 9px; padding: 8px 11px; font-size: 13px;
                    line-height: 1.5; box-shadow: 0 14px 30px rgba(13,32,56,.18)"></div>
          `,
        );
        const row = (c, n, v) => html`
          <div style="display: flex; align-items: center; gap: 7px; margin-top: 2px">
            <i style="width: 10px; height: 10px; border-radius: 3px; background: ${c}"></i>
            ${n} · ฿${v}
          </div>
        `;
        const say = (l, t, lead, job, a, b, more) => {
          ui.css(tip, { left: l + 'px' });
          ui.html(
            tip,
            html`
              <b class="num" style="font-weight: 600">${t}</b>
              <div class="num" style="font-weight: 500">${lead}<br>${job}${more ? '<br>' + more : ''}</div>
              <div class="num">${row('#2a78d6', 'งานอื่น ๆ', a)}${row('#a0c2ed', 'งานใหญ่สุดของเดือน', b)}</div>
            `,
          );
        };
        ui.hide(tip);
        await ui.to(g[17], { y: 0.3, stay: 0 });
        say(
          206,
          'พ.ค. 2026 · ยอดขาย ฿940,000',
          'ในช่วงที่เลือก · 421 ลีด',
          'ได้ราคา 288 · ปิดได้ 71 · รอผล 2 งาน',
          '700,000',
          '240,000',
        );
        await ui.show(tip, { from: 'fade', ms: 160 });
        await ui.wait(1300);
        await ui.to(g[23], { y: 0.3, stay: 0 });
        say(
          343,
          'พ.ย. 2026 · ยอดขาย ฿920,000',
          'ในช่วงที่เลือก · 408 ลีด',
          'ได้ราคา 263 · ปิดได้ 64 · รอผล 39 งาน',
          '750,000',
          '170,000',
          'ยังนับไม่ครบ',
        );
        await ui.wait(1400);
        await Promise.all([ui.rest(), ui.leave(tip, { ms: 200 })]);
        await ui.wait(250);
      },
    },
  ],
};
