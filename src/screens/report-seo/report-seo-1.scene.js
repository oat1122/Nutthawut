// SEO Report: ผลตรวจเว็บของลูกค้าหนึ่งราย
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
  swap: 'M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4',
  up: 'M22 7l-8.5 8.5-5-5L2 17M16 7h6v6',
  line: 'M3 3v16a2 2 0 0 0 2 2h16M19 9l-5 5-4-4-3 3',
  rows: 'M15 12H3M17 18H3M21 6H3',
  warn: 'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3ZM12 9v4M12 17h.01',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  show: 'M2 3h20M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3M7 21l5-5 5 5',
  eye: html`
    <path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0" />
    <circle cx="12" cy="12" r="3" />
  `,
  save: 'M12 17V3M6 11l6 6 6-6M19 21H5',
  link: 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
  link2: 'M9 17H7A5 5 0 0 1 7 7h2M15 7h2a5 5 0 1 1 0 10h-2M8 12h8',
  pen: 'M12 20h9M16.38 3.62a1 1 0 0 1 3 3L7.37 18.64a2 2 0 0 1-.86.5l-2.87.84a.5.5 0 0 1-.62-.62l.84-2.87a2 2 0 0 1 .5-.86z',
  copy: html`
    <rect width="14" height="14" x="8" y="8" rx="2" />
    <path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2" />
  `,
};
const DOT = '<i style="width:8px;height:8px;border-radius:9px;background:currentColor"></i>';
/* another page of the same app takes the place of this one; the menu on the left stays */
const page = (ui, html) => {
  const old = ui.$('main'),
    tools = old.querySelector('.top').lastElementChild.outerHTML;
  ui.gone(old);
  return ui.add(old.parentNode, html.replace('{tools}', tools));
};

