// ERP โรงงานเสื้อ: ปฏิทินผลิต MaxSupply
export default {
  points: [
    {
      /* 1 งานทั้งเดือนลงปฏิทิน แล้วกดดูเฉพาะวิธีผลิตเดียว */
      set(ui) {
        ui.hide('.b');
        ui.hide('.d i');
      },
      async run(ui) {
        const px = (e, k) => parseFloat(e.style[k].replace('calc(', '')),
          week = (e) => Math.floor(px(e, 'top') / 88);
        const bars = ui.$$('.b').sort((a, b) => week(a) - week(b) || px(a, 'left') - px(b, 'left')),
          icons = ui.$$('.d i');
        const purple = (e) => /7B1FA2|123, 31, 162/i.test(e.getAttribute('style')),
          chip = ui.$('.chips div:nth-child(3)'),
          svg = chip.querySelector('svg');
        const tone = (on) => {
          ui.css(chip, {
            background: on ? 'linear-gradient(135deg,#7B1FA2,#4A148C)' : '#7B1FA220',
            color: on ? '#fff' : '#7B1FA2',
          });
          ui.css(svg, { color: on ? '#fff' : '#7B1FA2' });
        };
        const all = ui.$('.lg .bt span:first-child'),
          sum = ui.$('.lg .r > span'),
          head = ui.$('.hd p'),
          said = head.textContent;
        ui.css(bars, { visibility: '' });
        ui.css(chip.querySelector('b'), { color: '#7B1FA2' });
        await Promise.all([
          ui.run(
            bars,
            { clipPath: ['inset(0 100% 0 0 round 10px)', 'inset(0 0 0 0 round 10px)'] },
            { ms: 520, gap: 54 },
          ),
          ui.show(icons, { from: 'fade', ms: 240, gap: 62 }),
        ]);
        /* ปุ่มวิธีผลิตอยู่เหนือปฏิทิน: เลื่อนกรอบขึ้นไปรับ */
        ui.camera.look([1.33, 26, 73.13, 72.13]);
        await ui.to(chip, { ms: 620, stay: 60 });
        tone(true);
        await ui.tap();
        await ui.wait(80);
        const mine = bars.filter(purple),
          rest = bars.filter((b) => !purple(b)),
          off = icons.filter((i) => !purple(i));
        ui.cls(all, '', 'on');
        ui.text(sum, 'ประเภทงานผลิต • รวม 3 จาก 18 งาน');
        ui.text(head, said + ' (แสดง 3 งาน)');
        await Promise.all([ui.leave(rest, { ms: 240 }), ui.leave(off, { ms: 240 })]);
        const was = mine.map((b) => b.style.top);
        await ui.flip(
          mine,
          () =>
            ['154px', '242px', '309px'].forEach((t, i) => {
              mine[i].style.top = t;
            }),
          { ms: 420 },
        );
        await ui.wait(950);
        await ui.tap();
        ui.cls(all, 'on');
        ui.text(sum, 'ประเภทงานผลิต • รวม 18 จาก 18 งาน');
        ui.text(head, said);
        await ui.flip(
          mine,
          () =>
            mine.forEach((b, i) => {
              b.style.top = was[i];
            }),
          { ms: 320 },
        );
        await Promise.all([
          ui.show(rest, { from: 'fade', ms: 320 }),
          ui.show(off, { from: 'fade', ms: 320 }),
        ]);
        await ui.rest();
        tone(false);
        await ui.wait(200);
      },
    },
    {
      /* 2 งานที่จะเสร็จใน 7 วันออกจากปฏิทินมาเรียงในการ์ด Deadline */
      set(ui) {
        ui.hide('.dl .it');
      },
      async run(ui) {
        const rows = ui.$$('.dl .it'),
          stage = ui.$('.nav').parentElement,
          k = ui.unit(),
          at = (e) => e.getBoundingClientRect();
        const jobs = ['โรงเรียนบ้านสวนฝัน', 'มหกรรมอาหารริมน้ำ', 'ชมรมแบดฯ ขนไก่'].map((n) =>
          ui.$$('.b').find((b) => b.textContent.includes(n)),
        );
        const come = async (i) => {
          await ui.wait(i * 620);
          const o = at(stage),
            a = at(jobs[i]),
            z = at(rows[i]),
            b = jobs[i].cloneNode(true),
            w = 236;
          b.querySelectorAll('em').forEach((e) => e.remove());
          ui.css(b, {
            left: (a.right - o.left) / k - w + 'px',
            top: (a.top - o.top) / k + 'px',
            width: w + 'px',
            zIndex: 40,
            borderRadius: '10px',
            boxShadow: '0 8px 20px rgba(0,0,0,.22)',
          });
          stage.append(b);
          const dx = (z.left - a.right) / k + w - 8,
            dy = (z.top + z.height / 2 - a.top - a.height / 2) / k;
          await ui.run(
            [b],
            { transform: ['none', `translate(${dx}px,${dy}px)`] },
            { ms: 760, ease: 'cubic-bezier(.4,.05,.2,1)', keep: true },
          );
          await Promise.all([
            ui.run([b], { opacity: [1, 0] }, { ms: 260, keep: true }),
            ui.show(rows[i], { from: 'fade', ms: 260 }),
          ]);
          ui.del(b);
        };
        await ui.wait(150);
        await Promise.all([come(0), come(1), come(2)]);
        await ui.wait(200);
        await ui.ring(rows[0], { pad: 7, hold: 1100 });
        await ui.wait(200);
      },
    },
  ],
};
