// thana: สไลด์เสนอราคา
import { html } from '../../js/core/html.js';

/* กล้องบนมือถือ: ล้างกรอบเดิมก่อน จะได้ซูมออกกว้างกว่ากรอบของจุดนั้นได้ */
const see = (ui, rc) => {
  ui.camera.look(null);
  ui.camera.look(rc);
};
const small = (ui) => ui.isSmall();
const ic = (n, s = 14) => `<svg class="i" style="width:${s}px;height:${s}px"><use href="#${n}"/></svg>`;
const seg = new Intl.Segmenter('th', { granularity: 'grapheme' });
/* กรอบของชิ้นที่เลือกอยู่: เส้นน้ำเงิน จุดจับแปดจุด และจุดหมุน */
const frame = (pad) => html`
  <i class="sel"
      style="position: absolute; inset: 0 ${-pad}px; box-shadow: 0 0 0 2px var(--hi); pointer-events: none">
    ${[
      [0, 0],
      [50, 0],
      [100, 0],
      [0, 50],
      [100, 50],
      [0, 100],
      [50, 100],
      [100, 100],
    ]
      .map(
        ([x, y]) =>
          html`
            <i style="position: absolute; left: ${x}%; top: ${y}%; width: 10px; height: 10px; margin: -5px;
                    background: #fff; box-shadow: 0 0 0 1.5px var(--hi)"></i>
          `,
      )
      .join('')}
  </i>
`;
const saving = (ui, on) => {
  const s = ui.$('.sv');
  s.lastChild.data = on ? 'กำลังบันทึก…' : 'บันทึกแล้ว';
  ui.css(s.querySelector('svg'), { visibility: on ? 'hidden' : '' });
};
const OLD = 'ราคาเสื้อโปโล',
  NEW = 'ยิ่งสั่งเยอะ ยิ่งคุ้ม';

