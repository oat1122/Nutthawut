// ระบบบัญชี: หน้างานเข้า
import { html } from '../../js/core/html.js';

const ic = (d, s = 18, w = 2) => html`
  <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}"
      stroke-linecap="round" stroke-linejoin="round">
    <path d="${d}" />
  </svg>
`;
const OPEN = 'm6 9 6 6 6-6',
  SHUT = 'm9 18 6-6-6-6',
  CHECK = 'M20 6 9 17l-5-5',
  SEND =
    'M14.5 21.7a.5.5 0 0 0 .9 0l6.5-19a.5.5 0 0 0-.6-.6l-19 6.5a.5.5 0 0 0 0 .9l7.9 3.2a2 2 0 0 1 1.1 1.1zM21.9 2.1 11 13',
  BACK = 'M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11',
  REDO = 'M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5',
  X = 'M18 6 6 18M6 6l12 12',
  LEFT = 'm12 19-7-7 7-7M19 12H5';
const COLS = 'grid-template-columns:38px minmax(0,1fr) 164px 96px 116px 194px;column-gap:12px',
  SM = 'font-size:13px;color:#52525b';
const TONE = {
  w: '#b45309;background:#fbf1e2;border-color:#f0dcb8',
  i: '#3f3f8a;background:#ececf7;border-color:#d4d4ee',
};
const pill = (t, k) =>
  `<span class="pill" style="color:${TONE[k]}"><i style="background:${TONE[k].slice(0, 7)}"></i>${t}</span>`;
const noOf = (no) =>
  no
    ? `<span class="mono" style="color:#52525b;font-weight:500;font-size:13px">${no}</span>`
    : '<span style="color:#b45309;font-weight:500;font-size:13px">รอเลขที่</span>';
const next = (t) => `${t}${ic('M5 12h14M12 5l7 7-7 7', 15)}`,
  INVOICE = 'ตรวจ &amp; ออกใบแจ้งหนี้';
/* one line of the queue: name, document number, customer, age in days, date, amount. No number means it
   still waits to be approved. */
const row = ([name, no, who, age, date, sum]) => html`
  <div class="row" style="${COLS}">
    <span class="gl" style="color: #3f3f8a">
      ${ic('M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7ZM14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8', 19, 1.8)}
    </span>
    <div style="min-width: 0">
      <div class="ti"><b>${name}</b><i>/</i>${noOf(no)}</div>
      <div style="${SM}">${who}</div>
    </div>
    <div>${no ? pill('ส่งลูกค้าแล้ว', 'i') : pill('รออนุมัติ', 'w')}</div>
    <div>
      <div class="age" style="font-size: 13px; font-weight: 600">${age}</div>
      <div class="num" style="${SM}">${date}</div>
    </div>
    <div class="mono" style="text-align: right; font-weight: 600">฿${sum}</div>
    <span class="act">${no ? next(INVOICE) : next('เปิดเอกสารเพื่อตรวจ')}</span>
  </div>
`;
const group = (name, n, sum, open) => html`
  <div class="gr">
    <span style="color: #52525b">${ic(open ? OPEN : SHUT, 16)}</span>
    <b>${name}</b>
    <span style="${SM}">${n} รายการ</span>
    <span class="mono" style="margin-left: auto; font-size: 13px; font-weight: 600; color: #52525b">
      ฿${sum}
    </span>
  </div>
`;
const CAFE = 'ร้านบ้านผ้ากาแฟ';
const BY_CUSTOMER =
  group(CAFE, 4, '146,590.00', 1) +
  [
    ['เสื้อโปโลพนักงาน', '', CAFE, 'วันนี้', '24/12/2026', '48,150.00'],
    ['ถุงผ้าสกรีนโลโก้', 'QT202612-0014', CAFE, '12 วัน', '12/12/2026', '26,750.00'],
    ['ผ้ากันเปื้อนบาริสต้า', 'QT202612-0006', CAFE, '19 วัน', '05/12/2026', '33,170.00'],
    ['เสื้อกันหนาวทีมงาน', 'QT202611-0027', CAFE, '41 วัน', '13/11/2026', '38,520.00'],
  ]
    .map(row)
    .join('') +
  group('ชมรมวิ่งริมน้ำ', 4, '213,840.00') +
  group('ครัวคุณยายแก้ว', 4, '298,530.00') +
  group('ไร่ชาดอยหมอก', 3, '142,310.00') +
  group('ร้านขนมปังหน้าวัด', 3, '96,300.00') +
  group('โรงเรียนดนตรีบ้านเสียงใส', 3, '184,040.00');
