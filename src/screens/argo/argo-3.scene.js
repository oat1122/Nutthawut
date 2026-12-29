// Argo: ห้องตรวจรับงาน
import { html } from '../../js/core/html.js';

const narrow = (ui) => ui.isSmall(),
  esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
/* the same change as text: old line number, new line number, sign, code */
const DIFF = [
  [22, 22, ' ', '</style>'],
  [23, 23, ' ', '<main class="cart">'],
  [24, 24, ' ', '  <h1>ร้านริมน้ำ <small>ตะกร้าของคุณ</small></h1>'],
  ['', 25, '+', '  <div class="free">'],
  ['', 26, '+', '    <b>ขาดอีก 80 บาท ได้ส่งฟรี</b> 1,420 / 1,500'],
  ['', 27, '+', '    <i style="width: 94.7%"></i>'],
  ['', 28, '+', '  </div>'],
  [25, 29, ' ', '  <p>แก้วเซรามิกลายคลื่น 2 ใบ <b>640</b></p>'],
  [26, 30, ' ', '  <p>ผ้ารองจานทอมือ 4 ผืน <b>880</b></p>'],
  [27, 31, ' ', '  <p>คูปองลูกค้าเก่า <b>-100</b></p>'],
  [28, 32, ' ', '  <p>ค่าส่ง <b>60</b></p>'],
  [29, '', '−', '  <small>ขาดอีก 80 บาท ส่งฟรี</small>'],
  [30, 33, ' ', '  <button>สั่งซื้อ 1,480 บาท</button>'],
  [31, 34, ' ', '</main>'],
];
const cols = 'display:grid;grid-template-columns:38px 38px 22px 1fr;',
  num = (n) => `<span style="text-align:right;padding-right:7px;color:var(--faint)">${n}</span>`;
const LINES = html`
  <div class="lines"
      style="position: absolute; inset: 0; border-radius: 9px; overflow: hidden; background: #121314;
          box-shadow: 0 0 0 1px var(--line-2); font-size: 13px">
    <div style="display: flex; justify-content: space-between; padding: 0 13px; height: 31px;
            align-items: center; color: var(--text-2); background: var(--panel)">
      <span>เพิ่ม 4 บรรทัด · เอาออก 1 บรรทัด</span>
      <span class="mut" style="display: flex; align-items: center; gap: 7px">
        <span class="tk" style="width: 14px; height: 14px; border-radius: 4px"></span>
        แสดงบรรทัดที่เหมือนกันด้วย
      </span>
    </div>
    <div style="${cols}height:23px; align-items: center; color: var(--muted); background: #232426">
      ${num(1)}
      ${num(2)}
      <span></span>
      <span>ข้อความที่ส่งมอบ</span>
    </div>
    <div style="padding: 0 13px; height: 22px; line-height: 22px; color: var(--muted); background: #1d1e20">
      ซ่อน 21 บรรทัดที่เหมือนกัน
    </div>
    ${DIFF.map(
      ([a, b, s, t]) => html`
        <div style="${cols}font:400 13px/18px 'JetBrains Mono',Anuphan; white-space: pre;
                font-variant-ligatures: none;
                ${s === '+' ? 'background:rgb(62 207 142/.13)' : s === '−' ? 'background:rgb(245 184 61/.13)' : ''}">
          ${num(a)}
          ${num(b)}
          <span style="text-align: center; color: var(--text-2)">${s}</span>
          <span>${esc(t)}</span>
        </div>
      `,
    ).join('')}
  </div>
`;

export default {
  points: [
    {
      /* 1 จากบรรทัดโค้ดที่เปลี่ยน กดดูหน้าเว็บจริงสองรุ่นข้างกัน */
      set(ui) {
        const pair = ui.$('.pair'),
          [page, code] = ui.$$('.mods span');
        ui.css(pair, { position: 'relative' });
        ui.hide('.pane');
        ui.add(pair, LINES);
        ui.cls(page, '', 'on');
        ui.cls(code, 'on');
        ui.camera.look(narrow(ui) ? [29.4, 28, 33.6, 43] : [29.4, 19.2, 67, 52.6]);
      },
      async run(ui) {
        const [page, code] = ui.$$('.mods span'),
          panes = ui.$$('.pane');
        await ui.wait(narrow(ui) ? 650 : 300);
        if (narrow(ui)) await ui.look([62.6, 19.2, 33.6, 43]);
        await ui.click(page, { still: true, after: 0 });
        ui.cls(code, '', 'on');
        ui.cls(page, 'on');
        ui.del('.lines');
        await Promise.all([
          ui.show(panes, { from: 'fade', ms: 260 }),
          narrow(ui) ? ui.wait(900).then(() => ui.look([62.6, 29, 33.6, 43])) : null,
        ]);
        await ui.wait(350);
        await ui.rest();
        /* the same sentence: a small grey line in version 1, a bar at the top in version 2 */
        if (!narrow(ui)) {
          ui.css('.tiny', { width: 'fit-content', marginLeft: 'auto' });
          await ui.ring('.tiny', { pad: 4, hold: 1000 });
          await ui.wait(120);
        }
        await ui.ring('.bar', { pad: 5, hold: 1300 });
      },
    },
    {
      /* 2 รุ่นก่อนถูกส่งกลับให้แก้ รุ่นนี้คนอ่านแล้วกดอนุมัติเอง */
      set(ui) {
        ui.html('.fb', `<div class="said" style="width:fit-content">${ui.$('.fb').innerHTML}</div>`);
        ui.text('.ta', '');
        ui.css('.ac .btn', { opacity: '.5' });
      },
      async run(ui) {
        const row = ui.$('.qr.on'),
          [ok, back] = ui.$('.ac').children,
          say = ui.first('.ta')[0];
        await ui.wait(200);
        if (!narrow(ui)) {
          await ui.ring('.said', { pad: 3, hold: 850 });
          await ui.wait(100);
        }
        /* sending back needs a comment: the button wakes up with the first letters */
        await Promise.all([
          ui.type('.ta', say, { per: 36 }),
          ui.wait(140).then(() => ui.tween(back, { opacity: '1' }, { ms: 160 })),
        ]);
        await ui.click(ok);
        ui.html(
          '.cm',
          html`
            <p style="font-size: 14.5px; line-height: 22px; color: var(--text-2)">${say}</p>
            <strong style="display: block; width: fit-content; font-size: 14.5px; font-weight: 600;
                    line-height: 22px; margin-top: 8px">
              รับชิ้นงานรุ่น 2 แล้ว
            </strong>
          `,
        );
        const st = row.querySelector('.stt');
        ui.cls(st, 'd', 'q');
        ui.html(st, '<i></i>รับงานแล้ว');
        ui.text(row.querySelector('.bt span'), 'เสร็จ 8 จาก 8 ขั้นตอน');
        await Promise.all([
          ui.show([...ui.$('.cm').children], { from: 'fade', ms: 260, gap: 90 }),
          ui.rest(),
        ]);
        await ui.wait(250);
        if (narrow(ui)) {
          await ui.ring('.cm strong', { hold: 1000 });
          return;
        }
        await ui.look([1.7, 30.6, 61.4, 66.4]);
        await ui.ring(st, { hold: 1000 });
      },
    },
  ],
};
