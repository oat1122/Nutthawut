// RankPilot: คะแนนของแต่ละหน้าในเว็บ
import { html } from '../../js/core/html.js';
export default {
  points: [
    {
      /* 1 คะแนนทุกหน้าเริ่มที่ 100 แล้วหักตามปัญหาที่เจอ หน้าสั่งเค้กเหลือน้อยสุด */
      set(ui) {
        ui.cls('#low', '', 'hover');
        ui.$$('#tb td:nth-child(2)').forEach((e) => ui.html(e, '<span class="sc">—</span>'));
        ui.css('#tb tr', { transition: 'background-color .15s' });
      },
      async run(ui) {
        const c = ui.$$('.sc'),
          n = ui.first('#tb td:nth-child(2)'),
          low = ui.$('#low');
        await ui.look([7.1, 33.7, 54.5, 57.2]);
        await Promise.all(
          c.map((e, i) =>
            ui.count(e, n[i], { from: 100, ms: 500 + (100 - n[i]) * 20, fmt: (x) => String(Math.round(x)) }),
          ),
        );
        await ui.ring(c[1], { pad: 8, hold: 950 });
        await ui.to(low.querySelector('.lk'), { x: 0.42, y: 0.6, stay: 0 });
        ui.cls(low, 'hover');
        await ui.look([7.1, 46.6, 54.5, 8]);
        await ui.wait(300);
      },
    },
    {
      /* 2 นับรูปที่ไม่มีคำอธิบายทีละหน้า มากกว่าศูนย์เมื่อไรเป็นสีส้ม */
      set(ui) {
        ui.cls('#low', '', 'hover');
        const c = ui.$$('#tb td:nth-child(5) span');
        ui.text(c, '—');
        ui.cls(c, '', 'w');
      },
      async run(ui) {
        const c = ui.$$('#tb td:nth-child(5) span'),
          n = ui.first('#tb td:nth-child(5) span');
        await ui.look([84.9, 34.4, 7.9, 56.4]);
        for (const [i, e] of c.entries()) {
          if (n[i]) ui.cls(e, 'w');
          await ui.count(e, n[i], { ms: n[i] ? 160 + n[i] * 38 : 60 });
          await ui.wait(90);
        }
        await ui.ring(c[1], { pad: 8, hold: 1000 });
      },
    },
    {
      /* 3 แผนขึ้นทีละช่วงเวลา */
      set(ui) {
        const p = ui.$('#plan pre'),
          l = p.textContent.split('\n'),
          t = ['เดือนที่ 1 ถึง 2', 'เดือนที่ 3 ถึง 6', 'ระหว่างรออันดับ'];
        ui.html(
          p,
          l
            .map(
              (x, i) => html`
                <span class="ln" style="display: block">
                  <span class="tm" style="transition: color .3s">${t[i]}</span>
                  ${x.slice(t[i].length)}
                </span>
              `,
            )
            .join(''),
        );
        ui.css(p, { whiteSpace: 'normal', position: 'relative' });
        ui.hide('.ln');
        ui.add(
          p,
          `<span class="sk" style="position: absolute; inset: 0; border-radius: 8px; background: var(--muted)"></span>`,
        ); /* Skeleton ระหว่างรอรายงาน */
      },
      async run(ui) {
        const l = ui.$$('.ln'),
          t = ui.$$('.tm');
        await ui.wait(350);
        await ui.leave('.sk', { ms: 200 });
        for (const [i, e] of l.entries()) {
          await ui.show(e, { from: 'left', ms: 420 });
          ui.css(t[i], { color: 'var(--foreground)' });
          await ui.ring(t[i], { pad: 1, hold: 700 });
          await ui.wait(120);
        }
      },
    },
    {
      /* 4 พิมพ์คำว่า ของขวัญ หยุดพิมพ์แล้วตารางเหลือเฉพาะหน้าที่ตรง */
      set(ui) {
        const m = ui.$('main');
        ui.css(m, { top: ui.box(m).y * 8 + 'px', bottom: 'auto' });
        ui.cls('#low', '', 'hover');
        ui.css('#search', { position: 'relative', transition: 'box-shadow .12s, border-color .12s' });
      },
      async run(ui) {
        const s = ui.$('#search');
        await ui.click(s, { x: 0.3, still: true });
        ui.cls(s, '', 'mut');
        ui.html(s, '<span></span>');
        ui.css(s, { borderColor: 'var(--primary)', boxShadow: '0 0 0 3px rgba(5,150,105,.35)' });
        await ui.type(s.firstChild, 'ของขวัญ', { per: 90 });
        const load = ui.add(
          s,
          html`
            <svg class="s4 mut" viewBox="0 0 24 24"
                style="position: absolute; right: .75rem; top: 50%; margin-top: -.5rem">
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
          `,
        );
        await Promise.all([
          ui.look([7.1, 26.4, 54.5, 28.4]),
          ui.run([load], { transform: ['rotate(0deg)', 'rotate(420deg)'] }, { ms: 780, ease: 'linear' }),
        ]);
        ui.gone(load);
        /* การค้นหาดูทุกหน้าในเว็บ ไม่ใช่แค่หน้าที่เห็นอยู่ */
        const rows = ui.$$('#tb tr'),
          hit = [rows[0], rows[5]],
          say = (r, v) => {
            [r.querySelector('.lk'), r.querySelector('.u'), ...[...r.children].slice(1)].forEach((e, i) => {
              (e.querySelector('span') || e).textContent = v[i];
            });
          };
        ui.gone(rows.filter((r) => !hit.includes(r)));
        say(hit[0], [
          'ไอเดียของขวัญสำหรับคอกาแฟ | บ้านผากาแฟ',
          'https://baanphakafe.example/blog/gift-ideas',
          '90',
          '60',
          '812',
          '3',
        ]);
        ui.css(hit[1], { borderBottom: '0', transition: 'background-color .15s' });
        ui.text('#pager .num', '1–2 จาก 2');
        ui.cls('#pager .btn', 'dis');
        await ui.run(hit, { opacity: [0, 1] }, { ms: 220 });
        await ui.to(hit[1].querySelector('.lk'), { x: 0.3, y: 0.6, stay: 0 });
        ui.cls(hit[1], 'hover');
        await ui.wait(700);
      },
    },
  ],
};
