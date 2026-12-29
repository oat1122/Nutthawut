// thana: Web Studio
import { html } from '../../js/core/html.js';
export default {
  points: [
    {
      /* 1 สั่ง AI แก้ รอ build เทียบก่อนกับหลัง แล้วกดใช้ */
      set(ui) {
        ui.gone(['.steps', '.fig', '.out', '.acts', '.files']);
        ui.add(
          '.code',
          `<p class="lead" style="color: var(--mut)">สำหรับสิ่งที่แก้จากฟอร์มไม่ได้ เช่น หน้าตาของส่วนต่างๆ หรือเลย์เอาต์</p>`,
          '.note',
        );
        ui.add(
          '.code',
          html`
            <div class="ask" style="display: flex; flex-direction: column; gap: 11px">
              <div>
                <label style="display: block; margin-bottom: 5px; font-weight: 500">อยากให้แก้โค้ดอย่างไร</label>
                <div class="ta"
                    style="height: 84px; border-radius: 14px; border: 1px solid rgb(255 255 255 / .42);
                        background: rgb(6 10 24 / .42); padding: 10px 14px; font-size: 14.5px"></div>
              </div>
              <p style="color: var(--mut)">สูงสุด 80 เครดิต คิดตามที่ใช้จริง</p>
              <div class="acts"><span class="go run" style="opacity: .5">ให้ AI แก้โค้ด</span></div>
            </div>
          `,
          '.steps',
        );
        ui.gone('.files ul');
        ui.css('.files svg', { transform: 'rotate(-90deg)' });
      },
      async run(ui) {
        const done = [ui.$('.steps'), ...ui.$$('.fig'), ui.$('.out'), ui.$('.code > .acts'), ui.$('.files')],
          pics = ui.$$('.pair .shot'),
          ask = ui.$('.ask'),
          ta = ui.$('.ta'),
          btn = ui.$('.run');
        const step = (n) =>
          ui.$$('.steps > div').forEach((d, i) => {
            const s = d.querySelector('span'),
              later = i + 1 > n;
            d.className = i + 1 === n ? 'on' : '';
            s.innerHTML = i + 1 < n ? '<svg class="i"><use href="#check"/></svg>' : i + 1;
            ui.css(s, {
              background: later ? 'rgb(255 255 255 / .12)' : '',
              color: later ? 'var(--mut)' : '',
            });
          });
        await Promise.all([
          ui.look([76.03, 29.4, 23.1, 27.4]),
          ui.type(ta, 'ทำเมนูแนะนำเป็นการ์ดมีรูป', { per: 32 }),
        ]);
        ui.css(btn, { opacity: '' });
        await ui.click(btn, { after: 60 });
        ui.gone(ask);
        step(1);
        const note = ui.add('.code', `<p style="color: var(--mut)">ระหว่างนี้แก้อย่างอื่นในเว็บต่อได้</p>`, done[1]);
        await Promise.all([ui.show(done[0], { from: 'fade', ms: 220 }), ui.rest()]);
        await ui.wait(420);
        step(2);
        await ui.wait(560);
        step(3);
        ui.del(note);
        const late = [pics[1].firstElementChild, pics[3].firstElementChild];
        ui.hide(late);
        ui.css([pics[1], pics[3]], { background: 'rgb(255 255 255 / .07)' });
        ui.css(done, { display: '' });
        await Promise.all([
          ui.look([76.03, 42.4, 23.1, 50.6]),
          ui.run(done.slice(1), { opacity: [0, 1] }, { ms: 260 }),
          (async () => {
            await ui.wait(460);
            await ui.show(late, { from: 'fade', ms: 320, gap: 100 });
          })(),
        ]);
        ui.css([pics[1], pics[3]], { background: '' });
        if (ui.isInstant) return; /* motion off: stay on the comparison */
        await ui.ring(pics[0], { pad: 2, hold: 420 });
        await ui.ring(pics[1], { pad: 2, hold: 640 });
        await ui.click('.code > .acts .go', { after: 80 });
        ui.gone(done);
        ui.text(ta, '');
        ui.css(btn, { opacity: '.5' });
        const ok = ui.add(
          '.code',
          html`
            <p>
              <b style="font-weight: 600">ใช้แล้ว เว็บกำลัง build ใหม่</b> <span style="display: inline-block">
                เมนูแนะนำเป็นการ์ดมีรูป 4 ใบ
              </span>
            </p>
          `,
          ask,
        );
        ui.css(ask, { display: 'flex' });
        await Promise.all([
          ui.rest(),
          ui.look([76.03, 29.4, 23.1, 34.2]),
          ui.run([ok, ask], { opacity: [0, 1] }, { ms: 260 }),
        ]);
        await ui.wait(400);
      },
    },
  ],
};
