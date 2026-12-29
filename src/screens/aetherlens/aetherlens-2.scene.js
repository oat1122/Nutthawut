// AetherLens: หน้าตั้งค่า คำแปลที่ผ่านมา และ AI ที่ทำงานในเครื่อง (1 DIP = 1.25px เหมือนใน html)
import { html } from '../../js/core/html.js';

const small = () => innerWidth < 760;
const row = (t, s) => `<div class="hi"><p><span>${t}</span></p><code>ja → th · ${s}s</code></div>`;
/* รายการสูงได้ 132 DIP คือเห็นทีละสองคำแปล ที่เหลือเลื่อนดู และเก็บไว้ 6 รายการล่าสุด */
const list = (ui, more) => {
  const all = ui.$$('.hi'),
    box = ui.add(
      '#hist',
      html`
        <div style="position: relative; height: 165px; overflow: hidden; clip-path: inset(0 0 4px 0)">
          <div class="in"></div>
        </div>
      `,
    ),
    inn = box.firstChild;
  all.forEach((e) => inn.append(e));
  inn.insertAdjacentHTML('beforeend', more || '');
  const bar = ui.add(
      box,
      '<i style="position:absolute;right:2px;top:0;width:5px;border-radius:3px;background:#4a4a55"></i>',
    ),
    L = { box, inn, bar };
  L.fit = () => {
    const n = inn.children.length,
      many = n > 2;
    inn.style.paddingRight = many ? '15px' : '';
    bar.style.display = many ? '' : 'none';
    bar.style.height = 330 / n - 4 + 'px';
  };
  /* k คือจำนวนรายการที่เลื่อนผ่านไปแล้ว */
  L.go = (k, ms) => {
    const c = inn.children,
      step = (c[1].getBoundingClientRect().top - c[0].getBoundingClientRect().top) / ui.unit();
    return Promise.all([
      ui.tween(inn, { transform: `translateY(${-k * step}px)` }, { ms }),
      ui.tween(bar, { transform: `translateY(${(k * 161) / c.length}px)` }, { ms }),
    ]);
  };
  L.fit();
  return L;
};
const calm = (ui) => ui.hide('.cur');

const WIFI = html`
  <path d="M2 8.500c5-5 13-5 18 0M5 12c3.300-3.300 8.700-3.300 12 0M8.200 15.300c1.600-1.600 4-1.600 5.600 0" />
  <circle cx="11" cy="18.200" r=".8" fill="currentColor" />
`;
const OFFLINE = html`
  <path d="M9.300 18.900A8 8 0 1 1 18.900 9.500M3 11h8M11 3c-4.600 4.400-4.600 11.600-1.700 15.900M11 3c2.200 2 3.300 4.300 3.500 6.500" />
  <circle cx="16" cy="16" r="4.300" />
  <path d="M13 13l6 6" />
`;
const tile = (id, svg, name, on) => html`
  <div style="width: 120px; text-align: center">
    <div id="${id}"
        style="height: 60px; border-radius: 6px; display: grid; place-items: center;
            border: 1px solid rgba(255,255,255,.08); background: ${on ? '#7fc4d6' : '#39434a'};
            color: ${on ? '#10222a' : '#eef3f5'}; transition: background-color .15s,color .15s">
      <svg width="24" height="24" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.700"
          stroke-linecap="round" stroke-linejoin="round">
        ${svg}
      </svg>
    </div>
    <div style="margin-top: 9px; font: 400 15px/1.2 var(--ui); color: #eef3f5">${name}</div>
  </div>
`;
const FLY = html`
  <div id="fly"
      style="position: absolute; right: 14px; bottom: 74px; z-index: 12; padding: 20px; border-radius: 10px;
          background: #232c32; border: 1px solid rgba(255,255,255,.12);
          box-shadow: 0 12px 34px rgba(0,0,0,.45)">
    <div style="display: flex; gap: 14px">
      ${tile('wf', WIFI, 'Wi-Fi', true)}
      ${tile('bt', '<path d="M5.500 7l11 8.500L11 19.500v-17l5.500 4L5.500 15.500"/>', 'Bluetooth', false)}
    </div>
    <div style="display: flex; align-items: center; gap: 14px; margin-top: 20px">
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#eef3f5" stroke-width="1.700"
          stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 8.500h3.500L11 4.500v13l-4.500-4H3zM14 8.500c1.400 1.500 1.400 3.500 0 5M16.500 6c3 3 3 7 0 10" />
      </svg>
      <div style="flex: 1; height: 5px; border-radius: 3px;
              background: linear-gradient(90deg,#7fc4d6 62%,#59646b 62%); position: relative">
        <i style="position: absolute; left: 62%; top: 50%; width: 19px; height: 19px; margin: -9.500px;
                border-radius: 50%; background: #7fc4d6; border: 5px solid #48535a"></i>
      </div>
    </div>
  </div>
`;

