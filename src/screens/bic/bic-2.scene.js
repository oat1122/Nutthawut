// BIC Back Office: นัดหมาย ปฏิทินรายวัน และคำขอนัดจากเว็บไซต์กับ LINE
import { html } from '../../js/core/html.js';

const tiny = (ui) => ui.isSmall();

export default {
  points: [
    {
      /* 1 ปฏิทินจัดตามแพทย์อยู่ กดจัดตามห้อง แล้วนัดชุดเดิมแยกลงห้อง เห็นว่าตอนนี้ห้องไหนมีคนใช้ ห้องไหนว่าง */
      set(ui) {
        const co = ui.$$('.co'),
          hd = ui.$$('.hdr div').slice(1),
          room = hd.map((h) => h.firstElementChild.textContent),
          first = ['02', '04', '06', '09', '10'];
        ui.$$('.ap').forEach((e) => {
          const r = co.indexOf(e.parentElement),
            one = first.some((n) => e.firstElementChild.textContent.endsWith(n)),
            who = e.children[2];
          e.dataset.r = r;
          if (who) {
            e.dataset.d = who.textContent;
            who.textContent = room[r];
          }
          co[one ? 0 : 1].append(e);
        });
        hd.forEach((h, i) => {
          h.dataset.b = room[i];
          h.dataset.s = h.lastElementChild.textContent;
        });
        ui.gone([co[2], co[3], hd[2], hd[3]]);
        [0, 1].forEach((i) => ui.html(hd[i], `<b>แพทย์ ${i + 1}</b><small>6 นัด</small>`));
        const [byDoc, byRoom] = ui.$$('.sg')[1].children;
        ui.cls(byDoc, 'on');
        ui.cls(byRoom, '', 'on');
      },
      async run(ui) {
        const small = tiny(ui),
          co = ui.$$('.co'),
          hd = ui.$$('.hdr div').slice(1),
          ap = ui.$$('.ap'),
          [byDoc, byRoom] = ui.$$('.sg')[1].children;
        /* ปุ่มอยู่เหนือปฏิทิน: เลื่อนกรอบขึ้นไปรับ */
        ui.camera.look(small ? [70, 21, 26.3, 32.5] : [42.6, 22.6, 56, 62]);
        await ui.click(byRoom, { ms: 760, stay: 60, after: 0 });
        ui.cls(byRoom, 'on');
        ui.cls(byDoc, '', 'on');
        const k = ui.unit(),
          at = () =>
            ap.map((e) => {
              const b = e.getBoundingClientRect();
              return [b.left / k, b.width / k];
            }),
          was = at();
        ui.css([co[2], co[3], hd[2], hd[3]], { display: '' });
        hd.forEach((h) => ui.html(h, `<b>${h.dataset.b}</b><small>${h.dataset.s}</small>`));
        ap.forEach((e) => {
          co[+e.dataset.r].append(e);
          if (e.dataset.d) e.children[2].textContent = e.dataset.d;
        });
        const now = at();
        if (small) ui.camera.look([59.5, 35.9, 26.3, 32.5]);
        await Promise.all([
          ui.run(
            ap,
            (e, i) => ({
              transform: [`translateX(${was[i][0] - now[i][0]}px)`, 'none'],
              width: [was[i][1] + 'px', now[i][1] + 'px'],
            }),
            { ms: 780, ease: 'cubic-bezier(.4,.05,.15,1)' },
          ),
          ui.run(hd, { opacity: [0, 1] }, { ms: 420 }),
        ]);
        await ui.wait(120);
        /* เส้นแดงคือเวลาตอนนี้: สองห้องนี้มีคนอยู่ */
        const both = small
          ? co[1].querySelector('.ing')
          : ui.add(
              '.gr',
              html`
                <div style="position: absolute; left: 51px; width: calc((100% - 50px)/2 - 2px); top: 148px;
                        height: 77px"></div>
              `,
            );
        await ui.ring(both, { pad: small ? 5 : 2, hold: 1000 });
        /* ห้องที่ว่าง ชี้ที่ช่องเวลาตอนนี้แล้วขึ้นปุ่มให้ลงนัดได้ */
        const slot = (c) =>
          ui.add(
            c,
            html`
              <div style="position: absolute; left: 0; right: 0; top: 187px; height: 37.4px; z-index: 1;
                      display: flex; align-items: center; justify-content: center;
                      background: rgba(107,61,105,.1); color: var(--plum); font-size: 13px; line-height: 1;
                      padding-top: 3px; opacity: 0">
                + 10:30
              </div>
            `,
          );
        for (const c of small ? [co[2]] : [co[2], co[3]]) {
          const s = slot(c);
          await ui.to(s, { x: 0.68, y: 0.62, stay: 0 });
          ui.css(s, { opacity: '1' });
          await ui.wait(720);
          if (small || c === co[3]) await ui.rest();
          ui.del(s);
        }
        await ui.wait(150);
      },
    },
    {
      /* 2 คำขอใหม่เข้ามาจาก LINE แล้วจากเว็บไซต์ ลงรายการเดียวกัน กดดูเฉพาะช่องทางได้ */
      set(ui) {
        const [web, line] = ui.$$('.ri');
        ui.add(line.querySelector('.a'), '<i class="un"></i>', line.querySelector('em'));
        ui.css(line.querySelector('.a'), { gap: '4px' });
        ui.css(line.querySelector('em'), { padding: '0 7px' });
        ui.gone([web, line, ui.$('.pr')]);
        ui.text('.rq h2 .bg', '2');
        ui.$$('.fl i').forEach((e, i) => ui.text(e, [2, 1, 1][i]));
        ui.text('.ni.on .ct', '4');
      },
      async run(ui) {
        const ri = ui.$$('.ri'),
          [web, line] = ri,
          [all, , onlyLine] = ui.$$('.fl span'),
          n = ui.$$('.fl i'),
          badge = ui.$('.rq h2 .bg'),
          nav = ui.$('.ni.on .ct');
        const come = (e, rest, count) =>
          Promise.all([
            ui.flip(
              rest,
              () => {
                ui.css([e, ui.$('.pr')], { display: '' });
                ui.text(badge, count[0]);
                n.forEach((x, i) => ui.text(x, count[i]));
                ui.text(nav, +nav.textContent + 1);
              },
              { ms: 520 },
            ),
            ui.show(e, { from: 'down', ms: 520 }),
            ui.run([badge], { transform: ['scale(1.18)', 'none'] }, { ms: 360 }),
          ]);
        await ui.wait(300);
        await come(line, ri.slice(2), [3, 1, 2]);
        await ui.wait(420);
        await come(web, ri.slice(1), [4, 2, 2]);
        await ui.wait(380);
        const lines = [ri[1], ri[3]],
          webs = [ri[0], ri[2]];
        await ui.click(onlyLine, { after: 0 });
        ui.cls(onlyLine, 'on');
        ui.cls(all, '', 'on');
        ui.camera.look([20.4, 21.4, 22.2, 43.6]);
        await ui.flip(lines, () => ui.gone(webs), { ms: 420 });
        await ui.wait(800);
        await ui.click(all, { after: 0 });
        ui.cls(all, 'on');
        ui.cls(onlyLine, '', 'on');
        ui.camera.look([20.4, 21.4, 22.2, 40.6]);
        await Promise.all([
          ui.flip(lines, () => ui.css(webs, { display: '' }), { ms: 420 }),
          ui.show(webs, { from: 'fade', ms: 420 }),
        ]);
        await ui.rest();
      },
    },
  ],
};
