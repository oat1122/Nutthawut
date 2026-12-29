// Kids Practice: หน้าพ่อแม่ วันนี้ + ตาราง
import { html } from '../../js/core/html.js';

const used = (n, more = 0) => `ใช้จอไป ${n}/60 · ให้เพิ่มแล้ว ${more} · ให้ได้อีก ${60 - n - more} นาที`,
  left = (m) => `อีก ${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} ชม.`;
export default {
  points: [
    {
      /* 1 เห็นว่าวันนี้เหลือเท่าไร แล้วกดให้ 15 นาที งบที่เหลือลดลงทันที */
      touch: true,
      set(ui) {
        ui.css('.req .bar i', { width: '0%' });
      },
      async run(ui) {
        const req = ui.$('.req'),
          main = ui.$('.today .scroll'),
          sum = req.nextElementSibling,
          st = ui.$$('.today .st')[1];
        await ui.tween('.req .bar i', { width: '66.6%' }, { ms: 700 });
        await ui.ring('.budget > b', { pad: 4, hold: 950 });
        await ui.click('.opts .primary');
        await Promise.all([ui.leave(req, { ms: 200 }), ui.rest()]);
        /* คำตอบถูกบันทึก: การ์ดคำขอหายไป เหลือข้อความผลกับประวัติของวันนี้ */
        const done = ui.add(
          main,
          html`
            <p style="padding: 12px 14px; border-radius: 14px; background: #FFF0E4; color: #A94E12;
                    font-weight: 600; font-size: 14px">
              ให้แล้ว 15 นาที
            </p>
          `,
          req,
        );
        const hist = ui.add(
          main,
          html`
            <div class="card"
                style="display: flex; align-items: center; gap: 10px; font-weight: 600; min-height: 56px;
                    padding: 10px 16px">
              <svg width="9" height="10" viewBox="0 0 9 10">
                <path d="M1 0l8 5-8 5z" fill="currentColor" />
              </svg>
              คำขอวันนี้ (1)
            </div>
          `,
          req,
        );
        await Promise.all([
          ui.flip([sum], () => ui.gone(req), { ms: 520 }),
          ui.show([done, hist], { from: 'fade', ms: 260, gap: 80 }),
          ui.look([10.63, 8.6, 34.22, 57]),
        ]);
        ui.text('.today .bd', '2');
        /* งบจอของวันเดียวกัน: ที่เพิ่งให้ถูกกันไว้แล้ว */
        const more = ui.add(sum.querySelector('.bar'), '<i style="width:0%;background:var(--brand)"></i>');
        const ring = st.querySelectorAll('circle')[1].cloneNode();
        ring.style.stroke = '#2457D6';
        ring.setAttribute('stroke-dasharray', '45.5 182.2');
        ring.setAttribute('stroke-dashoffset', '-121.5');
        st.querySelector('svg').append(ring);
        const line = sum.querySelector('.bar').nextElementSibling;
        await Promise.all([
          ui.tween(more, { width: '25%' }, { ms: 600 }),
          ui.run([ring], { opacity: [0, 1] }, { ms: 500 }),
          ui.count(line, 15, { ms: 600, fmt: (n) => used(40, Math.round(n)) }),
          ui.count(st.querySelector(':scope > small'), 5, {
            from: 20,
            ms: 600,
            fmt: (n) => `ให้ได้อีก ${Math.round(n)} นาที`,
          }),
        ]);
        await ui.ring(line, { pad: 4, hold: 1000 });
      },
    },
    {
      /* 2 บ่ายวันเดียวกันผ่านไป: ซ้อมครบ แล้วเล่น แล้วเหลือเวลาก่อนนอน อยู่ในการ์ดเดียว */
      set(ui) {
        const [p, s, b] = ui.$$('.today .st'),
          num = (e) => {
            const x = e.querySelector('.ring b');
            x.firstChild.replaceWith(Object.assign(document.createElement('span'), { textContent: '0' }));
          };
        num(p);
        num(s);
        ui.css([p.querySelectorAll('circle')[1], s.querySelectorAll('circle')[1]], {
          strokeDasharray: '0px, 182.2px',
        });
        ui.text(p.querySelector(':scope > small'), 'อีก 30 นาที');
        ui.text(s.querySelector(':scope > small'), 'ให้ได้อีก 60 นาที');
        ui.text(b.querySelector('small'), left(255));
        ui.css('.sum .bar i', { width: '0%' });
        ui.text('.sum > .muted', used(0));
      },
      async run(ui) {
        const [p, s, b] = ui.$$('.today .st'),
          arc = (e) => e.querySelectorAll('circle')[1],
          hint = (e) => e.querySelector(':scope > small'),
          bed = b.querySelector('small'),
          bar = ui.$('.sum .bar i'),
          note = ui.$('.sum > .muted'),
          linear = 'cubic-bezier(.22,.7,.35,1)';
        await ui.wait(250);
        /* 16:15 ถึง 16:50 ซ้อมเปียโน */
        await Promise.all([
          ui.tween(arc(p), { strokeDasharray: '182.2px, 182.2px' }, { ms: 1300, ease: linear }),
          ui.count(p.querySelector('.ring span'), 32, {
            ms: 1400,
            fmt: (n) => {
              const m = Math.round(n);
              hint(p).textContent = m >= 30 ? 'ครบเป้าแล้ว' : `อีก ${30 - m} นาที`;
              return m;
            },
          }),
          ui.count(bed, 220, { from: 255, ms: 1400, fmt: (n) => left(Math.round(n)) }),
        ]);
        await ui.wait(250);
        /* 17:00 ถึง 17:40 เล่นเกม */
        await Promise.all([
          ui.tween(arc(s), { strokeDasharray: '121.5px, 182.2px' }, { ms: 1400, ease: linear }),
          ui.tween(bar, { width: '66.6%' }, { ms: 1400, ease: linear }),
          ui.count(s.querySelector('.ring span'), 40, {
            ms: 1400,
            fmt: (n) => {
              const m = Math.round(n);
              hint(s).textContent = `ให้ได้อีก ${60 - m} นาที`;
              note.textContent = used(m);
              return m;
            },
          }),
          ui.count(bed, 170, { from: 210, ms: 1400, fmt: (n) => left(Math.round(n)) }),
        ]);
        await ui.wait(150);
        await ui.ring(bed, { pad: 4, hold: 1000 });
      },
    },
    {
      /* 3 นัดของพ่อแม่อยู่ก่อน แล้วกิจกรรมที่ลูกวางเองเข้ามาอยู่ในช่วงที่ว่าง */
      set(ui) {
        const s = ui.$$('.tl .slot');
        ui.gone([s[1], s[2]]);
        ui.text(s[3].querySelector('.tm'), '16:05');
        s[3].querySelector('.empty').lastChild.data = 'ว่าง 2 ชม. 25 นาที';
        ui.text('.dh p', '4 รายการ');
        s[1].querySelector('small').innerHTML =
          '16:15–16:50 · <span class="mine" style="white-space:nowrap">ลูกวาง</span> · ดูแผน';
        s[2].querySelector('small').innerHTML =
          '17:00–17:40 · <span class="mine" style="white-space:nowrap">ลูกวาง</span> · ดูแผน';
        s[4].querySelector('small').innerHTML =
          '18:30–19:00 · <span class="ours" style="white-space:nowrap">นัดหมายพ่อแม่</span> · ไม่ใช้จอ';
      },
      async run(ui) {
        const s = ui.$$('.tl .slot'),
          gap = s[3],
          free = gap.querySelector('.empty').lastChild;
        await ui.wait(400);
        for (const [e, t, n, all] of [
          [s[1], '16:50', 'ว่าง 1 ชม. 40 นาที', 5],
          [s[2], '17:40', 'ว่าง 50 นาที', 6],
        ]) {
          const go = ui.flip(
            [gap, s[4]],
            () => {
              e.style.display = '';
            },
            { ms: 560 },
          );
          ui.text(gap.querySelector('.tm'), t);
          free.data = n;
          ui.text('.dh p', all + ' รายการ');
          await Promise.all([
            go,
            ui.show(e.children[1], { from: 'right', ms: 460 }),
            ui.show(e.children[0], { from: 'fade', ms: 460 }),
          ]);
          await ui.wait(420);
        }
        await Promise.all([...ui.$$('.mine'), ui.$('.ours')].map((e) => ui.ring(e, { pad: 3, hold: 1500 })));
      },
    },
  ],
};
