// BIC Back Office: สิทธิ์ตามบทบาท และช่องที่นโยบายล็อกไว้
import { html } from '../../js/core/html.js';

const tiny = (ui) => ui.isSmall();
const row = (ui, name) => ui.$$('.mx tbody tr').find((r) => r.querySelector('b').textContent === name);
/* สวิตช์เลื่อนจริง ไม่ใช่เปลี่ยนรูปทันที */
const soft = (ui) => ui.cls('screen-body', 'has-sliding-switches');
const put = (ui, sw, on) => {
  ui.cls(sw, on ? 'on' : '', on ? '' : 'on');
  const old = sw.querySelector('svg');
  if (on && !old) sw.append(ui.$$('.mx .sw.on:not(.lk) svg')[0].cloneNode(true));
  if (!on && old) old.remove();
};
const tally = (ui, r) => {
  const s = r.querySelector('.rn small'),
    n = r.querySelectorAll('.sw.on').length;
  ui.text(s, s.textContent.replace(/\d\/6/, n + '/6'));
};
const press = async (ui, r, sw, o) => {
  await ui.to(sw, o);
  await ui.tap();
  const on = !sw.classList.contains('on');
  put(ui, sw, on);
  tally(ui, r);
  if (on) await ui.run([sw.querySelector('svg')], { opacity: [0, 0, 1] }, { ms: 220 });
  else await ui.wait(220);
};

export default {
  points: [
    {
      /* 1 ปิดสิทธิ์ดูข้อมูลคนไข้ของการตลาด เปิดดูค่าใช้จ่ายให้ต้อนรับ แล้วบันทึก */
      set(ui) {
        soft(ui);
        const mk = row(ui, 'การตลาด'),
          rc = row(ui, 'เจ้าหน้าที่ต้อนรับ');
        put(ui, mk.querySelectorAll('.sw')[0], true);
        tally(ui, mk);
        put(ui, rc.querySelectorAll('.sw')[3], false);
        tally(ui, rc);
        ui.hide('.mx .dot');
        ui.css(ui.$$('.mx .ch3 .bt').slice(1), { opacity: '.5' });
      },
      async run(ui) {
        const small = tiny(ui),
          mk = row(ui, 'การตลาด'),
          rc = row(ui, 'เจ้าหน้าที่ต้อนรับ'),
          dirty = ui.$('.mx .dot'),
          [, reset, save] = ui.$$('.mx .ch3 .bt');
        await ui.wait(150);
        if (small) ui.camera.look([21.3, 45.5, 27.4, 29]);
        await press(ui, mk, mk.querySelectorAll('.sw')[0], { ms: 700 });
        ui.css([reset, save], { opacity: '' });
        await Promise.all([
          ui.show(dirty, { from: 'fade', ms: 220 }),
          ui.ring(mk.querySelector('.rn > div'), { pad: 4, hold: small ? 800 : 620 }),
        ]);
        if (!small) {
          await press(ui, rc, rc.querySelectorAll('.sw')[3], { ms: 620 });
          await ui.wait(320);
        }
        /* ยังไม่มีผลจนกว่าจะกดบันทึก */
        ui.camera.look(small ? [71, 8, 27.4, 29] : [21, 16.4, 77.5, 58.6]);
        await ui.click(save, { ms: 760, after: 60 });
        ui.css([reset, save], { opacity: '.5' });
        await ui.wait(300);
        ui.html(dirty, 'บันทึกแล้ว 10:40 · เข้า audit log');
        ui.cls(dirty, 'ok', 'wa');
        ui.text('.tbs em', 'ปรับล่าสุด 26 ธ.ค. 2569 · 10:40 โดย ผู้ดูแลระบบ (IT)');
        const say = ui.add(
          'screen-body',
          html`
            <div style="position: absolute; left: 0; right: 0; bottom: 24px; z-index: 9; display: flex;
                    justify-content: center">
              <span style="display: flex; align-items: center; gap: 12px; height: 48px; border-radius: 16px;
                      padding: 0 16px; background: var(--ink); color: #fff; font-size: 14.5px;
                      box-shadow: 0 20px 25px -5px rgba(0,0,0,.1),0 8px 10px -6px rgba(0,0,0,.1)">
                <svg width="18" height="18" viewBox="0 0 24 24" stroke-width="1.7">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                บันทึกสิทธิ์ตามบทบาทแล้ว · บันทึกใน audit log
              </span>
            </div>
          `,
        );
        await Promise.all([
          ui.run([dirty], { opacity: [0, 1] }, { ms: 260 }),
          ui.show(say, { ms: 260 }),
          ui.rest(),
          small && ui.look([48.5, 8, 27.4, 29]),
        ]);
        await Promise.all([
          ui.ring(dirty, { pad: 4, hold: 900 }),
          (async () => {
            await ui.wait(700);
            await ui.leave(say, { ms: 240 });
          })(),
        ]);
        if (small) await ui.look([21.3, 45.5, 27.4, 29]);
      },
    },
    {
      /* 2 แอดมินปิดเปิดช่องอื่นของตัวเองได้ แต่สองช่องนี้กดไม่ได้ */
      set(ui) {
        soft(ui);
      },
      async run(ui) {
        const small = tiny(ui),
          me = row(ui, 'ผู้ดูแลระบบ'),
          [view, lab, cure] = me.querySelectorAll('.sw'),
          a = ui.box(lab.parentElement),
          b = ui.box(cure.parentElement);
        /* ช่องที่ล็อก เคอร์เซอร์เปลี่ยนเป็นเครื่องหมายห้ามเหมือนของจริง */
        const banned = async (ms) => {
          if (ui.isInstant) return;
          const c = ui.pointer.element,
            arrow = c.querySelector('svg'),
            no = document.createElement('span');
          no.style.cssText =
            'position:absolute;left:-12px;top:-12px;width:24px;height:24px;border-radius:50%;box-sizing:border-box;border:4px solid #1f1f1f;background:linear-gradient(45deg,transparent 41%,#1f1f1f 41% 59%,transparent 59%);box-shadow:0 0 0 1.6px #fff';
          arrow.style.visibility = 'hidden';
          c.append(no);
          try {
            await ui.wait(ms);
          } finally {
            no.remove();
            arrow.style.visibility = '';
          }
        };
        if (small) ui.camera.look([37, 60, 22, 14.2]);
        await press(ui, me, view, { ms: 560 });
        await ui.wait(300);
        await press(ui, me, view, { ms: 60, stay: 0 });
        await ui.wait(180);
        await ui.to(lab, { ms: 480, stay: 0 });
        await banned(620);
        if (small) ui.camera.look([48.9, 60, 22, 14.2]);
        await ui.to(cure, { ms: 440, stay: 0 });
        await banned(620);
        /* ทั้งสองช่องบอกเหตุผลไว้ใต้สวิตช์ */
        const why = ui.add(
          'screen-body',
          html`
            <div style="position: absolute; left: ${a.x + 1.6}%; top: ${a.y + 0.9}%;
                    width: ${b.x + b.w - a.x - 3}%; height: ${a.h - 1.6}%"></div>
          `,
        );
        await ui.rest();
        await ui.ring(why, { pad: 0, hold: 1000 });
      },
    },
  ],
};
