// Orbit: หน้าไซต์ อัปชุดไฟล์ + ดูเว็บก่อนขึ้นจริง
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
  hist: `<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" />`,
  file: html`
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M10 9H8" />
    <path d="M16 13H8" />
    <path d="M16 17H8" />
  `,
  find: '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
  next: '<path d="m9 18 6-6-6-6"/>',
  ok: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  folder: html`
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
  `,
  trash: html`
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    <path d="M3 6h18" />
    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  `,
};
const ic = (k, s = 13, st = '') =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24" style="${st}">${P[k]}</svg>`;
const ROW = 'display:block;border-bottom:1px solid var(--l);padding:9px 14px',
  pick = (id, tone, k, st, info, on) => html`
    <div class="vr" style="${ROW}${on ? ';background:var(--p2)' : ''}">
      <span style="display: flex; align-items: center; gap: 8px">
        <b class="m" style="font-size: 13px; font-weight: 600">${id}</b>
        <span class="bd ${tone}" style="padding: 0 9px 0 7px">${ic(k, 12)}${st}</span>
      </span>
      <span style="display: block; margin-top: 2px; font-size: 13px; color: var(--t3)">${info}</span>
    </div>
  `;
const tree = (t) => html`
  <div style="border: 1px solid var(--l); background: var(--p2); border-radius: 14px; padding: 8px 14px;
          font-size: 13px; font-weight: 700; color: var(--t2); display: flex; align-items: center; gap: 6px">
    ${ic('next', 13, 'color:var(--t3)')}
    ${t}
  </div>
`;
export default {
  points: [
    {
      /* 1 กรอบกำลังโชว์ชุดที่ live อยู่ เลือกชุด ready แล้วเห็นหน้าเว็บใหม่จริงก่อนใครกด Publish */
      set(ui) {
        const pv = ui.$('#pv');
        ui.css(pv, { position: 'relative' });
        ui.html('#pv .ph .bd', ic('rocket') + 'published');
        ui.cls('#pv .ph .bd', 'ok', 'info');
        ui.text('.vp .m', '3fa9c61d');
        ui.text('.un2 .chip .m', '3fa9c61d');
        ui.$('.un2 .chip').lastChild.data = ' · 24 ธ.ค. 2569 16:48 · 84 ไฟล์ · 12 MB';
        /* หน้าเก่า: คนละพาดหัว ยังไม่มีทิวลิปม่วง */
        ui.css('.shop', { zIndex: 1 });
        const old = ui.$('.shop').cloneNode(true);
        old.classList.add('was');
        old.style.zIndex = 2;
        ui.$('.fr').append(old);
        old.querySelector('h2').innerHTML = 'ช่อดอกไม้สด<br>จากร้านลุงพร';
        old.querySelector('.sh').style.background = 'linear-gradient(100deg,#fff3dc,#fde7c6)';
        old.querySelectorAll('.sp > div')[2].remove();
        old.querySelector('.sp').style.gridTemplateColumns = 'repeat(3,1fr)';
      },
      async run(ui) {
        const small = innerWidth < 700,
          chip = ui.$('.un2 .chip');
        if (small) await ui.look([39, 29.6, 30.1, 33.8]);
        else await ui.wait(250);
        await ui.click('.vp', { x: 0.6 });
        const pop = ui.add(
          '#pv',
          html`
            <div style="position: absolute; z-index: 9; left: 258px; top: 45px; width: 340px;
                    border: 1px solid var(--l2); background: var(--p); border-radius: 14px; overflow: hidden;
                    box-shadow: 0 24px 60px -18px #000">
              <div style="display: flex; justify-content: space-between; padding: 9px 14px;
                      border-bottom: 1px solid var(--l); font-size: 13px; color: var(--t3)">
                <b>เลือกเวอร์ชันที่จะดู</b>
                <span>3 เวอร์ชัน</span>
              </div>
              ${pick('b48d02f7', 'info', 'eye', 'ready', '26 ธ.ค. 2569 11:32 · 86 ไฟล์ · 12 MB')}
              ${pick('3fa9c61d', 'ok', 'rocket', 'published', '24 ธ.ค. 2569 16:48 · 84 ไฟล์ · 12 MB', 1)}
              ${pick('91d6ac3e', 'neu', 'hist', 'superseded', '19 ธ.ค. 2569 10:15 · 81 ไฟล์ · 11 MB')}
            </div>
          `,
        );
        await ui.show(pop, { from: 'scale', ms: 180 });
        const row = pop.querySelector('.vr');
        await ui.to(row, { x: 0.3 });
        ui.css(row, { background: 'var(--p2)' });
        await ui.tap();
        await ui.wait(80);
        /* ป้ายกับเลขชุดเปลี่ยน แล้วกรอบโหลดหน้าเว็บของชุดนั้น */
        ui.del(pop);
        ui.text('.vp .m', 'b48d02f7');
        ui.html('#pv .ph .bd', ic('eye') + 'ready');
        ui.cls('#pv .ph .bd', 'info', 'ok');
        ui.text('.un2 .chip .m', 'b48d02f7');
        chip.lastChild.data = ' · 26 ธ.ค. 2569 11:32 · 86 ไฟล์ · 12 MB';
        ui.del('.was');
        ui.hide('.shop');
        ui.css('.fr', { background: '#fff' });
        await Promise.all([small ? ui.look([20.5, 30.2, 30.1, 33.8]) : ui.wait(260), ui.rest()]);
        const site = ui.$('.shop'),
          parts = [
            site.querySelector('.sh small'),
            site.querySelector('.sh h2'),
            site.querySelector('.sh p'),
            site.querySelector('.sh div em'),
          ];
        ui.css(site, { visibility: '' });
        await Promise.all([
          ui.show(parts, { from: 'up', ms: 380, gap: 60 }),
          ui.show('.sh > svg', { from: 'scale', ms: 520 }),
          ui.show(ui.$$('.sp > div'), { from: 'up', ms: 380, gap: 80 }),
        ]);
        await ui.ring('#pv .ph .bd', { pad: 5, hold: 1300 });
        await ui.wait(250);
      },
    },
    {
      /* 2 ลากโฟลเดอร์มาวาง อัปและตรวจให้ทันที ได้ชุดรอยืนยัน ส่วนชุดที่ LIVE ยังเป็นชุดเดิม */
      set(ui) {
        ui.css('#pv', { flex: 'none', height: ui.box('#pv').h * 8 + 'px' });
        ui.css('#up', { flex: 'none' });
        ui.css('#lv .big', { width: 'fit-content' });
        ui.add(
          'screen-body',
          html`
            <div class="hold"
                style="position: absolute; z-index: 60; left: 526px; top: 178px; visibility: hidden;
                    display: flex; align-items: center; gap: 9px; padding: 9px 15px 9px 12px;
                    border-radius: 12px; border: 1px solid var(--b4); background: var(--p3); font-weight: 700;
                    font-size: 15px; white-space: nowrap; box-shadow: 0 18px 40px -12px #000">
              ${ic('folder', 20, 'color:var(--b2)')}lungphon-web
            </div>
          `,
        );
      },
      async run(ui) {
        const small = innerWidth < 700,
          dz = ui.$('.dz'),
          un = ui.$('.un'),
          hint = un.querySelector('p'),
          hold = ui.$('.hold'),
          ease = 'cubic-bezier(.45,.05,.2,1)',
          fit = small ? ';max-width:452px' : '';
        /* โฟลเดอร์ติดมากับเมาส์จากนอกหน้าเว็บ */
        ui.css(hold, { visibility: '' });
        const d = ui.box(dz),
          x = (40.4 - d.x) / d.w;
        await Promise.all([
          ui.to(dz, { x, y: 0.6, ms: 1000, stay: 60 }),
          ui.run(
            [hold],
            { transform: ['translate(204.8px,128px)', 'none'], opacity: [0, 1, 1] },
            { ms: 1000, ease },
          ),
          ui.wait(560).then(() =>
            ui.css(dz, {
              borderColor: 'color-mix(in oklab,var(--b4) 70%,transparent)',
              background: 'color-mix(in oklab,var(--b5) 18%,transparent)',
            }),
          ),
        ]);
        await ui.wait(180);
        await ui.tap();
        await Promise.all([ui.leave(hold, { to: 'scale', ms: 200 }), ui.rest()]);
        ui.css(dz, { borderColor: '', background: '' });
        /* วางปุ๊บอัปปั๊บ ไม่มีปุ่มคั่น */
        ui.gone(hint);
        const up = ui.add(
            un,
            html`
              <div style="display: flex; flex-direction: column; gap: 9px; margin-top: 10px${fit}">
                <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px">
                  <span class="chip">${ic('file')}86 ไฟล์ · 12 MB</span>
                  <span style="font-size: 13px; color: var(--t2); white-space: nowrap">
                    กำลังอัปโหลด → แตกไฟล์ → ตรวจทุกหน้า · อย่าปิดแท็บจนกว่าจะขึ้นผล
                  </span>
                </div>
                <div style="position: relative; height: 8px; border-radius: 99px; background: var(--p3);
                        overflow: hidden">
                  <i style="position: absolute; top: 0; bottom: 0; left: 34%; width: 32%; border-radius: 99px;
                          background: var(--grad)"></i>
                </div>
              </div>
            `,
          ),
          bar = up.querySelector('i');
        await Promise.all([
          ui.run([bar], { left: ['-32%', '100%'] }, { ms: 760, ease: 'ease-in-out' }),
          ui.look(small ? [20, 16.6, 38.5, 18.4] : [19.8, 10.2, 56.8, 21.6]),
        ]);
        await ui.run([bar], { left: ['-32%', '100%'] }, { ms: 720, ease: 'ease-in-out' });
        /* ตรวจผ่าน: กล่องอัปกลับมาว่าง มีกรอบยืนยันโผล่ข้างล่าง กรอบ preview เลื่อนลง */
        let seal;
        const pv = ui.$('#pv');
        const staged = () => {
          ui.del(up);
          ui.css(hint, { display: '' });
          seal = ui.add(
            '.lf',
            html`
              <div class="pn" style="flex: none">
                <div class="ph">
                  ตรวจและยืนยันชุดไฟล์
                  <span class="r"><span class="chip">${ic('file')}86 ไฟล์ · 12 MB</span></span>
                </div>
                <div style="padding: 13px 16px 14px; display: flex; flex-direction: column; gap: 11px">
                  <div style="border: 1px solid var(--l); background: var(--bg2); border-radius: 14px;
                          padding: 10px 14px; font-size: 13px; line-height: 1.55; color: var(--t2)${fit}">
                    ไฟล์ที่อัปมาผ่านการตรวจแล้ว เหลือขั้นสุดท้าย — กดยืนยันแล้วไฟล์ชุดนี้จะถูกเก็บไว้ตามนี้ตลอดไป${small ? ' ' : '<br>'}แก้ไม่ได้อีก เพราะอย่างนี้ถึงย้อนกลับมาใช้ทีหลังได้จริง อยากแก้ทีหลังให้อัปชุดใหม่
                  </div>
                  ${tree('ไฟล์ทั้งหมดที่อัปมา 86 ไฟล์')}
                  <div style="display: flex; align-items: center; gap: 8px">
                    <span class="b pr">${ic('ok')}ยืนยันชุดไฟล์นี้</span>
                    <span class="b gh">${ic('trash')}ยกเลิก</span>
                  </div>
                  <p class="then"
                      style="align-self: flex-start; font-size: 13px; color: var(--t2); white-space: nowrap">
                    กดยืนยันแล้วจะได้ลิงก์ preview ไว้กดดูก่อน พอใจแล้วค่อยกด Publish ขึ้นเว็บจริง
                  </p>
                </div>
              </div>
            `,
            pv,
          );
        };
        await Promise.all([
          ui.flip([pv], staged, { ms: 560 }),
          Promise.resolve().then(() => ui.show(seal, { from: 'up', ms: 420 })),
          ui.look(small ? [20, 29, 38.5, 20] : [19.8, 10.2, 78.6, 52.4]),
        ]);
        if (small) {
          await ui.wait(300);
          await ui.look([76.6, 10.2, 22, 28]);
        } else {
          await ui.ring('.then', { pad: 5, hold: 1000 });
          await ui.wait(100);
        }
        await ui.ring('#lv .big', { pad: 2, hold: 1200 });
        await ui.wait(200);
      },
    },
  ],
};
