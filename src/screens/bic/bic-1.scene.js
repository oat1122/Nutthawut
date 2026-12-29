// BIC Back Office: คลังแช่แข็ง ระดับไนโตรเจนรายถัง
import { html } from '../../js/core/html.js';
export default {
  points: [
    {
      /* 1 เซนเซอร์ส่งค่าที่ต่ำกว่าเกณฑ์ 35% แจ้งเตือนเปิดเอง บอกว่าในถังมีอะไร แล้วมีคนรับทราบ */
      set(ui) {
        const one = ui.$$('.tk')[0],
          t = ui.$('.tk.w'),
          l = t.querySelector('line');
        ui.text('.top small', 'BIC สาขาตัวอย่าง · วันพฤหัสบดีที่ 24 ธันวาคม 2569');
        ui.text('.cap', ui.$('.cap').textContent.replace('10:40', '17:35'));
        ui.cls(t, '', 'w');
        ui.cls(t.querySelector('.bg'), 'ok', 'wa');
        ui.text(t.querySelector('.bg'), 'ปกติ');
        ui.text(t.querySelector('.lv span'), '35.1');
        ui.css(t.querySelector('.bar i'), { width: '35.1%' });
        ui.css(t.querySelector('polyline'), { stroke: '#5a2f58' });
        ui.css(t.querySelector('circle'), { fill: '#5a2f58' });
        l.setAttribute('y1', 20);
        l.setAttribute('y2', 20);
        ui.css(one, { boxShadow: '0 0 0 2px var(--ink)' });
        ui.gone('.ch .er');
        ui.gone('.ni.on .ct');
        ui.gone('.al1');
        ui.text('dd', '0');
        const ok = ui.add(
          '.ct2',
          html`
            <div class="calm"
                style="background: #fff; border: 1px solid #9FD3B5; border-radius: 20px; padding: 15px 20px;
                    display: flex; align-items: center; gap: 13px">
              <u style="width: 42px; height: 42px; border-radius: 50%; background: var(--okt);
                      color: var(--ok); display: grid; place-items: center; flex: none; text-decoration: none"></u>
              <div>
                <b style="display: block; font-size: 15.5px; font-weight: 600">ไม่มีแจ้งเตือน LN2 ที่ค้างอยู่</b>
                <span style="font-size: 13.5px; color: var(--mu)">
                  ทุกถังอยู่ในเกณฑ์ปกติ · ระบบตรวจทุกครั้งที่เซนเซอร์ส่งค่า (ทุก 5 นาที)
                </span>
              </div>
            </div>
          `,
          '.cl',
        );
        ok.querySelector('u').append(ui.$('.z svg').cloneNode(true));
      },
      async run(ui) {
        const one = ui.$$('.tk')[0],
          t = ui.$$('.tk')[2],
          q = (s) => t.querySelector(s),
          al = ui.$('.al1');
        await ui.wait(350);
        ui.text('.cap', ui.$('.cap').textContent.replace('17:35', '17:40'));
        await Promise.all([
          ui.count(q('.lv span'), 34.9, { from: 35.1, ms: 460, fmt: (n) => n.toFixed(1) }),
          ui.tween(q('.bar i'), { width: '34.9%' }, { ms: 460 }),
        ]);
        /* ต่ำกว่าเกณฑ์: ถังเปลี่ยนสี การ์ดแจ้งเตือนขึ้นแทน */
        ui.cls(t, 'w');
        ui.cls(q('.bg'), 'wa', 'ok');
        ui.text(q('.bg'), 'เตือน');
        ui.css(q('polyline'), { stroke: '' });
        ui.css(q('circle'), { fill: '' });
        ui.css(one, { boxShadow: '' });
        ui.html('.al1 h3', ui.$('.al1 h3').innerHTML.replace('31%', '34.9%'));
        ui.text('.al1 .t p:not(.k)', 'ระดับ LN2 ต่ำกว่าเกณฑ์เตือน 35% · ปัจจุบัน 34.9% · เปิดเมื่อ 24 ธ.ค. 2569 17:40');
        ui.text('.al1 .t p.k', ui.$('.al1 .t p.k').textContent.replace('5 วัน', '6 วัน'));
        const dd = ui.$$('dd'),
          full = async () => {
            await ui.wait(260);
            await Promise.all([15, 4, 4].map((n, i) => ui.count(dd[i], n, { ms: 620 + i * 90 })));
          };
        await Promise.all([
          ui.flip(
            '.cl',
            () => {
              ui.gone('.calm');
              al.style.display = '';
            },
            { ms: 460 },
          ),
          ui.show(al, { ms: 460 }),
          ui.show(['.ch .er', '.ni.on .ct'], { from: 'scale', ms: 300 }),
          full(),
        ]);
        await ui.ring('dl', { pad: 3, hold: 850 });
        const [ack, give, ...rest] = ui.$$('.z .bt'),
          em = ui.$('.z em'),
          st = ui.$$('.al1 h3 .bg')[1];
        const small = ui.isSmall(); /* บนมือถือกรอบเล็ก ต้องพากล้องลงไปหาปุ่มแล้วกลับขึ้นมา */
        await Promise.all([small && ui.look([21.3, 66.4, 44.7, 17.2]), ui.click(ack)]);
        /* รับทราบแล้ว: มีชื่อกับเวลา ปุ่มถัดไปขึ้นมาแทน */
        ui.text(st, 'รับทราบแล้ว');
        ui.css(st, { background: '#e8eef9', color: '#2b5aa6' });
        ui.html(em, '<span>รับทราบแล้ว · Embryologist 1 · 17:41 น.</span>');
        ui.css(em, { color: '#2b5aa6' });
        ui.css(al, { borderColor: 'var(--line)' });
        ui.gone('.ni.on .ct');
        const say = ui.add(
          'main',
          html`
            <div style="position: absolute; left: 0; right: 0; bottom: 24px; display: flex;
                    justify-content: center">
              <span style="display: flex; align-items: center; gap: 12px; height: 48px; border-radius: 16px;
                      padding: 0 16px; background: var(--ink); color: #fff; font-size: 14.5px;
                      box-shadow: 0 20px 25px -5px rgba(0,0,0,.1),0 8px 10px -6px rgba(0,0,0,.1)">
                รับทราบแจ้งเตือน EMBRYO 4 แล้ว
              </span>
            </div>
          `,
        );
        say.firstElementChild.prepend(ack.querySelector('svg').cloneNode(true));
        await Promise.all([
          ui.show(say, { ms: 260 }),
          ui.run([em, st], { opacity: [0, 1] }, { ms: 260 }),
          ui.flip(
            [give, ...rest],
            () => {
              ui.gone(ack);
              ui.cls(give, '', 's');
            },
            { ms: 360 },
          ),
        ]);
        await ui.rest();
        if (small) await ui.look([21.3, 55, 44.7, 20.6]);
        await ui.ring(small ? st : em.firstElementChild, { pad: 4, hold: 950 });
        await ui.leave(say, { ms: 240 });
      },
    },
    {
      /* 2 ทุกถังในแถวเดียว ถังที่ต่ำกว่าเกณฑ์เปลี่ยนสีให้เห็นเอง */
      set(ui) {
        const t = ui.$('.tk.w');
        ui.text('.lv span', '—');
        ui.css('.bar i', { width: '0%' });
        ui.hide(['.tks .bg', '.tks polyline', '.tks circle', '.tks line']);
        ui.cls(t, '', 'w');
        ui.css(t.querySelector('polyline'), { stroke: '#5a2f58' });
        ui.css(t.querySelector('circle'), { fill: '#5a2f58' });
      },
      async run(ui) {
        const tk = ui.$$('.tk'),
          n = ui.first('.lv span'),
          low = 2;
        await ui.wait(200);
        await Promise.all(
          tk.map(async (t, i) => {
            const q = (s) => t.querySelector(s);
            await ui.wait(i * 210);
            await Promise.all([
              ui.count(q('.lv span'), n[i], { ms: 760 }),
              ui.tween(q('.bar i'), { width: n[i] + '%' }, { ms: 760 }),
              ui.draw(q('polyline'), { ms: 760 }),
            ]);
            if (i === low) {
              ui.cls(t, 'w');
              ui.css(q('polyline'), { stroke: '' });
              ui.css(q('circle'), { fill: '' });
              ui.show(q('line'), { from: 'fade', ms: 300 });
            }
            await ui.show([q('circle'), q('.bg')], { from: 'fade', ms: 240 });
          }),
        );
        await ui.to(tk[low].querySelector('.lv'), { x: 0.5, y: 0.7 });
        await ui.ring(tk[low].querySelector('.lv span'), { pad: 1, hold: 1000 });
      },
    },
  ],
};
