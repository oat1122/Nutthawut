// ERP โรงงานเสื้อ: จัดสรรลูกค้าให้เซลส์
import { html } from '../../js/core/html.js';

const narrow = (ui) => ui.isSmall(),
  PAGE = [1.2, 16.4, 97.6, 82.6];
const OFF =
    'M19 5v14H5V5h14m0-2H5c-1.100 0-2 .9-2 2v14c0 1.100.9 2 2 2h14c1.100 0 2-.9 2-2V5c0-1.100-.9-2-2-2z',
  ON =
    'M19 3H5c-1.110 0-2 .9-2 2v14c0 1.100.89 2 2 2h14c1.110 0 2-.9 2-2V5c0-1.100-.89-2-2-2zm-9 14l-5-5 1.410-1.410L10 14.170l7.590-7.590L19 8l-9 9z',
  SOME =
    'M19 3H5c-1.100 0-2 .9-2 2v14c0 1.100.9 2 2 2h14c1.100 0 2-.9 2-2V5c0-1.100-.9-2-2-2zm-2 10H7v-2h10v2z';
const tick = (ui, r, on) => {
  const p = r.querySelector('.cb path');
  p.setAttribute('d', on ? ON : OFF);
  p.setAttribute('fill', on ? '#1976d2' : 'rgba(0,0,0,.6)');
  on ? ui.cls(r, 'on') : ui.cls(r, '', 'on');
};
/* จำนวนที่เลือก: ช่องติ๊กบนหัวตาราง กับตัวเลขบนปุ่มกลมมุมขวาล่าง */
const picked = (ui, n) => {
  ui.$('.th path').setAttribute('d', n ? SOME : OFF);
  ui.css(
    '.fab',
    n
      ? { background: '', color: '', boxShadow: '' }
      : { background: '#e0e0e0', color: '#a6a6a6', boxShadow: 'none' },
  );
  ui.css('.fab b', { visibility: n ? '' : 'hidden' });
  if (n) ui.text('.fab b', n);
};
/* ช่องเลือกเซลส์ตอนยังว่าง และปุ่มยืนยันที่ยังกดไม่ได้ */
const blank = (ui) => {
  ui.text('.fld span', '');
  ui.css('.fld label', { top: '18px', left: '9px', fontSize: '17px', lineHeight: '20px' });
  ui.css('.btn.c', { background: '#e0e0e0', color: '#a6a6a6', boxShadow: 'none' });
};

