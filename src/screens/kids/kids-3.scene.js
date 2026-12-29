// Kids Practice: อ่านโน้ต + เกมทายเวลา
import { html } from '../../js/core/html.js';

const NOTE = (y) => html`
  <ellipse cx="170" cy="${y}" rx="11" ry="8" transform="rotate(-20 170 ${y})" fill="#2457D6" />
  <path d="M180 ${y - 2}V${y - 42}" stroke="#2457D6" stroke-width="3" stroke-linecap="round" />
`;
const STAFF = html`
  <path d="M16 24H284M16 36H284M16 48H284M16 60H284M16 72H284" stroke="#334155" stroke-width="1.5" />
  <text x="22" y="72" font-family="Noto Music" font-size="50" fill="#172033">𝄞</text>
`;
export default {
  points: [
    {
      /* 1 ตอบข้อ 3 แผ่นที่ 3 ลง Chuck เดินตาม ไปต่อ ตอบข้อ 4 แผ่นที่ 4 ลง */
      touch: true,
      set(ui) {
        const p = ui.$$('.pk i');
        ui.cls([p[2], p[3]], '', 'd');
        ui.css('.br .mas', { left: '78.7px' });
        ui.text('.qp b', 'ข้อ 3 จาก 6');
        ui.text('.qp span', 'สะพาน 2/6 แผ่น');
        ui.html('.vis svg', STAFF + NOTE(66));
        ui.cls('.op .on', '', 'on');
        ['ฟา', 'ลา', 'โด', 'เร'].forEach((t, i) => ui.text(ui.$$('.op span')[i], t));
        ui.gone(['.fb', '.go']);
        ui.add(
          '.qb',
          html`
            <span class="go idk"
                style="background: #fff; color: #1d4ed8; box-shadow: inset 0 0 0 1.5px #64748b">
              ยังไม่รู้
            </span>
          `,
        );
      },
      async run(ui) {
        const small = innerWidth < 700,
          o = ui.$$('.op span'),
          p = ui.$$('.pk i'),
          bridge = [3.2, 8.8, 28.6, 24.4],
          ask = [3.2, 33, 28.6, 40.5];
        const plank = async (n) => {
          /* แผ่นใหม่หล่นลงช่อง แล้ว Chuck เลื่อนไปยืนบนแผ่นนั้น */
          ui.cls(p[n - 1], 'd');
          ui.text('.qp span', `สะพาน ${n}/6 แผ่น`);
          await Promise.all([
            ui.run(
              [p[n - 1]],
              [
                { transform: 'translateY(-26px)', opacity: 0 },
                { transform: 'none', opacity: 1, offset: 0.7 },
                { transform: 'translateY(-3px)', offset: 0.85 },
                { transform: 'none' },
              ],
              { ms: 420 },
            ),
            ui.tween('.br .mas', { left: 78.7 + (n - 2) * 47.65 + 'px' }, { ms: 460 }),
          ]);
        };
        const answer = async (i, n) => {
          await ui.click(o[i]);
          ui.cls(o[i], 'on');
          ui.gone('.idk');
          ui.css(['.fb', '.go:not(.idk)'], { display: '' });
          if (small || n === 4) await ui.look(bridge);
          await plank(n);
        };
        await ui.look(small ? ask : [3.2, 8.8, 28.6, 83.6]);
        await answer(0, 3);
        if (small) {
          await ui.ring('.qp span', { pad: 4, hold: 700 });
          return ui.wait(300);
        }
        await ui.click('.go:not(.idk)', { after: 60 });
        /* ข้อ 4 */
        ui.cls(o[0], '', 'on');
        ui.text('.qp b', 'ข้อ 4 จาก 6');
        ui.html('.vis svg', STAFF + NOTE(60));
        ['โด', 'มี', 'ซอล', 'ที'].forEach((t, i) => ui.text(o[i], t));
        ui.gone(['.fb', '.go:not(.idk)']);
        ui.css('.idk', { display: '' });
        await ui.show('.vis svg', { from: 'fade', ms: 220 });
        await answer(2, 4);
        await Promise.all([ui.rest(), ui.ring('.qp span', { pad: 4, hold: 700 })]);
      },
    },
    {
      /* 2 ตอบพลาด ได้คำใบ้ให้นับทีละ 5 นาที นับบนหน้าปัด แล้วตอบใหม่ถูก */
      touch: true,
      set(ui) {
        const g = ui.$$('.app')[2];
        ui.text(g.querySelectorAll('.pm b')[1], '2 ข้อ');
        ui.cls('.ca .ok', '', 'ok');
        ui.cls('.pf.ok', '', 'ok');
        ui.text(g.querySelector('.pf'), 'บวกนาทีไปจากเวลาเริ่ม แล้วเลือกเวลาเสร็จ');
        ui.hide(g.querySelector('.btn.primary'));
        ui.css('.cq', { position: 'relative' });
      },
      async run(ui) {
        const g = ui.$$('.app')[2],
          a = ui.$$('.ca span'),
          say = g.querySelector('.pf'),
          next = g.querySelector('.btn.primary'),
          svg = g.querySelector('.cq svg');
        const small = innerWidth < 700;
        if (!small) await ui.look([69.3, 31.9, 26.4, 56.9]);
        await ui.click(a[0]);
        ui.css(a[0], { background: '#fef3c7', borderColor: '#b45309', color: '#78350f' });
        ui.html(say, 'ลองใหม่ได้ นับต่อจาก 16:00<br>ทีละ 5 นาที ให้ครบ 15 นาที');
        await ui.show(say, { from: 'fade', ms: 260 });
        /* นิ้วนับบนหน้าปัด: 5 10 15 */
        for (let i = 1; i <= 3; i++) {
          const r = (i * Math.PI) / 6,
            x = 90 + 82 * Math.sin(r),
            y = 90 - 82 * Math.cos(r);
          await ui.to(svg, { x: x / 180, y: y / 180, ms: i === 1 ? 480 : 260 });
          ui.add(
            svg.parentElement,
            html`
              <b class="n5"
                  style="position: absolute; left: ${(x / 180) * 148}px; top: ${(y / 180) * 148}px;
                      transform: translate(-50%,-50%); min-width: 30px; height: 26px; padding: 0 6px;
                      border-radius: 13px; background: #3730a3; color: #fff; font-size: 14px;
                      line-height: 26px; text-align: center">
                ${i * 5}
              </b>
            `,
          );
          await ui.tap();
        }
        await ui.click(a[1]);
        ui.css(a[0], { background: '', borderColor: '', color: '' });
        ui.cls(a[1], 'ok');
        ui.cls(say, 'ok');
        ui.text(say, 'ใช่เลย! 16:00 บวก 15 นาที เป็น 16:15');
        ui.css(next, { visibility: '' });
        if (small) await ui.look([69.3, 55.4, 26.4, 33]);
        await Promise.all([
          ui.show([say, next], { from: 'fade', ms: 260 }),
          ui.leave('.n5', { ms: 260 }),
          ui.rest(),
        ]);
        await ui.wait(600);
      },
    },
  ],
};
