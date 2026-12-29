// AetherLens: คำแปลไทยทับข้อความในเกม (1 DIP = 1.25px เหมือนใน html)
import { html } from '../../js/core/html.js';

const HINT = html`
  <div style="position: absolute; left: 50%; top: 35px; transform: translateX(-50%); z-index: 21;
          display: flex; align-items: center; padding: 11px 20px; border-radius: 99px;
          background: rgba(12,12,15,.86); border: 1.25px solid rgba(255,255,255,.1);
          font: 400 17.5px/1.4 var(--thai); color: var(--text); white-space: nowrap">
    ลากคลุมข้อความที่จะแปล
    <i style="width: 1.25px; height: 16px; margin: 0 12.5px; background: rgba(255,255,255,.16)"></i>
    <span style="color: var(--muted)">ปล่อยเมาส์เพื่อแปลทันที</span>
  </div>
`;
const calm = (ui) => {
  ui.hide(['.cur', '#tip']);
  ui.css('#tray', { background: 'none' });
};
export default {
  points: [
    {
      /* 1 ลากกรอบคลุมคำพูด ปล่อยเมาส์ แล้วคำแปลไหลขึ้นตรงนั้น */
      set(ui) {
        calm(ui);
        ui.hide(['#bar', '#panel']);
      },
      async run(ui) {
        const b = ui.$('screen-body'),
          pn = ui.$('#panel'),
          p = pn.querySelector('p'),
          full = p.textContent,
          mix = 'cubic-bezier(.45,.05,.2,1)';
        const sel = ui.add(
            b,
            html`
              <div style="position: absolute; left: 112px; top: 512px; width: 0; height: 0; z-index: 20;
                      background: rgba(227,168,87,.06); box-shadow: 0 0 0 2000px rgba(6,7,16,.5)"></div>
            `,
          ),
          hint = ui.add(b, HINT);
        await Promise.all([
          ui.run([sel, hint], { opacity: [0, 1] }, { ms: 180 }),
          ui.look([5, 54.4, 90, 33]),
        ]);
        await ui.to(pn, { x: 0, y: 0, stay: 100 });
        await ui.tap();
        ui.gone(hint);
        ui.css(sel, { border: '1.25px solid var(--accent)' });
        const size = ui.add(
          b,
          html`
            <div style="position: absolute; left: 112px; top: 479px; z-index: 21; padding: 4px 9px;
                    border-radius: 5px; background: var(--accent); color: #1a1408;
                    font: 400 14px/1.3 var(--mono); white-space: nowrap"></div>
          `,
        );
        let on = !ui.isInstant;
        const measure = async () => {
          while (on) {
            size.textContent = `${sel.offsetWidth} × ${sel.offsetHeight}`;
            await ui.wait(33);
          }
        };
        await Promise.all([
          ui.to(pn, { x: 1, y: 1, ms: 950, stay: 0 }),
          ui.tween(sel, { width: '1060px', height: '170px' }, { ms: 950, ease: mix }).then(() => {
            on = false;
          }),
          measure(),
        ]);
        size.textContent = '1060 × 170';
        await ui.wait(180);
        ui.gone([sel, size]);
        /* จับภาพ แล้วอ่านตัวอักษร */
        ui.gone(p);
        const wk = ui.add(
          pn,
          html`
            <div style="position: absolute; left: 32px; right: 32px; top: 50%; transform: translateY(-50%)">
              <div class="wl"
                  style="font: 400 16.5px/1.4 var(--thai); color: rgba(255,255,255,.5); margin-bottom: 15px">
                จับภาพพื้นที่…
              </div>
              <div style="width: 42%; height: 4px; border-radius: 3px; background: rgba(255,255,255,.09);
                      overflow: hidden">
                <div class="sw"
                    style="height: 4px;
                        background: linear-gradient(90deg,transparent,var(--accent),transparent)"></div>
              </div>
            </div>
          `,
        );
        await Promise.all([ui.show(pn, { from: 'fade', ms: 120 }), ui.rest()]);
        const sweep = () =>
          ui.run(
            [wk.querySelector('.sw')],
            { transform: ['translateX(-100%)', 'translateX(100%)'] },
            { ms: 520, ease: 'ease-in-out' },
          );
        await sweep();
        ui.text(wk.querySelector('.wl'), 'อ่านตัวอักษร…');
        await sweep();
        ui.del(wk);
        /* คำแปลไหลเข้ามาทีละคำ */
        p.style.display = '';
        ui.html(
          p,
          html`
            <span></span>
            <i style="display: inline-block; width: .5em; height: 1em; margin-left: .1em;
                    vertical-align: -.12em; background: var(--accent)"></i>
          `,
        );
        const t = p.firstChild;
        for (const w of 'คืน|ที่|หมอก|ลงจัด| อย่า|เพิ่ง|ออก|เรือ|จน|กว่า|ไฟ|จะ|กะพริบ|ครบ|สาม|ครั้ง|นะ| คน|ที่|ขานรับ|เสียง|เรียก|จาก|กลาง|ทะเล| ยัง|ไม่|เคย|มี|ใคร|ได้|กลับ|มา|เลย'.split(
          '|',
        )) {
          t.textContent += w;
          await ui.wait(46);
        }
        p.textContent = full;
        await ui.show('#bar', { from: 'fade', ms: 220 });
        await ui.wait(400);
      },
    },
    {
      /* 2 ขยายตัวอักษร แล้วทำพื้นหลังให้ทึบขึ้น */
      set(ui) {
        calm(ui);
        ui.css('#panel p', { fontSize: '25px', lineHeight: '38.75px', maxWidth: '675px' });
        ui.text('.fs', '20');
        ui.css('#panel', { '--op': '.45' });
        ui.cls(ui.$$('.dots u').slice(1), '', 'on');
      },
      async run(ui) {
        const dots = ui.$$('.dots u'),
          size = (n) => {
            ui.text('.fs', String(n));
            return ui.tween(
              '#panel p',
              {
                fontSize: n * 1.25 + 'px',
                lineHeight: n * 1.25 * 1.55 + 'px',
                maxWidth: n * 1.25 * 27 + 'px',
              },
              { ms: 200 },
            );
          };
        const solid = (i, v) => {
          ui.css('#panel', { '--op': v });
          dots.forEach((d, k) => ui.cls(d, k <= i ? 'on' : '', k <= i ? '' : 'on'));
        };
        ui.css('#panel', { transition: 'background-color .2s' });
        await ui.look([5.6, 54.4, 88, 32.4]);
        await ui.click('.ib.big', { after: 0 });
        await size(24);
        await ui.wait(220);
        await ui.tap();
        await size(28);
        await ui.wait(350);
        await ui.click(dots[2], { after: 0, still: true });
        solid(2, '.82');
        await ui.wait(480);
        await ui.click(dots[3], { after: 0, still: true });
        solid(3, '.97');
        await ui.wait(700);
      },
    },
    {
      /* 3 กดโฟกัส แถบเครื่องมือหายไป เหลือแค่คำแปล แล้วกดเลือกคำตอบในเกมต่อ */
      set(ui) {
        calm(ui);
      },
      async run(ui) {
        const c = ui.$$('.choices > div');
        await ui.click('#focus', { after: 60 });
        ui.css('#panel', { borderColor: 'rgba(255,255,255,.04)' });
        const key = ui.add(
          '#panel',
          html`
            <div style="position: absolute; right: 15px; bottom: 12px; font: 400 13px/1 var(--mono);
                    color: rgba(255,255,255,.3)">
              CTRL SHIFT F
            </div>
          `,
        );
        await Promise.all([ui.leave('#bar', { ms: 180 }), ui.show(key, { from: 'fade', ms: 220 })]);
        await ui.look([5.6, 33.6, 91.4, 53.4]);
        await ui.to(c[1], { x: 0.72, stay: 0 });
        ui.cls(c[0], '', 'on');
        ui.cls(c[1], 'on');
        await ui.wait(320);
        await ui.to(c[2], { x: 0.72, stay: 0 });
        ui.cls(c[1], '', 'on');
        ui.cls(c[2], 'on');
        await ui.wait(260);
        await ui.tap();
        await ui.wait(700);
      },
    },
    {
      /* 4 ชี้ที่ไอคอนมุมจอจะเห็นปุ่มลัด กดแล้วจอพร้อมให้ลากกรอบ ยกเลิกแล้วแอปกลับไปรอ */
      set(ui) {
        calm(ui);
        ui.hide(['#bar', '#panel']);
        ui.html(
          '#tip',
          '<span style="white-space:pre">AetherLens — </span><span class="hk">Ctrl+Shift+Space</span>',
        );
      },
      async run(ui) {
        await ui.to('#tray', { x: 0.55, y: 0.6, stay: 80 });
        ui.css('#tray', { background: 'rgba(255,255,255,.1)' });
        await ui.wait(180);
        await ui.show('#tip', { from: 'fade', ms: 160 });
        await ui.wait(250);
        await ui.ring('.hk', { hold: 850 });
        const b = ui.$('screen-body'),
          dim = ui.add(
            b,
            '<div style="position:absolute;inset:0;z-index:20;background:rgba(6,7,16,.5)"></div>',
          ),
          hint = ui.add(b, HINT);
        await Promise.all([
          ui.run([dim, hint], { opacity: [0, 1] }, { ms: 180 }),
          ui.look([30.5, 2.2, 39, 9.6]),
        ]);
        await ui.wait(1250);
        await Promise.all([ui.leave([dim, hint], { ms: 180 }), ui.look([67.9, 87, 19.37, 12.44])]);
        await ui.wait(250);
      },
    },
  ],
};
