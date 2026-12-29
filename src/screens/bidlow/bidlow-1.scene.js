// BidLow Admin: จัดการผู้ใช้และบทบาท
import { html } from '../../js/core/html.js';

const ico = (d, s = 16) => html`
  <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
      stroke-linecap="round" stroke-linejoin="round" style="flex: none">
    ${d}
  </svg>
`;
const X = '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  DOWN = '<path d="m6 9 6 6 6-6"/>',
  TICK = '<path d="M20 6 9 17l-5-5"/>',
  SAVE = html`
    <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
    <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
    <path d="M7 3v4a1 1 0 0 0 1 1h7" />
  `,
  DONE = '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>';
const btn =
    'display:inline-flex;align-items:center;gap:7px;height:36px;border-radius:10px;padding:0 13px;font-size:14px;font-weight:500;border:1px solid transparent;',
  line =
    'border:1px solid #e5e5e5;border-radius:10px;height:36px;padding:0 11px;display:flex;align-items:center;justify-content:space-between;font-size:14.5px;';
/* กล่องกลางจอแบบเดียวกับของจริง: พื้นหลังมืดลงนิดเดียว ปุ่มอยู่แถบล่าง */
const box = (title, note, body, foot) => html`
  <div class="dlg" style="position: absolute; inset: 0; z-index: 20">
    <div class="veil" style="position: absolute; inset: 0; background: rgba(0,0,0,.16)"></div>
    <div class="pop"
        style="position: absolute; left: 440px; top: 50%; width: 400px; translate: 0 -50%; background: #fff;
            border-radius: 14px; box-shadow: 0 0 0 1px rgba(10,10,10,.1); overflow: hidden">
      <div style="padding: 17px 17px 18px; position: relative">
        <span style="position: absolute; right: 14px; top: 14px; color: #0a0a0a; display: flex">
          ${ico(X, 15)}
        </span>
        <b style="display: block; font-size: 16.5px; font-weight: 500; line-height: 1.3">${title}</b>
        <p style="color: #737373; margin-top: 5px; padding-right: 14px">${note}</p>
        ${body}
      </div>
      <div style="display: flex; justify-content: flex-end; gap: 8px; padding: 14px 17px;
              border-top: 1px solid #e5e5e5; background: #fafafa">
        <span style="${btn}background:#fff; border-color: #e5e5e5">ยกเลิก</span>
        ${foot}
      </div>
    </div>
  </div>
`;
const toast = (t) => html`
  <div style="position: absolute; left: 0; right: 0; top: 20px; z-index: 30; display: flex;
          justify-content: center">
    <div style="width: 340px; display: flex; align-items: center; gap: 8px; background: #ecfdf3;
            border: 1px solid #bffcd9; color: #008a2e; border-radius: 10px; padding: 14px 16px;
            font-size: 14px; font-weight: 500; box-shadow: 0 4px 12px rgba(0,0,0,.1)">
      ${ico(DONE)}
      ${t}
    </div>
  </div>
`;
const tiny = (ui) => ui.isSmall(),
  row = (ui, name) => ui.$$('tbody tr').find((r) => r.textContent.includes(name));

