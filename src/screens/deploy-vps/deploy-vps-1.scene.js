// CI/CD: จาก push ถึงเว็บจริง
import { html } from '../../js/core/html.js';

const OLD = '3fa9c61',
  NEW = '7c1e90a',
  phone = () => innerWidth < 700;
const X = '<svg class="ic" width="14" height="14" viewBox="0 0 24 24"><path d="M7 7l10 10M17 7 7 17"/></svg>';
/* a way that may be taken lies there faintly; it gets its colour when the work really goes along it
   (dashes stay dashes) */
const ways = (ui, ids) =>
  ids.forEach((id) => {
    const p = ui.$(id),
      g = p.cloneNode();
    g.removeAttribute('id');
    g.style.opacity = 0.22;
    p.before(g);
    ui.hide(p);
  });
const go = async (ui, id, ms = 400) => {
  const p = ui.$(id),
    mk = (n) => document.createElementNS(p.namespaceURI, n),
    m = mk('mask'),
    c = mk('path'),
    k = 'way-' + p.id;
  Object.entries({ id: k, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 1280, height: 800 }).forEach(
    ([a, v]) => m.setAttribute(a, v),
  );
  c.setAttribute('d', p.getAttribute('d'));
  c.style.cssText = 'stroke:#fff;stroke-width:16;fill:none';
  m.append(c);
  p.before(m);
  p.setAttribute('mask', `url(#${k})`);
  ui.css(p, { visibility: '' });
  await ui.draw(c, { ms });
  p.removeAttribute('mask');
  m.remove();
};
/* an image with its commit id on it, carried along a path */
const carry = async (ui, id, d, { ms = 600, before, tone = '', into } = {}) => {
  const e = ui.add(
    'screen-body',
    html`
      <code class="chip"
          style="position: absolute; left: 0; top: 0; padding: 0 8px; line-height: 20px; white-space: nowrap;
              offset-path: path('${d}'); offset-rotate: 0deg; ${tone}">
        ${id}
      </code>
    `,
    before,
  );
  await ui.run(
    [e],
    into
      ? { offsetDistance: ['0%', into, '100%'], opacity: [1, 1, 0], offset: [0, 0.9, 1] }
      : { offsetDistance: ['0%', '100%'] },
    { ms, ease: 'ease-in-out', keep: true },
  );
  return e;
};
const GREY = 'background:#fff;border-color:var(--l2);color:var(--t2);';
const tick = (ui, id) => ui.show(id + ' .tick', { from: 'scale', ms: 190 });
const on = (ui, id, yes) =>
  ui.css(id, { borderColor: yes ? 'var(--a)' : '', boxShadow: yes ? '0 0 0 1px var(--a)' : '' });
const lab = (ui, t) => ui.$$('.lab').find((e) => e.textContent === t);
const live = (ui, id, ok) => {
  ui.text('#live code', 'app:' + id);
  ui.html(
    '#live .st',
    ok ? '<i class="dot"></i>ทำงานอยู่' : '<i class="dot" style="background:var(--t3)"></i>รอแอปตอบ',
  );
  ui.css('#live .st', { color: ok ? '' : 'var(--t2)' });
  ui.css(
    '#live',
    ok ? { background: '', borderColor: '' } : { background: '#fff', borderColor: 'var(--l2)' },
  );
};
const head = (ui, t, ok) => {
  const s = ui.$('#run-status');
  ui.html(
    s,
    `${ok ? s.querySelector('.tick').outerHTML : '<i class="dot" style="background:var(--a)"></i>'}${t}`,
  );
  ui.css(s, { color: ok ? '' : 'var(--ad)' });
};
const log = (ui, ...n) =>
  ui.show(
    n.map((i) => ui.$$('.logl code')[i]),
    { from: 'fade', ms: 160, gap: 90 },
  );

