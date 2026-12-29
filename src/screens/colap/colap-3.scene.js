// colap: แชทที่ทำหน้าเว็บให้ แล้วเปิดดูข้าง ๆ
import { html } from '../../js/core/html.js';

const narrow = (ui) => ui.isSmall(),
  esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
/* the end of welcome/index.html, lines 83 to 126: the first 22 are there already, the rest is being
   written */
const man = (x) => [
  `      <g transform="translate(${x} 30)">`,
  '        <path d="M0 96V66h52v30z"/>',
  '        <circle cx="26" cy="21" r="15"/>',
  '      </g>',
];
const CODE = [
  '  <svg hidden>',
  '    <symbol id="team">',
  '      <circle cx="312" cy="62" r="70"/>',
  ...man(218),
  ...man(268),
  ...man(318),
  '    </symbol>',
  '  </svg>',
  '  <header class="hero">',
  '    <p>ลานไม้ สตูดิโอ</p>',
  '    <h1>ยินดีต้อนรับ<br>เข้าทีมของเรา</h1>',
  '    <svg><use href="#team"/></svg>',
  '  </header>',
  '  <section class="week">',
  '    <h2>สัปดาห์แรกของคุณ</h2>',
  '    <div id="days"></div>',
  '  </section>',
  '  <template id="day">',
  '    <div class="day">',
  '      <span class="date"></span>',
  '      <strong></strong>',
  '      <small></small>',
  '    </div>',
  '  </template>',
  '  <section class="prep">',
  '    <h2>เตรียมมาในวันแรก</h2>',
  '    <ul>',
  '      <li>บัตรประชาชน</li>',
  '      <li>สมุดบัญชี</li>',
  '      <li>รูปถ่าย</li>',
  '    </ul>',
  '  </section>',
  '  <script src="schedule.js"></script>',
  '</body>',
  '</html>',
];
const HAVE = 22,
  FIRST = 126 - CODE.length + 1;
const line = (i) => html`
  <div style="display: flex; gap: 11px; white-space: pre">
    <span class="num" style="width: 28px; flex: none; text-align: right; color: oklch(0.72 0 0)">
      ${FIRST + i}
    </span>
    <span>${esc(CODE[i])}</span>
  </div>
`;

/* what the assistant did in the first turn: icon, colour, name, detail, what came out, seconds so far */
const STEPS = [
  ['gl', 'blue', 'ค้นเว็บ', '“งานวันแรก ควรบอกอะไร”', '8 เว็บ'],
  ['fi', 'aqua', 'อ่านหน้าเว็บ', 'firstday.example', ''],
  ['fi', 'aqua', 'อ่านหน้าเว็บ', 'onboarding.example', ''],
  ['gl', 'blue', 'ค้นเว็บ', '“เว็บอ่านง่ายบนมือถือ”', '6 เว็บ'],
  ['fi', 'aqua', 'อ่านหน้าเว็บ', 'easyread.example', ''],
  ['pn', 'magenta', 'เขียนไฟล์', 'index.html', '118 บรรทัด'],
  ['pn', 'magenta', 'เขียนไฟล์', 'style.css', '88 บรรทัด'],
  ['pn', 'magenta', 'เขียนไฟล์', 'schedule.js', '31 บรรทัด'],
];
const sum = (n) => {
  const c = (k) => STEPS.slice(0, n).filter((s) => s[0] === k).length,
    l = [
      [c('gl'), 'ค้นเว็บ', 'ครั้ง'],
      [c('fi'), 'อ่าน', 'หน้า'],
      [c('pn'), 'เขียน', 'ไฟล์'],
    ];
  return l
    .filter((x) => x[0])
    .map((x) => `${x[1]} ${x[0]} ${x[2]}`)
    .join(' · ');
};