export default {
  points: [
    {
      /* 1 หน้า 2 ลากรูปเข้าที่ แล้วไปแก้หัวข้อหน้า 4 พิมพ์ในแผง สไลด์เปลี่ยนตาม */
      set(ui) {
        const tp = ui.$$('.tp'),
          cv = ui.$('.cv'),
          two = tp[1].querySelector('.s').cloneNode(true);
        ui.gone('.cv > .s');
        two.classList.add('two');
        cv.append(two);
        [two, tp[1].querySelector('.s')].forEach((s) => {
          ui.css(s.querySelector('.polo').parentElement, { left: '322px', top: '94px' });
        });
        ui.cls(tp[3], '', 'cur');
        ui.cls(tp[1], 'cur');
        ui.$('.zb').lastChild.data = 'หน้า 2 / 5';
        [cv.querySelector('.s:not(.two) h2'), tp[3].querySelector('h2')].forEach((h) => {
          h.textContent = OLD;
        });
      },
      async run(ui) {
        const ph = small(ui),
          tp = ui.$$('.tp'),
          cv = ui.$('.cv'),
          two = ui.$('.two'),
          four = ui.$('.cv > .s:not(.two)'),
          h = four.querySelector('h2'),
          h4 = tp[3].querySelector('h2'),
          shirt = two.querySelector('.polo').parentElement,
          mini = tp[1].querySelector('.polo').parentElement;
        see(ui, ph ? [17.2, 31.4, 57.2, 53] : [0.8, 19.5, 73.6, 66]);
        await ui.to(shirt, { y: 0.62, ms: 520, stay: 60 });
        await ui.tap();
        ui.add(shirt, frame(0));
        /* จับรูปลากเข้ากลางหน้า เส้นช่วยจัดขึ้นเมื่อตรงกลางพอดี */
        const line = ui.add(
          two,
          html`
            <i style="position: absolute; left: 356px; top: 0; width: 1px; height: 100%; background: #D92D3F;
                    z-index: 5"></i>
          `,
        );
        ui.hide(line);
        ui.css(shirt, { zIndex: 4 });
        const go = { ms: 760, ease: 'cubic-bezier(.45,.05,.2,1)', keep: true };
        await Promise.all([
          ui.to(shirt, { x: 0.5 - 86 / 240, y: 0.62 + 24 / 250, ms: 760, stay: 0 }),
          ui.run([shirt], { transform: ['none', 'translate(-86px,24px)'] }, go),
          ui.wait(560).then(() => ui.css(line, { visibility: '' })),
        ]);
        ui.css(shirt, { left: '236px', top: '118px', transform: '' });
        saving(ui, true);
        await Promise.all([ui.tween(mini, { left: '236px', top: '118px' }, { ms: 260 }), ui.wait(280)]);
        ui.del(line);
        shirt.querySelector('.sel').remove();
        saving(ui, false);
        /* ไปหน้า 4 */
        if (ph) see(ui, [0.6, 38, 50, 46]);
        await ui.click(tp[3].querySelector('.th'), { still: true, stay: 60, after: 0 });
        ui.cls(tp[1], '', 'cur');
        ui.cls(tp[3], 'cur');
        ui.$('.zb').lastChild.data = 'หน้า 4 / 5';
        ui.del(two);
        ui.css(four, { display: '' });
        await ui.show(four, { from: 'fade', ms: 220 });
        /* กดสองทีที่หัวข้อ แผงเปลี่ยนเป็น เนื้อหา พร้อมพิมพ์ */
        await ui.to(h, { ms: 520, stay: 40 });
        await ui.tap();
        h.innerHTML = `<span>${OLD}</span>${frame(6)}`;
        await ui.tap();
        const rt = ui.$$('.rt'),
          dr = ui.$('.dr'),
          old = [...dr.children];
        ui.cls(rt[7], '', 'on');
        ui.cls(rt[6], 'on');
        ui.gone(old);
        const field = (label, text, on) => html`
          <div style="display: grid; gap: 7px; margin: 0 -8px; padding: 8px; border-radius: 12px;
                  ${on ? 'background:#E9EDFD' : ''}">
            <b style="display: flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 500">
              ${ic('type')}
              ${label}
            </b>
            <div class="${on ? 'ed' : ''}"
                style="height: 58px; padding: 7px 11px; border-radius: 9px; background: #fff; font-size: 15px;
                    line-height: 22px; box-shadow: ${on ? '0 0 0 2px var(--hi)' : 'inset 0 0 0 1px var(--bs)'}">
              ${text}
            </div>
            <div style="display: flex; align-items: center; justify-content: space-between; font-size: 13px;
                    height: 24px">
              <span style="display: flex; align-items: center; gap: 5px; color: var(--ok)">
                ${ic('check')}พอดีกล่อง
              </span>
              <span style="display: flex; align-items: center; gap: 5px; color: var(--pri); font-weight: 600">
                ${ic('spark')}AI
              </span>
            </div>
          </div>
        `;
        const pane = ui.add(
          dr,
          html`
            <div style="display: flex; flex-direction: column; gap: 13px; flex: 1">
              <div>
                <h2>เนื้อหาหน้า 4</h2>
                <p style="font-size: 13px; line-height: 20px; color: var(--mut)">
                  ราคา · พิมพ์ตรงนี้ หน้าเปลี่ยนตามทันที
                </p>
              </div>
              <div style="display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 500;
                      color: var(--mut)">
                ข้อความ
                <i style="flex: 1; height: 1px; background: var(--hair)"></i>
              </div>
              ${field('หัวข้อรอง', 'ราคาตามจำนวน')}
              ${field('หัวข้อ', `<span style="background: #C5D0FB">${OLD}</span>`, 1)}
              ${field('เนื้อหา', 'รวมปักโลโก้ 1 จุด ผลิต 14 วันหลังยืนยันแบบ')}
              <div style="display: flex; align-items: center; justify-content: space-between;
                      margin-top: auto; font-size: 13px; color: var(--mut)">
                <span style="display: flex; align-items: center; gap: 5px">${ic('check')}แก้แล้วบันทึกให้เอง</span>
                <span style="color: var(--pri); font-weight: 500">ประวัติเวอร์ชัน</span>
              </div>
            </div>
          `,
        );
        see(ui, ph ? [17.2, 24, 82.5, 58] : [17.2, 21, 82.5, 63]);
        await Promise.all([ui.show(pane, { from: 'right', ms: 300 }), ui.rest(), ui.wait(820)]);
        const ed = pane.querySelector('.ed'),
          t = h.querySelector('span');
        let s = '';
        ed.innerHTML = html`
          <span></span>
          <i style="display: inline-block; width: 1.5px; height: 17px; margin-left: 1px;
                  vertical-align: -3px; background: currentColor"></i>
        `;
        saving(ui, true);
        for (const g of seg.segment(NEW)) {
          s += g.segment;
          ed.firstChild.textContent = t.textContent = h4.textContent = s;
          await ui.wait(52);
        }
        await ui.wait(450);
        ed.textContent = NEW;
        h.textContent = NEW;
        saving(ui, false);
        see(ui, ph ? [17.2, 39.5, 32.6, 41] : [16.5, 31.4, 57.6, 53]);
        await ui.wait(980);
      },
    },
    {
      /* 2 ราคาใน ERP เปลี่ยน กดปุ่มเดียว ตารางกับสไลด์เปลี่ยนตามกัน */
      set(ui) {
        const old = [269, 249, 229];
        [ui.$$('.cv .s small'), ui.$$('.cur .s small')].forEach((l) =>
          l.forEach((x, i) => {
            x.previousSibling.remove();
            ui.add(x.parentElement, `<span class="n">฿${old[i]}</span>`, x);
          }),
        );
        ui.$$('#price td + td').forEach((x, i) => {
          x.textContent = '฿' + old[i];
        });
        ui.css('.dr', { overflow: 'hidden' });
        ui.add(
          '.dr',
          html`
            <div class="stale"
                style="display: flex; flex-direction: column; align-items: flex-start; gap: 9px;
                    padding: 11px 14px 12px; border-radius: 12px; background: #FCF0D3; line-height: 20px">
              <span>ข้อมูลใน ERP เปลี่ยนแล้ว<br>ตัวเลขในสไลด์อาจไม่ตรง</span>
              <span class="up"
                  style="display: flex; align-items: center; gap: 7px; height: 34px; padding: 0 13px;
                      border-radius: 9px; background: #fff; box-shadow: inset 0 0 0 1px var(--bs);
                      font-weight: 500">
                <svg class="i" viewBox="0 0 24 24" style="width: 16px; height: 16px">
                  <path d="M3 12a9 9 0 0 1 9-9 9.750 9.750 0 0 1 6.740 2.740L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.750 9.750 0 0 1-6.740-2.740L3 16M8 16H3v5" />
                </svg>
                <span>อัปเดตจาก ERP</span>
              </span>
            </div>
          `,
          '.pd + section',
        );
      },
      async run(ui) {
        const ph = small(ui),
          st = ui.$('.stale'),
          up = ui.$('.up'),
          now = [259, 239, 219],
          old = [269, 249, 229],
          baht = (n) => '฿' + Math.round(n),
          sec = ui.$$('.pd ~ section, .dr > .ok');
        const all = [ui.$$('.cv .s .n'), ui.$$('.cur .s .n'), ui.$$('#price td + td')];
        see(ui, ph ? [75.2, 12.5, 24.6, 26] : [17.2, 19, 82.4, 69]);
        await ui.wait(ph ? 400 : 250);
        await ui.click(up, { ms: 620, stay: 160, after: 0 });
        up.lastChild.textContent = 'กำลังอัปเดต…';
        ui.css(up, { opacity: '.7' });
        saving(ui, true);
        await Promise.all([
          ui.run(
            [up.querySelector('svg')],
            { transform: ['none', 'rotate(360deg)'] },
            { ms: 850, ease: 'linear' },
          ),
          ui.rest(),
          ph ? ui.wait(500).then(() => see(ui, [17.4, 39.5, 32, 46])) : null,
        ]);
        if (ph) await ui.wait(560);
        /* ตัวเลขทั้งตาราง สไลด์ และหน้าย่อ เปลี่ยนพร้อมกัน */
        const toast = ui.add(
          ui.$('.dr').parentElement,
          html`
            <div style="position: absolute; right: 20px; bottom: 20px; width: 380px; height: 56px;
                    z-index: 60; display: flex; align-items: center; gap: 11px; padding: 0 18px;
                    border-radius: 14px; background: #fff; border: 1px solid var(--hair);
                    box-shadow: 0 16px 40px -12px rgb(24 32 58/.35); font-weight: 500">
              ${ic('check', 18)}อัปเดตข้อมูลสินค้าจาก ERP แล้ว
            </div>
          `,
        );
        await Promise.all([
          ...all.flatMap((l) => l.map((e, i) => ui.count(e, now[i], { from: old[i], ms: 900, fmt: baht }))),
          ui.show(toast, { from: 'up', ms: 320 }),
          ui.leave(st, { ms: 200 }).then(() =>
            ui.flip(
              sec,
              () => {
                ui.del(st);
              },
              { ms: 520 },
            ),
          ),
        ]);
        saving(ui, false);
        await ui.wait(700);
        see(ui, [75.4, 50.4, 24.2, 23.4]);
        await Promise.all([ui.wait(820), ui.leave(toast, { ms: 260 })]);
        ui.del(toast);
        await ui.wait(500);
      },
    },
  ],
};
