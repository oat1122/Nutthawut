// ERP โรงงานเสื้อ: สร้างใบแจ้งหนี้ คิด VAT และภาษีหัก ณ ที่จ่าย
import { html } from '../../js/core/html.js';

const B = (n) => '฿' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const narrow = (ui) => ui.isSmall(),
  ALL = [3.2, 18, 93.6, 70.2];
const row = (ui, i) => ui.$$('.sum .r')[i],
  num = (ui, i) => row(ui, i).querySelector('.num'),
  top = (ui) => ui.$('.top .chip.g .num');
/* สวิตช์แบบ MUI: ปุ่มกลมเลื่อน รางเปลี่ยนสี */
const flick = (ui, sw, on, rail, knob, ms = 180) => {
  ui.css(sw, { background: on ? rail : 'rgba(0,0,0,.38)' });
  ui.css(sw.firstElementChild, { background: on ? knob : '#fff' });
  return ms
    ? ui.tween(sw.firstElementChild, { transform: on ? 'translateX(0px)' : 'translateX(-20px)' }, { ms })
    : ui.css(sw.firstElementChild, { transform: 'translateX(-20px)' });
};

export default {
  points: [
    {
      /* 1 เปิด VAT แล้วระบบคิดจากฐานภาษีให้ ตัวเลขทุกบรรทัดตรงกับสรุปยอดเงินด้านล่าง */
      set(ui) {
        const c = ui.$('.card.vat'),
          chip = c.querySelector('.chip');
        ui.css(c, { background: 'linear-gradient(135deg,#fff,#fafafa)' });
        ui.css(c.querySelector('.ic'), { background: '#e0e0e0', color: '#757575' });
        flick(ui, c.querySelector('.sw'), false, '', '', 0);
        ui.css(chip, { background: 'transparent', borderColor: '#bdbdbd', color: '#212121' });
        ui.css(chip.querySelector('path'), { fill: '#616161' });
        ui.text(chip.querySelector('.num'), 'VAT: ฿0.00');
        c.querySelector('.cap').firstChild.data = 'การตั้งค่าภาษี';
        ui.gone([c.querySelector('.fl'), c.querySelector('.box')]);
        ui.add(
          c,
          html`
            <div class="no"
                style="margin-top: 8px; background: #fafafa; border-radius: 8px; padding: 12px;
                    text-align: center; font-size: 13px; line-height: 18px; color: #757575">
              ไม่คิดภาษีมูลค่าเพิ่ม
              <br>
              (ยกเว้นภาษี หรือสินค้าไม่มี VAT)
            </div>
          `,
        );
        ui.css([...c.querySelectorAll('.box .r'), ...ui.$$('.sum .r').slice(0, 3)], {
          marginLeft: '-5px',
          marginRight: '-5px',
          paddingLeft: '5px',
          paddingRight: '5px',
        });
        ui.text(row(ui, 1).firstElementChild, 'VAT (ยกเว้น)');
        ui.text(num(ui, 1), B(0));
        ui.text(num(ui, 2), B(68400));
        ui.text(num(ui, 4), B(66348));
        ui.text(top(ui), B(66348));
      },
      async run(ui) {
        const c = ui.$('.card.vat'),
          chip = c.querySelector('.chip'),
          r = [...c.querySelectorAll('.box .r')],
          v = r.map((e) => e.lastElementChild),
          small = narrow(ui);
        await ui.wait(250);
        await ui.click(c.querySelector('.sw'), { still: true, after: 0 });
        ui.css(c, { background: '' });
        ui.css(c.querySelector('.ic'), { background: '#4CAF50', color: '#fff' });
        ui.css(chip, { background: '', borderColor: '', color: '' });
        ui.css(chip.querySelector('path'), { fill: '#fff' });
        c.querySelector('.cap').firstChild.data = 'ปรับแต่งอัตราภาษี';
        ui.gone('.no');
        ui.text(v[1], B(0));
        ui.text(v[2], B(68400));
        ui.text(row(ui, 1).firstElementChild, 'VAT 7%');
        await Promise.all([
          flick(ui, c.querySelector('.sw'), true, '#a5d6a7', '#4CAF50'),
          ui.show([c.querySelector('.fl'), c.querySelector('.box')], { from: 'down', ms: 280 }),
        ]);
        await ui.rest();
        const both = (els, to, from) => els.map((e) => ui.count(e, to, { from, ms: 520, fmt: B }));
        await Promise.all([
          ...both([v[1], num(ui, 1)], 4788, 0),
          ui.count(chip.querySelector('.num'), 4788, { ms: 520, fmt: (n) => 'VAT: ' + B(n) }),
        ]);
        await Promise.all([
          ...both([v[2], num(ui, 2)], 73188, 68400),
          ...both([num(ui, 4), top(ui)], 71136, 66348),
        ]);
        /* ไล่ทีละบรรทัด: เลขเดียวกันในการ์ดและในสรุป */
        if (!small) await ui.look(ALL);
        for (const i of [0, 1, 2])
          await Promise.all([
            ui.ring(r[i], { pad: small ? 1 : -1, hold: 540 }),
            small ? null : ui.ring(row(ui, i), { pad: -1, hold: 540 }),
          ]);
        await ui.wait(250);
      },
    },
    {
      /* 2 เปิดหัก ณ ที่จ่าย ใส่ 3 ยอดหักกับยอดรวมทั้งสิ้นเปลี่ยนตาม */
      set(ui) {
        const c = ui.$('.card.wht'),
          ln = c.querySelector('.ln'),
          sp = c.querySelector('.in span');
        ui.css(c, { background: 'linear-gradient(135deg,#fff,#fafafa)' });
        ui.css(c.querySelector('.ic'), { background: '#900F0F15' });
        ui.css(c.querySelector('.ic path'), { fill: '#900F0F' });
        ui.css(c.querySelector('.ch b'), { color: '#900F0F' });
        ui.hide(c.querySelector('.chip'));
        flick(ui, ln.querySelector('.sw'), false, '', '', 0);
        ui.text(ln.children[1], 'ไม่มีการหักภาษี ณ ที่จ่าย');
        ui.css(ln.children[1], { color: '#757575' });
        ui.hide(ln.querySelector('.end'));
        ui.gone([c.querySelector('.fl'), c.querySelector('.hint'), c.querySelector('.box')]);
        ui.text(sp, '0.00');
        ui.css(sp, { color: '#bdbdbd' });
        ui.css(c.querySelector('.box').lastElementChild.lastElementChild, { alignSelf: 'flex-start' });
        ui.gone(row(ui, 3));
        ui.text(num(ui, 4), B(73188));
        ui.text(top(ui), B(73188));
      },
      async run(ui) {
        const c = ui.$('.card.wht'),
          ln = c.querySelector('.ln'),
          box = c.querySelector('.in'),
          sp = box.querySelector('span'),
          em = c.querySelector('.fl em'),
          chip = c.querySelector('.chip'),
          calc = c.querySelector('.box'),
          out = calc.lastElementChild.lastElementChild,
          small = narrow(ui);
        const focus = (on) => {
          ui.css(box, { borderColor: on ? '#FF9800' : '', boxShadow: on ? 'inset 0 0 0 1px #FF9800' : '' });
          ui.css(em, { color: on ? '#FF9800' : '' });
        };
        await ui.wait(250);
        await ui.click(ln.querySelector('.sw'), { still: true, after: 0 });
        ui.css(c, { background: '' });
        ui.css(c.querySelector('.ic'), { background: '#fff3e0' });
        ui.css(c.querySelector('.ic path'), { fill: '#FF9800' });
        ui.css(c.querySelector('.ch b'), { color: '#f57c00' });
        ui.text(ln.children[1], 'มีการหักภาษี ณ ที่จ่าย');
        ui.css(ln.children[1], { color: '#f57c00' });
        ui.css(ln.querySelector('.end'), { visibility: '' });
        await Promise.all([
          flick(ui, ln.querySelector('.sw'), true, '#ffcc80', '#FF9800'),
          ui.show([c.querySelector('.fl'), c.querySelector('.hint')], { from: 'down', ms: 280 }),
        ]);
        await ui.click(box, { x: 0.52, still: true, after: 80 });
        focus(true);
        ui.css(sp, { color: '' });
        await ui.type(sp, '3', { per: 60 });
        const minus = (n) => '-' + B(n);
        await Promise.all([
          ui.show(calc, { from: 'fade', ms: 240 }),
          ui.show(chip, { from: 'fade', ms: 240 }),
          ui.count(out, 2052, { ms: 640, fmt: minus }),
          ui.count(chip, 2052, { ms: 640, fmt: minus }),
        ]);
        await ui.rest();
        focus(false);
        await ui.wait(250);
        /* จอมือถืออยู่กับการ์ดต่อ เพราะสรุปทั้งแถวเล็กเกินอ่าน */
        if (!small) await ui.look(ALL);
        const w = row(ui, 3),
          t = row(ui, 4);
        const sum = Promise.all([
          ui.flip(
            t,
            () => {
              ui.css(w, { display: '' });
            },
            { ms: 380 },
          ),
          ui.show(w, { from: 'fade', ms: 320 }),
          ui.count(num(ui, 4), 71136, { from: 73188, ms: 720, fmt: B }),
          ui.count(top(ui), 71136, { from: 73188, ms: 720, fmt: B }),
        ]);
        if (small) sum.catch(() => {});
        else await sum;
        await ui.ring(small ? out : t, { pad: small ? 5 : 2, hold: 950 });
        await ui.wait(150);
      },
    },
  ],
};
