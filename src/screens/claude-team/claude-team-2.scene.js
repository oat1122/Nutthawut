// claude-team: ถามคนเมื่อไม่มั่นใจ แล้วออกแบบหน้าจอก่อนเขียนโค้ด

const narrow = (ui) => ui.isSmall();
/* the transcript: 0 order, 1 PM, 2 planner, 3 jev, 4 the question, 5 the owner's answer, 6 PM, 7
   team-ux, 8 qa, 9 PM, 10 dev */
const log = (ui) => ui.$$('.l > *'),
  quick = (ui, l, gap = 90) => ui.show(l, { from: 'fade', ms: 130, gap });
const badge = (ui, a, t, c) => {
  const e = a.querySelector('em');
  e.className = c;
  ui.text(e, t);
};
const lines = (ui, o) => {
  const a = o.innerHTML.split('\n');
  ui.html(o, a.map((x, i) => `<span>${x}${i < a.length - 1 ? '\n' : ''}</span>`).join(''));
  return [...o.children];
};

export default {
  points: [
    {
      /* 1 jev เลือกได้หนึ่งเรื่อง อีกเรื่องได้แค่ 0.54 เลยกลายเป็นคำถามให้เจ้าของงานตอบ */
      set(ui) {
        const L = log(ui),
          l = lines(ui, L[3].querySelector('.o'));
        badge(ui, L[3], 'running', 'nt');
        ui.hide(l);
        l[0].lastChild.data = ' p=0.00\n';
        ui.html(l[1], `<i>└</i> late_notice → <span class="y">0.00</span> <i class="lim">ไม่ถึงเกณฑ์ 0.80</i>`);
        ui.hide(L.slice(4));
        ui.hide([...ui.$$('.url > *'), ...ui.$$('.r .s')]);
        if (narrow(ui)) ui.camera.look([0.8, 19.2, 28.4, 25.8]);
      },
      async run(ui) {
        const L = log(ui),
          l = [...L[3].querySelector('.o').children],
          p = {
            nodeType: 1,
            set textContent(t) {
              l[0].lastChild.data = ` p=${t}\n`;
            },
          },
          low = l[1].querySelector('.y'),
          no = l[1].querySelector('.lim'),
          two = (n) => n.toFixed(2);
        await ui.wait(150);
        await quick(ui, l[0]);
        await ui.count(p, 0.9, { ms: 480, fmt: two });
        await ui.wait(180);
        ui.hide(no);
        await quick(ui, l[1]);
        await ui.count(low, 0.54, { ms: 480, fmt: two });
        await ui.wait(140);
        ui.css(no, { visibility: '' });
        badge(ui, L[3], 'ถามคน 1 ข้อ', 'ask');
        await ui.ring(narrow(ui) ? low : L[3].querySelector('em'), { pad: 3, hold: 620 });
        /* the work stops here: both answers and how sure jev was of each */
        await Promise.all([
          ui.show(L[4], { from: 'up', ms: 300 }),
          narrow(ui) ? ui.look([0.8, 29, 28.4, 25.8]) : null,
        ]);
        await ui.wait(850);
        const say = L[5].lastChild;
        say.data = ' ';
        const inp = document.createElement('span');
        L[5].append(inp);
        await quick(ui, L[5]);
        await ui.wait(120);
        await ui.type(inp, 'ข้อ 1 บอกทันทีเลย', { per: 48 });
        await ui.wait(150);
        await quick(ui, L[6]);
        await ui.wait(260);
        ui.css([...ui.$$('.url > *'), ...ui.$$('.r .s')], { visibility: '' });
        await Promise.all([
          quick(ui, L.slice(7), 120),
          ui.run(ui.$$('.r .s'), { opacity: [0, 1] }, { ms: 420, gap: 90 }),
        ]);
        await ui.wait(250);
      },
    },
    {
      /* 2 ชิ้นเล็กก่อน แล้วประกอบเป็นสามหน้าจอ ผ่าน qa แล้ว dev ถึงได้เริ่ม */
      set(ui) {
        const L = log(ui);
        badge(ui, L[7], 'running', 'nt');
        ui.hide(L[7].querySelector('.o'));
        ui.hide(L.slice(8));
        ui.hide([...ui.$('.sw').children, ...ui.$$('.kit > .b, .kit > .bd')]);
        ui.hide(ui.$('.cmp').children);
        ui.hide('.pg figure');
        ui.hide('.pg .fb > *');
        const a = ui.$$('.url span');
        ui.cls(a, '', 'on');
        ui.cls(a[0], 'on');
        if (narrow(ui)) {
          ui.css('.ag .h', { marginRight: '72px' });
          ui.camera.look([44, 5.6, 37.4, 44.1]);
        } else ui.camera.look([44, 5.6, 55.1, 28.4]);
      },
      async run(ui) {
        const L = log(ui),
          a = ui.$$('.url span'),
          tab = (i) => {
            ui.cls(a, '', 'on');
            ui.cls(a[i], 'on');
          },
          kit = [...ui.$('.sw').children, ...ui.$$('.kit > .b, .kit > .bd')],
          body = ui.$$('.pg .fb').map((f) => [...f.children]);
        await ui.wait(120);
        await ui.show(kit, { from: 'scale', ms: 240, gap: 40 });
        tab(1);
        await ui.show(ui.$('.cmp').children, { from: 'up', ms: 300, gap: 150 });
        await ui.wait(150);
        /* the pages: frame first, then row by row out of the same parts */
        tab(2);
        await Promise.all([
          ui.look(narrow(ui) ? [62, 36.3, 37.4, 44.1] : [44, 36.3, 55.1, 56.5]),
          ui.wait(260).then(() => ui.show('.pg figure', { from: 'up', ms: 300, gap: 90 })),
        ]);
        const rows = [];
        for (let i = 0; i < 4; i++) {
          rows.push(
            ui.show(
              body.map((b) => b[i]),
              { from: 'up', ms: 240, gap: 60 },
            ),
          );
          await ui.wait(270);
        }
        await Promise.all(rows);
        await ui.wait(250);
        badge(ui, L[7], 'DONE', 'ok');
        ui.css(L[7].querySelector('.o'), { visibility: '' });
        await ui.look(narrow(ui) ? [0.8, 55.4, 37.4, 38] : [0.8, 29.8, 98.4, 64]);
        const qa = L[8],
          o = qa.querySelector('.o');
        badge(ui, qa, 'running', 'nt');
        ui.hide(o);
        await quick(ui, qa);
        await ui.wait(280);
        ui.css(o, { visibility: '' });
        badge(ui, qa, 'PASS 1/4', 'ok');
        await ui.count(qa.querySelector('em'), 4, {
          from: 1,
          ms: 420,
          fmt: (n) => `PASS ${Math.round(n)}/4`,
        });
        await ui.wait(160);
        await quick(ui, L.slice(9), 260);
        await ui.ring(narrow(ui) ? L[10].querySelector('.h b') : L[10].querySelector('em'), {
          pad: 3,
          hold: 850,
        });
      },
    },
  ],
};