/* ---------- เทียบผล Audit ---------- */
const ring = (cls, size, color, n, font, sub, tone) => html`
  <div style="display: flex; flex-direction: column; align-items: center; gap: 6px">
    <div style="position: relative; width: ${size}px; height: ${size}px">
      <svg width="${size}" height="${size}" viewBox="0 0 130 130">
        <circle cx="65" cy="65" r="52" fill="none" stroke="#f1f5f9" stroke-width="12" />
        <circle class="${cls}" cx="65" cy="65" r="52" fill="none" stroke="${color}" stroke-width="12"
            stroke-linecap="round" stroke-dasharray="${(n * 3.267).toFixed(1)} 326.7"
            transform="rotate(-90 65 65)" />
      </svg>
      <b class="num ${cls}n"
          style="position: absolute; inset: 0; display: grid; place-items: center; font-size: ${font}px;
              font-weight: 700; color: ${tone}">
        ${n}
      </b>
    </div>
    <span class="cap">${sub}</span>
  </div>
`;
const pick = (label, v) => html`
  <div style="flex: 1">
    <div style="font-size: 13px; font-weight: 500; margin-bottom: 4px">${label}</div>
    <div class="btn o num" style="width: 100%; height: 38px; justify-content: space-between; font-weight: 400">
      ${v}
      ${ic(I.down, 15)}
    </div>
  </div>
`;
const spot = (cls, n, t, d, bg, fg) => html`
  <div class="tile spot" style="display: flex; align-items: center; gap: 10px; padding: 10px 12px">
    <span class="box" style="background: ${bg}; color: ${fg}">${ic(d, 19)}</span>
    <div style="line-height: 1.25">
      <b class="num ${cls}" style="font-size: 22px; font-weight: 600; color: ${fg}">${n}</b>
      <div class="cap" style="white-space: nowrap">${t}</div>
    </div>
  </div>
`;
const cat = (t, a, b) => html`
  <div style="display: grid; grid-template-columns: 130px 1fr 128px; align-items: center; gap: 16px;
          height: 30px">
    <span style="font-weight: 500">${t}</span>
    <span style="position: relative; height: 24px">
      <i style="position: absolute; inset: 8px 0; border-radius: 9px; background: #f1f5f9"></i>
      <i style="position: absolute; left: 0; top: 8px; bottom: 8px; width: ${a}%; border-radius: 9px;
              background: #e2e8f0"></i>
      <i class="now"
          style="position: absolute; left: 0; top: 8px; bottom: 8px; width: ${b}%; border-radius: 9px;
              background: #059669; opacity: .9"></i>
      <i style="position: absolute; left: ${a}%; top: 2px; bottom: 2px; width: 2px; border-radius: 2px;
              background: #475569"></i>
    </span>
    <span class="num"
        style="display: flex; align-items: center; justify-content: flex-end; gap: 7px; color: #64748b">
      ${a} → <b style="font-size: 17px; font-weight: 600; color: #2f2f2f">${b}</b>
      <span class="b g" style="height: 22px; padding: 0 8px; font-weight: 600">+${b - a}</span>
    </span>
  </div>
`;
const COMPARE = html`
  <main class="cmp" style="padding-bottom: 0">
    <div class="top">
      <div class="cap" style="letter-spacing: .12em; margin-top: 22px">SEO AUDIT</div>
      {tools}
    </div>
    <div class="hd" style="margin-top: 4px">
      <div>
        <h1>เทียบผล Audit</h1>
        <div style="margin-top: 5px">
          <span class="b ol">
            <i style="width: 8px; height: 8px; border-radius: 9px; background: #9592ff"></i>
            ร้านบ้านผ้ากาแฟ · baanphakafe.example
          </span>
        </div>
      </div>
      <div style="display: flex; gap: 10px">
        <div class="tabs" style="margin: 0; padding: 3px">
          <span class="t on" style="height: 34px">ก่อน / หลัง</span>
          <span class="t" style="height: 34px">คู่แข่ง</span>
        </div>
        <span class="btn pri" style="height: 42px">${ic(I.show)}เพิ่มเป็นสไลด์…</span>
      </div>
    </div>
    <section class="card"
        style="margin-top: 12px; padding: 12px 18px 14px; display: flex; align-items: flex-end; gap: 14px">
      ${pick('ก่อน', '25 พ.ย. 2569 · รายเดือน · 66')}
      <span class="btn o" style="width: 38px; height: 38px; padding: 0; justify-content: center">
        ${ic(I.swap)}
      </span>
      ${pick('หลัง', '24 ธ.ค. 2569 · รายเดือน · 74')}
    </section>
    <div style="display: grid; grid-template-columns: 520px 1fr; gap: 14px; margin-top: 14px">
      <section class="card sum" style="padding: 16px 20px 15px">
        <div class="ch"><div><span class="box i">${ic(I.up, 20)}</span><h2>คะแนนรวม</h2></div></div>
        <div style="display: flex; align-items: center; justify-content: center; gap: 12px; margin: 4px 0 12px">
          ${ring('r1', 124, '#bdbcff', 66, 27, 'ก่อน · 25 พ.ย.', '#475569')}
          <div style="display: flex; flex-direction: column; align-items: center; gap: 8px;
                  padding-bottom: 22px">
            <svg width="90" height="30" viewBox="0 0 90 30" fill="none" stroke="#059669" stroke-width="3"
                stroke-linecap="round" stroke-linejoin="round">
              <path class="go" d="M4 15H82L72 7L82 15L72 23" />
            </svg>
            <span class="b g num up" style="height: 28px; padding: 0 12px; font-size: 15px; font-weight: 600">
              +8
            </span>
          </div>
          ${ring('r2', 148, '#059669', 74, 39, 'หลัง · 24 ธ.ค.', '#2f2f2f')}
        </div>
        <div style="display: grid; grid-template-columns: repeat(3,1fr); gap: 10px">
          ${spot('f1', 61, 'จุดที่แก้แล้ว', I.check, '#e8f5e9', '#2e7d32')}
          ${spot('f2', 7, 'จุดปัญหาใหม่', I.warn, '#ffebee', '#c62828')}
          ${spot('f3', 84, 'จุดที่ยังเหลือ', I.clock, '#f1f5f9', '#475569')}
        </div>
      </section>
      <section class="card" style="padding: 16px 20px">
        <div class="ch">
          <div>
            <span class="box i">${ic(I.line, 20)}</span>
            <div style="display: block"><h2>แนวโน้มคะแนน</h2><div class="cap">Audit เต็ม 3 ครั้ง</div></div>
          </div>
        </div>
        <svg width="100%" viewBox="0 0 360 200" style="margin-top: 12px; height: auto">
          <g stroke="#e2e8f0" stroke-dasharray="4 4"><path d="M24 30h326M24 85h326M24 140h326" /></g>
          <g font-size="13" fill="#475569" font-family="Anuphan">
            <text x="0" y="34">80</text>
            <text x="0" y="89">70</text>
            <text x="0" y="144">60</text>
            <text x="42" y="182" text-anchor="middle">26 ต.ค.</text>
            <text x="190" y="182" text-anchor="middle">25 พ.ย.</text>
            <text x="330" y="182" text-anchor="middle">24 ธ.ค.</text>
          </g>
          <path d="M42 156 190 107 330 63" fill="none" stroke="#9592ff" stroke-width="3"
              stroke-linecap="round" stroke-linejoin="round" />
          <g fill="#9592ff">
            <circle cx="42" cy="156" r="4.5" />
            <circle cx="190" cy="107" r="4.5" />
            <circle cx="330" cy="63" r="6" stroke="#fff" stroke-width="2" />
          </g>
        </svg>
      </section>
    </div>
    <section class="card" style="margin-top: 14px; padding: 16px 20px">
      <div class="ch" style="margin-bottom: 8px">
        <div><span class="box i">${ic(I.rows, 20)}</span><h2>รายหมวด</h2></div>
        <span class="cap">คะแนนเต็ม 100</span>
      </div>
      ${cat('Technical', 61, 72)}
      ${cat('เนื้อหาและ meta', 63, 74)}
      ${cat('ความเร็ว', 49, 56)}
      ${cat('การ index', 88, 90)}
    </section>
  </main>
`;

