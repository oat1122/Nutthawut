// ระบบบัญชี: ใบแจ้งหนี้แบบแยกมัดจำ
import { html } from '../../js/core/html.js';

const ic = (d, s = 16, w = 2) => html`
  <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}"
      stroke-linecap="round" stroke-linejoin="round">
    ${d.startsWith('<') ? d : `<path d="${d}" />`}
  </svg>
`;
const I = {
  back: 'm12 19-7-7 7-7M19 12H5',
  go: 'M5 12h14M12 5l7 7-7 7',
  seal: 'M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76ZM9 12l2 2 4-4',
  bill: 'M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1ZM14 8H8M16 12H8M13 16H8',
  truck: html`
    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
    <circle cx="17" cy="18" r="2" />
    <circle cx="7" cy="18" r="2" />
  `,
  print: 'M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 9V3h12v6M6 14h12v8H6z',
  clip: 'm21.4 11.1-9.2 9.2a6 6 0 0 1-8.5-8.5l8.6-8.6a4 4 0 1 1 5.7 5.7l-8.6 8.6a2 2 0 0 1-2.8-2.8l8.5-8.5',
};
const HEAD = 'font-size:13px;font-weight:700;letter-spacing:.02em;color:#62626b',
  QUIET = 'border-color:#e5e5e8;color:#3f3f46;font-weight:500';
const kv = (t, v, tot) =>
  tot
    ? `<div class="kv tot"><b>${t}</b><b class="mono">฿${v}</b></div>`
    : `<div class="kv"><span>${t}</span><i class="mono">฿${v}</i></div>`;
