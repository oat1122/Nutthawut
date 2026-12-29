// Colap: หน้าภาพรวมของคนในทีม
import { html } from '../../js/core/html.js';

const narrow = (ui) => ui.isSmall(),
  pct = (n) => Math.round(n) + '%';
const use = (id, css = '') => `<svg style="${css}"><use href="#${id}"/></svg>`,
  CHECK =
    '<svg viewBox="0 0 24 24" style="color:var(--good);stroke-width:2.6"><path d="M20 6 9 17l-5-5"/></svg>',
  BOOK = html`
    <svg viewBox="0 0 24 24" style="color: var(--orange)">
      <path d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
    </svg>
  `;

/* ---------- หน้า API keys ---------- */
const URL_ = 'https://colap.example.com/v1',
  MODELS = [
    'colab',
    'colab-think',
    'typhoon-30b',
    'typhoon-30b-think',
    'gemma4-12b-coder',
    'gemma4-12b-coder-think',
  ];
const step = (n, t, more = '') => html`
  <li style="display: flex; gap: 12px; list-style: none">
    <span class="num"
        style="width: 24px; height: 24px; border-radius: 50%; background: var(--muted); display: grid;
            place-items: center; font-size: 13px; font-weight: 500; flex: none">
      ${n}
    </span>
    <div style="flex: 1; min-width: 0; padding-top: 2px">${t}${more}</div>
  </li>
`;
const key = (t, p) => html`
  <div class="row" style="display: flex; align-items: center; gap: 12px; padding: 8px 12px">
    <b style="font-weight: 500; width: 220px">${t}</b>
    <code class="m s13">${p}</code>
  </div>
`;
const KEYS = html`
  <main class="keys">
    <div class="head">
      <span class="ic" style="color: var(--orange); background: color-mix(in srgb,#c84d00 10%,transparent)">
        ${use('key')}
      </span>
      <div style="flex: 1"><h1>API keys</h1><div class="m">แยก key ต่อโปรแกรม · อย่าแชร์ให้คนอื่น</div></div>
    </div>
    <section class="card" style="flex: none">
      <div class="t">${use('key', 'color:var(--orange)')}key ของคุณ</div>
      <div class="list" style="margin-top: 9px">
        ${key('Cline ที่โต๊ะทำงาน', 'colap_a1••••')}
        ${key('สคริปต์สรุปงาน', 'colap_b2••••')}
        ${key('แล็ปท็อป', 'colap_c3••••')}
      </div>
    </section>
    <section class="card guide" style="flex: 1">
      <div class="t">${BOOK}วิธีตั้งค่า</div>
      <span class="tabs" style="margin: 11px 0 15px">
        <span class="on">Cline (VS Code)</span>
        <span>DeepSeek Harness</span>
        <span>Claude Code</span>
        <span>OpenAI / curl</span>
      </span>
      <ol style="display: grid; gap: 13px">
        ${step(1, 'เปิด Cline → ปุ่มฟันเฟือง (Settings) → API Provider เลือก <b>OpenAI Compatible</b>')}
        ${step(
          2,
          'Base URL',
          html`
            <div class="url"
                style="display: flex; align-items: center; border: 1px solid var(--border); border-radius: 10px;
                    background: oklch(0.95 0 0 / 40%); padding: 7px 11px; margin-top: 6px">
              <code style="flex: 1; font-size: 14px"><span class="u">${URL_}</span></code>
              ${use('copy', 'color:var(--mfg)')}
            </div>
          `,
        )}
        ${step(3, 'API Key: วาง key ที่สร้างจากหน้านี้ (ขึ้นต้นด้วย <code>colap_</code>)')}
        ${step(
          4,
          'Model ID: ใส่ชื่อโมเดลหนึ่งชื่อ',
          html`
            <div class="m" style="margin-top: 7px">ใช้ได้ตอนนี้ (กดเพื่อคัดลอก):</div>
            <div class="names" style="display: flex; flex-wrap: wrap; gap: 7px; margin-top: 7px; width: 460px">
              ${MODELS.map(
                (m) => html`
                  <code class="chip"
                      style="height: 30px; padding: 0 10px; display: flex; align-items: center;
                          border: 1px solid var(--gbs); border-radius: 8px; background: oklch(0.95 0 0 / 60%);
                          font-size: 13px">
                    ${m}
                  </code>
                `,
              ).join('')}
            </div>
          `,
        )}
        ${step(5, 'Context Window Size ใส่ 131072 แล้วกด Save')}
      </ol>
    </section>
  </main>
`;

