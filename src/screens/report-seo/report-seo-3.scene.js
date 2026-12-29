// SEO Prime: Slide Studio ทำรายงานสไลด์จากผลตรวจ
import { html } from '../../js/core/html.js';

const ic = (d, s = 16, w = 2) => html`
  <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}"
      stroke-linecap="round" stroke-linejoin="round">
    ${d.startsWith('<') ? d : `<path d="${d}" />`}
  </svg>
`;
const I = {
  left: 'm15 18-6-6 6-6',
  right: 'm9 18 6-6-6-6',
  down: 'm6 9 6 6 6-6',
  check: 'M20 6 9 17l-5-5',
  type: 'M4 7V4h16v3M9 20h6M12 4v16',
  bold: 'M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8',
  ital: 'M19 4h-9M14 20H5M15 4 9 20',
  ai: 'M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5A2 2 0 0 0 15.5 9.94l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0zM20 3v4M22 5h-4',
  warn: 'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3M12 9v4M12 17h.01',
  gauge: 'm12 14 4-4M3.34 19a10 10 0 1 1 17.32 0',
  file: html`
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8" />
  `,
  people:
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  tool: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z',
  find: '<path d="m8 11 2 2 4-4"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  grid: html`
    <rect width="7" height="9" x="3" y="3" rx="1" />
    <rect width="7" height="5" x="14" y="3" rx="1" />
    <rect width="7" height="9" x="14" y="12" rx="1" />
    <rect width="7" height="5" x="3" y="16" rx="1" />
  `,
  list: 'm3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8',
  send: 'M14.54 21.69a.5.5 0 0 0 .94-.03l6.5-19a.5.5 0 0 0-.64-.64l-19 6.5a.5.5 0 0 0-.02.94l7.93 3.18a2 2 0 0 1 1.11 1.11zM21.85 2.15l-10.94 10.94',
  show: 'M2 3h20M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3M7 21l5-5 5 5',
  copy: html`
    <rect width="14" height="14" x="8" y="8" rx="2" />
    <path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2" />
  `,
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  turn: 'm15 14 5-5-5-5M20 9H9.5a5.5 5.5 0 0 0 0 11H13',
  load: 'M21 12a9 9 0 1 1-6.22-8.56',
  pen: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
  hl: 'm9 11-6 6v3h9l3-3M22 12l-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4',
  laser:
    'M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1',
  rub: 'm7 21-4.3-4.3a1 1 0 0 1 0-1.4l10-10a1 1 0 0 1 1.4 0l5.6 5.6a1 1 0 0 1 0 1.4L13 19M22 21H7M5 11l9 9',
  bin: 'M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6',
  tiles: html`
    <rect width="7" height="7" x="3" y="3" rx="1" />
    <rect width="7" height="7" x="14" y="3" rx="1" />
    <rect width="7" height="7" x="14" y="14" rx="1" />
    <rect width="7" height="7" x="3" y="14" rx="1" />
  `,
  full: 'M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3',
  dark: 'M17 17H4a2 2 0 0 1-2-2V5c0-1.5 1-2 1-2M22 15V5a2 2 0 0 0-2-2H9M8 21h8M12 17v4M2 2l20 20',
  play: 'm6 3 14 9-14 9z',
  x: 'M18 6 6 18M6 6l12 12',
};

/* ---------- กรอบเลือกของหัวข้อ กับแถบเครื่องมือของหัวข้อ ---------- */
const spots = [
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
    ([x, y]) => html`
      <i style="position: absolute; width: 10px; height: 10px; border-radius: 2px; border: 2px solid #6c68e8;
              background: #fff; left: calc(${x}% - 5px); top: calc(${y}% - 5px)"></i>
    `,
  )
  .join('');
const TITLE = html`
  <div class="tf"
      style="position: absolute; left: 6%; top: 15.8%; width: 62%; height: 10.4%;
          outline: 1.5px solid #6c68e8; border-radius: 3px">
    ${spots}
    <i style="position: absolute; left: 50%; top: -30px; margin-left: -7px; width: 14px; height: 14px;
            border-radius: 50%; border: 2px solid #6c68e8; background: #fff"></i>
    <i style="position: absolute; left: 50%; top: -16px; margin-left: -.75px; width: 1.5px; height: 14px;
            background: #6c68e8"></i>
    <span class="num"
        style="position: absolute; left: 50%; top: calc(100% + 9px); transform: translateX(-50%);
            background: #6c68e8; border-radius: 6px; padding: 4px 8px; font: 600 13px/1 Anuphan;
            white-space: nowrap">
      W 1190 · H 97
    </span>
  </div>
`;
const helper = (t) =>
  `<span class="btn soft" style="height:32px;border-radius:10px;padding:0 12px;font-size:13.5px">${t}</span>`;
const TITLE_BAR = html`
  <span style="width: 28px; height: 28px; border-radius: 9px; background: #eeedff; color: #4b47c4;
          display: grid; place-items: center">
    ${ic(I.type, 15)}
  </span>
  <b style="font-weight: 600; font-size: 13.5px; margin-right: 4px">หัวข้อ</b>
  <span class="tb ico on">${ic(I.bold, 15, 2.4)}</span>
  <span class="tb ico">${ic(I.ital, 15)}</span>
  <i class="sp"></i>
  <span style="display: flex; align-items: center; gap: 4px; font-size: 13px; color: #4b47c4">
    ${ic(I.ai, 14)}AI
  </span>
  ${helper('สั้นลง')}
  ${helper('ภาษาลูกค้า')}
  ${helper('เพิ่มตัวเลข')}
`;
const frame = (ui) => ui.$$('#scores > i, #scores > span');

/* ---------- หน้าผลตรวจที่ตัวเลขมาจาก ---------- */
const gauge = (t, n, icon, note, tone, color = '#f59e0b') => html`
  <div class="tile gt"
      style="padding: 15px 8px 14px; display: flex; flex-direction: column; align-items: center; gap: 7px">
    <div style="position: relative; width: 116px; height: 67px">
      <svg width="116" height="67" viewBox="0 0 100 58" fill="none" stroke-width="10" stroke-linecap="round">
        <path d="M8 52a42 42 0 0 1 84 0" stroke="#f1f5f9" />
        <path class="arc" d="M8 52a42 42 0 0 1 84 0" stroke="${color}" pathLength="100"
            stroke-dasharray="${n} 200" />
      </svg>
      <b class="num gn"
          style="position: absolute; left: 0; right: 0; top: 35px; text-align: center; font-size: 26px;
              line-height: 1">
        ${n}
      </b>
    </div>
    <span style="display: flex; align-items: center; gap: 6px; font-weight: 500">${ic(icon, 15)}${t}</span>
    <span class="b ${tone} num">${note}</span>
  </div>
`;
const old = (d, n, c) => html`
  <div style="display: flex; align-items: center; gap: 10px; width: 100%; margin-bottom: 5px">
    <span class="cap num" style="width: 52px; text-align: left">${d}</span>
    <span class="bar" style="flex: 1"><i style="width: ${n}%; background: ${c}"></i></span>
    <b class="num" style="font-weight: 600">${n}</b>
  </div>
`;
const bad = (t, n, w, c) => html`
  <div style="display: flex; align-items: center; gap: 10px; height: 33px">
    <i style="width: 10px; height: 10px; border-radius: 3px; background: ${c}"></i>
    <span style="flex: 1">${t}</span>
    <span class="bar" style="width: 84px; height: 6px"><i style="width: ${w}%; background: ${c}"></i></span>
    <b class="num" style="width: 20px; text-align: right; font-weight: 600">${n}</b>
  </div>
`;
const why = (i, icon, n, unit, t, a, b) => html`
  <div class="tile" style="padding: 15px 14px; display: flex; flex-direction: column; gap: 7px">
    <b class="num" style="position: absolute; right: 14px; top: 2px; font-size: 54px; opacity: .06">${i}</b>
    <span class="box" style="background: #ffebee; color: #c62828">${ic(icon, 20)}</span>
    <div style="display: flex; align-items: baseline; gap: 6px">
      <span class="num" style="font-size: 36px; line-height: 1.1; font-weight: 600">${n}</span>
      <span class="cap">${unit}</span>
    </div>
    <span style="font-weight: 500; font-size: 15px">${t}</span>
    <span style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: auto">
      <span class="ev">${a}</span>
      <span class="ev num">${b}</span>
    </span>
  </div>
`;
const tab = (icon, t, n, on) =>
  `<span class="t${on ? ' on' : ''}">${ic(icon)}${t}${n ? `<small class="num">${n}</small>` : ''}</span>`;
const RESULT = html`
  <main class="res">
    <div class="top">
      <div>
        <div style="display: flex; align-items: center; gap: 3px; font-size: 14px; color: #4b47c4;
                margin-left: -3px">
          ${ic(I.left, 15)}ประวัติ Audit
        </div>
        <div class="cap" style="letter-spacing: .12em; margin-top: 3px">SEO AUDIT · ผลตรวจ</div>
      </div>
      {tools}
    </div>
    <div class="hd">
      <div style="display: flex; align-items: center; gap: 10px">
        <h1>baanphakafe.example</h1>
        <span class="b g">
          <i style="width: 8px; height: 8px; border-radius: 9px; background: currentColor"></i>
          เสร็จ
        </span>
      </div>
      <div style="display: flex; gap: 8px">
        <span class="btn soft">
          ตะกร้างานแก้
          <span class="b num"
              style="height: 21px; padding: 0 8px; background: rgba(255,255,255,.75); color: #4b47c4">
            3
          </span>
        </span>
        <span class="btn o">${ic(I.list)}ส่งงานแก้${ic(I.down, 14)}</span>
        <span class="btn o">${ic(I.send)}ส่งให้ลูกค้า</span>
        <span class="btn pri">${ic(I.show)}รายงานสไลด์</span>
        <span class="btn o" style="padding: 0 11px">${ic('M12 12h.01M19 12h.01M5 12h.01', 16, 3)}</span>
      </div>
    </div>
    <div style="display: flex; gap: 6px; margin-top: 5px">
      <span class="b ol">ร้านบ้านผ้ากาแฟ</span>
      <span class="b n">ณิชา พรหมดี</span>
      <span class="b n num">24 ธ.ค. 2569 14:05</span>
      <span class="b n num">148 หน้า</span>
      <span class="b i">ครั้งที่ 3</span>
    </div>
    <div class="tabs">
      ${tab(I.grid, 'ภาพรวม', 0, 1)}
      ${tab(I.warn, 'ปัญหา', 24)}
      ${tab(I.file, 'รายหน้า', 148)}
      ${tab(I.gauge, 'ความเร็ว')}
      ${tab(I.people, 'คู่แข่ง', 2)}
    </div>
    <div class="grid">
      <div class="colm">
        <section class="card"
            style="text-align: center; display: flex; flex-direction: column; align-items: center; flex: 1">
          <div style="position: relative; width: 174px; height: 174px">
            <svg width="174" height="174" viewBox="0 0 160 160" fill="none" stroke-width="14">
              <circle cx="80" cy="80" r="66" stroke="#f1f5f9" />
              <circle cx="80" cy="80" r="66" stroke="#f59e0b" stroke-linecap="round"
                  stroke-dasharray="306.9 414.7" transform="rotate(-90 80 80)" />
            </svg>
            <div class="num"
                style="position: absolute; inset: 0; display: flex; flex-direction: column;
                    align-items: center; justify-content: center">
              <b style="font-size: 46px; line-height: 1; font-weight: 700">74</b>
              <span class="cap" style="margin-top: 3px">/ 100</span>
            </div>
          </div>
          <div style="display: flex; gap: 8px; margin-top: 11px">
            <span class="b w">พอใช้</span>
            <span class="b g num" style="font-weight: 600">▲ 8 จากครั้งก่อน</span>
          </div>
          <div class="cap" style="margin: 8px 0 10px; line-height: 1.4">
            เกณฑ์: 80+ ดี · 50–79 พอใช้
            <br>
            ต่ำกว่า 50 ต้องแก้ด่วน
          </div>
          ${old('25 พ.ย.', 66, '#bdbcff')}
          ${old('24 ธ.ค.', 74, '#f59e0b')}
          <div style="display: flex; align-items: center; gap: 4px; font-weight: 500; margin-top: auto">
            เทียบก่อน/หลัง${ic(I.right, 15)}
          </div>
        </section>
        <section class="card" style="padding: 14px 18px 9px">
          <div class="ch">
            <div>
              <span class="box" style="background: #fef3c7; color: #92400e">${ic(I.warn, 20)}</span>
              <h2>ปัญหา</h2>
            </div>
            <span class="cap">24 รายการ</span>
          </div>
          <div style="margin-top: 6px">
            ${bad('ร้ายแรง', 4, 33, '#d32f2f')}
            ${bad('ควรแก้', 12, 100, '#f59e0b')}
            ${bad('แนะนำ', 8, 67, '#bdbcff')}
          </div>
        </section>
      </div>
      <div class="colm">
        <section class="card">
          <div class="ch"><div><span class="box i">${ic(I.gauge, 20)}</span><h2>คะแนนรายหมวด</h2></div></div>
          <div style="display: grid; grid-template-columns: repeat(4,1fr); gap: 12px; margin-top: 13px">
            ${gauge('Technical', 72, I.tool, 'redirect 3 ทอด', 'w')}
            ${gauge('เนื้อหา + meta', 74, I.file, 'title ซ้ำ 18', 'w')}
            ${gauge('ความเร็ว', 56, I.gauge, 'LCP 4.6 s', 'b2')}
            ${gauge('การ index', 90, I.find, 'noindex 4', 'g', '#059669')}
          </div>
        </section>
        <section class="card" style="flex: 1; display: flex; flex-direction: column">
          <div class="ch">
            <div>
              <span class="box" style="background: #2f2f2f; color: #31fb4c">${ic(I.ai, 20)}</span>
              <div style="display: block">
                <h2>AI สรุป 3 เรื่องที่ฉุดอันดับ</h2>
                <div class="cap">ทุกข้อมีหลักฐาน · ตัดข้อที่ไม่มีหลักฐานออก 2 ข้อ</div>
              </div>
            </div>
          </div>
          <div style="flex: 1; display: grid; grid-template-columns: repeat(3,1fr); gap: 12px;
                  margin-top: 13px">
            ${why(1, I.copy, 18, 'หน้า', 'title ซ้ำในหน้าสินค้า', 'Title ซ้ำ', '18 หน้า')}
            ${why(2, I.clock, 4.6, 'วินาที', 'หน้าแรกช้าบนมือถือ', 'โหลดช้า (LCP)', '1 หน้า')}
            ${why(3, I.turn, 3, 'ทอด', 'เมนู redirect ต่อกัน', 'Redirect ต่อกัน', '14 หน้า')}
          </div>
        </section>
      </div>
    </div>
  </main>
`;

/* ---------- ส่งออก PDF ---------- */
const EXPORT = html`
  <div class="ex"
      style="position: absolute; inset: 0; z-index: 10; display: grid; place-items: center;
          background: rgba(15,15,20,.55); backdrop-filter: blur(6px); font: 400 14px/1.45 Anuphan;
          color: #2f2f2f">
    <div class="exb"
        style="width: 372px; border-radius: 18px; background: #fff; padding: 16px; display: flex;
            flex-direction: column; gap: 11px; box-shadow: 0 24px 60px -20px rgba(0,0,0,.5)">
      <div style="display: flex; align-items: center; gap: 12px">
        <span class="box" style="background: #2f2f2f; color: #31fb4c">
          <span class="spin" style="display: block">${ic(I.load, 20)}</span>
        </span>
        <div style="line-height: 1.35">
          <b style="font-weight: 600; font-size: 15px">ส่งออก PDF</b>
          <div class="cap num">สร้างทีละแผ่น · 9 แผ่น</div>
        </div>
      </div>
      <span class="bar" style="position: relative">
        <i class="go" style="position: absolute; inset: 0 auto 0 0; width: 33.3%; background: #2f2f2f"></i>
      </span>
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px">
        <span class="cap" style="line-height: 1.4">ส่งออกเวอร์ชัน ณ 14:32<br>แก้ต่อได้ ไม่กระทบไฟล์นี้</span>
        <span class="btn o sm">ซ่อน</span>
      </div>
    </div>
  </div>
`;
const TOAST = html`
  <div class="toast num"
      style="position: absolute; right: 24px; bottom: 24px; width: 380px; height: 58px; border-radius: 18px;
          overflow: hidden; border: 1px solid rgba(255,255,255,.1); background: rgba(31,31,35,.94);
          color: #fff; display: flex; align-items: center; gap: 10px; padding: 0 16px; font-size: 14px;
          white-space: nowrap; box-shadow: 0 18px 40px -16px rgba(0,0,0,.5); z-index: 30">
    <span style="color: #31fb4c">${ic(I.check, 18, 2.4)}</span>
    ดาวน์โหลด PDF แล้ว · 2.4 MB · เวอร์ชัน Studio 14:32
    <i class="left"
        style="position: absolute; left: 0; bottom: 0; width: 100%; height: 3px; background: #31fb4c;
            transform-origin: left"></i>
  </div>
`;

/* ---------- โหมดนำเสนอ ---------- */
const SEP = '<i style="width:1px;height:24px;margin:0 4px;background:rgba(255,255,255,.1)"></i>',
  tb = (d, css = '', more = '') => html`
    <span style="position: relative; width: 40px; height: 40px; border-radius: 12px; display: grid;
            place-items: center; ${css}">
      ${ic(d, 18)}
      ${more}
    </span>
  `,
  line = (c) => html`
    <i style="position: absolute; left: 50%; bottom: 5px; margin-left: -7px; width: 14px; height: 3px;
            border-radius: 2px; background: ${c}"></i>
  `;
const PILL =
  'display:inline-flex;align-items:center;height:26px;border-radius:99px;padding:0 11px;font-size:13px;font-weight:500;background:rgba(255,255,255,.1);color:#e4e4e7';
const PRESENT = html`
  <div class="pre"
      style="position: absolute; inset: 0; z-index: 40; color: #f4f4f5;
          background: radial-gradient(900px 520px at 80% -10%,rgba(108,104,232,.28),transparent 60%),radial-gradient(700px 480px at 0% 110%,rgba(49,251,76,.1),transparent 60%),#050508">
    <div style="position: absolute; left: 20px; right: 20px; top: 14px; height: 42px; display: flex;
            align-items: center; justify-content: space-between">
      <div style="display: flex; align-items: center; gap: 11px">
        <span style="height: 38px; border-radius: 12px; border: 1px solid rgba(255,255,255,.1);
                background: rgba(255,255,255,.05); color: #e4e4e7; padding: 0 14px 0 10px; display: flex;
                align-items: center; gap: 6px; font-size: 13.5px">
          ${ic(I.left)}Studio
        </span>
        <div style="line-height: 1.35">
          <b style="font-weight: 500">baanphakafe.example · รายงาน SEO</b>
          <div style="font-size: 13px; color: #a1a1aa">คะแนนรายหมวด</div>
        </div>
      </div>
      <div style="display: flex; align-items: center; gap: 10px">
        <span style="${PILL}">พร้อมนำเสนอ · เวลาเริ่มนับเมื่อเปลี่ยนสไลด์</span>
        <span class="num" style="${PILL}">3 / 9</span>
        <svg width="34" height="34" viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="4" />
        </svg>
      </div>
    </div>
    <div class="ps"
        style="position: absolute; left: 95px; top: 72px; width: 1090px; height: 613px; border-radius: 14px;
            overflow: hidden; background: #0b0b16;
            box-shadow: 0 40px 120px -40px rgba(108,104,232,.65),0 0 0 1px rgba(255,255,255,.06)">
      <div class="sl" style="position: absolute; inset: 0"></div>
      <div style="position: absolute; inset: auto 0 0; height: 4px; background: rgba(255,255,255,.1)">
        <i style="display: block; width: 33.3%; height: 100%;
                background: linear-gradient(90deg,#6c68e8,#31fb4c)"></i>
      </div>
    </div>
    <div class="num"
        style="position: absolute; left: 50%; bottom: 18px; transform: translateX(-50%); display: flex;
            align-items: center; gap: 4px; padding: 6px; border-radius: 18px;
            border: 1px solid rgba(255,255,255,.1); background: rgba(22,22,30,.92); color: #d4d4e0;
            white-space: nowrap">
      ${tb(I.left)}
      <b style="min-width: 54px; text-align: center; font-weight: 600">3 / 9</b>
      ${tb(I.right)}
      ${SEP}
      ${tb(I.pen, '', line('#31fb4c'))}
      ${tb(I.hl, '', line('#facc15'))}
      ${tb(I.laser, 'background:#fafafa;color:#18181b')}
      ${tb(I.rub)}
      ${tb(I.bin)}
      ${SEP}
      ${tb(I.tiles)}
      ${tb(I.full)}
      ${tb(I.dark)}
      ${tb(I.show)}
      <span style="height: 40px; border-radius: 12px; background: rgba(255,255,255,.05); display: flex;
              align-items: center; gap: 8px; padding: 0 10px 0 12px; font-weight: 600">
        <i style="width: 7px; height: 7px; border-radius: 9px; background: rgba(255,255,255,.4)"></i>
        00:00${ic(I.play, 14)}
      </span>
      ${SEP}
      ${tb(I.x, 'color:#ff8fa6')}
    </div>
  </div>
`;
const dot = (s, o, glow) => html`
  <i class="las"
      style="position: absolute; z-index: 6; width: ${s}px; height: ${s}px;
          margin: ${-s / 2}px 0 0 ${-s / 2}px; border-radius: 50%; background: #ff2d55; opacity: ${o};
          ${glow ? 'box-shadow:0 0 0 4px rgba(255,45,85,.25),0 0 18px 6px rgba(255,45,85,.7)' : ''}"></i>
`;

export default {
  points: [
    {
      /* 1 หัวข้อแก้ได้ แต่กดที่การ์ดคะแนนแล้วแก้ไม่ได้: ตามไปดูตัวเลขเดียวกันในผลตรวจ */
      set(ui) {
        ui.hide(frame(ui));
        ui.css('#scores', { outlineColor: 'transparent' });
        ui.add('#stage', TITLE);
        const bar = ui.$('#ctx');
        bar.was = bar.innerHTML;
        ui.html(bar, TITLE_BAR);
      },
      async run(ui) {
        const bar = ui.$('#ctx'),
          phone = innerWidth < 700,
          speed = ui.$$('#scores > div')[2];
        ui.camera.look(phone ? [63.5, 66, 26.5, 22.4] : [40, 29.8, 59.4, 61]);
        await ui.click(speed, { x: 0.3, y: 0.5, still: true, stay: 100, after: 40 });
        ui.del('.tf');
        ui.html(bar, bar.was);
        ui.css('#scores', { outlineColor: '' });
        await Promise.all([
          ui.show(frame(ui), { from: 'fade', ms: 200 }),
          ui.show([...bar.children], { from: 'fade', ms: 240, gap: 40 }),
        ]);
        if (phone) ui.camera.look([50.7, 24.5, 26.5, 22.4]);
        await ui.wait(phone ? 640 : 240);
        await ui.ring(ui.$('#ctx > .b'), { pad: 4, hold: 1050 });
        if (ui.isInstant) return; /* with motion off the slide itself is the better last picture */
        if (phone) ui.camera.look([69.5, 24.5, 26.5, 22.4]);
        await ui.click(ui.$$('#ctx > .tb')[0], { stay: 100 });
        const was = ui.$('main'),
          tools = ui.$$('.ib')[0].parentNode.outerHTML;
        ui.gone(was);
        const page = ui.add(was.parentNode, RESULT.replace('{tools}', tools)),
          arcs = [...page.querySelectorAll('.arc')],
          n = [...page.querySelectorAll('.gn')],
          tiles = [...page.querySelectorAll('.gt')];
        ui.cls(
          ui.$$('.ni').find((e) => e.textContent.includes('ประวัติ Audit')),
          'on',
        );
        ui.camera.look(phone ? [71.7, 34.3, 26.5, 22.4] : [45, 25, 54, 33]);
        ui.rest();
        await Promise.all([
          ui.show(page, { from: 'fade', ms: 240 }),
          ui.run(arcs, (e) => ({ strokeDasharray: ['0 200', e.getAttribute('stroke-dasharray')] }), {
            ms: 900,
            gap: 60,
          }),
          ...n.map((e) => ui.count(e, +e.textContent, { ms: 900 })),
        ]);
        await ui.ring(tiles[2], { pad: 0, hold: 1300 });
      },
    },
    {
      /* 2 จากปุ่มแถวเดียว: ส่งออก PDF, แชร์ลิงก์ แล้วเปิดโหมดนำเสนอเต็มจอ */
      set() {},
      async run(ui) {
        const [present, share] = ['นำเสนอ', 'แชร์'].map((t) =>
            ui.$$('#tools .btn').find((e) => e.textContent.trim() === t),
          ),
          save = ui.$$('#tools .btn').find((e) => e.textContent.trim() === 'ส่งออก'),
          phone = innerWidth < 700,
          bar = [68.6, 11.2, 30.8, 19.6];
        await ui.click(save, { ms: 440, stay: 60, after: 0 });
        const box = ui.add('#stage', EXPORT);
        ui.camera.look(phone ? [54.5, 52, 30, 24] : [53.4, 49, 46.2, 50]);
        await Promise.all([
          ui.show(box, { from: 'fade', ms: 200 }),
          ui.show(box.firstElementChild, { from: 'scale', ms: 260 }),
          ui.run(
            [box.querySelector('.spin')],
            { transform: ['rotate(0)', 'rotate(720deg)'] },
            { ms: 1250, ease: 'linear' },
          ),
          ui.run([box.querySelector('.go')], { left: ['-35%', '100%'] }, { ms: 1250, ease: 'ease-in-out' }),
        ]);
        ui.del(box);
        const toast = ui.add(ui.$('main').parentNode, TOAST);
        if (phone) ui.camera.look([67.5, 84, 31.5, 15]);
        ui.run(
          [toast.querySelector('.left')],
          { transform: ['none', 'scaleX(.55)'] },
          { ms: 2600, ease: 'linear', keep: true },
        );
        await ui.show(toast, { from: 'right', ms: 260 });
        await ui.wait(720);
        ui.camera.look(bar);
        await ui.wait(340);
        await ui.ring(share, { pad: 4, hold: 560 });
        if (ui.isInstant) return; /* with motion off the buttons and the finished file stay in view */
        await ui.click(present, { stay: 40, after: 0 });
        ui.del(toast);
        const view = ui.add(ui.$('main').parentNode, PRESENT),
          slide = ui.$('#stage').cloneNode(true),
          at = view.querySelector('.sl');
        for (const e of slide.querySelectorAll('#scores > i, #scores > span')) e.remove();
        slide.querySelector('#scores').style.outline = 'none';
        for (const e of [slide, ...slide.querySelectorAll('[id]')]) e.removeAttribute('id');
        for (const e of slide.children) if (/พื้นหลังธีม/.test(e.textContent) && e.tagName === 'SPAN') e.remove();
        slide.style.cssText += ';transform:scale(1.469);transform-origin:0 0;border-radius:0;box-shadow:none';
        at.append(slide);
        ui.camera.look(null);
        ui.rest();
        await Promise.all([
          ui.run([view], { opacity: [0, 1] }, { ms: 260 }),
          ui.run([at], { opacity: [0, 1], transform: ['translateX(5%) scale(.98)', 'none'] }, { ms: 500 }),
        ]);
        /* the red dot of the laser pointer: from the headline down to the weakest score, then around it */
        const path = [
            [40, 19],
            [47, 27],
            [54, 50],
            [54, 74],
            [58.5, 71.5],
            [60, 76.5],
            [55.5, 80],
            [52, 76],
            [55.5, 71.5],
            [59.5, 74.5],
          ],
          stage = view.querySelector('.ps');
        const dots = [
          [16, 1, 1],
          [12, 0.4],
          [10, 0.32],
          [8, 0.24],
          [6, 0.16],
        ].map((d) => ui.add(stage, dot(...d)));
        await ui.run(
          dots,
          {
            left: path.map((p) => p[0] + '%'),
            top: path.map((p) => p[1] + '%'),
            offset: [0, 0.1, 0.28, 0.44, 0.54, 0.64, 0.74, 0.84, 0.93, 1],
          },
          { ms: 1500, gap: 30, ease: 'linear', keep: true },
        );
        await ui.wait(120);
      },
    },
  ],
};
