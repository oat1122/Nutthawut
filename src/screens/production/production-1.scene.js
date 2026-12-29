// Superlist: รายการสินค้าซัพพลายเออร์
import { html } from '../../js/core/html.js';

const tiny = (ui) => ui.isSmall();
const ico = (d, s = 15) => html`
  <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
      stroke-linecap="round" stroke-linejoin="round" style="flex: none">
    ${d}
  </svg>
`;
const X = '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  LEFT = '<path d="m15 18-6-6 6-6"/>',
  DOWN = '<path d="m6 9 6 6 6-6"/>',
  FIND = '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>';
const num = (n) => Math.round(n).toLocaleString('en-US');
/* สินค้าเพิ่มจากหกใบบนจอ ใช้การ์ดแบบเดียวกัน */
const MORE = {
  tee: {
    bg: '#eef1f6',
    art: html`
      <path d="M93 22l-36 16 11 26 13-6v62h64V58l13 6 11-26-36-16c-5 11-35 11-40 0z" fill="#8fa3bd" />
      <circle cx="113" cy="62" r="9" fill="#fff" />
    `,
    ch: 'Premium',
    cat: ['เสื้อผ้า', '#ececf7', '#3f3f8a'],
    sku: 'TEE-202604-09',
    nm: 'เสื้อยืดคอกลม คอตตอน 100% สกรีนโลโก้',
    b: '฿135–฿220',
    u: '/ตัว',
    c: '฿92',
  },
  power: {
    bg: '#eef0f2',
    art: html`
      <rect x="84" y="18" width="58" height="102" rx="10" fill="#38434f" />
      <rect x="92" y="28" width="42" height="58" rx="5" fill="#4d5a68" />
      <path d="M115 40l-11 17h9l-3 14 12-18h-9z" fill="#f0c24b" />
      <circle cx="99" cy="103" r="3" fill="#7ed0a1" />
      <circle cx="110" cy="103" r="3" fill="#7ed0a1" />
      <circle cx="121" cy="103" r="3" fill="#7ed0a1" />
    `,
    ch: 'Portal A',
    cat: ['แกดเจ็ต', '#ececf7', '#3f3f8a'],
    sku: 'POW-202604-08',
    nm: 'พาวเวอร์แบงก์ 10,000 mAh สลักโลโก้',
    b: '฿459–฿590',
    u: '/เครื่อง',
    c: '฿372',
  },
  pen: {
    bg: '#f6f0ea',
    art: html`
      <g transform="rotate(38 113 72)">
        <rect x="105" y="14" width="16" height="92" rx="6" fill="#2b4a78" />
        <rect x="105" y="46" width="16" height="7" fill="#d9b45a" />
        <path d="M106 106h14l-7 18z" fill="#c9cdd3" />
        <rect x="120" y="18" width="4" height="30" rx="2" fill="#d9b45a" />
      </g>
    `,
    ch: 'Portal B',
    cat: ['เครื่องเขียน', '#fdecec', '#e82020'],
    sku: 'PEN-202604-01',
    nm: 'ปากกาโลหะหมึกน้ำเงิน สลักชื่อได้',
    b: '฿28–฿45',
    u: '/ด้าม',
    c: '฿17',
  },
  mug: {
    bg: '#f4eee8',
    art: html`
      <path d="M136 50h14a14 14 0 0 1 0 38h-14" fill="none" stroke="#c4683f" stroke-width="8" />
      <path d="M78 34h62v72a10 10 0 0 1-10 10H88a10 10 0 0 1-10-10z" fill="#d97b4e" />
      <rect x="78" y="34" width="62" height="10" fill="#b85a33" />
    `,
    ch: 'Premium',
    cat: ['แก้วน้ำ', '#ececf7', '#3f3f8a'],
    sku: 'MUG-202602-05',
    nm: 'แก้วมัคเซรามิก 11 oz พิมพ์ลายรอบใบ',
    b: '฿105–฿139',
    u: '/ใบ',
    c: '฿66',
  },
  bottle: {
    bg: '#e9f1f3',
    art: html`
      <rect x="100" y="12" width="26" height="18" rx="4" fill="#2f3a45" />
      <rect x="104" y="28" width="18" height="10" fill="#9fb4ba" />
      <path d="M92 50a14 14 0 0 1 14-14h14a14 14 0 0 1 14 14v62a8 8 0 0 1-8 8h-26a8 8 0 0 1-8-8z"
          fill="#5f97a3" />
    `,
    ch: 'Portal A',
    cat: ['แก้วน้ำ', '#ececf7', '#3f3f8a'],
    sku: 'BTL-202602-02',
    nm: 'ขวดน้ำสแตนเลส 500 ml เก็บเย็น 12 ชั่วโมง',
    b: '฿175–฿249',
    u: '/ใบ',
    c: '฿124',
  },
  towel: {
    bg: '#f1eef5',
    art: html`
      <rect x="62" y="30" width="102" height="30" rx="10" fill="#a994c4" />
      <rect x="62" y="62" width="102" height="28" rx="10" fill="#c3b3d8" />
      <rect x="62" y="92" width="102" height="26" rx="10" fill="#8f79ad" />
    `,
    ch: 'Portal B',
    cat: ['ของใช้', '#fbf1e2', '#b45309'],
    sku: 'TWL-202602-01',
    nm: 'ผ้าขนหนูนาโน 30 × 60 ซม. ปักโลโก้',
    b: '฿119–฿165',
    u: '/ผืน',
    c: '฿79',
  },
};
const make = (ui, k) => {
  const p = MORE[k],
    c = ui.$$('.card')[1].cloneNode(true),
    q = (s) => c.querySelector(s);
  q('.img').style.background = p.bg;
  q('.img svg g').innerHTML = p.art;
  q('.ch i').textContent = p.ch;
  q('.cat').textContent = p.cat[0];
  q('.cat').style.cssText = `background:${p.cat[1]};color:${p.cat[2]}`;
  q('.sku').textContent = p.sku;
  q('.nm').textContent = p.nm;
  q('.r2 b').textContent = p.b;
  q('.r2 small').textContent = p.u;
  q('.cost').textContent = 'ทุน ' + p.c;
  ui.$('.cards').append(c);
  return c;
};
/* รายการเปลี่ยนชุด: ใบที่ไม่เข้าเงื่อนไขหายไป ใบที่เหลือเลื่อนมาชิดกัน ใบใหม่ขึ้นต่อท้าย */
const swap = async (ui, was, now) => {
  const out = was.filter((c) => !now.includes(c)),
    stay = now.filter((c) => was.includes(c)),
    fresh = now.filter((c) => !was.includes(c)),
    grid = ui.$('.cards');
  if (out.length) await ui.leave(out, { ms: 200 });
  await Promise.all([
    ui.flip(
      stay,
      () => {
        ui.gone(out);
        ui.css(out, { visibility: '' });
        now.forEach((c) => {
          c.style.display = '';
          grid.append(c);
        });
      },
      { ms: 460 },
    ),
    fresh.length ? ui.show(fresh, { ms: 340, gap: 50 }) : null,
  ]);
};