export default {
  points: [
    {
      /* 1 ติ๊กทีละราย ตัวนับบนปุ่มจัดสรรขึ้นตาม แล้วเปิดกล่องเลือกเซลส์พร้อม 4 รายการ */
      set(ui) {
        ui.gone('.dim');
        ui.gone('.dlg');
        ui.$$('.tr').forEach((r) => tick(ui, r, false));
        picked(ui, 0);
        blank(ui);
      },
      async run(ui) {
        const rows = ui.$$('.tr'),
          small = narrow(ui),
          over = (r, on) =>
            ui.css(
              r,
              on
                ? { background: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,.12)' }
                : { background: '', boxShadow: '' },
            );
        await ui.wait(200);
        let n = 0;
        for (const i of [0, 1, 3, 4]) {
          await ui.to(rows[i].querySelector('.cb'), { ms: n ? 270 : 0, stay: 40 });
          over(rows[i], true);
          await ui.tap();
          tick(ui, rows[i], true);
          picked(ui, ++n);
          await ui.wait(80);
          over(rows[i], false);
        }
        await ui.wait(120);
        ui.camera.look(small ? [68, 62, 31, 36] : PAGE);
        await ui.wait(small ? 600 : 380);
        await ui.click('.fab', { after: 0 });
        await ui.rest();
        ui.camera.look(small ? [26.2, 35, 47.6, 28] : [2, 25.5, 73, 48]);
        ui.css('.dim', { display: '' });
        await Promise.all([
          ui.run(ui.$$('.dim'), { opacity: [0, 1] }, { ms: 225 }),
          ui.show('.dlg', { from: 'fade', ms: 225 }),
        ]);
        await ui.wait(480);
        await ui.ring('.chip', { hold: 900 });
      },
    },
    {
      /* 2 พิมพ์หาชื่อเซลส์ ยืนยันครั้งเดียว ลูกค้าทั้ง 4 รายออกจากรายการรอแจก */
      set(ui) {
        blank(ui);
      },
      async run(ui) {
        const stage = ui.$('.nav').parentElement,
          small = narrow(ui),
          fld = ui.$('.fld'),
          val = fld.querySelector('span'),
          lab = fld.querySelector('label'),
          arrow = fld.querySelector('svg');
        /* จอมือถือเริ่มด้วยกรอบแคบ พอจะดูส่วนอื่นต้องล้างกรอบเดิมก่อน */
        const near = (wide, phone) => {
          if (small) ui.camera.look(null);
          ui.camera.look(small ? phone : wide);
        };
        const focus = (on) => {
          ui.css(fld, { borderColor: on ? '#1976d2' : '', boxShadow: on ? 'inset 0 0 0 1px #1976d2' : '' });
          ui.css(lab, { color: on ? '#1976d2' : '' });
        };
        await ui.wait(200);
        await ui.click(fld, { x: 0.3, still: true, after: 0 });
        focus(true);
        ui.css(arrow, { transform: 'rotate(180deg)' });
        const team = [
          ['ณัฐวุฒิ แก้วใส (นัท)', 'Sales Online'],
          ['ธนา ลมหวน (ต้น)', 'Sales Offline'],
          ['พิมพ์ชนก ทองสุข (พิมพ์)', 'Sales Online'],
          ['ศิริพร ฟ้างาม (ฝน)', 'Sales Offline'],
        ];
        const list = ui.add(
            stage,
            html`
              <div style="position: absolute; left: 364px; top: 424px; width: 552px; background: #fff;
                      border-radius: 8px; padding: 8px 0; z-index: 30;
                      box-shadow: 0 5px 5px -3px rgba(0,0,0,.2),0 8px 10px 1px rgba(0,0,0,.14),0 3px 14px 2px rgba(0,0,0,.12)">
                ${team
                  .map(
                    ([a, b]) => html`
                      <div class="op" style="padding: 6px 16px">
                        <div style="font-size: 14px; line-height: 20px">${a}</div>
                        <div style="font-size: 13px; line-height: 18px; color: rgba(0,0,0,.6)">${b}</div>
                      </div>
                    `,
                  )
                  .join('')}
              </div>
            `,
          ),
          ops = [...list.children];
        near([25.9, 34.3, 48.2, 47.5], [27, 44.5, 33, 36]);
        await Promise.all([
          ui.tween(lab, { top: '-10px', left: '10px', fontSize: '13px', lineHeight: '18px' }, { ms: 200 }),
          ui.show(list, { from: 'fade', ms: 180 }),
        ]);
        await ui.wait(260);
        await Promise.all([
          ui.type(val, 'พิมพ์', { per: 120 }),
          ui.wait(130).then(() => ui.gone(ops.filter((e) => !e.textContent.includes('พิม')))),
        ]);
        await ui.to(ops[2], { x: 0.24, y: 0.5, stay: 60 });
        ui.css(ops[2], { background: 'rgba(0,0,0,.05)' });
        await ui.tap();
        ui.text(val, team[2][0]);
        ui.del(list);
        ui.css(arrow, { transform: '' });
        ui.css('.btn.c', { background: '', color: '', boxShadow: '' });
        near([25.9, 34.3, 48.2, 30], [26.2, 35, 47.6, 28]);
        await ui.wait(150);
        await ui.click('.btn.c', { after: 0 });
        focus(false);
        ui.rest().catch(() => {});
        /* ฉากหลังตอนรอระบบบันทึก */
        const busy = ui.add(
          stage,
          html`
            <div style="position: absolute; inset: 0; background: rgba(0,0,0,.5); z-index: 60; display: flex;
                    flex-direction: column; align-items: center; justify-content: center; gap: 16px;
                    color: #fff; font-size: 16px">
              <svg width="40" height="40" viewBox="0 0 44 44" fill="none" stroke="currentColor"
                  stroke-width="3.6">
                <path d="M22 4a18 18 0 1 1-17 12" />
              </svg>
              <span>กำลังจัดสรรลูกค้า... กรุณารอสักครู่</span>
            </div>
          `,
        );
        await Promise.all([
          ui.run([busy], { opacity: [0, 1] }, { ms: 160 }),
          ui.run(
            [busy.firstElementChild],
            { transform: ['rotate(0deg)', 'rotate(300deg)'] },
            { ms: 620, ease: 'linear' },
          ),
        ]);
        ui.del(busy);
        near(PAGE, [2.2, 25.6, 33, 38]);
        await ui.leave(['.dlg', '.dim'], { ms: 200 });
        const ok = ui.add(
          stage,
          html`
            <div style="position: absolute; left: 50%; bottom: 24px; transform: translateX(-50%);
                    display: flex; align-items: center; gap: 12px; height: 48px; padding: 0 14px 0 16px;
                    border-radius: 8px; background: #edf7ed; color: #1e4620; font-size: 15px; z-index: 40;
                    white-space: nowrap; box-shadow: 0 1px 4px rgba(0,0,0,.14)">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#2e7d32">
                <path d="M20 12a8 8 0 1 1-4.7-7.300l1.500-1.500A10 10 0 1 0 22 12a10 10 0 0 0-.2-2l-1.800 1.800zM7.900 10.100 6.500 11.500 11 16 21 6l-1.400-1.400L11 13.200z" />
              </svg>
              <span>จัดสรรสำเร็จ 4 รายการ</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style="margin-left: 10px">
                <path d="M19 6.410 17.590 5 12 10.590 6.410 5 5 6.410 10.590 12 5 17.590 6.410 19 12 13.410 17.590 19 19 17.590 13.410 12z" />
              </svg>
            </div>
          `,
        );
        ui.show(ok, { from: 'fade', ms: 220 }).catch(() => {});
        await ui.wait(380);
        /* โหลดรายการใหม่: 4 รายที่แจกแล้วหายไป เหลือ 3 */
        const rows = ui.$$('.tr'),
          gone = rows.filter((r) => r.classList.contains('on')),
          stay = rows.filter((r) => !gone.includes(r)),
          tbl = ui.$('.tbl'),
          foot = ui.$('.foot');
        await ui.leave(gone, { ms: 280, gap: 60 });
        const h = tbl.offsetHeight,
          cut = gone.length * 62;
        ui.css(tbl, { height: h + 'px' });
        picked(ui, 0);
        ui.$('.tabs .on').lastChild.data = 'ลูกค้าจาก Telesales (3)';
        ui.text('.foot span', '1-3 จาก 3');
        await Promise.all([
          ui.flip([...stay, foot], () => ui.gone(gone), { ms: 520 }),
          ui.tween(tbl, { height: h - cut + 'px' }, { ms: 520 }),
        ]);
        await ui.wait(small ? 300 : 100);
        if (!small) await ui.ring(ok, { pad: 4, hold: 750 });
      },
    },
  ],
};