const OLD = [
  ['กระเป๋าผ้างานเปิดร้าน', 'QT202611-0041', 'ร้านขนมปังหน้าวัด', '33 วัน', '21/11/2026', '28,890.00'],
  ['เสื้อทีมสนามซ้อม', 'QT202611-0035', 'ชมรมวิ่งริมน้ำ', '36 วัน', '18/11/2026', '41,730.00'],
  ['เสื้อกันหนาวทีมงาน', 'QT202611-0027', CAFE, '41 วัน', '13/11/2026', '38,520.00'],
  ['ผ้าคลุมไหล่ของที่ระลึก', '', 'ไร่ชาดอยหมอก', '47 วัน', '07/11/2026', '19,260.00'],
  ['ชุดแสดงปลายปี', 'QT202611-0008', 'โรงเรียนดนตรีบ้านเสียงใส', '52 วัน', '02/11/2026', '52,430.00'],
  ['หมวกเชฟปักชื่อ', 'QT202610-0044', 'ครัวคุณยายแก้ว', '58 วัน', '27/10/2026', '34,240.00'],
  ['เสื้อซาฟารีคนงาน', 'QT202610-0039', 'ไร่ชาดอยหมอก', '63 วัน', '22/10/2026', '47,080.00'],
];

/* ---------- หน้าใบเสนอราคา ---------- */
const btn = (t, d, css, cls) => html`
  <div class="${cls}"
      style="height: 46px; border-radius: 9px; display: flex; align-items: center; justify-content: center;
          gap: 8px; font-weight: 600; box-shadow: 0 1px 2px rgba(15,15,20,.06); ${css}">
    ${ic(d)}
    ${t}
  </div>
`;
const PLAIN = 'background:#fff;border:1px solid #d6d6db',
  ACTS =
    btn('อนุมัติใบนี้', CHECK, 'background:#e82020;color:#fff', 'ok') +
    btn('ส่งกลับให้แก้ไข', REDO, PLAIN, 'back') +
    btn('ตีกลับ', X, 'background:#fdecec;color:#e82020', 'no'),
  DONE =
    btn('บันทึกว่าส่งให้ลูกค้าแล้ว', SEND, 'background:#e82020;color:#fff', 'snd') +
    btn('ย้อนกลับเป็น “รออนุมัติ”', BACK, PLAIN, 'undo');
const item = (t, n, p, s) => html`
  <div style="display: grid; grid-template-columns: 1fr 70px 90px 110px; padding: 10px 16px;
          border-top: 1px solid #f1f1f3">
    <span>${t}</span>
    <span class="mono" style="text-align: right">${n}</span>
    <span class="mono" style="text-align: right">${p}</span>
    <span class="mono" style="text-align: right; font-weight: 600">${s}</span>
  </div>
`;
const sum = (t, v, b = '') => html`
  <div style="display: flex; justify-content: space-between; padding: 3px 0; ${b}">
    <span>${t}</span>
    <span class="mono">฿${v}</span>
  </div>
`;
const DOC = html`
  <main class="doc" style="padding-top: 20px">
    <div style="display: flex; align-items: center; gap: 6px; color: #52525b; font-weight: 500">
      ${ic(LEFT, 16)}งานเข้า
    </div>
    <div style="display: flex; align-items: center; gap: 14px; margin: 14px 0 20px">
      <span class="gl" style="width: 44px; height: 44px; color: #3f3f8a">
        ${ic('M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7ZM14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8', 21, 1.8)}
      </span>
      <div>
        <div style="display: flex; align-items: center; gap: 10px">
          <b class="no" style="font-size: 18px">ใบเสนอราคา (ร่าง)</b>
          <span class="sta">${pill('รออนุมัติ', 'w')}</span>
        </div>
        <div style="color: #52525b">เสื้อโปโลพนักงาน</div>
      </div>
    </div>
    <div style="display: grid; grid-template-columns: 1fr 340px; gap: 20px; align-items: start">
      <div style="display: grid; gap: 16px">
        <section class="box" style="padding: 14px 16px">
          <div class="g" style="padding: 0 0 6px">ลูกค้า</div>
          <b style="font-weight: 600">${CAFE}</b>
          <div style="${SM}">สาขาหน้าสวน</div>
        </section>
        <section class="box">
          <div style="display: grid; grid-template-columns: 1fr 70px 90px 110px; padding: 9px 16px;
                  font-size: 13px; font-weight: 600; color: #52525b">
            <span>รายการ</span>
            <span style="text-align: right">จำนวน</span>
            <span style="text-align: right">ราคา</span>
            <span style="text-align: right">รวม</span>
          </div>
          ${item('เสื้อโปโล ปักอกซ้าย', 120, '320.00', '38,400.00')}
          ${item('เสื้อโปโล ไซซ์พิเศษ', 20, '330.00', '6,600.00')}
        </section>
        <section class="box" style="padding: 14px 16px">
          <div class="g" style="padding: 0 0 6px">สรุปยอดเงิน</div>
          ${sum('ก่อน VAT', '45,000.00')}
          ${sum('VAT 7%', '3,150.00')}
          ${sum('ยอดรวม', '48,150.00', 'font-weight:700;font-size:16px')}
        </section>
      </div>
      <section class="box rail" style="padding: 18px">
        <div class="g" style="padding: 0 0 11px">ดำเนินการ</div>
        <div class="acts" style="display: flex; flex-direction: column; gap: 10px">${ACTS}</div>
      </section>
    </div>
  </main>
`;
const TOAST = html`
  <div class="toast"
      style="position: absolute; right: 20px; top: 12px; width: 320px; height: 50px; border-radius: 9px;
          border: 1px solid #bfe6cd; background: #ecfdf3; color: #137a43; display: flex; align-items: center;
          gap: 9px; padding: 0 15px; font-weight: 600; font-size: 14px;
          box-shadow: 0 8px 24px -10px rgba(15,15,20,.3); z-index: 9">
    ${ic(CHECK, 17, 2.6)}ดำเนินการสำเร็จ
  </div>
`;

