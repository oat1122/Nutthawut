// server เครื่องเดียว หลายเว็บ: ประตูเดียว และสำเนานอกเครื่อง
import { html } from '../../js/core/html.js';

const phone = () => innerWidth < 700;
const LOCK = html`
  <svg class="ic" width="14" height="14" viewBox="0 0 24 24" style="stroke-width: 2.2">
    <rect x="5" y="11" width="14" height="9.5" rx="1.5" />
    <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
  </svg>
`;
const FILE = html`
  <svg class="ic" width="14" height="14" viewBox="0 0 24 24" style="stroke-width: 2">
    <path d="M6 3h8l4.5 4.5V21H6z" />
    <path d="M14 3v5h4.5" />
  </svg>
`;
/* the line lies there faintly first and gets its colour when something really goes along it (dashes stay
   dashes) */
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
/* something small carried along a path. It slides out from under one card and in under the next */
const ride = async (ui, h, d, { ms = 700, before = '#src-visitor', css = '' } = {}) => {
  const e = ui.add(
    'screen-body',
    html`
      <div style="position: absolute; left: 0; top: 0; display: flex; align-items: center; gap: 5px;
              white-space: nowrap; font-size: 14px; font-weight: 500; line-height: 24px; padding: 0 8px;
              border-radius: 4px; border: 1px solid var(--a); background: #fff; color: var(--ad);
              offset-path: path('${d}'); offset-rotate: 0deg; ${css}">
        ${h}
      </div>
    `,
    before,
  );
  await ui.run(
    [e],
    { offsetDistance: ['0%', '100%'] },
    { ms, ease: 'cubic-bezier(.45,.1,.4,1)', keep: true },
  );
  ui.del(e);
};