export default {
  points: [
    {
      /* 1 เปลี่ยนบทบาทของบัญชีหนึ่ง มีให้เลือกครบห้าบทบาท บันทึกแล้วป้ายในตารางเปลี่ยนตาม */
      set(ui) {
        ui.gone('.menu');
        ui.cls('tr.on', '', 'on');
        const lab = (t) => `<div style="font-size:14px;font-weight:500;margin:14px 0 6px">${t}</div>`;
        ui.add(
          'screen-body',
          box(
            'แก้ไขผู้ใช้',
            'rungnapa.c@example.com',
            html`
              ${lab('ชื่อที่แสดง')}
              <div style="${line}">รุ่งนภา ชัยมงคล</div>
              ${lab('บทบาท')}
              <div class="sel" style="${line}">
                <span>ผู้ประเมิน</span>
                <i style="display: flex; color: #737373">${ico(DOWN)}</i>
              </div>
            `,
            `<span class="ok" style="${btn}background:#171717;color:#fafafa">${ico(SAVE)}บันทึก</span>`,
          ),
        );
      },
      async run(ui) {
        const small = tiny(ui),
          sel = ui.$('.sel'),
          r = row(ui, 'รุ่งนภา'),
          badge = r.children[2].firstElementChild,
          at = ui.box(sel);
        await Promise.all([
          ui.look(small ? [33.4, 28.6, 33.2, 45] : [33, 17.66, 34.3, 74.76]),
          ui.click(sel, { x: 0.62 }),
        ]);
        const names = ['ลูกหนี้', 'ผู้ประเมิน', 'นายทุน', 'ซัพพอร์ต', 'ผู้ดูแลสูงสุด'],
          opt =
            'display:flex;align-items:center;justify-content:space-between;height:34px;border-radius:8px;padding:0 9px 0 7px;font-size:14.5px;';
        /* รายการเปิดทับช่องเลือก โดยให้บทบาทปัจจุบันตรงกับช่องพอดี */
        const list = ui.add(
            '.dlg',
            html`
              <div style="position: absolute; left: ${at.x}%; width: ${at.w}%; top: calc(${at.y}% - 37px);
                      background: #fff; border-radius: 10px;
                      box-shadow: 0 0 0 1px rgba(10,10,10,.1),0 4px 14px rgba(0,0,0,.12); padding: 4px">
                ${names
                  .map(
                    (n, i) => html`
                      <div class="op" style="${opt}${i === 1 ? 'background:#f5f5f5' : ''}">
                        ${n}
                        ${i === 1 ? ico(TICK) : ''}
                      </div>
                    `,
                  )
                  .join('')}
              </div>
            `,
          ),
          op = ui.$$('.op');
        await ui.show(list, { from: 'fade', ms: 160 });
        await ui.wait(380);
        ui.css(op[1], { background: '' });
        ui.css(op[3], { background: '#f5f5f5' });
        await ui.click(op[3], { x: 0.4, stay: 260 });
        ui.del(list);
        ui.text(sel.firstElementChild, 'ซัพพอร์ต');
        await ui.click('.ok');
        await Promise.all([ui.leave('.dlg', { ms: 180 }), ui.rest()]);
        ui.del('.dlg');
        ui.text(badge, 'ซัพพอร์ต');
        ui.cls(badge, 'sec', 'out');
        await Promise.all([
          ui.run([badge], { opacity: [0, 1] }, { ms: 300 }),
          ui.look(small ? [19.4, 49.4, 48.6, 16.6] : [57.59, 17.66, 9.66, 74.76]),
        ]);
        await ui.ring(badge, { pad: 4, hold: 1000 });
      },
    },
    {
      /* 2 เมนูท้ายแถว: ผ่านแก้ไข รีเซ็ตรหัสผ่าน แล้วลบ มีกล่องถามก่อน แถวหายและจำนวนบัญชีลดลง */
      set(ui) {
        ui.gone('.menu');
        ui.cls('tr.on', '', 'on');
        ui.cls('.menu .hv', '', 'hv');
      },
      async run(ui) {
        const small = tiny(ui),
          r = row(ui, 'ธวัช'),
          [edit, key, bin] = ui.$$('.menu > div'),
          rows = ui.$$('tbody tr');
        await ui.click(r.querySelector('.dot'));
        ui.cls(r, 'on');
        await ui.show('.menu', { from: 'fade', ms: 160 });
        const over = async (e, was, ms) => {
          await Promise.all([
            ui.to(e, { x: 0.42, ms, stay: 90 }),
            (async () => {
              await ui.wait(ms * 0.55);
              if (was) ui.cls(was, '', 'hv');
              ui.cls(e, 'hv');
              if (e === bin) ui.css(e, { background: '#fdecea' });
            })(),
          ]);
        };
        await over(edit, null, 330);
        await over(key, edit, 270);
        await over(bin, key, 290);
        await ui.wait(120);
        await ui.tap();
        ui.gone('.menu');
        ui.cls(r, '', 'on');
        const dlg = ui.add(
          'screen-body',
          box(
            'ลบผู้ใช้',
            html`
              ยืนยันการลบบัญชี <b style="font-weight: 500; color: #0a0a0a">thawat.b@example.com</b>
              ? <span style="white-space: nowrap">การกระทำนี้</span>
              ย้อนกลับไม่ได้ และจะลบการเชื่อมต่อ OAuth กับข้อมูลพอร์ต
              <span style="white-space: nowrap">การลงทุน</span>
              ที่เกี่ยวข้องไปด้วย
            `,
            '',
            `<span class="ok" style="${btn}background:#fdecea;color:#d92d20">${ico('')}ลบผู้ใช้</span>`,
          ),
        );
        dlg.querySelector('.ok svg').replaceWith(bin.querySelector('svg').cloneNode(true));
        await Promise.all([
          ui.show(dlg, { from: 'fade', ms: 160 }),
          ui.look([33.6, 36, 32.8, 28]),
          ui.click('.ok', { ms: 860, stay: 300 }),
        ]);
        await Promise.all([ui.leave(dlg, { ms: 180 }), ui.rest()]);
        ui.del(dlg);
        const say = ui.add('screen-body', toast('ลบผู้ใช้แล้ว')),
          after = rows.slice(rows.indexOf(r) + 1);
        await Promise.all([
          ui.look(small ? [19.4, 27.8, 48.6, 38.2] : [18.4, 2, 80.6, 63]),
          ui.show(say, { from: 'down', ms: 260 }),
          (async () => {
            await ui.wait(480);
            await ui.leave(r, { to: 'left', ms: 260 });
            ui.text('.h p', ui.$('.h p').textContent.replace('53', '52'));
            await ui.flip(
              [...after, '.pg'].flatMap((x) => ui.$$(x)),
              () => ui.gone(r),
              { ms: 460 },
            );
          })(),
        ]);
        await ui.wait(350);
        await ui.leave(say, { ms: 240 });
      },
    },
  ],
};
