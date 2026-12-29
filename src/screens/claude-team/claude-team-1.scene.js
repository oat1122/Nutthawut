// claude-team: ทีม AI ที่วางแผน เขียน และตรวจต่อกันในเทอร์มินัล
import { html } from '../../js/core/html.js';

/* the transcript: 0 order, 1 PM, 2 planner, 3 jev, 4 PM, 5 dev, 6 qa round 1, 7 PM, 8 dev again, 9 qa
   round 2, 10 PM commit, 11 summary, 12 Stop hook, 13 planner of the next task */
const log = (ui) => ui.$$('.l > *'),
  CMD = 'head -c 3 orders.csv | xxd -p';
const badge = (ui, a, t, c) => {
  const e = a.querySelector('em');
  e.className = c;
  ui.text(e, t);
};
const quick = (ui, l, gap = 90) => ui.show(l, { from: 'fade', ms: 120, gap });
const lines = (ui, o) => {
  const a = o.innerHTML.split('\n');
  ui.html(o, a.map((x, i) => `<span>${x}${i < a.length - 1 ? '\n' : ''}</span>`).join(''));
  return [...o.children];
};
/* the files on the right say the same as the transcript: status and QA round of T-14, and which criteria
   have passed */
const files = (ui, st, rounds, ac) => {
  const [t14, t15] = [3, 4].map((i) => ui.$$('tr')[i].children),
    run = st !== 'done';
  ui.text(t14[3], st);
  ui.css(t14[3], { color: run ? 'var(--blue)' : '' });
  ui.text(t14[4], String(rounds));
  ui.text(t15[3], run ? 'todo' : 'planning');
  ui.css(t15[3], { color: run ? 'var(--dim)' : 'var(--blue)' });
  ui.html(
    ui.$$('.r .o')[0],
    run
      ? html`
        { "task": <span class="y">"T-14"</span>
        , "queue": [
        <span class="y">"T-15"</span>
        , <span class="y">"T-16"</span>
        ] }
      `
      : '{ "task": <span class="y">"T-15"</span>, "queue": [<span class="y">"T-16"</span>] }',
  );
  ui.$$('.ac b').forEach((b, i) => {
    b.className = ac[i] === '.' ? '' : ac[i];
  });
};