export default {
  points: [
    {
      /* 1 คำแปลใหม่มาต่อข้างบน ของเดิมเลื่อนลงไป แล้วเลื่อนกลับไปหาส่วนผสมที่แปลไว้ก่อนหน้า */
      set(ui) {
        calm(ui);
        const L = (ui.root.his = list(
          ui,
          row('แป้งขนมปัง 250 กรัม น้ำอุ่น 160 มล. เกลือ 5 กรัม', '2.8') +
            row('เตรียม 30 นาที หมัก 60 นาที อบ 25 นาที', '1.4') +
            row('ขนมปังบ้านไร่ใส่แอปเปิลกับวอลนัต', '1.2') +
            row('ขนมปังอบเองที่บ้าน ทำตามได้ทุกวัน', '1.3'),
        ));
        L.top = L.inn.firstChild;
        L.top.remove();
        L.fit();
      },
      async run(ui) {
        const L = ui.root.his;
        await ui.wait(150);
        const were = [...L.inn.children];
        await Promise.all([
          ui.flip(
            were,
            () => {
              L.inn.prepend(L.top);
              L.fit();
            },
            { ms: 380 },
          ),
          ui.show(L.top, { from: 'fade', ms: 380 }),
          small() ? null : ui.look([41, 48.6, 56.4, 27.6]),
        ]);
        await ui.to(L.box, { x: small() ? 0.52 : 0.66, y: 0.66, ms: 560, stay: 120 });
        await L.go(2, 520);
        await ui.wait(560);
        await L.go(4, 520);
        await ui.wait(520);
        await L.go(2, 460);
        await ui.wait(120);
        await Promise.all([
          ui.rest(),
          ui.ring(L.inn.children[2].querySelector('span'), { pad: 7, hold: 1000 }),
        ]);
        await ui.wait(250);
      },
    },
    {
      /* 2 ปิด Wi-Fi แล้วก็ยังแปลได้ เพราะโมเดลอยู่ที่ localhost ในเครื่องนี้ */
      set(ui) {
        calm(ui);
        ui.root.his = list(ui);
      },
      async run(ui) {
        const b = ui.$('screen-body'),
          icon = ui.$('.tray svg:nth-of-type(2)'),
          L = ui.root.his;
        const fly = ui.add(b, FLY);
        ui.hide(fly);
        await Promise.all([
          ui.look([69.4, 64, 30.6, 35.6]),
          (async () => {
            await ui.to(icon, { ms: 620, stay: 30 });
            await ui.tap();
            await ui.show(fly, { from: 'up', ms: 180 });
          })(),
        ]);
        await ui.click('#wf', { after: 0, ms: 380 });
        ui.css('#wf', { background: '#39434a', color: '#eef3f5' });
        icon.innerHTML = OFFLINE;
        await ui.wait(320);
        /* ลากคลุมขั้นตอนที่ 3 บนหน้าเว็บ ทั้งที่ไม่มีเน็ต */
        const sel = ui.add(
          b,
          html`
            <div style="position: absolute; left: 78px; top: 595px; width: 0; height: 0; z-index: 20;
                    background: rgba(227,168,87,.08); box-shadow: 0 0 0 2000px rgba(6,7,16,.42)"></div>
          `,
        );
        await Promise.all([
          ui.leave(fly, { ms: 160 }),
          ui.run([sel], { opacity: [0, 1] }, { ms: 260 }),
          ui.look(small() ? [3, 66, 44, 26] : [1, 1.6, 98, 96.8]),
          ui.to(b, { x: 78 / 1280, y: 595 / 800, ms: 640, stay: 20 }).then(() => ui.tap()),
        ]);
        ui.css(sel, { border: '1.25px solid var(--accent)' });
        await Promise.all([
          ui.to(b, { x: 458 / 1280, y: 637 / 800, ms: 560, stay: 0 }),
          ui.tween(sel, { width: '380px', height: '42px' }, { ms: 560, ease: 'cubic-bezier(.45,.05,.2,1)' }),
        ]);
        ui.del(sel);
        const pn = ui.add(
            b,
            html`
              <div style="position: absolute; left: 78px; top: 595px; width: 380px; min-height: 42px;
                      padding: 22px 30px; z-index: 6; background: rgba(11,12,15,.97);
                      border: 1.25px solid var(--hair); border-radius: 7.5px; font: 400 20px/31px var(--thai);
                      color: var(--strong); white-space: nowrap">
                <span></span>
                <i style="display: inline-block; width: .5em; height: 1em; margin-left: .1em;
                        vertical-align: -.12em; background: var(--accent)"></i>
              </div>
            `,
          ),
          t = pn.firstChild;
        await Promise.all([ui.rest(), ui.show(pn, { from: 'fade', ms: 140 })]);
        for (const w of 'วาง|แอปเปิล|กับ|วอลนัต|บน|แป้ง|\n|แล้ว|ห่อ|แป้ง|ให้|เป็น|ก้อน|กลม'.split('|')) {
          w === '\n' ? t.append(document.createElement('br')) : t.append(w);
          await ui.wait(42);
        }
        ui.del(pn.lastChild);
        const old = [...L.inn.children],
          fresh = ui.add(L.inn, row('วางแอปเปิลกับวอลนัตบนแป้ง แล้วห่อแป้งให้เป็นก้อนกลม', '2.0'), old[0]);
        fresh.remove();
        await Promise.all([
          ui.flip(
            old,
            () => {
              L.inn.prepend(fresh);
              L.fit();
            },
            { ms: 320 },
          ),
          ui.show(fresh, { from: 'fade', ms: 320 }),
        ]);
        await ui.wait(200);
        await ui.look([41, 14, 56.4, 30]);
        await ui.ring('#ok code', { pad: 7, hold: 850 });
      },
    },
  ],
};
