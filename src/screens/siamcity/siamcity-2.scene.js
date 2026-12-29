// Siam City Chem: ตารางธาตุส่วนผสม
import { html } from '../../js/core/html.js';

const tiny = (ui) => ui.isSmall();
const go = (ui, r) => {
  if (tiny(ui)) ui.camera.look(null);
  return ui.look(r);
};
/* หน้าจริงเลื่อนลงไปดูได้จนครบ 84 ช่อง จอที่วาดไว้เห็นแค่ห้าแถวแรก: ช่อง 041 ถึง 084 ตามจำนวนในแถบหมวด */
const REST = [
  [
    '#FFC24B',
    'Brilliant Blue',
    'Caramel Color',
    'Carmine',
    'Paprika Oleoresin',
    'Sunset Yellow',
    'Tartrazine',
  ],
  [
    '#B9A3F5',
    'Calcium Chloride',
    'Calcium Lactate',
    'Lecithin',
    'Magnesium Chloride',
    'Maltodextrin',
    'Potassium Chloride',
    'Silicon Dioxide',
    'Sodium Ascorbate',
  ],
  ['#D9A577', 'Pea Protein', 'Soy Protein', 'Sweet Whey', 'Whey Isolate', 'Whey Powder'],
  [
    '#FF9F43',
    'Ethyl Maltol',
    'Ethyl Vanillin',
    'Glycine',
    'Malt Extract',
    'Soy Sauce Powder',
    'Vanilla Powder',
    'Vanillin Powder',
  ],
  [
    '#5ED38B',
    'Collagen',
    'Inositol',
    'Inulin',
    'L-Arginine',
    'L-Glutamine',
    'L-Lysine',
    'Taurine',
    'Vitamin C',
    'Zinc Gluconate',
  ],
  ['#F2F2EA', 'Coconut Milk Powder', 'Non-Dairy Creamer', 'Skim Milk Powder', 'Whole Milk Powder'],
  ['#9DB5AD', 'Baking Powder', 'Cocoa Powder', 'Egg White Powder', 'Egg Yolk Powder', 'Yeast Extract'],
];
const symbol = (n) => {
  const w = n.split(/[ -]/).filter(Boolean);
  return w.length > 1 ? w[0][0] + w[1][0].toLowerCase() : n.slice(0, 2);
};
const roll = async (ui, el, to, ms) => {
  const from = el.scrollTop,
    t0 = performance.now(),
    ease = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2);
  if (!ui.isInstant)
    for (let p = 0; p < 1;) {
      p = Math.min(1, (performance.now() - t0) / ms);
      el.scrollTop = from + (to - from) * ease(p);
      await ui.wait(12);
    }
  el.scrollTop = to;
};
const CHECK = `<svg width="18" height="18" viewBox="0 0 24 24" style="stroke-width: 2.2"><path d="m5 12 5 5 9-10" /></svg>`,
  PLUS = '<svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';
/* ปุ่มเขียวบนแผงขวา: ยังไม่อยู่ในใบ / อยู่แล้ว */
const button = (ui, on) => {
  ui.html(
    '.bt.l',
    html`
      <span style="display: inline-flex; align-items: center; gap: 8px">
        ${on ? CHECK + 'อยู่ในใบขอราคาแล้ว' : PLUS + 'เพิ่มในใบขอราคา'}
      </span>
    `,
  );
  ui.css('.bt.l', on ? { background: 'var(--on1)', color: 'var(--soft)' } : { background: '', color: '' });
  return ui.show('.bt.l > span', { from: 'up', ms: 170 });
};
const badge = (ui, n) => {
  ui.text('.ct i', n);
  return ui.run([ui.$('.ct i')], { opacity: [0, 1], transform: ['scale(.4)', 'none'] }, { ms: 300 });
};