export default {
  points: [
    {
      /* 1 AI เขียนไฟล์ให้เห็นทีละบรรทัด เสร็จแล้วกลายเป็นหน้าเว็บจริงข้างแชท */
      set(ui) {
        const k = [...ui.$('.ms').children],
          tray = k[8];
        ui.hide(k.slice(9));
        ui.hide('.pv .tabs');
        ui.hide('.pg');
        tray.dataset.was = tray.innerHTML;
        ui.html(
          tray,
          html`
            <svg style="color: var(--magenta)"><use href="#pn" /></svg>
            กำลังเขียนไฟล์
            <span class="m">welcome/index.html</span>
            <span class="r num"><span class="sec">1 วิ</span> <svg><use href="#dn" /></svg></span>
          `,
        );
        const sub = ui.$('.fh small');
        sub.dataset.was = sub.textContent;
        ui.text(sub, 'กำลังเขียนสด · welcome/index.html');
        ui.text('.fr.on .r', 'กำลังเขียน');
        const p = ui.box('.pg'),
          f = ui.box('.fp');
        ui.css('.fp', { position: 'relative' });
        ui.add(
          '.fp',
          html`
            <div class="lv"
                style="position: absolute; left: ${(p.x - f.x) * 12.8}px; top: ${p.y * 8}px;
                    width: ${p.w * 12.8}px; height: ${p.h * 8}px; border: 1px solid var(--gbs);
                    border-radius: 12px; overflow: hidden; background: #fff; display: flex;
                    flex-direction: column; font-size: 13px">
              <div style="flex: none; height: 33px; display: flex; align-items: center; gap: 7px;
                      padding: 0 12px; border-bottom: 1px solid var(--gb); background: oklch(0.975 0 0)">
                <svg style="width: 14px; height: 14px; color: #d9541e"><use href="#code" /></svg>
                <code>index.html</code>
                <span class="m">· html</span>
                <span class="m num" style="margin-left: auto">
                  <b class="ph" style="font-weight: 500; color: var(--fg)">กำลังเขียน</b> · <span class="ln">
                    ${FIRST + HAVE - 1}
                  </span> บรรทัด
                </span>
              </div>
              <div class="cd"
                  style="flex: 1; min-height: 0; overflow: hidden; display: flex; flex-direction: column;
                      justify-content: flex-end; padding: 0 10px 10px 6px;
                      font: 400 13px/21px 'JetBrains Mono',Anuphan">
                ${CODE.slice(0, HAVE)
                  .map((x, i) => line(i))
                  .join('')}
              </div>
            </div>
          `,
        );
        ui.camera.look(narrow(ui) ? [67.9, 62.6, 32, 36.2] : [67.9, 37.4, 32, 61.4]);
      },
      async run(ui) {
        const k = [...ui.$('.ms').children],
          tray = k[8],
          cur = ui.add(
            '.cd',
            html`
              <i style="flex: none; width: 7px; height: 15px; margin: -18px 0 3px 39px; border-radius: 1px;
                      background: var(--magentaf); visibility: hidden"></i>
            `,
          );
        await ui.wait(120);
        ui.count('.sec', 9, { from: 1, ms: 1900, fmt: (n) => `${Math.round(n)} วิ` }).catch(() => {});
        for (let i = HAVE; i < CODE.length; i++) {
          const e = ui.add('.cd', line(i), cur);
          cur.style.visibility = '';
          cur.style.marginLeft = `${39 + e.lastElementChild.getBoundingClientRect().width / ui.unit() + 3}px`;
          ui.text('.ln', FIRST + i);
          await ui.wait(82);
        }
        ui.del(cur);
        ui.text('.ph', 'กำลังบันทึก');
        await ui.wait(380);
        /* the saved file opens as a page */
        const sub = ui.$('.fh small');
        ui.text(sub, sub.dataset.was);
        ui.text('.fr.on .r', '126 บรรทัด');
        ui.html(tray, tray.dataset.was);
        ui.css('.pv .tabs', { visibility: '' });
        await Promise.all([ui.show('.pg', { from: 'fade', ms: 380 }), ui.leave('.lv', { ms: 380 })]);
        ui.del('.lv');
        await ui.wait(150);
        const say = k[9],
          t = say.textContent;
        if (narrow(ui)) {
          ui.css(k.slice(9), { visibility: '' });
          await ui.ring('.prep', { pad: 4, hold: 1000 });
          await ui.look([67.9, 37.4, 32, 36.2]);
          await ui.wait(300);
          return;
        }
        say.textContent = '';
        say.style.visibility = '';
        await ui.look([25.3, 33, 74.6, 66]);
        await ui.type(say, t, { per: 20 });
        await ui.show(k.slice(10), { from: 'fade', ms: 200, gap: 60 });
        await ui.ring('.prep', { pad: 4, hold: 950 });
      },
    },
    {
      /* 2 งานแต่ละอย่างที่ AI ทำโผล่ทีละบรรทัด ตัวเลขสรุปนับตาม แล้วพับเก็บเหลือบรรทัดเดียว */
      set(ui) {
        const k = [...ui.$('.ms').children],
          tray = k[2],
          n = narrow(ui);
        ui.gone(k.slice(3));
        ui.hide('.fp');
        ui.css(tray, { height: 'auto', flexWrap: 'wrap', rowGap: '0' });
        ui.html(
          tray,
          html`
            <svg class="ic" style="color: var(--blue)"><use href="#gl" /></svg>
            ${n ? '' : '<b class="nw" style="font-weight:500">กำลังค้นเว็บ</b>'}
            <span class="hd${n ? '' : ' m'}">${n ? 'กำลังค้นเว็บ' : ''}</span>
            <span class="r num" style="height: 40px">
              <span class="sec">1 วิ</span> <svg style="transform: rotate(180deg)"><use href="#dn" /></svg>
            </span>
            <div class="ls"
                style="flex: 0 0 100%; position: relative; padding: 3px 0 9px 19px;
                    border-top: 1px solid var(--gb)">
              <i style="position: absolute; left: 7px; top: 15px; bottom: 20px; width: 1px;
                      background: var(--gbs)"></i>
            </div>
          `,
        );
        ui.camera.look(n ? [25.5, 20.2, 25.6, 20] : [25.3, 21.9, 41.9, 36.6]);
      },
      async run(ui) {
        const k = [...ui.$('.ms').children],
          tray = k[2],
          n = narrow(ui),
          now = { gl: 'กำลังค้นเว็บ', fi: 'กำลังอ่านหน้าเว็บ', pn: 'กำลังเขียนไฟล์' };
        await ui.wait(100);
        ui.count('.sec', 48, { from: 1, ms: 3300, fmt: (x) => `${Math.round(x)} วิ` }).catch(() => {});
        for (let i = 0; i < STEPS.length; i++) {
          const [ic, c, name, what, out] = STEPS[i];
          if (!n) ui.text('.nw', now[ic]);
          const u = tray.querySelector('.ic');
          u.style.color = `var(--${c})`;
          u.firstElementChild.setAttribute('href', '#' + ic);
          const e = ui.add(
            '.ls',
            html`
              <div style="position: relative; height: 26px; width: ${n ? '271px' : 'auto'}; display: flex;
                      align-items: center; gap: 7px; font-size: 13px">
                <i style="position: absolute; left: -16px; top: 8px; width: 9px; height: 9px;
                        border-radius: 50%; background: var(--${c}); box-shadow: 0 0 0 2px #fff"></i>
                <svg style="width: 14px; height: 14px; color: var(--mfg)"><use href="#${ic}" /></svg>
                ${name}
                <span class="m">
                  ${ic === 'pn' ? `<code style="font-size: 13px">${n ? '' : 'welcome/'}${what}</code>` : what}
                </span>
                <span class="m num" style="margin-left: auto">${out}</span>
              </div>
            `,
          );
          if (n && i === 3) ui.camera.look([25.5, 35.6, 25.6, 20]);
          await ui.run([e], { height: ['0px', '26px'], opacity: [0, 1] }, { ms: 190 });
          if (i === 7) ui.show('.fp', { from: 'fade', ms: 320 }).catch(() => {});
          ui.text('.hd', sum(i + 1));
          await ui.wait(n ? 150 : 200);
        }
        if (!n) ui.del('.nw');
        ui.cls('.hd', '', 'm');
        const u = tray.querySelector('.ic');
        u.style.color = 'var(--blue)';
        u.firstElementChild.setAttribute('href', '#gl');
        await ui.wait(250);
        if (n) await ui.look([25.5, 20.2, 25.6, 20]);
        /* folded, one line still says it all */
        await ui.click(
          n ? '.hd' : tray.querySelector('.r'),
          n ? { x: 0.9, y: 0.7, still: true } : { x: 0.82, still: true },
        );
        const ls = ui.$('.ls'),
          h = ls.getBoundingClientRect().height / ui.unit();
        ls.style.overflow = 'hidden';
        tray.querySelector('.r svg').style.transform = '';
        await ui.run(
          [ls],
          {
            height: [`${h}px`, '0px'],
            paddingTop: ['3px', '0px'],
            paddingBottom: ['9px', '0px'],
            opacity: [1, 0],
          },
          { ms: 240 },
        );
        ui.del(ls);
        ui.css(tray, { height: '' });
        k.slice(3).forEach((e) => {
          e.style.display = '';
        });
        ui.rest().catch(() => {});
        await Promise.all([
          ui.show(k.slice(3), { from: 'fade', ms: 260, gap: 35 }),
          n ? null : ui.look([25.3, 21.9, 41.9, 27.3]),
        ]);
        await ui.ring('.hd', { pad: 4, hold: 1000 });
      },
    },
  ],
};