export default {
  points: [
    {
      /* 1 ตัวใหม่ขึ้นแล้วไม่ตอบครบ 20 รอบ: เดินเส้นประ เอาตัวก่อนกลับมาเปิดแทน */
      set(ui) {
        ways(ui, ['#l-swap-health', '#l-swap-keep', '#l-health-back', '#l-health-live', '#l-back-live']);
        ui.hide('#step-swap .tick');
        ui.hide('#step-health .tick');
        ui.css('.lab:not(#gate-label)', { color: '#a4a8b0' });
        ui.css('#rollback > *', { opacity: 0.4 });
        live(ui, OLD, true);
        ui.html('#run-status', '<i class="dot" style="background:var(--a)"></i>กำลังเอาตัวใหม่ขึ้น');
        ui.css('#run-status', { color: 'var(--ad)' });
        const l = ui.$$('.logl code');
        ui.hide(l.slice(2));
        ui.del(l[7]);
        const z = ui.$('.logl .pass');
        ui.add(
          '.logl',
          '<code class="cmd" style="visibility:hidden">TAG=rollback docker compose up -d</code>',
          z,
        );
        ui.text(z, 'back on app:' + OLD);
      },
      async run(ui) {
        const ask = ui.$('#step-health code'),
          say = ui.$$('.logl code')[6],
          t = ui.$('#step-health .tick');
        /* what runs now is kept first, then the new one takes its place */
        on(ui, '#step-swap', true);
        log(ui, 2).catch(() => {});
        await ui.wait(150);
        ui.css(lab(ui, 'เก็บตัวเดิมไว้'), { color: '' });
        const [kept] = await Promise.all([
          carry(ui, OLD, 'M400 512V690', {
            ms: 760,
            before: '#step-swap',
            tone: GREY + 'offset-anchor:9px 50%;',
          }),
          go(ui, '#l-swap-keep', 620),
        ]);
        ui.del(kept);
        ui.css('#rollback > *', { opacity: '' });
        await ui.wait(120);
        live(ui, NEW, false);
        on(ui, '#step-swap', false);
        log(ui, 3, 4).catch(() => {});
        await tick(ui, '#step-swap');
        if (phone()) ui.look([42, 57, 26, 37]).catch(() => {});
        await go(ui, '#l-swap-health', 260);
        /* 20 questions, no answer */
        on(ui, '#step-health', true);
        ui.text(say, '  1/20  waiting');
        log(ui, 5, 6).catch(() => {});
        for (let i = 1; i <= 20; i++) {
          ui.text(ask, `ถามรอบที่ ${i} จาก 20`);
          ui.text(say, `  ${i}/20  waiting`);
          await ui.wait(i < 4 ? 180 : 72);
        }
        ui.text(say, '  20/20  no answer');
        ui.text(ask, 'ครบ 20 รอบ ไม่ตอบ');
        ui.html(t, X);
        ui.css(t, { background: '#fdeeec', color: '#b3372f' });
        ui.css('#step-health', { borderColor: '#d9857e', boxShadow: '0 0 0 1px #d9857e' });
        ui.html('#live .st', '<i class="dot" style="background:#b3372f"></i>ไม่ตอบ');
        ui.css('#live .st', { color: '#b3372f' });
        await tick(ui, '#step-health');
        await ui.wait(260);
        /* the way back */
        ui.css(lab(ui, 'ไม่ตอบ'), { color: '#b3372f', fontWeight: 500 });
        await go(ui, '#l-health-back', 640);
        ui.css('#rollback', { borderColor: 'var(--t3)', borderStyle: 'solid' });
        ui.css(lab(ui, 'ถอยกลับ'), { color: 'var(--ink)', fontWeight: 500 });
        log(ui, 7).catch(() => {});
        const [back] = await Promise.all([
          carry(ui, OLD, 'M425 690H697', { ms: 820, tone: GREY }),
          ui.wait(170).then(() => go(ui, '#l-back-live', 480)),
          ui.wait(280).then(() => ui.leave('#live code', { ms: 200 })),
        ]);
        ui.del(back);
        ui.css('#live code', { visibility: '' });
        live(ui, OLD, true);
        head(ui, 'ตัวใหม่ไม่ตอบ ถอยกลับตัวก่อนแล้ว', false);
        ui.css('#run-status', { color: '' });
        ui.css('#run-status .dot', { background: '' });
        log(ui, 8).catch(() => {});
        await ui.wait(160);
        await ui.ring('#live', { pad: 5, hold: 800 });
      },
    },
    {
      /* 2 check เสร็จก่อนก็ยังไม่ขึ้น ต้องรอ build ผ่านด้วย แล้วประตูถึงเปิดให้ server ดึงไป */
      set(ui) {
        ways(ui, [
          '#l-lint-test',
          '#l-image-push',
          '#l-check-gate',
          '#l-build-gate',
          '#l-gate-deploy',
          '#l-pull-swap',
          '#l-swap-health',
          '#l-swap-keep',
          '#l-health-back',
          '#l-health-live',
          '#l-back-live',
        ]);
        ui.hide('.step .tick');
        ui.hide('.logl code');
        ui.hide('#gate');
        live(ui, OLD, true);
        ui.css('#rollback > *', { opacity: 0.4 });
        ui.css('.lab:not(#gate-label)', { color: '#a4a8b0' });
        ui.html('#run-status', '<i class="dot" style="background:var(--a)"></i>กำลังตรวจและ build');
        ui.css('#run-status', { color: 'var(--ad)' });
        ui.add(
          'screen-body',
          html`
            <div id="door"
                style="position: absolute; left: 1200px; top: 281px; width: 36px; height: 36px;
                    border-radius: 50%; border: 2px solid var(--l2); background: #fff; color: var(--t2);
                    display: grid; place-items: center; font: 600 13px 'IBM Plex Mono',monospace">
              0/2
            </div>
          `,
        );
      },
      async run(ui) {
        const door = ui.$('#door');
        const work = async (id, ms) => {
          on(ui, id, true);
          const b = ui.add(
            id,
            html`
              <i style="position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: var(--a);
                      border-radius: 0 0 4px 4px"></i>
            `,
          );
          await ui.run(
            [b],
            { transform: ['scaleX(0)', 'none'], transformOrigin: ['0 0', '0 0'] },
            { ms, ease: 'linear' },
          );
          ui.del(b);
          on(ui, id, false);
          await tick(ui, id);
        };
        const at = (n) => {
          ui.text(door, n + '/2');
          ui.css(
            door,
            n < 2
              ? { borderColor: 'var(--a)', color: 'var(--ad)' }
              : { borderColor: 'var(--ok)', background: 'var(--ok1)', color: 'var(--ok)' },
          );
        };
        const check = async () => {
          await work('#step-lint', 300);
          await go(ui, '#l-lint-test', 220);
          await work('#step-test', 750);
          await go(ui, '#l-check-gate', 420);
          at(1);
          await ui.ring(door, { pad: 5, hold: 700 });
        };
        const build = async () => {
          await work('#step-image', 480);
          await go(ui, '#l-image-push', 220);
          await work('#step-push', 1700);
          await go(ui, '#l-build-gate', 160);
        };
        await Promise.all([check(), build()]);
        at(2);
        await ui.wait(220);
        /* the gate is open: the image goes down to the server */
        head(ui, 'ผ่านครบ กำลังขึ้น server', false);
        const cam = phone() ? [43.6, 56, 25.4, 38.5] : [1.4, 46, 97.2, 52];
        const [img] = await Promise.all([
          carry(ui, NEW, 'M1218 299V386H81V463', { ms: 1050, before: '#gate-label', into: '94%' }),
          go(ui, '#l-gate-deploy', 1050),
          ui.wait(180).then(() => ui.look(cam)),
        ]);
        ui.del(img);
        await Promise.all([log(ui, 0, 1), tick(ui, '#step-pull')]);
        await go(ui, '#l-pull-swap', 200);
        await Promise.all([log(ui, 2), go(ui, '#l-swap-keep', 300)]);
        ui.css('#rollback > *', { opacity: '' });
        ui.css(lab(ui, 'เก็บตัวเดิมไว้'), { color: '' });
        live(ui, NEW, false);
        await Promise.all([log(ui, 3, 4), tick(ui, '#step-swap')]);
        await go(ui, '#l-swap-health', 200);
        await log(ui, 5, 6);
        await ui.wait(160);
        await Promise.all([log(ui, 7), tick(ui, '#step-health')]);
        await go(ui, '#l-health-live', 280);
        live(ui, NEW, true);
        ui.html('#run-status', ui.$('#step-health .tick').outerHTML + 'รอบนี้ผ่านหมด ขึ้นเว็บจริงแล้ว');
        ui.css('#run-status', { color: '' });
        ui.css(lab(ui, 'ตอบปกติ'), { color: 'var(--ok)' });
        await log(ui, 8);
        await ui.ring('#live', { pad: 5, hold: 600 });
      },
    },
  ],
};