export default {
  points: [
    {
      /* 1 qa รันคำสั่งจริง ผลไม่ตรงเกณฑ์ แล้ว PM ส่งกลับให้ dev */
      set(ui) {
        const L = log(ui),
          qa = L[6],
          l = lines(ui, qa.querySelector('.o')),
          dev = L[8];
        files(ui, 'in-qa', 0, '.....');
        ui.hide(L.slice(7));
        badge(ui, qa, 'running', 'nt');
        badge(ui, dev, 'running', 'nt');
        ui.html(
          l[1],
          `<i>└</i> <span class="lb x">AC4 ไฟล์ไม่มี BOM</span>  <span class="cm"></span><span class="rs"> → 69642c</span>`,
        );
        const lb = l[1].querySelector('.lb');
        ui.css(lb, { display: 'inline-block', width: lb.offsetWidth + 'px' });
        ui.text(lb, 'AC4 ไฟล์มี BOM?');
        ui.cls(lb, 'd', 'x');
        ui.hide(l);
      },
      async run(ui) {
        const L = log(ui),
          qa = L[6],
          dev = L[8],
          l = [...qa.querySelector('.o').children],
          lb = l[1].querySelector('.lb'),
          rs = l[1].querySelector('.rs');
        await ui.wait(250);
        await quick(ui, l[0]);
        await ui.wait(380);
        ui.hide(rs);
        await quick(ui, l[1]);
        await ui.type(l[1].querySelector('.cm'), CMD, { per: 30 });
        ui.css(rs, { visibility: '' });
        await ui.wait(380);
        ui.text(lb, 'AC4 ไฟล์ไม่มี BOM');
        ui.cls(lb, 'x', 'd');
        badge(ui, qa, 'FAIL AC4', 'no');
        files(ui, 'in-dev', 1, 'ggg.g');
        ui.$$('.ac b')[3].className = 'x';
        await ui.ring(qa.querySelector('em'), { pad: 2, hold: 800 });
        /* back it goes */
        await Promise.all([ui.look([1.17, 37.6, 60.7, 20.8]), quick(ui, L[7])]);
        ui.hide(dev.querySelector('.o'));
        await quick(ui, dev);
        await ui.wait(900);
        await quick(ui, dev.querySelector('.o'));
        badge(ui, dev, 'DONE', 'ok');
        await ui.wait(700);
      },
    },
    {
      /* 2 planner อ่านโค้ด เขียนเกณฑ์ลง spec ทีละข้อ แล้ว dev ถึงได้เริ่ม */
      set(ui) {
        const L = log(ui),
          p = L[2];
        files(ui, 'planning', 0, '.....');
        ui.hide(L.slice(3));
        ui.hide('.ac');
        badge(ui, p, 'running', 'nt');
        badge(ui, L[5], 'running', 'nt');
        ui.html(p.querySelector('.o'), '<i>└</i> <span class="d">อ่านโค้ด</span> <span class="rd"></span>');
      },
      async run(ui) {
        const L = log(ui),
          p = L[2],
          ac = ui.$$('.ac'),
          t = ui.first('.ac span');
        await ui.wait(150);
        await ui.type('.rd', 'orders/page.tsx, lib/csv.ts', { per: 26 });
        ui.text('.ac span', '');
        await ui.look([63.3, 31.9, 36.6, 25.4]);
        await Promise.all(
          ac.map(async (a, i) => {
            await ui.wait(i * 300);
            ui.css(a, { visibility: '' });
            await ui.type(a.querySelector('span'), t[i], { per: 14 });
          }),
        );
        await ui.wait(350);
        await ui.look([1.17, 10.85, 60.7, 6.85]);
        ui.html(
          p.querySelector('.o'),
          '<i>└</i> docs/work/specs/T-14.md · 5 AC · 3 ไฟล์ · Open decisions 1 ข้อ',
        );
        badge(ui, p, 'spec ready', 'nt');
        await ui.ring(p.querySelector('em'), { pad: 2, hold: 750 });
        ui.hide(L[5].querySelector('.o'));
        files(ui, 'in-dev', 0, '.....');
        await quick(ui, L.slice(3, 6), 260);
        await ui.wait(500);
      },
    },
    {
      /* 3 dev แก้หนึ่งบรรทัด qa ตรวจซ้ำด้วยคำสั่งเดิม ผ่านในรอบที่ 2 */
      set(ui) {
        const L = log(ui),
          dev = L[8],
          qa = L[9];
        files(ui, 'in-dev', 1, 'ggg.g');
        ui.$$('.ac b')[3].className = 'x';
        ui.hide(L.slice(9));
        badge(ui, dev, 'running', 'nt');
        ui.html(dev.querySelector('.o'), '<i>└</i> <span class="g fx"></span>');
        badge(ui, qa, 'running', 'nt');
        ui.html(qa.querySelector('.h span'), `<span class="rn">รอบ 2</span> · ตรวจ AC4 ก่อน แล้วไล่ข้อที่เหลือ`);
        ui.html(
          qa.querySelector('.o'),
          html`
            <i>└</i> <span class="cm"></span>
            <span class="rs" style="visibility: hidden"> → <span class="g">efbbbf</span></span>
          `,
        );
      },
      async run(ui) {
        const L = log(ui),
          dev = L[8],
          qa = L[9];
        await Promise.all([
          ui.look([1.17, 47.4, 60.6, 17.7]),
          (async () => {
            await ui.wait(250);
            await ui.type('.fx', "+ return '\\uFEFF' + rows.join('\\r\\n')", { per: 22 });
          })(),
        ]);
        await ui.wait(250);
        ui.html(
          dev.querySelector('.o'),
          '<i>└</i> <span class="g">checks: PASS</span> tree b7d92e3340ac18f6',
        );
        badge(ui, dev, 'DONE', 'ok');
        files(ui, 'in-qa', 1, 'ggg.g');
        ui.$$('.ac b')[3].className = 'x';
        await ui.wait(380);
        await quick(ui, qa);
        await ui.wait(100);
        await ui.type(qa.querySelector('.cm'), CMD, { per: 26 });
        await ui.wait(60);
        ui.css(qa.querySelector('.rs'), { visibility: '' });
        ui.$$('.ac b')[3].className = 'g';
        await ui.wait(250);
        badge(ui, qa, 'PASS 1/5', 'ok');
        await ui.count(qa.querySelector('em'), 5, {
          from: 1,
          ms: 650,
          fmt: (n) => `PASS ${Math.round(n)}/5`,
        });
        await Promise.all([
          ui.ring('.rn', { pad: 4, hold: 1100 }),
          ui.ring(L[7].querySelector('.d'), { pad: 3, hold: 1100 }),
        ]);
        files(ui, 'done', 1, 'ggggg');
        await quick(ui, L.slice(10), 160);
        await ui.wait(300);
      },
    },
    {
      /* 4 งานเดินผ่านทีละบทบาท แต่ละตัวทิ้งผลของตัวเองไว้ */
      set(ui) {
        const role = ui.$$('.role'),
          sec = role[0].parentNode;
        ui.css(sec, { position: 'relative' });
        [
          ['5 AC', 'nt'],
          ['ข้าม', 'd'],
          ['ข้าม', 'd'],
          ['DONE', 'ok'],
          ['PASS 5/5', 'ok'],
        ].forEach(([t, c], i) =>
          ui.add(
            role[i],
            html`
              <em class="${c} tg"
                  style="margin-left: auto; font-style: normal; font-weight: 600; font-size: 13px;
                      line-height: 20px; padding: 0 8px; border-radius: 4px; visibility: hidden">
                ${t}
              </em>
            `,
          ),
        );
        ui.css(role, { position: 'relative', zIndex: 1 });
        ui.add(
          sec,
          html`
            <div class="bd"
                style="position: absolute; left: 8px; right: 8px; border-radius: 6px; background: #262B35;
                    visibility: hidden"></div>
          `,
        );
      },
      async run(ui) {
        const role = ui.$$('.role'),
          tag = ui.$$('.tg'),
          bd = ui.$('.bd'),
          hue = ['blue', 'purple', 'cyan', 'green', 'yellow'];
        await ui.wait(200);
        for (let i = 0; i < role.length; i++) {
          const skip = i === 1 || i === 2,
            at = {
              top: role[i].offsetTop - 1 + 'px',
              height: role[i].offsetHeight + 2 + 'px',
              boxShadow: `inset 3px 0 0 0 var(--${hue[i]})`,
            };
          if (!i) {
            ui.css(bd, at);
            await Promise.all([
              ui.show(bd, { from: 'fade', ms: 220 }),
              ui.tween(role.slice(1), { opacity: '.42' }, { ms: 220 }),
            ]);
          } else {
            ui.css(bd, { boxShadow: at.boxShadow });
            await Promise.all([
              ui.tween(bd, { top: at.top, height: at.height }, { ms: 260 }),
              ui.tween(role[i], { opacity: '1' }, { ms: 200 }),
              ui.tween(role[i - 1], { opacity: '.42' }, { ms: 200 }),
            ]);
          }
          await ui.wait(skip ? 120 : 480);
          await ui.show(tag[i], { from: 'fade', ms: 160 });
          await ui.wait(skip ? 200 : 380);
        }
        await Promise.all([ui.leave(bd, { ms: 260 }), ui.tween(role, { opacity: '1' }, { ms: 320 })]);
        await ui.wait(400);
      },
    },
  ],
};
