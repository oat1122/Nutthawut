// ระบบบัญชี: สร้างใบเสนอราคา
import { html } from '../../js/core/html.js';

const CHECK = html`
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4"
      stroke-linecap="round" stroke-linejoin="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
`;
const baht = (n) => '฿' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const total = (ui) => {
  const [a, b, draft, send] = ui.$('#total').firstElementChild.children;
  return {
    a,
    b,
    label: a.firstElementChild,
    sum: ui.$('#sum'),
    dep: b.lastElementChild,
    save: [draft, send],
  };
};
/* the row a priced job becomes: name, quantity and unit come along, the price is still to be typed */
const line = (bin, grip) => html`
  <div class="it ir new">
    <div style="display: flex; gap: 4px">
      <span style="width: 32px; height: 35px; display: grid; place-items: center; color: #a1a1aa">
        ${grip}
      </span>
      <span class="mono t3" style="width: 28px; text-align: center; line-height: 35px">3</span>
      <div style="padding-left: 8px; min-width: 0">
        <div class="f nm" style="font-weight: 600; white-space: nowrap">ผ้ากันเปื้อนบาริสต้า</div>
        <div class="t3" style="font-size: 13px; line-height: 1.5; white-space: nowrap; color: #a1a1aa">
          รายละเอียดเพิ่มเติม (ถ้ามี · ขึ้นบรรทัดใหม่ได้)
        </div>
      </div>
    </div>
    <span class="f m">40</span>
    <span class="f" style="padding-left: 9px">ตัว</span>
    <span class="f m pi price" style="border: 2px solid #e82020; padding-right: 8px">
      <span style="font-family: Anuphan; color: #a1a1aa">ใส่ราคา</span>
    </span>
    <span class="f m sumr" style="font-weight: 600; padding: 0">—</span>
    <span class="f" style="justify-content: center; color: #71717a">${bin}</span>
  </div>
`;

/* แบบเก็บเงินสามแบบ คิดจากรายการ 45,000 บาทในใบนี้ */
const pick = (ui, i) =>
  ui.$$('#presets .ps').forEach((p, k) => {
    p.classList.toggle('on', k === i);
    p.querySelector('svg').style.color = k === i ? '#e82020' : '#8a8a93';
  });

