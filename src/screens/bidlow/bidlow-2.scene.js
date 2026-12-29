// BidLow Admin: กล่องเพิ่มผู้ใช้ใหม่
import { html } from '../../js/core/html.js';

const ico = (d, s = 17) => html`
  <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
      stroke-linecap="round" stroke-linejoin="round" style="flex: none; display: block">
    ${d}
  </svg>
`;
const KEY = html`
  <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
  <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
`,
  COPY = html`
    <rect width="14" height="14" x="8" y="8" rx="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  `,
  TICK = '<path d="M20 6 9 17l-5-5"/>',
  X = '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  DONE = '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>';
const said = (ui, t) => {
  ui.$('#role .in').firstChild.data = t;
};

export default {
  points: [
    {
      /* 1 เปิดช่องบทบาท ไล่ดูครบห้าบทบาท แล้วเลือกให้บัญชีนี้ */
      set(ui) {
        const op = ui.$$('#pop div');
        ui.gone('#pop');
        ui.cls(op[1], '', 'hv');
        ui.cls(op[0], 'hv');
      },
      async run(ui) {
        const op = ui.$$('#pop div'),
          field = ui.$('#role .in');
        let on = 0;
        const over = (i) => {
          ui.cls(op[on], '', 'hv');
          ui.cls(op[i], 'hv');
          on = i;
        };
        await ui.wait(150);
        await ui.click(field, { x: 0.46, ms: 520, after: 0 });
        await ui.show('#pop', { from: 'fade', ms: 130 });
        await ui.wait(330);
        for (let i = 1; i < 5; i++)
          await Promise.all([
            ui.to(op[i], { x: 0.46, y: 0.6, ms: 230, stay: 120 }),
            (async () => {
              await ui.wait(115);
              over(i);
            })(),
          ]);
        await ui.wait(160);
        await Promise.all([
          ui.to(op[1], { x: 0.46, y: 0.6, ms: 520, stay: 240 }),
          (async () => {
            for (const i of [3, 2, 1]) {
              await ui.wait(130);
              over(i);
            }
          })(),
        ]);
        await ui.tap();
        ui.gone('#pop');
        said(ui, 'ผู้ประเมิน');
        ui.camera.look([33.3, 64.8, 33.4, 21]);
        await ui.wait(260);
        await ui.rest();
        await ui.ring(field, { pad: 4, hold: 1000 });
      },
    },
    {
      /* 2 เว้นช่องรหัสไว้ กดสร้าง ระบบออกรหัสชั่วคราวให้ แสดงครั้งเดียว แล้วกดคัดลอก */
      set(ui) {
        ui.gone('#pop');
        said(ui, 'ผู้ประเมิน');
      },
      async run(ui) {
        const make = ui.$('.ft .bp');
        await ui.wait(200);
        await ui.ring('#pw .in', { pad: 4, hold: 520 });
        ui.camera.look([33.3, 47.6, 33.4, 38.2]);
        await ui.click(make, { ms: 620, after: 0 });
        ui.css(['.ft .b', '#dlg .in'], { opacity: '.5' });
        await ui.wait(120);
        ui.camera.look([32.1, 31.6, 35.8, 36.8]);
        await ui.wait(300);
        ui.gone('#dlg');
        const say = ui.add(
          'screen-body',
          html`
            <div style="position: absolute; left: 0; right: 0; top: 24px; z-index: 30; display: flex;
                    justify-content: center">
              <div style="width: 356px; display: flex; align-items: center; gap: 8px; background: #001f0f;
                      border: 1px solid #003d1c; color: #59f3a6; border-radius: 10px; padding: 15px 16px;
                      font-size: 14px; font-weight: 500; box-shadow: 0 4px 12px rgba(0,0,0,.3)">
                ${ico(DONE, 16)}สร้างผู้ใช้แล้ว
              </div>
            </div>
          `,
        );
        const dlg = ui.add(
            'screen-body',
            html`
              <div class="dlg">
                <span class="x">${ico(X, 18)}</span>
                <h2 style="display: flex; align-items: center; gap: 8px">${ico(KEY, 18)}รหัสผ่านชั่วคราว</h2>
                <p class="sub">
                  รหัสผ่านชั่วคราวสำหรับ <span style="font-weight: 500; color: #fafafa">
                    benjawan.k@example.com
                  </span> — <span style="white-space: nowrap">
                    แสดงเพียงครั้งเดียว
                  </span> <span style="white-space: nowrap">โปรดคัดลอกและส่งให้ผู้ใช้</span>
                  <span style="white-space: nowrap">ผ่านช่องทางที่ปลอดภัย</span>
                </p>
                <div style="display: flex; align-items: center; gap: 9px;
                        border: 1px solid rgba(255,255,255,.1); border-radius: 11px;
                        background: rgba(38,38,38,.4); padding: 9px; margin: 18px 0">
                  <code style="flex: 1; font: 15px/1.4 ui-monospace,Consolas,Menlo,monospace;
                          padding-left: 3px">
                    <span class="pw">vT4qZk8n-Wc2RxLh7Ym3_PdA</span>
                  </code>
                  <span class="b bo cp"
                      style="height: 33px; font-size: 14px; width: 118px; padding: 0; justify-content: center;
                          white-space: nowrap">
                    ${ico(COPY, 16)}คัดลอก
                  </span>
                </div>
                <div class="ft"><span class="b bp">เสร็จสิ้น</span></div>
              </div>
            `,
          ),
          cp = dlg.querySelector('.cp');
        await Promise.all([
          ui.show(dlg, { from: 'fade', ms: 200 }),
          ui.show(say, { from: 'down', ms: 260 }),
          ui.rest(),
        ]);
        await ui.wait(280);
        await ui.ring(dlg.querySelector('.pw'), { pad: 5, hold: 760 });
        await ui.click(cp, { ms: 460 });
        ui.html(cp, ico(TICK, 16) + 'คัดลอกแล้ว');
        await ui.leave(say, { ms: 240 });
        await ui.wait(760);
        ui.html(cp, ico(COPY, 16) + 'คัดลอก');
        await ui.rest();
      },
    },
  ],
};