export default {
  points: [
    {
      /* 1 งานหนึ่งเสร็จ คนที่รอคนแรกได้เข้าไปวิ่งต่อ ตัวเลขกับแถบขยับตาม */
      async run(ui) {
        const q = ui.$$('.q')[0],
          [runs, waits] = q.querySelectorAll('.big'),
          p = q.querySelector('b.num'),
          used = q.querySelector('.r.num'),
          bar = q.querySelector('.bar i'),
          [on, off] = q.querySelectorAll('ul'),
          done = on.children[2],
          next = off.children[0],
          rest = [...on.children].slice(3);
        const fill = (from, to, k) =>
          Promise.all([
            ui.count(p, to, { from, ms: 620, fmt: pct }),
            ui.count(used, k[1], {
              from: k[0],
              ms: 620,
              fmt: (n) => `${Math.round(n)}K / 524K token · งานใหม่รอเมื่อเกิน 85%`,
            }),
            ui.tween(bar, { width: to + '%' }, { ms: 620 }),
          ]);
        ui.css(on, { minHeight: '80px' }); /* four lines: the card keeps its height while a place is free */
        await ui.wait(400);
        await ui.ring(done, { hold: 420, pad: 1 });
        await ui.leave(done, { ms: 260 });
        await Promise.all([
          ui.flip(
            rest,
            () => {
              ui.gone(done);
              ui.text(runs, '3');
            },
            { ms: 340 },
          ),
          fill(74, 56, [388, 292]),
        ]);
        await ui.wait(180);
        const move = [next, ...off.children].filter((e, i, a) => a.indexOf(e) === i);
        await Promise.all([
          ui.flip(
            move,
            () => {
              on.append(next);
              ui.text(next.querySelector('span'), 'จอง 120K token');
              ui.text(runs, '4');
              ui.text(waits, '2');
            },
            { ms: 640 },
          ),
          fill(56, 79, [292, 412]),
        ]);
        await ui.ring(next, { hold: 620, pad: 1 });
        await ui.ring(q.querySelector('.bar').parentNode, { hold: 800, pad: 5 });
      },
    },
    {
      /* 2 คัดลอกลิงก์ แล้วเปิดวิธีตั้งค่า: ลิงก์เดียวกันใช้กับทุกชื่อโมเดล */
      async run(ui) {
        const main = ui.$('main'),
          card = ui.$$('.col .card')[1],
          copy = card.children[1].querySelector('svg'),
          nav = ui.$$('nav a');
        await ui.click(copy);
        const ok = ui.add(copy.parentNode, CHECK);
        ui.gone(copy);
        await ui.show(ok, { from: 'scale', ms: 200 });
        await ui.wait(260);
        await ui.click(card.querySelector('.btn'));
        ui.gone(main);
        const m = ui.add(main.parentNode, KEYS),
          chips = m.querySelectorAll('.chip');
        ui.cls(nav[0], '', 'on');
        ui.cls(nav[3], 'on');
        ui.hide(chips);
        const g = ui.box(m.querySelector('.guide')),
          o = ui.box(m.querySelector('ol'));
        await Promise.all([
          ui.rest(),
          ui.show(m, { from: 'fade', ms: 220 }),
          ui.look([g.x + 0.4, g.y + 0.8, 42, o.y + o.h - g.y + 1.4]),
        ]);
        await ui.ring(m.querySelector('.u'), { hold: 620, pad: 6 });
        await ui.show(chips, { ms: 280, gap: 110 });
        await ui.ring(m.querySelector('.names'), { hold: 900, pad: 6 });
      },
    },
    {
      /* 3 ตัวเลขของตัวเอง 7 วัน แล้วเปลี่ยนเป็น 30 วัน */
      set(ui) {
        const v = ui.$$('.tile .v');
        ui.text(v[0], '0');
        ui.text(v[1], '0.0M');
        ui.text(v[2], '0.0 วินาที');
        ui.hide([v[3], ...ui.$$('.tile .h')]);
      },
      async run(ui) {
        const t = ui.$$('.tile'),
          v = ui.$$('.tile .v'),
          h = ui.$$('.tile .h'),
          tabs = [...ui.$$('.tabs')[0].children];
        const up = async (a, from = [0, 0, 0]) => {
          await Promise.all([
            ui.count(v[0], a[0], { from: from[0], ms: 760 }),
            ui.count(v[1], a[1], { from: from[1], ms: 760, fmt: (n) => n.toFixed(1) + 'M' }),
            ui.count(v[2], a[2], { from: from[2], ms: 760, fmt: (n) => n.toFixed(1) + ' วินาที' }),
            ui.show([v[3], ...h], { from: 'fade', ms: 320, gap: 70 }),
          ]);
        };
        await ui.wait(250);
        await up([1284, 6.8, 8.4]);
        if (narrow(ui)) await ui.look([58.7, 76.5, 39.9, 22.1]);
        await ui.click(tabs[2]);
        ui.cls(tabs[1], '', 'on');
        ui.cls(tabs[2], 'on');
        await ui.tween(t, { opacity: '.6' }, { ms: 160 });
        await ui.wait(160);
        ui.html(t[3].firstElementChild, use('up') + 'วันที่ใช้มากสุด');
        ui.text(v[3], 'พ. 23 ธ.ค.');
        ui.text(h[0], 'ผิดพลาด 31 (1%)');
        ui.html(h[1], 'เข้า 25.7M · ออก 1.7M <span style="color:var(--good)">· Cache 69%</span>');
        ui.text(h[2], 'ถึงคำแรกเฉลี่ย 1.7 วิ');
        ui.text(h[3], '286 คำขอ · 1.6M token');
        await Promise.all([
          ui.tween(t, { opacity: '1' }, { ms: 220 }),
          up([5312, 27.4, 8.9], [1284, 6.8, 8.4]),
          ui.rest(),
          narrow(ui) ? ui.look([19, 76.5, 39.9, 22.1]) : null,
        ]);
        await ui.ring(t[1], { hold: 900, pad: 3 });
      },
    },
  ],
};