export default {
  points: [
    {
      /* 1 ติ๊กงานที่คิดราคาไว้ ชื่อกับจำนวนลงไปเป็นรายการที่ 3 ใส่ราคาแล้วยอดรวมขยับตาม */
      set() {},
      async run(ui) {
        const phone = innerWidth < 700,
          job = ui.$$('#pick .pr')[1],
          box = job.querySelector('.cb'),
          name = job.children[2],
          items = ui.$('#items'),
          rows = ui.$$('#items .ir'),
          t = total(ui),
          pay = ui.$('#pay');
        await ui.click(box, { ms: 520, stay: 60, after: 0 });
        ui.cls([job, box], 'on');
        ui.html(box, CHECK);
        ui.css(name, { fontWeight: 600 });
        await ui.show(box.firstElementChild, { from: 'scale', ms: 160 });
        /* the finished rows give the new one its handle and its bin */
        const grip = rows[1].querySelector('svg').outerHTML,
          bin = rows[1].lastElementChild.innerHTML;
        let row;
        ui.camera.look(phone ? [25, 57, 27, 26] : [24.3, 37.8, 71.4, 62.2]);
        ui.rest();
        const down = ui.flip(
          pay,
          () => {
            ui.css(rows[1], { borderBottom: '1px solid #e5e5e8', paddingBottom: '8px' });
            row = ui.add(items, line(bin, grip));
            ui.hide(row);
          },
          { ms: 420 },
        );
        if (!ui.isInstant) {
          /* the name leaves the list above and lands in the sheet */
          const k = ui.unit(),
            sheet = items.parentNode.parentNode,
            host = sheet.getBoundingClientRect(),
            a = name.getBoundingClientRect(),
            z = row.querySelector('.nm').getBoundingClientRect(),
            x = (r) => (r.left - host.left) / k,
            y = (r) => (r.top - host.top) / k;
          const fly = ui.add(
            sheet,
            html`
              <div style="position: absolute; z-index: 9; left: ${x(a) - 12}px; top: ${y(a) - 8}px;
                      height: 36px; display: flex; align-items: center; gap: 14px; padding: 0 13px;
                      border-radius: 9px; background: #fdecec;
                      box-shadow: 0 0 0 1px #e82020,0 14px 26px -12px rgba(15,15,20,.45); font-weight: 600;
                      white-space: nowrap">
                ผ้ากันเปื้อนบาริสต้า
                <span class="t3 num" style="font-size: 13px; font-weight: 400">40 ชิ้น</span>
              </div>
            `,
          );
          const dx = x(z) - x(a),
            dy = y(z) - y(a) + 7;
          await Promise.all([
            down,
            ui.run(
              [fly],
              {
                transform: [
                  'none',
                  `translate(${dx * 0.2}px,${dy * 0.42}px) scale(1.04)`,
                  `translate(${dx}px,${dy}px)`,
                ],
              },
              { ms: 780, ease: 'cubic-bezier(.5,.05,.3,1)', keep: true },
            ),
          ]);
          ui.show(row, { from: 'fade', ms: 220 });
          ui.run([fly], { opacity: [1, 0] }, { ms: 220, keep: true }).then(
            () => ui.del(fly),
            () => {},
          );
        } else ui.css(row, { visibility: '' });
        ui.text('#items h2 span', ' · 3 รายการ');
        ui.text(t.label, 'ยอดเสนอราคา · ยังขาดราคา 1 รายการ');
        ui.css(t.save, { opacity: 0.5 });
        await ui.wait(phone ? 620 : 520);
        if (phone) ui.camera.look([65.8, 57, 27, 26]);
        const price = row.querySelector('.price'),
          sum = row.querySelector('.sumr');
        await ui.click(price, { x: 0.4, ms: phone ? 640 : 0, still: true, stay: 60, after: 0 });
        const put = (v) => {
          price.textContent = v;
          sum.textContent = baht(+v * 40);
          t.sum.textContent = baht((45000 + v * 40) * 1.07);
          t.dep.textContent = baht((45000 + v * 40) / 2);
        };
        ui.css(price, {
          border: '1px solid #e82020',
          paddingRight: '9px',
          boxShadow: '0 0 0 3px rgba(232,32,32,.16)',
        });
        price.textContent = '';
        await ui.wait(240);
        for (const v of ['1', '18', '180']) {
          put(v);
          if (v === '1') {
            ui.text(t.label, 'ยอดเสนอราคา');
            ui.css(t.save, { opacity: 1 });
          }
          await ui.wait(190);
        }
        await ui.wait(260);
        ui.css(price, { border: '', boxShadow: '' });
        ui.rest();
        if (phone) {
          ui.camera.look([24, 74, 27, 26]);
          await ui.wait(600);
        }
        await ui.ring(t.a, { pad: 5, hold: phone ? 1000 : 1300 });
      },
    },
    {
      /* 2 เปลี่ยนแบบเก็บเงิน: เงินสดบวก VAT เข้าไป มาตรฐานเพิ่มมัดจำ 50% */
      set(ui) {
        const t = total(ui);
        pick(ui, 2);
        ui.text(t.sum, baht(45000));
        ui.hide([...t.b.children]);
      },
      async run(ui) {
        const phone = innerWidth < 700,
          t = total(ui),
          [std, cash] = ui.$$('#presets .ps'),
          left = [24.3, 75.4, 26, 24.4];
        if (!phone) ui.camera.look([24.3, 69.6, 71.4, 30.4]);
        await ui.click(cash, { x: phone ? 0.35 : 0.7, ms: 560, stay: 80, after: 0, still: true });
        pick(ui, 1);
        if (phone) await ui.look(left);
        await ui.count(t.sum, 48150, { from: 45000, ms: 620, fmt: baht });
        await ui.wait(620);
        await ui.click(std, { x: 0.7, stay: 80, after: 0, still: true });
        pick(ui, 0);
        ui.css([...t.b.children], { visibility: '' });
        await Promise.all([
          ui.show([...t.b.children], { from: 'left', ms: 300 }),
          ui.count(t.dep, 22500, { ms: 620, fmt: baht }),
        ]);
        await ui.rest();
        ui.css(t.b, { flex: 'none', marginRight: 'auto' });
        await ui.ring(t.b, { pad: 6, hold: 1200 });
      },
    },
  ],
};
