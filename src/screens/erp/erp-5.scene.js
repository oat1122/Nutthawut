// ERP โรงงานเสื้อ: ติดตามการผลิต
import { html } from '../../js/core/html.js';

const narrow = (ui) => ui.isSmall();

export default {
  points: [
    {
      /* 1 เลือกลำดับงาน ติ๊กว่ามีปัก กด START แล้วการ์ดกลายเป็นรายการขั้นตอนพร้อมป้ายบอกลำดับ */
      set(ui) {
        ui.cls('.cho .on', '', 'on');
        ui.cls('.tg .on', '', 'on');
        ui.gone('.tg');
        ui.gone('.start');
      },
      async run(ui) {
        const card = ui.$('.card.wait'),
          [one] = card.querySelectorAll('.cho div'),
          tags = [...card.querySelectorAll('.tg span')],
          start = ui.$('.start'),
          small = narrow(ui);
        await ui.wait(200);
        await ui.click(one, { y: 0.4, after: 0 });
        ui.cls(one, 'on');
        ui.camera.look(small ? [1.4, 53.6, 31.6, 41.5] : [1.5, 46, 31.6, 50]);
        await Promise.all([
          ui.show('.tg', { from: 'down', ms: 260 }),
          ui.show(start, { from: 'fade', ms: 260 }),
        ]);
        await ui.wait(260);
        await ui.click(tags[2], { after: 0 });
        ui.cls(tags[2], 'on');
        await ui.wait(220);
        await ui.click(start, { after: 60 });
        ui.rest().catch(() => {});
        /* งานเริ่มแล้ว: การ์ดเดียวกันแสดงขั้นตอนที่ยังไม่มีวันที่ มีแค่บล็อคปักที่เปิดใช้ ตามที่ติ๊กไว้ */
        const old = [...card.children].filter((e) => !e.matches('h3,h4,.im')),
          like = ui.$$('.card')[2];
        await ui.leave(old, { ms: 180 });
        ui.gone(old);
        const parts = [...like.children]
          .filter((e) => !e.matches('h3,h4,.im'))
          .map((e) => {
            const c = e.cloneNode(true);
            card.append(c);
            return c;
          });
        for (const r of parts.filter((e) => e.matches('.rw'))) {
          const name = r.querySelector('.l span').textContent,
            f = r.querySelector('.f');
          ui.text(r.querySelector('em'), '');
          if (/^(ตัดผ้า|เย็บผ้า|บล็อคปัก)$/.test(name)) {
            ui.cls(f, 'n');
            ui.text(f, '0');
          }
          ui.cls(r, /สกรีน|DFT/.test(name) ? 'off' : 'none', /ปัก/.test(name) ? 'off' : 'none');
        }
        ui.hide(parts);
        ui.camera.look(small ? [1.4, 39, 31.6, 39.4] : [1.4, 37.6, 31.6, 60.6]);
        const pill = ui.add(card.querySelector('.im'), '<span class="pill">ตัดเย็บก่อนสกรีน</span>');
        await Promise.all([
          ui.show(pill, { from: 'fade', ms: 300 }),
          ui.show(parts, { from: 'down', ms: 260, gap: 32 }),
        ]);
        await ui.wait(180);
        await ui.ring(pill, { pad: 4, hold: 1100 });
        await ui.wait(150);
      },
    },
    {
      /* 2 งานตัดเสร็จแล้ว: กดเฟืองในแถวตัดผ้า เลือกวันที่ได้รับ บันทึก แล้วแถวบอกวันเริ่มกับวันเสร็จครบ */
      set(ui) {
        const r = [...ui.$$('.card')[1].querySelectorAll('.rw')].find((e) => e.textContent.includes('ตัดผ้า'));
        ui.text(r.querySelector('em b'), '');
      },
      async run(ui) {
        const stage = ui.$('.nav').parentElement,
          small = narrow(ui),
          r = [...ui.$$('.card')[1].querySelectorAll('.rw')].find((e) => e.textContent.includes('ตัดผ้า')),
          line = r.querySelector('.l'),
          HOME = [34.6, 50.9, 30.8, 28.5];
        await ui.wait(200);
        await ui.click(line.querySelector('.g'), { after: 0 });
        /* กดเฟืองแล้วแถวเปลี่ยนเป็นปุ่มตั้งค่า */
        const cell =
          'flex:1;height:28px;line-height:28px;text-align:center;font-size:14px;font-weight:500;color:#fff;background:#808080;border-right:1px solid #dee2e6;white-space:nowrap';
        const bar = ui.add(
          r,
          html`
            <div class="l bar" style="padding: 0">
              <div style="${cell}">วันสั่ง</div>
              <div class="end-day" style="${cell}; flex: 1.25">วันที่ได้รับ</div>
              <div style="${cell}">บันทึก</div>
              <div style="${cell}; border-right: 0; opacity: .7">ประวัติ</div>
              <i class="g x">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="1.8" stroke-linecap="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9 9l6 6M15 9l-6 6" />
                </svg>
              </i>
            </div>
          `,
        );
        ui.gone(line);
        await ui.wait(160);
        const got = bar.querySelector('.end-day');
        await ui.click(got, { still: true, after: 0 });
        ui.css(got, { background: '#696969' });
        /* หน้าต่างเลือกวัน: ธันวาคม 2026 วันที่ 1 ตรงกับวันอังคาร วันนี้คือ 16 */
        const red = '#c35151',
          day = (n) => html`
            <span class="d${n}"
                style="width: 36px; height: 36px; line-height: ${n === 16 ? 34 : 36}px; margin: 0 2px;
                    border-radius: 50%; text-align: center; font-size: 14px;
                    visibility: ${n < 1 || n > 31 ? 'hidden' : 'inherit'};
                    ${n === 16 ? 'border:1px solid rgba(0,0,0,.6)' : ''}">
              ${n}
            </span>
          `,
          week = (w) => html`
            <div style="display: flex; justify-content: center; margin: 2px 0">
              ${[0, 1, 2, 3, 4, 5, 6].map((d) => day(w * 7 + d - 1)).join('')}
            </div>
          `;
        const btn = `width:136px;height:36px;line-height:34px;border-radius:6px;border:1px solid ${red};text-align:center;font-size:15px;font-weight:700;letter-spacing:1.5px`;
        const arrow = (d) => html`
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(0,0,0,.6)"
              stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="${d}" />
          </svg>
        `;
        const veil = ui.add(
          stage,
          '<div style="position:absolute;inset:0;background:rgba(0,0,0,.5);z-index:40"></div>',
        );
        const box = ui.add(
          stage,
          html`
            <div style="position: absolute; left: 464px; top: 184px; width: 352px; background: #fff;
                    border: 1px solid rgba(0,0,0,.175); border-radius: 8px; z-index: 41">
              <div style="height: 46px; line-height: 45px; text-align: center;
                      border-bottom: 1px solid #dee2e6; font-size: 20px; font-weight: 600;
                      letter-spacing: 1.2px; color: ${red}">
                Cutting Finished Date
              </div>
              <div style="padding: 10px 16px 0">
                <div style="display: flex; align-items: center; height: 34px; padding: 0 6px 0 14px;
                        font-size: 16px; font-weight: 500">
                  December 2026
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="rgba(0,0,0,.6)"
                      style="margin: 0 auto 0 4px">
                    <path d="M7 10l5 5 5-5z" />
                  </svg>
                  ${arrow('M14 7l-5 5 5 5')}
                  <i style="width: 18px"></i>
                  ${arrow('M10 7l5 5-5 5')}
                </div>
                <div style="display: flex; justify-content: center; height: 34px; line-height: 34px;
                        font-size: 13px; color: rgba(0,0,0,.6)">
                  ${['S', 'M', 'T', 'W', 'T', 'F', 'S']
                    .map(
                      (d) => html`
                        <span style="width: 40px; text-align: center">${d}</span>
                      `,
                    )
                    .join('')}
                </div>
                ${[0, 1, 2, 3, 4].map(week).join('')}
                <div style="display: flex; justify-content: flex-end; gap: 26px; height: 38px;
                        line-height: 38px; padding-right: 14px; font-size: 15px; font-weight: 500;
                        color: ${red}">
                  <span>Clear</span>
                  <span>Today</span>
                </div>
              </div>
              <div style="display: flex; justify-content: space-evenly; padding: 10px 12px;
                      border-top: 1px solid #dee2e6">
                <span class="save" style="${btn}; background: ${red}; color: #fff">SAVE</span>
                <span style="${btn}; color: ${red}">CLOSE</span>
              </div>
            </div>
          `,
        );
        ui.camera.look(small ? [36, 22.4, 28, 57] : [35, 21.6, 30, 58.4]);
        await Promise.all([
          ui.run([veil], { opacity: [0, 1] }, { ms: 180 }),
          ui.show(box, { from: 'down', ms: 280 }),
        ]);
        await ui.wait(200);
        const d15 = box.querySelector('.d15');
        await ui.click(d15, { still: true, after: 0 });
        ui.css(d15, { background: 'rgb(195,81,81)', color: '#fff' });
        await ui.wait(160);
        await ui.click(box.querySelector('.save'), { after: 40 });
        ui.camera.look(HOME);
        await ui.leave([box, veil], { ms: 200 });
        ui.del([box, veil]);
        ui.css(got, { background: '#808080' });
        ui.text(line.querySelector('b'), '15/12/26');
        await ui.wait(240);
        await ui.click(bar.querySelector('.x'), { after: 0 });
        ui.del(bar);
        ui.css(line, { display: '' });
        await Promise.all([ui.rest(), ui.ring(line.querySelector('em'), { pad: 4, hold: 1000 })]);
        await ui.wait(200);
      },
    },
  ],
};