export default {
  points: [
    {
      /* 1 ทุกคนเข้าประตูเดียว ไปถูกแอป แล้วเพิ่มเว็บใหม่ด้วยไฟล์เดียว คนแรกเปิดเข้ามาก็ได้ HTTPS เลย */
      set(ui) {
        ui.hide('#s-article');
        ways(ui, ['#l-new-site']);
      },
      async run(ui) {
        const glow = (e, c = 'rgba(255,255,255,.2)') =>
          ui
            .run(
              [ui.$(e)],
              {
                borderRadius: ['1px', '1px', '1px'],
                boxShadow: [`0 0 0 4px ${c}`, `0 0 0 4px ${c}`, '0 0 0 4px transparent'],
                background: [c, c, 'transparent'],
                offset: [0, 0.6, 1],
              },
              { ms: 800, ease: 'linear' },
            )
            .catch(() => {});
        const hit = (row) =>
          ui
            .run(
              [ui.$(row)],
              { background: ['var(--ok1)', 'var(--ok1)', 'rgba(235,246,240,0)'], offset: [0, 0.72, 1] },
              { ms: 1300, ease: 'linear' },
            )
            .catch(() => {});
        const out = async (y, row) => {
          await ride(ui, '', `M450 ${y}H540`, {
            ms: 480,
            before: '#caddy',
            css: 'padding:0;width:16px;height:16px;border-radius:50%;border:3px solid #fff;background:var(--a);box-shadow:0 0 0 1.5px var(--a);',
          });
          hit(row);
        };
        const visit = async (name, d, y, row) => {
          await ride(ui, LOCK + name, d, { ms: 780, before: '#src-visitor' });
          glow('#caddy h2 + p');
          await ui.wait(140);
          await out(y, row);
        };
        /* three visits, one door, three right places. The lock belongs to the way in; inside the server
           it is a plain dot */
        await Promise.all([
          visit('เว็บสินค้า', 'M186 210H236V381H335', 210, '#s-product'),
          ui.wait(430).then(() => visit('ระบบบัญชี', 'M178 381H335', 381, '#w-account')),
          ui.wait(860).then(() => visit('API ระบบผลิต', 'M186 552H236V381H335', 552, '#a-make')),
        ]);
        /* a new site: one file goes in, the others are not touched */
        if (phone()) ui.css('#l-new-site', { visibility: '' });
        else {
          ui.look([1.4, 16, 67.4, 82.2]).catch(() => {});
          await ui.wait(420);
          await Promise.all([
            go(ui, '#l-new-site', 560),
            ride(ui, FILE + 'เว็บบทความ', 'M377 716V580', { ms: 700, before: '#src-visitor' }),
          ]);
          glow('#per-file');
        }
        ui.css('#s-article .dot', { background: 'var(--l2)' });
        await ui.show('#s-article', { from: 'fade', ms: 260 });
        /* its first visitor has no lock yet: Caddy fetches the certificate by itself */
        await ride(ui, 'เว็บบทความ', 'M186 210H236V381H335', { ms: 780, before: '#src-visitor' });
        const p = ui.$('#https p'),
          said = p.innerHTML;
        glow('#https');
        ui.html(
          p,
          `เว็บบทความ<br><b style="font-size: 15px; font-weight: 500; display: inline">กำลังขอใบรับรอง</b><br>&nbsp;`,
        );
        await ui.wait(700);
        ui.html(
          p,
          `เว็บบทความ<br><b style="font-size: 15px; font-weight: 600; display: inline">ได้ใบรับรองแล้ว</b><br>&nbsp;`,
        );
        await ui.wait(260);
        await out(210, '#s-article');
        ui.css('#s-article .dot', { background: '' });
        await ui.ring('#https', { pad: 6, hold: 700 });
        ui.html(p, said);
      },
    },
    {
      /* 2 สามคืนติดกัน: กลางคืนสำรองไว้ในเครื่อง แล้วส่งสำเนาออกไปเก็บข้างนอกอีกที่ */
      set(ui) {
        ways(ui, ['#l-backup']);
        ui.css('#nightly', { position: 'relative' });
        ui.add(
          '#nightly',
          `<span class="when" style="margin-left: auto; font-weight: 500; font-size: 14px; white-space: nowrap"></span>`,
        );
        ui.add('#offsite', '<div class="kept" style="margin-left:auto;display:flex;gap:4px"></div>');
        ui.css('#offsite', { paddingRight: '14px' });
      },
      async run(ui) {
        const band = ui.$('#nightly'),
          when = ui.$('.when'),
          kept = ui.$('.kept'),
          l = '#l-backup';
        const nights = [
          ['จ', 'คืนวันจันทร์'],
          ['อ', 'คืนวันอังคาร'],
          ['พ', 'คืนวันพุธ'],
        ];
        await ui.wait(120);
        for (const [i, [d, name]] of nights.entries()) {
          const q = i ? 0.55 : 1;
          ui.text(when, name);
          await ui.tween(
            band,
            { backgroundColor: 'rgb(24, 38, 74)', color: 'rgb(255, 255, 255)' },
            { ms: 260 * q + 60 },
          );
          const bar = ui.add(
            band,
            '<i style="position:absolute;left:0;right:0;bottom:0;height:4px;background:#8fb5f5"></i>',
          );
          await ui.run(
            [bar],
            { transform: ['scaleX(0)', 'none'], transformOrigin: ['0 0', '0 0'] },
            { ms: 560 * q, ease: 'linear' },
          );
          const copy = ride(ui, FILE + 'สำเนา', 'M1086 604V712', { ms: 700 * q + 100, before: '#db-main' });
          await Promise.all([copy, i ? null : go(ui, l, 620)]);
          const t = ui.add(
            kept,
            html`
              <i style="width: 25px; height: 28px; border-radius: 4px; border: 1px solid var(--ok2);
                      background: var(--ok1); color: var(--ok);
                      font: 600 14px/26px 'IBM Plex Sans Thai',sans-serif; text-align: center;
                      visibility: hidden">
                ${d}
              </i>
            `,
          );
          await ui.show(t, { from: 'down', ms: 200 });
          ui.del(bar);
          await ui.tween(
            band,
            { backgroundColor: 'rgb(238, 244, 253)', color: 'rgb(21, 77, 169)' },
            { ms: 200 },
          );
        }
        /* the same three nights lie in both places */
        ui.html(when, kept.innerHTML);
        ui.css(when, { display: 'flex', gap: '4px' });
        await ui.show([...when.children], { from: 'fade', ms: 220, gap: 60 });
        await ui.ring('#offsite', { pad: 4, hold: 800 });
      },
    },
  ],
};