/* on a phone the grouping switch is far outside the view, so there the queue is already grouped by age */
const narrow = (ui) => ui.isSmall();

export default {
  points: [
    {
      /* 1 กดปุ่มตามขั้นต่อไป อนุมัติเสร็จแล้วปุ่มในแถวเดิมเปลี่ยนเป็นขั้นถัดไป */
      set(ui) {
        const r = ui.$$('.row')[0];
        ui.cls(r, '', 'hot');
        ui.cls(r.querySelector('.act'), '', 'on');
      },
      async run(ui) {
        const inbox = ui.$('main'),
          r = ui.$$('.row')[0],
          act = r.querySelector('.act'),
          chips = ui.$$('.chip .mono');
        await ui.to(act, { stay: 60 });
        ui.cls(r, 'hot');
        ui.cls(act, 'on');
        await ui.wait(200);
        await ui.click(act, { stay: 0 });
        ui.gone(inbox);
        const doc = ui.add(inbox.parentNode, DOC),
          rail = doc.querySelector('.acts');
        await Promise.all([ui.show(doc, { from: 'fade', ms: 220 }), ui.look([70.4, 1, 28.8, 51])]);
        await ui.click(rail.querySelector('.ok'));
        ui.css(rail, { opacity: 0.5 });
        await ui.wait(240);
        ui.html(rail, DONE);
        ui.css(rail, { opacity: '' });
        ui.html(doc.querySelector('.sta'), pill('อนุมัติแล้ว', 'i'));
        const no = doc.querySelector('.no');
        ui.text(no, 'QT202612-0039');
        ui.cls(no, 'mono');
        const t = ui.add(inbox.parentNode, TOAST);
        await Promise.all([
          ui.rest(),
          ui.show(rail.children, { from: 'fade', ms: 260 }),
          ui.show(t, { from: 'down', ms: 300 }),
        ]);
        await ui.wait(360);
        ui.del(doc);
        ui.css(inbox, { display: '' });
        ui.cls(r, '', 'hot');
        ui.cls(act, '', 'on');
        ui.text(chips[1], '11');
        ui.text(chips[2], '14');
        ui.html(r.querySelector('.ti'), `<b>เสื้อโปโลพนักงาน</b><i>/</i>${noOf('QT202612-0039')}`);
        ui.html(r.querySelector('.pill').parentNode, pill('อนุมัติแล้ว', 'i'));
        ui.html(act, next(INVOICE));
        await Promise.all([
          ui.show(inbox, { from: 'fade', ms: 220 }),
          ui.leave(t, { ms: 400 }),
          ui.look([81.12, 47.31, 16.64, 42.48]),
        ]);
        await ui.ring(act, { hold: 900, pad: 4 });
      },
    },
    {
      /* 2 เปิดหน้ามา ยอดสี่ช่องขึ้นก่อนทำอะไร */
      set(ui) {
        const bar = (w, h) => html`
          <span class="sk"
              style="display: block; width: ${w}px; height: ${h}px; border-radius: 6px; background: #e9e9ec"></span>
        `;
        ui.$$('.st > div').forEach((d) => {
          ui.hide(d.children);
          d.style.position = 'relative';
          ui.add(
            d,
            html`
              <div class="load"
                  style="position: absolute; inset: 0; padding: 13px 16px; display: grid;
                      align-content: space-between; visibility: visible">
                ${bar(110, 11)}
                ${bar(150, 17)}
                ${bar(90, 11)}
              </div>
            `,
          );
        });
        const q = ui.$$('main > .box')[1];
        ui.hide(q.children);
        q.style.position = 'relative';
        ui.add(
          q,
          html`
            <div class="load"
                style="position: absolute; inset: 0; padding: 18px 16px; display: grid; align-content: start;
                    gap: 22px; visibility: visible">
              ${bar(256, 16)}
              ${[620, 540, 660, 580, 640, 560]
                .map(
                  (w) => html`
                    <div style="display: grid; gap: 9px">${bar(w, 12)}${bar(w * 0.6, 12)}</div>
                  `,
                )
                .join('')}
            </div>
          `,
        );
      },
      async run(ui) {
        const st = ui.$$('.st > div'),
          money = (n) =>
            '฿' +
            Math.round(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
          jobs = (n) => Math.round(n) + ' รายการ',
          v = [
            [9, jobs],
            [6, jobs],
            [684200, money],
            [1284000, money],
          ];
        await ui.wait(250);
        await Promise.all(
          st.map(async (d, i) => {
            await ui.wait(i * 260);
            const [a, b, c, load] = d.children;
            ui.del(load);
            ui.text(b, v[i][1](0));
            await Promise.all([
              ui.show([a, b], { from: 'fade', ms: 240 }),
              ui.count(b, v[i][0], { ms: 800, fmt: v[i][1] }),
            ]);
            await ui.show(c, { ms: 280 });
          }),
        );
        const q = ui.$$('main > .box')[1];
        ui.del(q.querySelector('.load'));
        await ui.show(q.children, { from: 'fade', ms: 300, gap: 12 });
        await ui.ring(st[2], { hold: 1300, pad: -2 });
      },
    },
    {
      /* 3 จัดกลุ่มใหม่ตามอายุงาน แล้วเปิดกลุ่มที่ค้างนานสุดดู */
      set(ui) {
        const [age, who] = ui.$$('.seg > span'),
          list = ui.$$('.gr,.row'),
          box = list[0].parentNode;
        ui.css('header', { position: 'relative', zIndex: 3 });
        ui.cls('.row.hot', '', 'hot');
        ui.cls('.act.on', '', 'on');
        if (narrow(ui)) return;
        ui.cls(age, '', 'on');
        ui.cls(who, 'on');
        ui.gone(list);
        ui.add(box, `<div class="by">${BY_CUSTOMER}</div>`);
      },
      async run(ui) {
        const [age, who] = ui.$$('.seg > span'),
          by = ui.root.querySelector('.by'),
          main = ui.$('main'),
          box = main.lastElementChild,
          list = [...box.children].filter((e) => /^(gr|row)/.test(e.className)),
          old = list[list.length - 1];
        if (by) {
          await ui.click(age);
          ui.cls(who, '', 'on');
          ui.cls(age, 'on');
          await ui.leave(by, { ms: 160 });
          ui.gone(by);
          await ui.show(list, { ms: 300, gap: 45 });
        } else await ui.wait(300);
        await ui.click(old, { x: 0.24, y: 0.22 });
        ui.html(old.firstElementChild, ic(OPEN, 16));
        ui.css(old, { borderBottom: '1px solid #e5e5e8' });
        const rows = OLD.map((o) => ui.add(box, row(o)));
        await Promise.all([
          ui.rest(),
          ui.tween(main, { transform: 'translateY(-371px)' }, { ms: 720 }),
          ui.show(rows, { ms: 380, gap: 60 }),
        ]);
        await ui.ring(rows[5].querySelector('.age').parentNode, { hold: 900, pad: 4 });
      },
    },
  ],
};