/* ---------- รายงานสไลด์ ---------- */
const mini = (kind, on) => html`
  <span style="position: relative; width: 76px; height: 43px; flex: none; border-radius: 7px;
          border: 1px solid #e2e8f0; background: #fff; overflow: hidden;
          ${on ? 'box-shadow:0 0 0 3px #6c68e8' : ''}">
    <i style="position: absolute; inset: 0 auto 0 0; width: 4px; background: #2f2f2f"></i>
    <i style="position: absolute; left: 9px; top: 7px; width: 16px; height: 3px; border-radius: 2px;
            background: #31fb4c"></i>
    <i style="position: absolute; left: 9px; top: 14px; width: 38px; height: 4px; border-radius: 2px;
            background: #2f2f2f"></i>
    ${kind === 'cover' ? '<i style="position:absolute;right:7px;bottom:7px;width:20px;height:20px;border-radius:50%;border:3px solid #f59e0b;border-left-color:#e2e8f0"></i>' : kind === 'scores' ? '<i style="position:absolute;left:9px;bottom:7px;width:13px;height:9px;background:#f59e0b;box-shadow:14px 0 #f59e0b,28px 2px #f59e0b,42px -2px #059669"></i>' : '<i style="position:absolute;left:9px;bottom:8px;width:30px;height:3px;border-radius:2px;background:#cbd5e1;box-shadow:0 -6px #cbd5e1"></i><i style="position:absolute;right:7px;bottom:7px;width:18px;height:14px;border-radius:3px;background:#eeedff"></i>'}
  </span>
`;
const NAMES = [
  'ปก',
  'สรุปผู้บริหาร',
  'คะแนนรายหมวด',
  'ปัญหาเร่งด่วน',
  'ความเร็ว',
  'เนื้อหาและ meta',
  'เทียบคู่แข่ง',
  'แพ็กเกจแนะนำ',
  'แผนแก้ไข',
];
const DECK = html`
  <main class="deck" style="padding-bottom: 0">
    <div class="top">
      <div class="crumb">
        <div style="display: flex; align-items: center; gap: 3px; color: #4b47c4; margin-left: -3px">
          ${ic(I.left, 15)}ผลตรวจ baanphakafe.example
        </div>
        <div class="cap eb" style="letter-spacing: .12em; margin-top: 3px">SEO AUDIT · รายงาน</div>
      </div>
      {tools}
    </div>
    <div class="hd">
      <div style="display: flex; align-items: center; gap: 10px">
        <h1>รายงานสไลด์</h1>
        <span class="b g num">${DOT}บันทึกใน Studio 14:12</span>
      </div>
      <div style="display: flex; gap: 8px">
        <span class="btn o">${ic(I.save)}PNG .zip</span>
        <span class="btn o num">${ic(I.save)}PDF 2.4 MB</span>
        <span class="btn o share">${ic(I.link)}แชร์จาก Studio</span>
        <span class="btn pri">${ic(I.pen)}แก้ใน Studio</span>
      </div>
    </div>
    <div style="display: flex; gap: 6px; margin-top: 5px">
      <span class="b n">${ic(I.eye, 13)}ดูแบบเรียบ · อ่านอย่างเดียว</span>
      <span class="b n num">11 สไลด์</span>
      <span class="b n num">1920×1080</span>
      <span class="b n">แบรนด์ SEO PRIME</span>
    </div>
    <div style="display: grid; grid-template-columns: 222px 1fr; gap: 16px; margin-top: 14px">
      <section class="card" style="padding: 7px; height: 660px; overflow: hidden">
        ${NAMES.map(
          (t, i) => html`
            <div style="display: flex; align-items: center; gap: 10px; padding: 8px; border-radius: 14px;
                    ${i ? '' : 'background:#eeedff'}">
              ${mini(i ? (i === 2 ? 'scores' : 'text') : 'cover', !i)}
              <span style="line-height: 1.35; min-width: 0">
                <span class="cap num" style="display: block">${i + 1}</span>
                <span style="display: block; font-size: 13px; font-weight: 500; white-space: nowrap">${t}</span>
              </span>
            </div>
          `,
        ).join('')}
      </section>
      <div>
        <div class="stagew"
            style="position: relative; height: 413px; border-radius: 16px; overflow: hidden; background: #fff;
                box-shadow: 0 24px 60px -30px rgba(47,47,47,.6)">
          <div class="slide" style="position: absolute; inset: 0">
            <i style="position: absolute; inset: 0 auto 0 0; width: 9px; background: #2f2f2f"></i>
            <i style="position: absolute; right: -59px; top: -74px; width: 250px; height: 250px;
                    border-radius: 50%;
                    background: radial-gradient(circle,rgba(189,188,255,.55),transparent 65%)"></i>
            <div style="position: absolute; right: 30px; top: 28px; display: flex; align-items: center;
                    gap: 7px; font-weight: 600">
              <svg width="26" height="26" viewBox="0 0 44 44">
                <rect width="44" height="44" rx="13" fill="#2f2f2f" />
                <path d="M12 30l8-9 5 5 8-11M26 14h8v8" fill="none" stroke="#31fb4c" stroke-width="3.6"
                    stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              SEO PRIME
            </div>
            <div style="position: absolute; left: 44px; top: 40px; right: 44px">
              <div style="display: flex; align-items: center; gap: 8px; font-size: 13px;
                      letter-spacing: .14em; color: #475569">
                <i style="width: 22px; height: 4px; border-radius: 4px; background: #31fb4c"></i>
                SEO AUDIT REPORT
              </div>
              <h2 style="font-size: 35px; font-weight: 600; margin-top: 18px">baanphakafe.example</h2>
              <div style="display: flex; gap: 30px; margin-top: 14px">
                <p style="flex: 1; font-size: 16px; color: #475569">ตรวจสุขภาพเว็บไซต์ · ร้านบ้านผ้ากาแฟ</p>
                <div style="position: relative; width: 176px; height: 176px">
                  <svg width="176" height="176" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#f1f5f9" stroke-width="12" />
                    <circle class="cv" cx="60" cy="60" r="50" fill="none" stroke="#f59e0b" stroke-width="12"
                        stroke-linecap="round" stroke-dasharray="232.5 314.2" transform="rotate(-90 60 60)" />
                  </svg>
                  <div style="position: absolute; inset: 0; display: flex; flex-direction: column;
                          align-items: center; justify-content: center">
                    <b class="num" style="font-size: 46px; line-height: 1.05">74</b>
                    <span class="cap">คะแนนรวม</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="num"
                style="position: absolute; left: 44px; bottom: 26px; color: #475569; font-size: 13px">
              ตรวจ 24 ธันวาคม 2569 · 148 หน้า
            </div>
            <div class="num"
                style="position: absolute; right: 30px; bottom: 22px; color: #475569; font-size: 13px">
              1 / 11
            </div>
          </div>
        </div>
        <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 14px">
          <div class="num" style="display: flex; align-items: center; gap: 8px; font-weight: 600">
            <span class="btn o" style="width: 36px; height: 36px; padding: 0; justify-content: center">
              ${ic(I.left)}
            </span>
            1 / 11
            <span class="btn o" style="width: 36px; height: 36px; padding: 0; justify-content: center">
              ${ic(I.right)}
            </span>
          </div>
          <div style="display: flex; gap: 5px">
            ${NAMES.concat(['', ''])
              .map(
                (_, i) =>
                  html`
                    <i style="width: ${i ? 8 : 24}px; height: 8px; border-radius: 9px;
                            background: ${i ? '#e2e8f0' : '#6c68e8'}"></i>
                  `,
              )
              .join('')}
          </div>
          <span class="btn" style="height: 36px; font-size: 13px">${ic(I.save)}PNG แผ่นนี้</span>
        </div>
        <div class="tile" style="margin-top: 12px; padding: 10px 14px">
          <span class="cap">ตัวเลขในกราฟและการ์ดดึงจากผลตรวจ · ตัวเลขที่พิมพ์ในข้อความ ระบบเทียบกับผลตรวจให้</span>
        </div>
      </div>
    </div>
  </main>
`;
const line = (a, c) => html`
  <div class="tile"
      style="display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 9px 14px;
          border-color: #e8ebf2; background: #fafaff">
    <span style="font-size: 13px">${a}</span>
    ${c}
  </div>
`;
const sel = (t, v) => html`
  <div style="flex: 1">
    <div style="font-size: 13px; font-weight: 500; margin-bottom: 5px">${t}</div>
    <div class="btn o sl" style="width: 100%; height: 40px; justify-content: space-between; font-weight: 400">
      ${v}
      ${ic(I.down, 15)}
    </div>
  </div>
`;
const SHARE = html`
  <div style="position: absolute; inset: 0; background: rgba(47,47,47,.45); z-index: 6">
    <div class="dlg"
        style="position: absolute; left: 380px; top: 150px; width: 520px; border-radius: 22px;
            background: #fff; padding: 22px; display: flex; flex-direction: column; gap: 13px;
            box-shadow: 0 30px 70px -20px rgba(47,47,47,.5)">
      <div style="display: flex; align-items: center; gap: 13px">
        <span class="box i" style="width: 46px; height: 46px; border-radius: 14px">${ic(I.link2, 22)}</span>
        <div>
          <b style="font-size: 17px; font-weight: 600">ส่งเด็คให้ลูกค้า</b>
          <div class="cap">ลิงก์แสดงเวอร์ชันล่าสุดของเด็คนี้เสมอ</div>
        </div>
      </div>
      <div style="font-weight: 600">
        ลิงก์สาธารณะ <span class="cap" style="font-weight: 400">· เปิดได้ไม่ต้อง login</span>
      </div>
      <div class="lk" style="display: none; gap: 8px">
        <div class="btn o num" style="flex: 1; height: 44px; font-weight: 400; background: #fff">
          https://report.example.com/s/kafe-7mq2x9
        </div>
        <span class="btn pri cp" style="height: 44px; width: 112px; justify-content: center">
          ${ic(I.copy)}คัดลอก
        </span>
      </div>
      <div style="display: flex; gap: 12px">
        ${sel('หมดอายุใน', '30 วัน')}
        ${sel('ดาวน์โหลด PDF', 'ดูอย่างเดียว')}
      </div>
      <div class="cap st">หมดอายุ 23 ม.ค. 2570 · ดูอย่างเดียว</div>
      <div class="mk0">
        ${line('ยังไม่มีลิงก์สาธารณะ', '<span class="btn pri mklink" style="height:36px;font-size:13px;border-radius:10px">สร้างลิงก์สาธารณะ</span>')}
      </div>
      <div class="sts" style="display: none; gap: 10px">
        <div class="tile" style="flex: 1; padding: 9px 14px; border-color: #e8ebf2; background: #fafaff">
          <span class="cap">อายุลิงก์</span>
          <div class="num" style="font-weight: 600">24 ธ.ค. → 23 ม.ค.</div>
          <i class="bar" style="height: 6px; margin-top: 7px">
            <i style="width: 2%; background: #2f2f2f"></i>
          </i>
        </div>
        <div class="tile" style="flex: 1; padding: 9px 14px; border-color: #e8ebf2; background: #fafaff">
          <span class="cap">ลูกค้าเปิดดู</span>
          <div style="display: flex; align-items: baseline; gap: 8px">
            <b class="num" style="font-size: 22px; line-height: 1.3; font-weight: 600">0</b>
            <span class="cap">ยังไม่เปิด</span>
          </div>
        </div>
      </div>
    </div>
  </div>
`;

