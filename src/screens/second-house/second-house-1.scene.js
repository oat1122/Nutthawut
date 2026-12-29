// One Go program with the site and the admin page inside.
import { html } from '../../js/core/html.js';

const small = () => innerWidth < 760;
const word = (ui, win, t) => {
  [...ui.$(win + ' .tab').childNodes].find((n) => n.nodeType === 3).data = t;
};
/* the terminal, line by line: 0 prompt, 1 api, 2 prompt, 3 WARN, 4 INFO, 5 GET /, 6 GET /admin/, 7 GET
   /api/health; the block cursor stays behind the last shown line */
const term = (ui, shown) => {
  const pre = ui.$('#w-term pre');
  if (!ui.root.querySelector('.ln')) {
    pre.querySelectorAll('#t-one, #t-warn, #t-listen, #t-req').forEach((e) => e.replaceWith(...e.childNodes));
    const l = pre.innerHTML.split('\n');
    l.pop();
    pre.innerHTML =
      l.map((h) => `<span class="ln"><span class="tx">${h}</span>\n</span>`).join('') +
      '<span class="cur"></span>';
  }
  const lines = ui.$$('.ln'),
    cur = ui.$('#w-term .cur');
  lines.forEach((e, i) => {
    e.style.display = i < shown ? '' : 'none';
  });
  return {
    lines,
    line: (i) => lines[i].querySelector('.tx'),
    print: (...n) => {
      n.forEach((i) => {
        lines[i].style.display = '';
      });
      pre.append(cur);
    },
    ready: (i, typed = '') => {
      lines[i].style.display = '';
      const c = lines[i].querySelector('.c');
      c.textContent = typed;
      c.after(cur);
    },
    async type(i, text, per = 46) {
      const c = lines[i].querySelector('.c');
      if (ui.isInstant) {
        c.textContent = text;
        return;
      }
      for (const x of text) {
        c.textContent += x;
        await ui.wait(per);
      }
      await ui.wait(150);
    },
  };
};
/* what a browser shows while no program answers at the address */
const down = (ui, win) => {
  word(ui, win, 'localhost');
  ui.gone(win + ' .page > div');
  if (!ui.root.querySelector(win + ' .no'))
    ui.add(
      win + ' .page',
      html`
        <section class="no"
            style="height: 100%; background: #fff; color: #3c4350; padding: 74px 0 0 96px; line-height: 1.5">
          <b style="display: block; font-size: 25px; font-weight: 500; color: #1f2430">
            ไม่สามารถเข้าถึงเว็บไซต์นี้
          </b>
          <span style="display: block; margin-top: 12px; font-size: 17px">localhost ปฏิเสธการเชื่อมต่อ</span>
          <span style="display: block; margin-top: 14px; font-size: 14px; color: #6b7280">
            ERR_CONNECTION_REFUSED
          </span>
        </section>
      `,
    );
};
const open = async (ui, win, name) => {
  word(ui, win, name);
  ui.$$(win + ' .no').forEach((e) => {
    e.style.display = 'none';
  });
  const p = ui.$(win + ' .page > div:not(.no)');
  p.style.display = '';
  await ui.run([p], { opacity: [0, 1] }, { ms: 170 });
};
const health = (ui, t) => ui.text('#health .mono', t);
const WHOLE = [1.2, 1.6, 97.6, 96.6];