const item = (t, d, n, p, s) => html`
  <tr>
    <td class="l">
      <div style="font-weight: 500">${t}</div>
      ${d ? `<div class="t3" style="font-size: 13px">${d}</div>` : ''}
    </td>
    <td class="mono">${n}</td>
    <td class="mono">฿${p}</td>
    <td class="mono">฿${s}</td>
  </tr>
`;
/* the receipt of the deposit: another page with the same head, and its own way back to the invoice */
const RECEIPT = html`
  <div class="in3 rc">
    <span class="back">${ic(I.back)}กลับไปรายการใบกำกับภาษี</span>
    <div class="hd">
      <span style="width: 42px; height: 42px; border-radius: 9px; border: 1px solid #e5e5e8;
              background: #f1f1f3; display: grid; place-items: center; color: #15803d; flex: none">
        ${ic(I.seal, 22, 1.9)}
      </span>
      <div style="flex: 1; min-width: 0">
        <div style="display: flex; align-items: center; gap: 10px">
          <b class="mono no" style="font-size: 18px; line-height: 1.3">FTAXB202612-0016</b>
          <span class="pill" style="color: #3f3f8a; background: #ececf7; border-color: #d4d4ee">
            <i style="background: #3f3f8a"></i>
            ส่งลูกค้าแล้ว
          </span>
        </div>
        <div style="color: #52525b; margin-top: 4px">ใบเสร็จ / ใบกำกับภาษี · มัดจำ · ยอด ฿48,150.00 บาท</div>
      </div>
      <div style="display: flex; gap: 8px">
        <span class="ob" style="${QUIET}">${ic(I.truck)}ไปที่ใบส่งของ${ic(I.go)}</span>
        <span class="ob src" style="${QUIET}">
          <span style="color: #b45309">${ic(I.bill)}</span>
          ใบแจ้งหนี้ต้นทาง
        </span>
        <span class="ob">${ic(I.print)}พิมพ์ PDF</span>
      </div>
    </div>
    <div class="g2">
      <div class="col">
        <section class="c" style="padding: 15px 20px 16px">
          <div style="${HEAD}">ลูกค้า · ที่พิมพ์ลงเอกสาร</div>
          <div style="font-weight: 600; font-size: 15.5px; margin-top: 7px">ชมรมวิ่งริมน้ำ</div>
          <div class="ln">ผู้ติดต่อ:<b>คุณเมษา ชวนวิ่ง</b></div>
          <div class="ln">อีเมล:<b>hello@rimnamrun.example</b></div>
          <div class="ln">สำนักงาน:<b>สำนักงานใหญ่</b></div>
        </section>
        <section class="c" style="overflow: hidden">
          <div style="display: flex; justify-content: space-between; align-items: center;
                  padding: 13px 16px 5px">
            <span style="${HEAD}">รายการที่รับชำระ</span>
            <span class="mono t3" style="font-size: 13px">· INVB202612-0012</span>
          </div>
          <table>
            <tr>
              <th class="l">รายการ</th>
              <th style="width: 112px">จำนวน</th>
              <th style="width: 120px">ราคา/หน่วย</th>
              <th style="width: 138px">รวม</th>
            </tr>
            ${item('เสื้อวิ่งคอกลม แขนสั้น', 'ผ้าไมโคร พิมพ์ลายทั้งตัว · สีฟ้าน้ำทะเล', '300 ตัว', '210.00', '63,000.00')}
            ${item('เสื้อทีมงาน แขนยาว', 'ผ้าไมโคร สกรีนหลังคำว่า STAFF · สีส้ม', '60 ตัว', '250.00', '15,000.00')}
            ${item('ผ้าบัฟพิมพ์ลายงานวิ่ง', '', '400 ผืน', '30.00', '12,000.00')}
          </table>
        </section>
        <section class="c" style="padding: 15px 20px 60px">
          <div style="${HEAD}">หลักฐานการรับเงิน</div>
          <div style="display: inline-flex; align-items: center; gap: 8px; margin-top: 11px;
                  padding: 8px 13px; border: 1px solid #e5e5e8; border-radius: 9px; background: #f6f6f7">
            ${ic(I.clip, 15)}สลิปโอนมัดจำ.jpg
          </div>
        </section>
      </div>
      <div class="col">
        <section class="c" style="padding: 15px 18px 17px">
          <div style="${HEAD}; margin-bottom: 8px">สรุปยอด · ถอด VAT</div>
          ${kv('ยอดที่รับชำระ (รวม VAT)', '48,150.00')}
          ${kv('ฐานก่อน VAT', '45,000.00')}
          ${kv('VAT 7%', '3,150.00')}
          ${kv('รวมทั้งสิ้น', '48,150.00', 1)}
          <div style="margin-top: 11px; border: 1px solid #bfe6cd; background: #ecfdf3; border-radius: 10px;
                  padding: 11px 13px; display: flex; justify-content: space-between; align-items: center;
                  color: #137a43; font-weight: 600">
            รับชำระแล้ว
            <b class="mono" style="font-size: 16px">฿48,150.00</b>
          </div>
        </section>
        <section class="c" style="padding: 15px 18px 17px">
          <div style="${HEAD}">ทำอะไรต่อได้</div>
          <div class="t3" style="margin: 9px 0 11px">ส่งให้ลูกค้าแล้ว</div>
          <div class="ob" style="width: 100%; height: 40px">${ic(I.bill, 17)}เปิดใบแจ้งหนี้ต้นทาง</div>
        </section>
      </div>
    </div>
  </div>
`;
const shut = (ui) => {
  ui.gone('#pop');
  ui.css('#rel > .ob', { background: '#fff' });
  ui.cls('#pop .x.h', '', 'h');
};
const baht = (n) => '฿' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default {
  points: [
    {
      /* 1 เปิดปุ่มเอกสารที่เกี่ยวข้อง ไล่ดูสามใบ แล้วกดเข้าใบเสร็จของงานเดียวกัน */
      set: shut,
      async run(ui) {
        const phone = innerWidth < 700,
          b = ui.$('#rel > .ob'),
          [quote, receipt] = ui.$$('#pop .x');
        await ui.click(b, { ms: 560, stay: 80, after: 0 });
        ui.css(b, { background: '#f1f1f3' });
        await ui.show('#pop', { from: 'down', ms: 200 });
        await ui.to(quote, { x: 0.55, stay: 0 });
        ui.cls(quote, 'h');
        await ui.wait(300);
        ui.cls(quote, '', 'h');
        ui.cls(receipt, 'h');
        await ui.to(receipt, { x: 0.5, stay: 240 });
        if (ui.isInstant) return; /* with motion off the open list is the better last picture */
        await ui.tap();
        await ui.wait(60);
        const was = ui.$('.in3');
        ui.gone(was);
        const page = ui.add(was.parentNode, RECEIPT);
        ui.text('header b', 'ใบกำกับภาษี');
        ui.camera.look(phone ? [6.5, 12.8, 30, 22] : [6, 7.5, 88, 62]);
        ui.rest();
        await ui.show(page, { from: 'fade', ms: 260 });
        await ui.wait(phone ? 900 : 620);
        await ui.ring(page.querySelector('.no'), { pad: 6, hold: 780 });
        await ui.ring(page.querySelector('.src'), { pad: 4, hold: 1050 });
      },
    },
    {
      /* 2 ยอดฐานของใบมัดจำลอยมาหักในใบส่วนที่เหลือ แล้ว VAT คิดจากยอดที่เหลือเท่านั้น */
      set(ui) {
        shut(ui);
        ui.hide('#cut i');
        ui.hide(ui.$$('#split .sb')[1].querySelectorAll('.mono'));
      },
      async run(ui) {
        const phone = innerWidth < 700,
          rows = ui.$$('#cut .kv'),
          [sum, cut, left, vat] = rows.map((r) => r.lastElementChild),
          [first, second] = ui.$$('#split .sb'),
          base = first.querySelector('.kv i'),
          mine = [...second.querySelectorAll('.kv .mono')];
        if (!phone) ui.camera.look([38.3, 29.5, 55.4, 61]);
        ui.css(sum, { visibility: '' });
        await ui.count(sum, 90000, { ms: 620, fmt: baht });
        await ui.wait(80);
        if (!ui.isInstant) {
          /* the deposit that was already billed travels from its own document into this one */
          const sheet = ui.$('.pg'),
            k = ui.unit(),
            host = sheet.getBoundingClientRect(),
            at = (e) => {
              const r = e.getBoundingClientRect();
              return [(r.left - host.left) / k, (r.top - host.top) / k, r.width / k];
            },
            [ax, ay, w] = at(base),
            [zx, zy, zw] = at(cut);
          const chip = ui.add(
              sheet,
              html`
                <div class="mono"
                    style="position: absolute; z-index: 9; left: ${ax - 10}px; top: ${ay - 6}px;
                        padding: 5px 10px; border-radius: 8px; background: #fff;
                        box-shadow: 0 0 0 1.5px #e82020,0 14px 26px -12px rgba(15,15,20,.45); font-weight: 600">
                  ฿45,000.00
                </div>
              `,
            ),
            dx = zx + zw - ax - w,
            dy = zy - ay;
          await ui.run(
            [chip],
            { transform: ['scale(.94)', 'scale(1.06)'], opacity: [0, 1] },
            { ms: 240, keep: true },
          );
          await ui.wait(160);
          await ui.run(
            [chip],
            {
              transform: [
                'scale(1.06)',
                `translate(${dx * 0.55}px,${dy * 0.35}px) scale(1.06)`,
                `translate(${dx}px,${dy}px)`,
              ],
            },
            { ms: 900, ease: 'cubic-bezier(.5,.05,.3,1)', keep: true },
          );
          ui.run([chip], { opacity: [1, 0] }, { ms: 240, keep: true }).then(
            () => ui.del(chip),
            () => {},
          );
        }
        await ui.show(cut, { from: 'fade', ms: 160 });
        await ui.wait(140);
        ui.css([left, mine[0]], { visibility: '' });
        await Promise.all([
          ui.count(left, 45000, { from: 90000, ms: 760, fmt: baht }),
          ui.count(mine[0], 45000, { from: 90000, ms: 760, fmt: baht }),
        ]);
        await ui.wait(180);
        ui.css([vat, mine[1], mine[2]], { visibility: '' });
        await Promise.all([
          ui.count(vat, 3150, { ms: 560, fmt: baht }),
          ui.count(mine[1], 3150, { ms: 560, fmt: baht }),
          ui.count(mine[2], 48150, { from: 45000, ms: 560, fmt: baht }),
        ]);
        await ui.ring(rows[2], { pad: 3, hold: 900 });
        if (!phone) await ui.ring(second, { pad: 0, hold: 950 });
      },
    },
  ],
};