export default {
  points: [
    {
      /* 1 เริ่มจากสินค้าของผู้ขายเจ้าเดียว กดล้าง แล้วของจากทุกเจ้าขึ้นมาในหน้าเดียวกัน */
      set(ui) {
        const c = ui.$$('.card'),
          bar = ui.add(
            '.res',
            html`
              <div class="sel"
                  style="display: flex; align-items: center; gap: 8px; margin-top: 12px; height: 42px;
                      border: 1px solid rgba(232,32,32,.2); background: rgba(253,236,236,.5);
                      border-radius: 12px; padding: 0 14px; font-size: 13.5px">
                <span class="ic" style="color: #e82020; display: flex"></span>
                <span style="color: #8a8a93">แสดงสินค้าของผู้ขาย:</span>
                <b style="font-weight: 600; color: #e82020">บ้านของพรีเมียม</b>
                <span style="margin-left: auto; display: flex; align-items: center; gap: 3px; color: #8a8a93;
                        font-size: 13px">
                  ${ico(LEFT, 14)}กลับไปรายการผู้ขาย
                </span>
                <span class="x"
                    style="display: flex; align-items: center; gap: 4px; color: #8a8a93; font-size: 13px;
                        margin-left: 8px; border-radius: 7px; padding: 4px 7px">
                  ${ico(X, 14)}ล้าง
                </span>
              </div>
            `,
            '.found',
          );
        bar.querySelector('.ic').append(
          ui
            .$$('.nav')
            .find((n) => n.textContent.includes('ผู้ขาย'))
            .querySelector('svg')
            .cloneNode(true),
        );
        ui.gone([c[1], c[3], c[4], c[5]]);
        ui.text('.found b', '2');
        ui.html(
          '.pg',
          html`
            <span>หน้า 1 / 1</span>
            <div class="pb dis">ก่อนหน้า</div>
            <div class="pb on">1</div>
            <div class="pb dis">ถัดไป</div>
          `,
        );
      },
      async run(ui) {
        const c = ui.$$('.card'),
          x = ui.$('.sel .x');
        await Promise.all([
          ui.look([41.3, 14.8, 57.5, 76.2]),
          (async () => {
            await ui.to(x, { ms: 700 });
            ui.css(x, { background: '#fdecec', color: '#e82020' });
            await ui.wait(140);
            await ui.tap();
          })(),
        ]);
        const all = [...c, ...['mug', 'bottle', 'towel'].map((k) => make(ui, k))];
        ui.gone(all.slice(6));
        /* แถบผู้ขายหาย รายการเลื่อนขึ้น ของเจ้าอื่นแทรกเข้าที่ของมัน */
        await Promise.all([
          ui.flip(
            ['.found', c[0], c[2]].flatMap((s) => ui.$$(s)),
            () => {
              ui.del('.sel');
              ui.gone('.pg');
              all.forEach((e) => {
                e.style.display = '';
              });
            },
            { ms: 520 },
          ),
          ui.show([c[1], c[3], c[4], c[5], ...all.slice(6)], { ms: 420, gap: 85 }),
          ui.count('.found b', 126, { from: 2, ms: 900 }),
          ui.rest(),
        ]);
        await ui.ring(ui.$$('.found > span')[0], { pad: 4, hold: 1100 });
      },
    },
    {
      /* 2 เลือกแท็กของแจก แล้วเลือกช่วงราคา ตัวกรองขึ้นข้างบน จำนวนกับการ์ดเปลี่ยนตามทันที */
      set(ui) {
        const [cat, tag] = ui.$$('.flt .fs'),
          fold = (e) => ui.css(e.querySelector('.ft svg'), { transform: 'rotate(-90deg)' });
        ui.gone(['.fh .n', '.fh .cl', '.act', '.cnt']);
        ui.css('.fh > span:last-child', { marginLeft: 'auto' });
        ui.gone([...cat.children].slice(1));
        fold(cat);
        ui.gone(tag.children[1]);
        ui.gone('.tags span:last-child');
        ui.add('.tags', '<span class="gift">ของแจก<b class="num">312</b></span>', ui.$$('.tags span')[0]);
        const more = (h) => ui.add('.flt', `<div class="fs">${h}</div>`),
          head = (t) => `<div class="ft">${t}${ico(DOWN)}</div>`,
          pre = (t) => html`
            <span class="pre"
                style="border: 1px solid #e5e5e8; border-radius: 8px; height: 31px; padding: 0 11px;
                    font-size: 13px; color: #52525b; display: inline-flex; align-items: center;
                    white-space: nowrap">
              ${t}
            </span>
          `,
          inp = (t) => `<div class="inp num" style="flex:1;justify-content:center;font-size:13px">${t}</div>`;
        fold(more(head('ประเทศต้นทาง')));
        more(
          html`
            ${head('ช่วงราคาขาย (฿)')}
            <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px">
              ${['ต่ำกว่า ฿50', '฿50–100', '฿100–300', '฿300 ขึ้นไป'].map(pre).join('')}
            </div>
            <div class="mm" style="display: flex; align-items: center; gap: 8px; color: #b4b4bb">
              ${inp('ต่ำสุด')}–${inp('สูงสุด')}
            </div>
          `,
        );
        const [cup, bag, umb, nb, fan, cap] = ui.$$('.card'),
          [tee, power, pen] = ['tee', 'power', 'pen'].map((k) => make(ui, k));
        [cup, tee, bag, power, umb, pen, nb, fan, cap].forEach((c) => ui.$('.cards').append(c));
        ui.gone('.pg');
        ui.text('.found b', '1,248');
      },
      async run(ui) {
        const small = tiny(ui),
          [cup, tee, bag, power, umb, pen, nb, fan, cap] = ui.$$('.card'),
          extra = ['mug', 'bottle', 'towel'].map((k) => make(ui, k));
        ui.gone(extra);
        const gift = ui.$('.gift'),
          price = ui.$$('.pre')[2],
          fs = ui.$$('.flt .fs'),
          chip = ui.$$('.act .fchip'),
          found = ui.$('.found b');
        const near = (e) => {
          const b = ui.box(e);
          return [19.14, b.y - 1, 21.21, b.h + 2];
        }; /* กรอบบนมือถือ: เห็นทีละหัวข้อของแผงกรอง */
        const a = [cup, tee, bag, power, umb, pen, nb, fan, cap],
          b = a.filter((c) => c !== tee).concat(extra[0]),
          d = b.filter((c) => c !== power && c !== pen).concat(extra.slice(1));
        await Promise.all([small ? ui.look(near(fs[1])) : ui.look([19.14, 9.4, 79.7, 83.4]), ui.click(gift)]);
        /* แท็ก */
        await Promise.all([
          ui.flip(
            fs,
            () => {
              ui.gone(chip[1]);
              ui.gone(gift);
              ['.act', '.fh .n', '.fh .cl', '.cnt', '.tags span:last-child'].forEach((s) =>
                ui.css(s, { display: '' }),
              );
              fs[1].children[1].style.display = '';
              ui.css('.fh > span:last-child', { marginLeft: '4px' });
              ui.text('.fh .n', '1');
            },
            { ms: 420 },
          ),
          ui.show(['.act', fs[1].children[1]], { from: 'fade', ms: 320 }),
          ui.count(found, 312, { from: 1248, ms: 620 }),
          swap(ui, a, b),
        ]);
        /* ช่วงราคา */
        await Promise.all([small && ui.look(near(fs[3])), ui.click(price)]);
        ui.css(price, { borderColor: '#e82020', background: '#fdecec', color: '#e82020', fontWeight: '500' });
        ui.$$('.mm .inp').forEach((e, i) => {
          ui.text(e, ['100', '300'][i]);
          ui.css(e, { color: '#18181b' });
        });
        ui.text('.fh .n', '2');
        await Promise.all([
          ui.flip(
            fs,
            () => {
              chip[1].style.display = '';
            },
            { ms: 420 },
          ),
          ui.run([chip[1]], { opacity: [0, 1], transform: ['scale(.8)', 'none'] }, { ms: 260 }),
          ui.count(found, 126, { from: 312, ms: 620 }),
          swap(ui, b, d),
          small ? ui.look([19.14, 10.07, 21.21, 20.4]) : null,
          ui.rest(),
        ]);
        await ui.ring('.act', { pad: 4, hold: 1100 });
      },
    },
    {
      /* 3 เมนูบอกว่ามี 6 รายการรอแก้ เปิดคิวแล้วเห็นว่าใครตีกลับ เพราะอะไร */
      async run(ui) {
        const small = tiny(ui),
          nav = ui.$$('.nav'),
          wait = nav.find((n) => n.textContent.includes('รอแก้ไข')),
          was = nav.find((n) => n.classList.contains('on')),
          n = wait.querySelector('b');
        await ui.ring(n, { pad: 5, hold: 700 });
        await ui.click(wait);
        const c = ui.$$('.card'),
          by = ['ต้นหอม', 'ปาล์ม'];
        const list = [
          [c[2], 'ต้นทุนยังไม่รวมค่าสกรีน', 'ต้นทุนผิด', by[0], '2026-12-21 09:12:40'],
          [c[5], 'ยังไม่มีรูปด้านข้าง', 'ข้อมูลไม่ครบ', by[1], '2026-12-22 14:03:18'],
          [c[4], 'ขั้น 500 เครื่องยังไม่มีราคา', 'ยังไม่ตีราคา', by[0], '2026-12-23 10:47:02'],
          [c[3], 'ราคาขั้น 300 เล่มสูงกว่าขั้น 100 เล่ม', 'ราคาขายผิด', by[0], '2026-12-24 11:20:55', 2],
          [c[1], 'ขอความยาวหูกระเป๋า', 'ข้อมูลไม่ครบ', by[1], '2026-12-24 16:38:09'],
          [c[0], 'ขั้น 500 ใบแพงกว่าขั้น 300 ใบ', 'ราคาขายผิด', by[0], '2026-12-26 10:42:16'],
        ];
        const row = ([card, note, why, who, at, round]) => {
          const im = card.querySelector('.img'),
            art = im.querySelector('svg').innerHTML;
          return html`
            <div class="qr"
                style="display: flex; align-items: center; gap: 13px; padding: 10px 16px;
                    border-top: 1px solid #e5e5e8; background: #fff">
              <span style="width: 50px; height: 50px; border-radius: 9px; overflow: hidden; flex: none;
                      display: block; background: ${im.style.background}">
                <svg width="50" height="50" viewBox="0 0 226 146" preserveAspectRatio="xMidYMid slice">
                  ${art}
                </svg>
              </span>
              <span style="flex: 1; min-width: 0; line-height: 1.35">
                <b style="display: block; font-size: 14.5px; font-weight: 600">
                  ${card.querySelector('.nm').textContent}
                </b>
                <span class="num" style="display: block; font-size: 13px; color: #8a8a93">
                  ${card.querySelector('.sku').textContent}
                </span>
                <span class="nt" style="font-size: 13px; color: #52525b">${note}</span>
              </span>
              <span style="text-align: right">
                <span style="display: flex; justify-content: flex-end; align-items: center; gap: 7px;
                        font-size: 13px; color: #8a8a93">
                  ${round ? `รอบที่ ${round}` : ''}
                  <i class="why"
                      style="font-style: normal; font-weight: 500; border: 1px solid #f0dcb8;
                          background: #fbf1e2; color: #b45309; border-radius: 99px; padding: 1px 9px">
                    ${why}
                  </i>
                </span>
                <span class="num" style="display: block; font-size: 13px; color: #8a8a93; margin-top: 4px">
                  ตีกลับโดย ${who} · ${at}
                </span>
              </span>
            </div>
          `;
        };
        const tab = (t, k, on) => html`
          <span style="display: flex; gap: 6px; align-items: center; height: 32px; border-radius: 8px;
                  padding: 0 13px; font-size: 14px;
                  ${on ? 'background:#fff;font-weight:600;box-shadow:0 1px 2px rgba(15,15,20,.08)' : 'color:#52525b'}">
            ${t}
            ${k ? `<b class="num" style="font-weight: 400; font-size: 13px; color: #8a8a93">${k}</b>` : ''}
          </span>
        `;
        ui.cls(was, '', 'on');
        ui.cls(wait, 'on');
        ui.text('header h1', 'งานตรวจสินค้า');
        ui.text('header p', 'สินค้าที่ถูกตีกลับให้แก้ไข');
        ui.gone('.body');
        ui.add(
          'main',
          html`
            <div class="q" style="padding: 24px 28px">
              <div style="display: flex; justify-content: space-between; align-items: center;
                      margin-bottom: 14px">
                <div style="display: flex; gap: 4px; background: #f1f1f3; border-radius: 12px; padding: 4px">
                  ${tab('รอแก้ไข', 6, 1)}
                  ${tab('แก้ไขแล้ว', 3)}
                  ${tab('ปิดแล้ว')}
                </div>
                <div class="inp" style="width: 260px">${ico(FIND)}ค้นหาชื่อสินค้าหรือ SKU</div>
              </div>
              <div style="border: 1px solid #e5e5e8; border-radius: 16px; overflow: hidden; background: #fff">
                ${list.map(row).join('')}
              </div>
            </div>
          `,
        );
        const q = ui.$$('.qr'),
          last = q[5];
        ui.css(q[0], { borderTop: '0' });
        await Promise.all([
          ui.show(q, { ms: 300, gap: 45 }),
          ui.look(small ? [18.4, 46.3, 30, 29.2] : [17.9, 8.8, 81.4, 71]),
        ]);
        await ui.to(
          small ? last.querySelector('.nt') : last,
          small ? { x: 1, y: 0.7, stay: 60 } : { x: 0.6, y: 0.62, stay: 60 },
        );
        ui.css(last, { background: '#f1f1f3' });
        await ui.ring(small ? last.querySelector('.nt') : last.querySelector('.why'), {
          pad: small ? 4 : 2,
          hold: 1200,
        });
      },
    },
  ],
};
