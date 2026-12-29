// Orbit: ประวัติ deploy ของไซต์หนึ่ง
import { html } from '../../js/core/html.js';

const P = {
  rocket: html`
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" />
    <path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" />
  `,
  eye: html`
    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
    <circle cx="12" cy="12" r="3" />
  `,
  term: '<path d="M12 19h8"/><path d="m4 17 6-6-6-6"/>',
  hist: `<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" />`,
  undo: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  bad: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  right: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  next: '<path d="m9 18 6-6-6-6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  box: html`
    <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
    <path d="M12 22V12" />
    <path d="M3.29 7 12 12l8.71-5" />
  `,
  desk: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
  phone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
  again: html`
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M8 16H3v5" />
  `,
  out: html`
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  `,
  globe: html`
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  `,
  copy: html`
    <rect width="14" height="14" x="8" y="8" rx="2" />
    <path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2" />
  `,
  shield: html`
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  `,
};
const ic = (k, s = 13, st = '') =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24" style="${st}">${P[k]}</svg>`;
const bd = (tone, k, t) => `<span class="bd ${tone}">${ic(k)}${t}</span>`,
  b = (k, t, c = '') => `<span class="b ${c}">${ic(k)}${t}</span>`;
const LIVE = '<span class="live"><i></i>LIVE</span>',
  LOG = b('term', 'log', 'gh'),
  PRE = b('eye', 'preview');
const KIND = {
  published: ['ok', bd('ok', 'rocket', 'published'), LOG],
  ready: ['info', bd('info', 'eye', 'ready'), b('rocket', 'Publish', 'pr') + PRE + LOG],
  superseded: ['neu mu', bd('neu', 'hist', 'superseded'), PRE + LOG + b('undo', 'Rollback')],
};
const row = (ui, id) => ui.$$('.tr').find((r) => r.querySelector('code').textContent === id),
  has = (el, t) => [...el.querySelectorAll('.b')].find((x) => x.textContent.trim() === t);
const turn = (ui, r, kind) => {
  const [c, badge, acts] = KIND[kind];
  ui.cls(r, c, 'ok info neu mu');
  ui.html(r.children[1], badge);
  ui.html(r.children[3], acts);
};
/* การ์ด "เว็บจริงตอนนี้" ชี้ไปชุดใหม่ */
const now = (ui, id, when, files) => {
  ui.text('.hist .sd .big', id);
  const d = ui.$$('.hist .sd dl dd');
  d[0].textContent = when;
  d[1].textContent = files;
};
/* สลับชุดที่เสิร์ฟอยู่: ป้าย LIVE ย้ายจากแถวเดิมมาแถวใหม่ */
const swap = async (ui, from, to, fromIs, card) => {
  const badge = from.querySelector('.live');
  ui.text('.hist .tt .mt', 'กำลังสลับชุดไฟล์…');
  await ui.wait(380);
  const go = ui.flip([badge], () => to.children[0].append(badge), { ms: 780 });
  turn(ui, to, 'published');
  now(ui, ...card);
  await Promise.all([go, ui.show(to.children[1].firstElementChild, { from: 'scale', ms: 320 })]);
  turn(ui, from, fromIs);
  ui.text('.hist .tt .mt', 'ล่าสุด 50 รายการ');
  await ui.show(from.children[1].firstElementChild, { from: 'scale', ms: 260 });
};
const page = (ui, hist) => {
  ui.$$('.sub div').forEach((x, i) => x.classList.toggle('on', i === (hist ? 1 : 0)));
};

/* เว็บร้านดอกไม้ในกรอบ preview: จัดหน้าใหม่เองเมื่อกรอบแคบลง */
const petals = (x, y, n, len, w, col, mid, r = len * 0.36) => html`
  <g transform="translate(${x} ${y})">
    ${Array.from(
      { length: n },
      (_, i) => html`
        <ellipse cy="${-len * 0.62}" rx="${w}" ry="${len * 0.44}" fill="${col}"
            transform="rotate(${(360 / n) * i})" />
      `,
    ).join('')}
    <circle r="${r}" fill="${mid}" />
  </g>
`;
const bunch = html`
  <svg viewBox="0 0 250 200" style="stroke: none">
    <circle cx="125" cy="102" r="92" fill="#f6d3c0" />
    <g fill="none" stroke="#5c7d4f" stroke-width="3"><path d="M84 74 120 140M168 72 130 140M125 50V140" /></g>
    ${petals(80, 62, 12, 34, 7, '#ffc24a', '#7a4a24')}
    ${petals(170, 62, 12, 34, 7, '#fff6e6', '#f2ae2e')}
    ${petals(125, 44, 8, 30, 9, '#ea6f86', '#a83a4f')}
    ${petals(102, 94, 9, 28, 8, '#c74c63', '#8f2c41')}
    ${petals(150, 94, 9, 28, 8, '#f3a6a0', '#d9756f')}
    ${petals(64, 104, 10, 22, 5, '#fff6e6', '#f2ae2e')}
    ${petals(188, 104, 10, 22, 5, '#ffc24a', '#7a4a24')}
    <path d="M72 116h106l-36 70h-34z" fill="#dfbd8d" />
    <path d="M72 116h106l-53 20z" fill="#c79d6d" />
    <path d="M90.500 152h69l-6.200 12H96.700z" fill="#c74c63" />
  </svg>
`;
const good = (bg, col, mid, n, name, price) => html`
  <div>
    <svg viewBox="0 0 150 70" preserveAspectRatio="xMidYMid slice" style="stroke: none; background: ${bg}">
      ${petals(40, 40, n, 24, 5, col, mid)}
      ${petals(110, 40, n, 24, 5, col, mid)}
      ${petals(75, 36, n, 30, 6, col, mid)}
    </svg>
    <p><b>${name}</b><span>${price} บาท</span></p>
  </div>
`;
const SITE = html`
  <main class="site">
    <div class="g2">
      <div class="lf">
        <div class="pn">
          <div class="ph">
            ดูเว็บก่อนขึ้นจริง${bd('info', 'eye', 'ready')}
            <span class="r">
              <span class="b">
                ${ic('box', 13, 'color:var(--b2)')}
                <span class="m">b48d02f7</span>
                ${ic('down')}
              </span>
              <span class="sg">
                <span class="on">${ic('desk')}เดสก์ท็อป</span>
                <span>${ic('phone')}มือถือ</span>
              </span>
              <span class="ib">${ic('again', 15)}</span>
              ${b('out', 'แท็บใหม่')}
            </span>
          </div>
          <div class="in">
            <div class="fr">
              <div class="shop">
                <div class="sn">
                  <b>ลุงพร</b>
                  <span class="l">หน้าแรก</span>
                  <span class="l">ช่อดอกไม้</span>
                  <span class="l">ติดต่อ</span>
                  <em>สั่งดอกไม้</em>
                </div>
                <div class="sh">
                  <div>
                    <small>ร้านดอกไม้ลุงพร</small>
                    <h2>ดอกไม้สดจากสวน<br>ส่งถึงบ้านทุกเช้า</h2>
                    <p>สั่งก่อนบ่ายสาม รับช่อวันถัดไป</p>
                    <em>เลือกช่อดอกไม้</em>
                  </div>
                  ${bunch}
                </div>
                <div class="sp">
                  ${good('#fdebc3', '#ffb92e', '#7a4a24', 12, 'ช่อทานตะวัน', 590)}
                  ${good('#f8d5d2', '#c74c63', '#8f2c41', 8, 'กุหลาบแดง', 690)}
                  ${good('#e6daf1', '#a585d6', '#6d4fa3', 6, 'ทิวลิปม่วง', 750)}
                  ${good('#cfe3d3', '#fffdf6', '#f2ae2e', 12, 'เดซี่ขาว', 450)}
                </div>
              </div>
            </div>
            <div class="un2">
              <span class="chip">
                ${ic('box')}
                <span class="m">b48d02f7</span>
                · 26 ธ.ค. 2569 11:32 · 86 ไฟล์ · 12 MB
              </span>
              <span class="wd">กว้างเต็มกรอบ · เลื่อนดูในกรอบได้</span>
            </div>
          </div>
        </div>
        <div class="co">
          ${ic('hist', 16)}
          <div>ชุดไฟล์ทั้งหมดที่เคยอัปไซต์นี้ กด Publish ย้อนกลับ และดู log ของแต่ละชุด ได้ที่หน้า <b>ประวัติ deploy</b></div>
          <span class="b see">${ic('right')}ดูประวัติ</span>
        </div>
      </div>
      <div class="rt">
        <div class="pn" style="border-color: rgba(52,211,153,.38)">
          <div class="ey">ชุดไฟล์ที่ขึ้นเว็บจริงอยู่${LIVE}</div>
          <code class="big">3fa9c61d</code>
          <p>อัปเมื่อ 24 ธ.ค. 2569 16:48<br>84 ไฟล์ · 12 MB</p>
          ${b('globe', '<span class="m">lungphon.example</span>')}
          ${b('term', 'ดู log')}
        </div>
        <div class="pn">
          <h3>โดเมนที่ผูกไว้</h3>
          <b class="m" style="font-size: 13px">lungphon.example</b>
          <small>โดเมนหลักของไซต์</small>
          ${bd('ok', 'shield', 'ตรวจแล้ว')}
        </div>
      </div>
    </div>
  </main>
`;

const line = (t, lv, s) =>
  `<div class="ln ${lv}"><span>${t}</span><span class="v">${lv}</span><span>${s}</span></div>`;
const FAIL = html`
  <main class="fail">
    <header>
      <div class="cr">Sites${ic('next', 14)}ร้านดอกไม้ลุงพร${ic('next', 14)}<b>e05b7718</b></div>
      <div class="hr">
        <h1 class="m">e05b7718</h1>
        ${bd('bad', 'bad', 'failed')}
        <small>24 ธ.ค. 2569 16:20 · zip</small>
        <span class="b lg">${ic('right', 14)}กลับไปหน้าไซต์</span>
      </div>
      <div class="tb"><span>ผู้ชม</span><span class="on">ประวัติ deploy</span><span>ตั้งค่า</span></div>
    </header>
    <div class="grid">
      <div class="lf">
        <div class="pn" style="border-color: rgba(251,113,133,.38)">
          <div class="tt">
            ${ic('bad', 15, 'color:var(--bad)')}พังตรงไหน
            <span class="mt m">หยุดที่ 16:20:41</span>
          </div>
          <div class="why">
            ไฟล์ที่อัปมาไม่มี index.html อยู่ที่ชั้นบนสุด ระบบจึงไม่รู้ว่าหน้าแรกของเว็บคือไฟล์ไหน <span class="stop"
                style="white-space: nowrap">
              และหยุดก่อนเอาขึ้น
            </span>
            <code>archive has no index.html at its root</code>
            <div class="fx">
              <b>ทางแก้:</b>
              <span>
                ถ้า index.html อยู่ในโฟลเดอร์ย่อย (เช่น dist/) ให้ zip เนื้อในของโฟลเดอร์นั้นใหม่ โดยให้ index.html อยู่ชั้นบนสุด แล้วอัปอีกครั้ง
              </span>
            </div>
          </div>
        </div>
        <div class="pn">
          <div class="tt">log<span class="n m">3 บรรทัด</span></div>
          <div class="lg2">
            ${line('16:20:38', 'ok', 'deployment opened')}
            ${line('16:20:41', 'ok', 'zip archive unpacked (11906214 bytes received)')}
            ${line('16:20:41', 'error', 'archive has no index.html at its root')}
          </div>
        </div>
      </div>
      <div class="sd">
        <div class="pn">
          <div class="tt">ชุดไฟล์นี้<span class="mt m">zip</span></div>
          <div>
            <dl>
              <dt>เริ่มเมื่อ</dt>
              <dd>24 ธ.ค. 2569 16:20</dd>
              <dt>จบเมื่อ</dt>
              <dd>24 ธ.ค. 2569 16:20</dd>
              <dt>ไฟล์</dt>
              <dd>—</dd>
            </dl>
          </div>
        </div>
        <div class="pn" style="border-color: rgba(52,211,153,.38)">
          <div class="tt">เว็บจริงตอนนี้<span class="live" style="margin-left: auto"><i></i>LIVE</span></div>
          <div>
            <code class="big">3fa9c61d</code>
            <p>เว็บที่ขึ้นอยู่ตอนนี้ไม่ถูกแตะ การอัปที่ล้มไม่เคยขึ้นเว็บจริง คนที่เปิดโดเมนของไซต์นี้ยังเห็นตัวเดิม</p>
            <span class="b lg" style="width: 100%; justify-content: center; margin-top: 14px">
              ${ic('term', 14)}ดู log ของตัวที่ live
            </span>
          </div>
        </div>
      </div>
    </div>
  </main>
`;

export default {
  points: [
    {
      /* 1 ย้อนกลับไปชุดเก่า: ถามก่อน แล้วป้าย LIVE ย้ายไปแถวนั้น ชุดที่เพิ่งลงยังอยู่และกด Publish กลับได้ */
      set(ui) {
        ui.cls('main', 'hist');
      },
      async run(ui) {
        const to = row(ui, '91d6ac3e'),
          was = row(ui, '3fa9c61d');
        await ui.click(has(to, 'Rollback'));
        const veil = ui.add(
          'screen-body',
          '<div style="position:absolute;inset:0;background:rgba(3,2,10,.66)"></div>',
        );
        const box = ui.add(
          'screen-body',
          html`
            <div style="position: absolute; left: 386px; top: 527px; width: 480px; background: var(--p);
                    border: 1px solid var(--l2); border-radius: 16px; overflow: hidden;
                    box-shadow: 0 24px 60px rgba(0,0,0,.55)">
              <div style="display: flex; align-items: center; gap: 10px; padding: 13px 18px;
                      border-bottom: 1px solid var(--l)">
                <span style="width: 34px; height: 34px; border-radius: 9px; display: grid;
                        place-items: center; border: 1px solid rgba(251,113,133,.4);
                        background: rgba(251,113,133,.12); color: var(--bad)">
                  ${ic('undo', 17)}
                </span>
                <b style="flex: 1; font-size: 16px">ย้อนกลับมาใช้ชุดไฟล์นี้?</b>
                ${ic('x', 16, 'color:var(--t3)')}
              </div>
              <div style="padding: 13px 18px 14px; font-size: 14px; line-height: 1.7; color: var(--t2)">
                ร้านดอกไม้ลุงพร จะเสิร์ฟ <code style="color: var(--t)">
                  91d6ac3e
                </code> ให้คนทั้งอินเทอร์เน็ตทันทีที่กด เป็นการสลับ link ไม่ใช่ deploy ใหม่ ชุดที่ขึ้นเว็บอยู่ตอนนี้ยังไม่หายไปไหน กดกลับไปหามันได้เหมือนกัน
              </div>
              <div style="display: flex; justify-content: flex-end; gap: 10px; padding: 12px 18px;
                      background: var(--bg2); border-top: 1px solid var(--l)">
                <span class="b lg">ยกเลิก</span>
                <span class="b lg ok"
                    style="border-color: rgba(251,113,133,.4); background: rgba(251,113,133,.1);
                        color: var(--bad)">
                  ${ic('undo', 14)}ย้อนกลับเดี๋ยวนี้
                </span>
              </div>
            </div>
          `,
        );
        await Promise.all([
          ui.run([veil], { opacity: [0, 1] }, { ms: 200 }),
          ui.show(box, { from: 'up', ms: 300 }),
        ]);
        await ui.wait(700);
        await ui.click(box.querySelector('.ok'));
        ui.del([veil, box]);
        await swap(ui, was, to, 'ready', ['91d6ac3e', '19 ธ.ค. 2569 10:15', '81 ไฟล์ · 11 MB']);
        await ui.ring(to.querySelector('.live'), { hold: 800 });
      },
    },
    {
      /* 2 ดู preview บนหน้าไซต์ก่อน ทั้งจอใหญ่และมือถือ แล้วค่อยไปกด Publish */
      set(ui) {
        ui.cls('main', 'hist');
        ui.gone('.hist');
        ui.add('screen-body', SITE);
        page(ui, false);
      },
      async run(ui) {
        const fr = ui.$('.fr'),
          sg = ui.$$('.sg span');
        ui.css(fr, { maxWidth: '696px' });
        await Promise.all([
          ui.look([19.6, 1, 58.6, 74.5]),
          ui.wait(250).then(() => ui.click(sg[1], { after: 0 })),
        ]);
        ui.cls(sg[0], '', 'on');
        ui.cls(sg[1], 'on');
        ui.text('.wd', 'กว้าง 390px · เลื่อนดูในกรอบได้');
        await ui.tween(fr, { maxWidth: '390px' }, { ms: 420 });
        await ui.wait(550);
        await ui.click('.see');
        ui.gone('.site');
        page(ui, true);
        const to = row(ui, 'b48d02f7'),
          was = row(ui, '3fa9c61d');
        await Promise.all([ui.show('.hist', { from: 'fade', ms: 240 }), ui.look([20, 34.88, 57.66, 19.3])]);
        const pub = has(to, 'Publish');
        await ui.click(pub);
        ui.css(pub, { opacity: 0.8 });
        await swap(ui, was, to, 'superseded', ['b48d02f7', '26 ธ.ค. 2569 11:32', '86 ไฟล์ · 12 MB']);
      },
    },
    {
      /* 3 ชุดที่ไม่มี index.html ถูกหยุดไว้: ไม่มีปุ่ม Publish กด log แล้วบอกว่าพังตรงไหนและแก้อย่างไร */
      set(ui) {
        ui.cls('main', 'hist');
        ui.add('screen-body', FAIL);
        ui.gone('.fail');
      },
      async run(ui) {
        const r = row(ui, 'e05b7718');
        await ui.to(r.querySelector('.er'), { x: 0.6, y: 0.8, stay: 0 });
        await ui.ring(r.querySelector('.er'), { hold: 750 });
        await ui.click(has(r, 'log'));
        ui.gone('.hist');
        const ln = ui.$$('.ln');
        ui.hide(ln);
        await Promise.all([ui.show('.fail', { from: 'fade', ms: 240 }), ui.look([20, 15.4, 57.7, 51])]);
        await ui.show(ln, { from: 'left', ms: 280, gap: 260 });
        await ui.to('.stop', { y: 0.9, stay: 0 });
        await ui.ring('.stop', { hold: 1100 });
      },
    },
  ],
};
