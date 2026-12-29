// Development: one command, three programs, and pages that follow the file.
import { html } from '../../js/core/html.js';

const small = () => innerWidth < 760;
const word = (ui, t) => {
  [...ui.$('#w-adm .tab').childNodes].find((n) => n.nodeType === 3).data = t;
};
/* the terminal, line by line: 0 prompt, 1-3 the three tasks, 5-6 astro, 8-9 vite, 11-12 air, 13-15 go,
   17-18 hot updates; the block cursor stays behind the last shown line */
const term = (ui, shown) => {
  const pre = ui.$('#w-term pre');
  if (!ui.root.querySelector('.ln')) {
    ['#t-all', '#t-cmd', '#t-hmr'].forEach((s) => {
      const e = pre.querySelector(s);
      e.replaceWith(...e.childNodes);
    });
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
    line: (i) => lines[i].querySelector('.tx'),
    print: (a, b = a) => {
      for (let i = a; i <= b; i++) lines[i].style.display = '';
      pre.append(cur);
    },
    ready: () => {
      lines[0].style.display = '';
      const c = lines[0].querySelector('.c');
      c.textContent = '';
      c.after(cur);
    },
    async type(text, per = 58) {
      const c = lines[0].querySelector('.c');
      if (ui.isInstant) {
        c.textContent = text;
        return;
      }
      for (const x of text) {
        c.textContent += x;
        await ui.wait(per);
      }
      await ui.wait(180);
    },
  };
};
/* what a browser shows while no program answers at the address */
const down = (ui) => {
  word(ui, 'localhost');
  ui.gone('#w-adm .adm');
  ui.add(
    '#w-adm .page',
    html`
      <section class="no"
          style="height: 100%; background: #fff; color: #3c4350; padding: 52px 0 0 40px; line-height: 1.5">
        <b style="display: block; font-size: 25px; font-weight: 500; color: #1f2430">ไม่สามารถเข้าถึงเว็บไซต์นี้</b>
        <span style="display: block; margin-top: 12px; font-size: 17px">localhost ปฏิเสธการเชื่อมต่อ</span>
        <span style="display: block; margin-top: 14px; font-size: 14px; color: #6b7280">
          ERR_CONNECTION_REFUSED
        </span>
      </section>
    `,
  );
};
const open = async (ui) => {
  word(ui, 'myapp — admin');
  ui.gone('.no');
  const p = ui.$('#w-adm .adm');
  p.style.display = '';
  await ui.run([p], { opacity: [0, 1] }, { ms: 170 });
};
const WHOLE = [1.2, 1.6, 97.6, 96.6],
  OLD = 'Preferences',
  NEW = 'Settings';
/* the heading's word in line 4 of the file, as something that can be selected and typed over */
const wrap = (ui) => {
  const l = ui.$('.code .hl > span'),
    n = [...l.childNodes].find((x) => x.nodeType === 3 && x.data === NEW),
    w = document.createElement('span');
  w.className = 'wd';
  w.textContent = NEW;
  n.replaceWith(w);
  return w;
};

export default {
  points: [
    /* 1. task dev is typed once; the site, the admin page and Go come up under it, and the page in the
       browser opens */
    {
      set(ui) {
        term(ui, 0).ready();
        down(ui);
      },
      async run(ui) {
        const t = term(ui, 0);
        t.ready();
        await ui.wait(160);
        await t.type('task dev');
        for (const i of [1, 2, 3]) {
          t.print(i);
          await ui.wait(110);
        }
        await ui.wait(260);
        const views = ui.look(small() ? [2.6, 30, 43.4, 50.5] : WHOLE);
        await ui.wait(330);
        t.print(4, 6);
        await ui.wait(380);
        t.print(7, 9);
        await views;
        await ui.wait(120);
        t.print(10, 11);
        await ui.wait(480);
        t.print(12, 15);
        await ui.wait(260);
        if (small()) open(ui);
        else {
          await ui.click(ui.$$('#w-adm .bar > svg')[2], { ms: 560, after: 40 });
          await open(ui);
          await ui.rest();
        }
        const port = t.line(15);
        port.innerHTML = port.innerHTML.replace('addr=:8080', '<span class="ad">addr=:8080</span>');
        await Promise.all(
          [t.line(6).querySelector('.cy'), t.line(9).querySelector('.cy'), port.querySelector('.ad')].map(
            (e) => ui.ring(e, { pad: 4, hold: 1200 }),
          ),
        );
        await ui.wait(400);
      },
    },
    /* 2. one word in the file is typed over; on save the terminal says so and the open page has the new
       word, nobody reloads it */
    {
      set(ui) {
        term(ui, 18);
        wrap(ui).textContent = OLD;

        ui.html('#set h1', '<span>' + OLD + '</span>');
      },
      async run(ui) {
        const t = term(ui, 18),
          w = ui.$('.wd'),
          name = ui.$('#w-ed .wb'),
          h = ui.$('#set h1 span');
        await Promise.all([
          ui.look(small() ? [51.2, 8.5, 36, 28] : [47.6, 3.4, 50.6, 44]),
          ui.to(w, { y: 0.6, ms: 740, stay: 40 }),
        ]);
        await ui.tap();
        ui.css(w, { background: '#34537f', borderRadius: '2px' });
        await ui.wait(260);
        ui.css(w, { background: '' });
        w.textContent = '';
        const dot = document.createElement('i');
        dot.style.cssText = 'width:9px;height:9px;border-radius:50%;background:#d5dce8;margin-left:2px';
        name.before(dot);
        await Promise.all([ui.type(w, NEW, { per: 62 }), ui.rest()]);
        await ui.look(small() ? [47.6, 49.4, 50.6, 47] : WHOLE);
        await ui.wait(120);
        dot.remove();
        t.print(18);
        h.textContent = NEW;
        await Promise.all([
          ui.run([t.line(18), h], { opacity: [0, 1] }, { ms: 200 }),
          ui.ring(h, { pad: 7, hold: 1300 }),
          ...(small() ? [] : [ui.ring(t.line(18), { pad: 4, hold: 1300 })]),
        ]);
        await ui.wait(500);
      },
    },
  ],
};
