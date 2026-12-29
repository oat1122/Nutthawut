// ERP โรงงานเสื้อ: ใบงาน
import { html } from '../../js/core/html.js';
export default {
  points: [
    {
      /* 1 ใส่จำนวน XL ผิด บันทึกไม่ผ่าน แก้ให้รวมเท่าจำนวนที่สั่งแล้วช่องรวมกลับเป็นปกติ */
      set(ui) {
        const f = ui.$$('.sz .f').filter((e) => /จำนวน|รวมทั้งหมด/.test(e.textContent)),
          xl = f[3].querySelector('span'),
          sum = f[4];
        ui.text(xl, '');
        ui.text(sum.querySelector('span'), '120');
        ui.css(sum, { borderColor: '#B20000', boxShadow: 'inset 0 0 0 1px #B20000' });
        ui.css(sum.querySelector('label'), { color: '#B20000' });
      },
      async run(ui) {
        const f = ui.$$('.sz .f').filter((e) => /จำนวน|รวมทั้งหมด/.test(e.textContent)),
          box = f[3],
          xl = box.querySelector('span'),
          sum = f[4],
          total = sum.querySelector('span'),
          label = sum.querySelector('label');
        const order = ui.$$('.f').find((e) => e.textContent.includes('จำนวนที่สั่งผลิต'));
        const focus = (on) => {
          ui.css(box, { borderColor: on ? '#1976d2' : '', boxShadow: on ? 'inset 0 0 0 1px #1976d2' : '' });
          ui.css(box.querySelector('label'), { color: on ? '#1976d2' : '' });
        };
        await ui.click(box, { x: 0.3, still: true, after: 60 });
        focus(true);
        await ui.type(xl, '20', { per: 110 });
        await ui.count(total, 140, { from: 120, ms: 260 });
        /* กด Enter = ส่งฟอร์ม ระบบไม่ยอมบันทึก */
        const toast = ui.add(
          ui.$('.nav').parentElement,
          html`
            <div style="position: absolute; left: 16px; bottom: 16px; display: flex; align-items: center;
                    gap: 10px; background: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA;
                    border-radius: 8px; padding: 12px 16px; font-size: 14px; line-height: 20px;
                    box-shadow: 0 4px 12px rgba(0,0,0,.15); z-index: 60; visibility: hidden">
              <svg width="20" height="20" viewBox="0 0 20 20">
                <circle cx="10" cy="10" r="10" fill="#ff4b4b" />
                <path d="M6.6 6.6l6.8 6.8M13.4 6.6l-6.8 6.8" stroke="#fff" stroke-width="2"
                    stroke-linecap="round" />
              </svg>
              <span>โปรดตรวจสอบจำนวนเสื้อให้ถูกต้อง</span>
            </div>
          `,
        );
        /* จอกว้างเห็นจำนวนที่สั่ง ยอดรวม และข้อความพร้อมกัน จอมือถือไปดูข้อความใกล้ ๆ */
        const narrow = ui.isSmall();
        await Promise.all([
          ui.look(narrow ? [0.6, 70.4, 26, 28.7] : [1, 17, 97.6, 82]),
          ui.wait(260).then(() => ui.show(toast, { from: 'up', ms: 280 })),
        ]);
        await (narrow ? ui.wait(1000) : ui.ring(order, { hold: 1150 }));
        await ui.look([61.8, 70.4, 26, 28.7]);
        ui.text(xl, '');
        await ui.type(xl, '30', { per: 130 });
        await ui.count(total, 150, { from: 140, ms: 260 });
        ui.css(sum, { borderColor: '', boxShadow: '' });
        ui.css(label, { color: '' });
        ui.leave(toast, { ms: 200 }).catch(() => {});
        focus(false);
        await Promise.all([ui.rest(), ui.ring(sum, { hold: 800 })]);
      },
    },
    {
      /* 2 ใส่สีผ้าครั้งเดียว ใบงานที่ทุกฝ่ายถือได้ค่าเดียวกัน */
      set(ui) {
        const f = (n) =>
          ui
            .$$('.f')
            .find((e) => e.querySelector('label') && e.querySelector('label').textContent.startsWith(n))
            .querySelector('span');
        ui.text(f('สีผ้า'), '');
        ui.text(f('เบอร์สีผ้า'), '');
      },
      async run(ui) {
        const box = (n) =>
            ui
              .$$('.f')
              .find((e) => e.querySelector('label') && e.querySelector('label').textContent.startsWith(n)),
          val = (n) => box(n).querySelector('span');
        const focus = (n, on) => {
          ui.css(box(n), {
            borderColor: on ? '#1976d2' : '',
            boxShadow: on ? 'inset 0 0 0 1px #1976d2' : '',
          });
          ui.css(box(n).querySelector('label'), { color: on ? '#1976d2' : '' });
        };
        const top = ui.$('.nav').parentElement,
          at = (e) => e.getBoundingClientRect(),
          narrow = ui.isSmall();
        /* มือถือ: กล้องเข้าใกล้ทีละช่วง */
        const near = async (l, w, ms = 780) => {
          if (!narrow) return;
          ui.camera.look([l, 45.5, w, 23.9]);
          await ui.wait(ms);
        };
        await near(1.8, 34, 260);
        await ui.click(box('สีผ้า'), { x: 0.3, still: true, after: 40 });
        focus('สีผ้า', true);
        await ui.type(val('สีผ้า'), 'เขียวขี้ม้า', { per: 48 });
        focus('สีผ้า', false);
        focus('เบอร์สีผ้า', true);
        await ui.type(val('เบอร์สีผ้า'), 'GR-14', { per: 48 });
        focus('เบอร์สีผ้า', false);
        await ui.rest();
        /* แถบล่างของใบงาน PDF หน้าแรก ตามที่ระบบพิมพ์จริง */
        const cap = 'font-weight:700;font-size:13px;line-height:18px;letter-spacing:.2px',
          cut = 'border-left:1.5px solid #000;height:84px;align-self:center',
          who = (r, n) => html`
            <div class="who"
                style="display: flex; gap: 6px; height: 22px; line-height: 22px; font-size: 14px;
                    padding: 0 8px; visibility: hidden">
              <b>${r} :</b>
              <span>${n}</span>
            </div>
          `;
        const pdf = ui.add(
          top,
          html`
            <div style="position: absolute; left: 29px; top: 426px; width: 1222px; height: 128px;
                    background: #525659; border-radius: 6px; padding: 0 6px 6px; z-index: 40;
                    visibility: hidden">
              <div style="height: 24px; display: flex; align-items: center; gap: 7px; padding: 0 6px;
                      color: #fff; font-size: 13px; font-weight: 500">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="2" stroke-linejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h6" />
                </svg>
                ใบงาน PDF
              </div>
              <div style="height: 98px; background: #fff; color: #000; display: flex; align-items: center">
                <div style="width: 176px; padding-left: 36px; position: relative">
                  <i style="position: absolute; left: 18px; top: -8px; width: 7px; height: 84px;
                          background: rgb(185,179,3)"></i>
                  <div style="${cap}">DATE</div>
                  <div style="font-size: 19px; line-height: 32px">24-11-2026</div>
                  <div style="${cap}">TNP-0001</div>
                </div>
                <div style="width: 180px; padding-left: 20px; ${cut}">
                  <div style="${cap}; margin-bottom: 5px">NAME</div>
                  <div style="font-size: 15px; line-height: 21px">เสื้อทีมงาน<br>ร้านกาแฟแมวตื่นเช้า</div>
                  <div style="font-size: 15px; line-height: 24px">คุณมะลิ</div>
                </div>
                <div style="width: 360px; padding-left: 20px; ${cut}">
                  <div style="${cap}; margin-bottom: 6px">FABRIC</div>
                  <div style="display: grid; grid-template-columns: auto 1fr; gap: 4px 10px; font-size: 17px;
                          line-height: 28px">
                    <div style="grid-column: 1/-1; display: flex; gap: 26px">
                      <span><b style="margin-right: 7px">ร้าน</b><span class="v1">โรงตัดบ้านด้าย</span></span>
                      <span><b style="margin-right: 7px">ผ้า</b><span class="v2">คอตตอน คอมบ์ 32</span></span>
                    </div>
                    <b>สี</b>
                    <span style="justify-self: start">
                      <span class="v3">เขียวขี้ม้า</span> <span class="v4">GR-14</span>
                    </span>
                  </div>
                </div>
                <div style="width: 180px; padding-left: 20px; ${cut}">
                  <div style="${cap}">DUE DATE</div>
                  <div style="font-size: 19px; line-height: 32px">10-12-2026</div>
                  <div style="font-size: 14px; line-height: 18px"><b>TOTAL :</b> 150</div>
                </div>
                <div style="flex: 1; padding-left: 14px; ${cut}">
                  ${who('SALE', 'มิ้นต์')}
                  ${who('MANAGER', 'พี่ต้น')}
                  ${who('PRODUCTION', 'ช่างเอก')}
                  ${who('CREATOR', 'ฟ้าใส')}
                </div>
              </div>
            </div>
          `,
        );
        const spots = ['.v1', '.v2', '.v3', '.v4'].map((s) => pdf.querySelector(s)),
          from = ['ร้านตัดผ้า', 'ชนิดผ้า', 'สีผ้า', 'เบอร์สีผ้า'].map(val);
        ui.hide(spots);
        await Promise.all([ui.show(pdf, { from: 'up', ms: 420 }), near(29.4, 30)]);
        const k = ui.unit();
        /* ค่าที่กรอกเลื่อนลงไปอยู่ในใบงาน */
        const fly = async (i) => {
          await ui.wait(i * 170);
          const o = at(top),
            r = document.createRange();
          r.selectNodeContents(from[i]);
          const a = r.getBoundingClientRect(),
            z = at(spots[i]);
          const c = ui.add(
            top,
            html`
              <div style="position: absolute; left: ${(a.left - o.left) / k}px; top: ${(a.top - o.top) / k}px;
                      font-size: 14.5px; line-height: ${a.height / k}px; white-space: nowrap; color: #B20000;
                      font-weight: 600; z-index: 50">
                ${spots[i].textContent}
              </div>
            `,
          );
          await ui.run(
            [c],
            {
              transform: [
                'none',
                `translate(${(z.left - a.left) / k}px,${(z.top + z.height / 2 - a.top - a.height / 2) / k}px) scale(1.12)`,
              ],
            },
            { ms: 560, ease: 'cubic-bezier(.4,.05,.2,1)', keep: true },
          );
          ui.del(c);
          ui.css(spots[i], { visibility: '' });
        };
        await Promise.all([0, 1, 2, 3].map(fly));
        await ui.wait(150);
        const team = [...pdf.querySelectorAll('.who')];
        await near(71.6, 26.6, 320);
        await ui.show(team, { from: 'left', ms: 300, gap: 190 });
        if (narrow) await ui.look([2.24, 38.4, 95.5, 31]);
        else await ui.ring(pdf.querySelector('.v3').parentElement, { pad: 4, hold: 900 });
        await ui.wait(150);
      },
    },
  ],
};