export default {
  points: [
    {
      /* 1 ข้อสรุปของ AI มาทีละข้อ ตัวเลขของแต่ละข้อตรงกับที่ตรวจเจอในการ์ดคะแนนด้านบน */
      set(ui) {
        const card = ui.$$('.colm')[1].children[1];
        ui.hide(card.lastElementChild.children);
        const s = card.querySelector('.ch > .tile');
        ui.hide([s.querySelector('path'), s.lastElementChild]);
      },
      async run(ui) {
        const [cats, card] = ui.$$('.colm')[1].children,
          tiles = [...card.lastElementChild.children],
          pill = [...cats.querySelectorAll('.tile > .b')],
          from = [pill[1], pill[2], pill[0]],
          s = card.querySelector('.ch > .tile');
        await ui.look([45.55, 45.7, 52.97, 53.17]);
        for (const [i, t] of tiles.entries()) {
          const v = t.querySelector('span.num'),
            n = +v.textContent,
            ev = t.querySelectorAll('.ev');
          ui.hide(ev);
          v.textContent = n < 10 && n % 1 ? '0.0' : '0';
          await Promise.all([
            ui.ring(from[i], { hold: 600, pad: 4 }),
            (async () => {
              await ui.wait(260);
              await Promise.all([
                ui.show(t, { ms: 380 }),
                ui.count(v, n, { ms: 520, fmt: (x) => (n % 1 ? x.toFixed(1) : String(Math.round(x))) }),
              ]);
              await ui.show(ev, { from: 'up', ms: 260, gap: 70 });
            })(),
          ]);
        }
        await Promise.all([
          ui.look([45.55, 58.16, 52.97, 40.71]),
          (async () => {
            await ui.wait(300);
            await ui.draw(s.querySelector('path'), { ms: 420 });
          })(),
        ]);
        await Promise.all([
          ui.show(s.lastElementChild, { from: 'fade', ms: 200 }),
          ui.count(s.lastElementChild, 82, { from: 74, ms: 480, fmt: (x) => String(Math.round(x)) }),
        ]);
        await ui.wait(400);
      },
    },
    {
      /* 2 เปิดหน้าเทียบ เห็นคะแนนก่อนแก้กับหลังแก้คู่กัน */
      set(ui) {
        const c = ui.$$('.colm')[0].children[0];
        ui.css(c.querySelectorAll('circle')[1], { strokeDasharray: '0 414.7', visibility: 'hidden' });
        ui.text(c.querySelector('b'), '0');
        ui.css(c.querySelectorAll('.bar i'), { transform: 'scaleX(0)', transformOrigin: 'left' });
        ui.hide(c.querySelector('.b.g'));
      },
      async run(ui) {
        const c = ui.$$('.colm')[0].children[0],
          bars = [...c.querySelectorAll('.bar i')],
          arc = c.querySelectorAll('circle')[1];
        arc.style.visibility = '';
        await Promise.all([
          ui.tween(arc, { strokeDasharray: '306.9px, 414.7px' }, { ms: 900 }),
          ui.count(c.querySelector('b'), 74, { ms: 800, fmt: (x) => String(Math.round(x)) }),
          ui.tween(bars, { transform: 'none' }, { ms: 700, gap: 160 }),
        ]);
        await ui.show(c.querySelector('.b.g'), { from: 'scale', ms: 240 });
        await ui.click(c.lastElementChild);
        const m = page(ui, COMPARE),
          arc2 = (q) => ui.css(q, { strokeDasharray: '0 326.7', visibility: 'hidden' });
        arc2(m.querySelector('circle.r1'));
        arc2(m.querySelector('circle.r2'));
        ui.text(m.querySelectorAll('.r1n,.r2n'), '0');
        ui.hide([m.querySelector('.go'), m.querySelector('.up'), ...m.querySelectorAll('.spot')]);
        ui.css(m.querySelectorAll('.now'), { transform: 'scaleX(0)', transformOrigin: 'left' });
        const turn = async (k, n, ms) => {
          const a = m.querySelector('circle.' + k);
          a.style.visibility = '';
          await Promise.all([
            ui.tween(a, { strokeDasharray: `${(n * 3.267).toFixed(1)}px, 326.7px` }, { ms }),
            ui.count(m.querySelector(`.${k}n`), n, { ms, fmt: (x) => String(Math.round(x)) }),
          ]);
        };
        await Promise.all([
          ui.show(m, { from: 'fade', ms: 220 }),
          ui.rest(),
          ui.look(m.querySelector('.sum'), { pad: 0.7 }),
        ]);
        await turn('r1', 66, 600);
        await Promise.all([
          (async () => {
            await ui.draw(m.querySelector('.go'), { ms: 420 });
            await ui.show(m.querySelector('.up'), { from: 'scale', ms: 220 });
          })(),
          (async () => {
            await ui.wait(260);
            await turn('r2', 74, 800);
          })(),
          (async () => {
            await ui.wait(620);
            await ui.show(m.querySelectorAll('.spot'), { ms: 300, gap: 130 });
          })(),
          ui.tween(m.querySelectorAll('.now'), { transform: 'none' }, { ms: 500, gap: 60 }),
        ]);
        await ui.wait(500);
      },
    },
    {
      /* 3 เปิดรายงานสไลด์ แล้วสร้างลิงก์ส่งให้ลูกค้า */
      async run(ui) {
        await ui.click(
          ui.$$('.btn.pri').find((b) => b.textContent.includes('รายงานสไลด์')),
          { stay: 60, after: 40 },
        );
        const m = page(ui, DECK),
          cv = m.querySelector('.cv');
        ui.css(cv, { strokeDasharray: '0 314.2' });
        await Promise.all([
          ui.show(m, { from: 'fade', ms: 220 }),
          ui.look([21, 4.4, 78, 67.4]),
          ui.tween(cv, { strokeDasharray: '232.5px, 314.2px' }, { ms: 900 }),
        ]);
        await ui.click(m.querySelector('.share'), { stay: 60, after: 40 });
        ui.text(m.querySelector('.eb'), 'SEO AUDIT · SLIDE STUDIO');
        const d = ui.add(m.parentNode, SHARE),
          q = (s) => d.querySelector(s);
        await Promise.all([
          ui.show(d, { from: 'fade', ms: 180 }),
          ui.show(q('.dlg'), { from: 'scale', ms: 240 }),
          ui.look([28.6, 16.7, 42.8, 50]),
        ]);
        await ui.click(q('.mklink'), { stay: 60, after: 40 });
        await ui.flip(
          [...q('.dlg').children].filter((e) => !/lk|mk0|sts/.test(e.className)),
          () => {
            ui.gone(q('.mk0'));
            q('.lk').style.display = q('.sts').style.display = 'flex';
            ui.css(d.querySelector('.sl'), { opacity: '.5' });
            ui.run([q('.lk'), q('.sts')], { opacity: [0, 0, 1] }, { ms: 420 }).catch(() => {});
            ui.text(q('.st'), 'หมดอายุ 23 ม.ค. 2570 · ดูอย่างเดียว · เปลี่ยนแล้วมีผลกับลิงก์เดิมทันที');
          },
          { ms: 360 },
        );
        await ui.click(q('.cp'), { stay: 60, after: 20 });
        ui.html(q('.cp'), ic(I.check) + 'คัดลอกแล้ว');
        ui.css(q('.cp'), { background: '#31fb4c', color: '#2f2f2f' });
        await Promise.all([ui.rest(), ui.wait(500)]);
      },
    },
  ],
};