export default {
  points: [
    /* 1. one file is started, and both windows come to life */
    {
      set(ui) {
        term(ui, 0).ready(0);
        down(ui, '#w-web');
        down(ui, '#w-adm');
        health(ui, '…');
      },
      async run(ui) {
        const t = term(ui, 0);
        t.ready(0);
        await ui.wait(160);
        await t.type(0, 'ls build');
        t.print(1);
        t.ready(2);
        await ui.ring(t.line(1), { pad: 7, hold: 620 });
        await t.type(2, './build/api');
        t.print(3, 4);
        await ui.look(WHOLE);
        t.print(5);
        await open(ui, '#w-web', 'myapp');
        await ui.wait(280);
        t.print(6);
        await open(ui, '#w-adm', 'myapp — admin');
        await ui.wait(140);
        t.print(7);
        health(ui, 'ok');
        await ui.wait(420);
        await ui.ring(t.line(2).querySelector('.c'), { pad: 6, hold: 700 });
        await ui.wait(420);
      },
    },
    /* 2. the same address, then admin/ is added to it */
    {
      set(ui) {
        term(ui, 6);
        word(ui, '#w-adm', 'myapp');
        health(ui, '…');
        ui.html('#u-adm span', '<b>localhost:8080</b><span class="pp">/</span>');
        ui.gone('#w-adm .page > div');
        const copy = ui.$('#w-web .page > div').cloneNode(true);
        copy.classList.add('cp');
        ui.$('#w-adm .page').append(copy);
      },
      async run(ui) {
        const t = term(ui, 6),
          url = ui.$('#u-adm'),
          path = ui.$('#u-adm .pp');
        await ui.click('#u-adm .pp', { x: 1.6, y: 0.6, still: true, after: 0 });
        ui.css(url, { background: '#fff', boxShadow: '0 0 0 2px #1a73e8' });
        const bar = document.createElement('i');
        bar.style.cssText =
          'display:inline-block;width:1.5px;height:1.15em;vertical-align:-.2em;background:#0f1b2e';
        path.after(bar);
        if (!ui.isInstant) await ui.wait(180);
        for (const x of 'admin/') {
          path.textContent += x;
          await ui.wait(95);
        }
        await ui.wait(260);
        bar.remove();
        ui.css(url, { background: '', boxShadow: '' });
        ui.gone('#w-adm .cp');
        word(ui, '#w-adm', 'myapp — admin');
        t.print(6);
        const page = ui.$('#w-adm .adm');
        page.style.display = '';
        await Promise.all([
          ui.run([page], { opacity: [0, 1] }, { ms: 170 }),
          ui.look(small() ? [50, 3, 48.6, 53] : [1.2, 2, 97.6, 54.8]),
          ui.rest(),
          (async () => {
            await ui.wait(320);
            t.print(7);
            health(ui, 'ok');
          })(),
        ]);
        await Promise.all(
          (small() ? ['#u-adm b'] : ['#u-web b', '#u-adm b']).map((s) => ui.ring(s, { pad: 2, hold: 850 })),
        );
        await ui.ring(path, { pad: 2, hold: 900 });
        await ui.wait(450);
      },
    },
    /* 3. the page is loaded again: it asks, the program answers, ok */
    {
      set(ui) {
        term(ui, 6);
        ui.hide('#w-adm main');
        health(ui, '…');
      },
      async run(ui) {
        const t = term(ui, 6);
        await ui.wait(140);
        t.print(6);
        await ui.show('#w-adm main', { from: 'fade', ms: 170 });
        await ui.wait(620);
        if (!small()) await ui.look(WHOLE);
        t.print(7);
        const say = t.line(7);
        await ui.run([say], { opacity: [0, 1] }, { ms: 160 });
        await ui.wait(260);
        health(ui, 'ok');
        await ui.run(
          [ui.$('#health .mono')],
          { color: ['#ffffff', '#ffffff', 'oklch(70.4% .04 256.788)'], opacity: [0, 1, 1] },
          { ms: 520 },
        );
        await Promise.all([
          ui.ring('#health .mono', { pad: 5, hold: 1000 }),
          ...(small() ? [] : [ui.ring(say.querySelector('.gr'), { pad: 3, hold: 1000 })]),
        ]);
        await ui.look([50.4, 15.4, 48.2, 41]);
        await ui.wait(700);
      },
    },
    /* 4. the program says there is no database, goes on, and both pages open */
    {
      set(ui) {
        const t = term(ui, 2);
        t.ready(2, './build/api');
        down(ui, '#w-web');
        down(ui, '#w-adm');
        health(ui, '…');
      },
      async run(ui) {
        const t = term(ui, 2);
        t.ready(2, './build/api');
        await ui.wait(380);
        t.print(3);
        await ui.run([t.line(3)], { opacity: [0, 1] }, { ms: 140 });
        await ui.wait(120);
        t.print(4);
        await ui.wait(900);
        await ui.look(WHOLE);
        const again = (w) => ui.$$(w + ' .bar > svg')[2];
        await ui.click(again('#w-web'), { ms: 520, after: 60 });
        t.print(5);
        await open(ui, '#w-web', 'myapp');
        await ui.wait(160);
        await ui.click(again('#w-adm'), { ms: 560, after: 60 });
        t.print(6);
        await open(ui, '#w-adm', 'myapp — admin');
        await ui.wait(120);
        t.print(7);
        health(ui, 'ok');
        await ui.rest();
        await ui.ring(t.line(3), { pad: 5, hold: 700 });
        await ui.wait(400);
      },
    },
  ],
};