export default {
  points: [
    {
      /* 1 เลื่อนดูครบ 84 ช่องในหน้าเดียว แล้วกดชื่อหมวด: เหลือสว่างเฉพาะสีของหมวดนั้น */
      set(ui) {
        const body = ui.$('.hero').parentNode,
          mn = ui.$('.mn'),
          aside = ui.$('aside'),
          h = aside.offsetHeight;
        let no = 40;
        const sc = ui.add(
          body,
          '<div class="scr" style="height:730px;overflow:hidden;position:relative"></div>',
          '.hero',
        );
        sc.append(ui.$('.hero'), mn.parentNode);
        ui.css(mn, { alignItems: 'start' });
        ui.css(aside, { height: h + 'px', position: 'sticky', top: '20px' });
        REST.forEach(([c, ...names]) =>
          names.forEach((n) =>
            ui.add(
              '.tg',
              html`
                <div class="t" style="border-top-color: ${c}">
                  <span class="m">${String(++no).padStart(3, '0')}</span>
                  <b>${symbol(n)}</b>
                  <span>${n}</span>
                </div>
              `,
            ),
          ),
        );
        ui.add(
          mn.parentNode,
          html`
            <div style="margin: 26px 0 24px; height: 68px; border-radius: 18px; background: var(--lime);
                    color: var(--deep); display: flex; align-items: center; gap: 12px; padding: 0 14px 0 20px;
                    font-size: 15px; font-weight: 500">
              <span class="m"
                  style="height: 36px; min-width: 36px; border-radius: 10px; background: var(--deep);
                      color: var(--lime); display: grid; place-items: center">
                2
              </span>
              รายการในใบขอราคา
              <span style="margin-left: auto; height: 44px; border-radius: 12px; background: var(--deep);
                      color: var(--on); display: flex; align-items: center; gap: 9px; padding: 0 20px;
                      font-weight: 600">
                ไปที่ใบขอราคา${ui.$('.go svg').outerHTML}
              </span>
            </div>
          `,
        );
      },
      async run(ui) {
        const small = tiny(ui),
          sc = ui.$('.scr'),
          tiles = ui.$$('.t'),
          chips = ui.$$('.lg > span');
        await ui.wait(100);
        await roll(ui, sc, sc.scrollHeight - sc.clientHeight, 1600);
        await ui.wait(300);
        /* กลับขึ้นบน กรอบเปิดรับแถบหมวดด้วย */
        await Promise.all([
          roll(ui, sc, 0, 850),
          ui.wait(350).then(() => ui.look(small ? [2.5, 28, 34.7, 40] : [2.5, 28, 94.9, 71.4])),
        ]);
        const c = chips[small ? 1 : 2],
          dot = c.querySelector('i').style.backgroundColor,
          off = tiles.filter((t) => t.style.borderTopColor !== dot);
        await ui.click(c, { x: 0.6, still: true, after: 0 });
        ui.css(c, { background: 'var(--on1)', borderColor: dot });
        await ui.tween(off, { opacity: '.18', transform: 'scale(.96)' }, { ms: 260 });
        await ui.wait(1150);
        await ui.tap();
        ui.css(c, { background: '', borderColor: '' });
        await ui.tween(off, { opacity: '1', transform: 'scale(1)' }, { ms: 300 });
        ui.css(off, { opacity: '', transform: '' });
      },
    },
    {
      /* 2 กดเพิ่มสารที่เปิดอยู่ ตัวเลขบนไอคอนใบขอราคาขึ้นทันที เลือกอีกช่องแล้วเพิ่มต่อได้เลย */
      async run(ui) {
        const small = tiny(ui),
          t = ui.$$('.t'),
          su = t[37];
        await ui.wait(150);
        await ui.click('.bt.l', { after: 0 });
        await button(ui, true);
        await ui.wait(120);
        if (small) {
          await Promise.all([go(ui, [79.8, 0.6, 18.6, 9.4]), ui.wait(480).then(() => badge(ui, '3'))]);
          await ui.ring('.ct', { pad: 9, hold: 1100 });
          await ui.rest();
          return;
        }
        /* ถอยออกให้เห็นทั้งหน้า: ตาราง แผงขวา และไอคอนใบขอราคา */
        await Promise.all([ui.look(null), ui.wait(420).then(() => badge(ui, '3'))]);
        await ui.ring('.ct', { pad: 10, hold: 500 });
        await ui.click(su, { after: 0, y: 0.6 });
        ui.cls(t[2], '', 'on');
        ui.cls(su, 'on');
        const parts = [ui.$('.big'), ui.$('aside h2').parentNode, ui.$('.pa')];
        await ui.run(parts, { opacity: [1, 0], transform: ['none', 'translateY(-8px)'] }, { ms: 130 });
        const [no, gr] = ui.$$('.big div span'),
          ai = ui.$('.pa');
        ui.text(no, '038');
        ui.text(gr, '06');
        ui.text('.big b', 'Su');
        ui.text('.big > span', 'สารให้ความหวาน');
        ui.css('.big', { borderTopColor: '#F5B8D5' });
        ui.text('aside h2', 'Sucralose');
        ui.html('aside h2 + p', '<span class="m">E955</span> · หมวด สารให้ความหวาน · Sweetener');
        ui.html(ai, ai.querySelector('b').outerHTML + '· Dextrose<br>· Erythritol<br>· Fructose');
        await Promise.all([
          ui.run(parts, { opacity: [0, 1], transform: ['translateY(8px)', 'none'] }, { ms: 200 }),
          button(ui, false),
        ]);
        await ui.click('.bt.l', { after: 0 });
        await Promise.all([button(ui, true), badge(ui, '4')]);
        await ui.ring('.ct', { pad: 10, hold: 850 });
      },
    },
  ],
};
