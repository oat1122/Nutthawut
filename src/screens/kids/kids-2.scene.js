// Kids Practice: ซ้อมเปียโน + แลกดาว
import { html } from '../../js/core/html.js';

const mmss = (n) => {
  const t = Math.round(n);
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
};
const svg = (d) => `<svg class="i s" viewBox="0 0 24 24">${d}</svg>`;
const MIC = svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
  CLOCK = svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  EAR = svg('<path d="M6 9a6 6 0 0 1 12 0c0 4-5 4-5 8a3 3 0 0 1-6 0m3-8a2 2 0 0 1 4 0c0 2-3 2-3 5"/>');
const PIANO = '<svg class="a "><use href="#chuckPiano"/></svg>',
  SLEEPY = html`
    <svg class="a" viewBox="4 6 112 112">
      <use href="#body" />
      <use href="#chuckHead" />
      <path d="M39 41c2 5 10 5 12 0M69 41c2 5 10 5 12 0" fill="none" stroke="#33211A" stroke-width="3.4"
          stroke-linecap="round" />
      <path d="M55 64q5 3 10 0" fill="none" stroke="#4A2F22" stroke-width="2.6" stroke-linecap="round" />
      <use href="#scarf" />
    </svg>
  `;
export default {
  points: [
    {
      /* 1 เสียงเปียโนหยุด มีแต่เสียงอื่น: เวลาหยุดเดิน พอเปียโนกลับมาจึงนับต่อ */
      touch: true,
      set(ui) {
        ui.text('.lp .time', '18:20');
        ui.text('.pace p b', '01:40');
        ui.css('.pace .bar i', { width: '83.3%' });
        ui.$$('.strip i').forEach((e, i) => {
          e.className = i < 11 ? 'p' : 'w';
        });
      },
      async run(ui) {
        const small = innerWidth < 700,
          time = ui.$('.lp .time'),
          left = ui.$('.pace p b'),
          bar = ui.$('.pace .bar i'),
          chip = ui.$('.bud .chip'),
          face = ui.$('.bud .mas'),
          say = ui.$('.det p'),
          eq = ui.$('.eq'),
          strip = ui.$('.strip');
        const beat = [1, 0.42, 0.86, 0.5],
          bars = [...eq.children];
        ui.css(bars, { transformOrigin: 'bottom' });
        const music = (n) =>
          ui.run(
            bars,
            (e, i) => ({
              transform: Array.from(
                { length: n * 4 + 1 },
                (_, k) => `scaleY(${k === 0 || k === n * 4 ? 1 : beat[(k + i * 3) % 4]})`,
              ),
            }),
            { ms: n * 700, ease: 'linear' },
          );
        /* หนึ่งก้อน = 5 วินาที: รู้ผลแล้วเปลี่ยนสี แล้วก้อนใหม่ต่อท้าย */
        const clip = (v) => {
          const last = strip.lastElementChild;
          last.className = v === 'piano' ? 'p' : '';
          if (v === 'other') ui.css(last, { background: 'var(--star)' });
          ui.del(strip.firstElementChild);
          ui.add(strip, '<i class="w"></i>');
        };
        const credit = async (from) => {
          clip('piano');
          await Promise.all([
            ui.tween(bar, { width: (from + 5 - 600) / 6 + '%' }, { ms: 420 }),
            ui.count(time, from + 5, { from, ms: 420, fmt: mmss }),
            ui.count(left, 1195 - from, { from: 1200 - from, ms: 420, fmt: mmss }),
          ]);
        };
        const hear = (icon, label, bg, ink, line) => {
          ui.html(chip, icon + label);
          ui.css(chip, { background: bg, color: ink });
          ui.text(say, line);
        };
        await Promise.all([
          ui.look(small ? [3.4, 10.4, 28.2, 45.8] : [3.4, 10.4, 28.2, 69.6]),
          music(2),
          (async () => {
            await ui.wait(700);
            await credit(1100);
          })(),
        ]);
        /* ได้ยินเสียงอื่น */
        clip('other');
        hear(
          EAR,
          'ยังไม่ได้ยินเสียงเปียโน',
          'var(--star-soft)',
          'var(--star-ink)',
          'ได้ยินเสียงอื่น ลองเล่นเปียโนให้ Chuck ฟังนะ 0:05',
        );
        ui.gone(eq);
        const grace = ui.add(
          '.det',
          '<div class="bar"><i style="width:50%;background:var(--star)"></i></div>',
          strip,
        );
        await ui.tween(grace.firstElementChild, { width: '0%' }, { ms: 850, ease: 'linear' });
        clip('other');
        clip('other');
        ui.del(grace);
        hear(CLOCK, 'หยุดนับ', '#F1F5F9', '#334155', 'ยังไม่ได้ยินเสียงเปียโน เล่นเมื่อไหร่ก็นับต่อ รอเสียงเปียโน');
        ui.html(face, SLEEPY);
        await ui.ring(time, { pad: 2, hold: 1500 });
        await ui.wait(150);
        /* เปียโนกลับมา */
        hear(MIC, 'ได้ยินเสียงเปียโน', 'var(--ok-soft)', 'var(--ok)', 'เก่งมาก Chuck ได้ยินเสียงเปียโน กำลังนับ');
        ui.html(face, PIANO);
        ui.css(eq, { display: '' });
        await Promise.all([
          music(2),
          (async () => {
            await ui.wait(200);
            await credit(1105);
            await ui.wait(180);
            await credit(1110);
          })(),
        ]);
        await ui.wait(250);
      },
    },
    {
      /* 2 ดาวครบ 30 ปุ่มขอแลกขึ้น กดแล้วคำขอไปรอพ่อแม่ ดาวยังไม่ถูกหัก */
      touch: true,
      set(ui) {
        const n = [30, 45, 120];
        ui.text('.bal b', '27 ดาว');
        ui.$$('.rch').forEach((e, i) => {
          ui.css(e.querySelector('.bar i'), { width: 2700 / n[i] + '%' });
          ui.text(e.querySelector('small:last-child'), `อีก ${n[i] - 27} ดาว · ใช้ ${n[i]} ดาว`);
        });
        ui.text('.use', 'ใช้ 30 ดาว · มี 27 ดาว');
        ui.hide('.goal .accent');
      },
      async run(ui) {
        const small = innerWidth < 700,
          c = ui.$$('.rch'),
          n = [30, 45, 120],
          goal = ui.$('.goal'),
          go = ui.$('.goal .accent'),
          fine = ui.$('.goal .fine');
        const label = (s) =>
          c.forEach((e, i) =>
            ui.text(
              e.querySelector('small:last-child'),
              `${s >= n[i] ? 'ดาวพอแล้ว' : `อีก ${n[i] - s} ดาว`} · ใช้ ${n[i]} ดาว`,
            ),
          );
        await ui.look([69.3, 8.8, 26.4, small ? 36 : 49.1]);
        await Promise.all([
          ui.count('.bal b', 32, {
            from: 27,
            ms: 850,
            fmt: (x) => {
              const s = Math.round(x);
              label(s);
              return s + ' ดาว';
            },
          }),
          ...c.map((e, i) =>
            ui.tween(e.querySelector('.bar i'), { width: Math.min(100, 3200 / n[i]) + '%' }, { ms: 850 }),
          ),
        ]);
        ui.text('.use', 'ใช้ 30 ดาว · มี 32 ดาว');
        ui.css(go, { visibility: '' });
        await ui.ring(c[0].querySelector('small:last-child'), { pad: 4, hold: 420 });
        await ui.wait(120);
        await ui.look(small ? [69.3, 57.8, 26.4, 28.6] : [69.3, 44.7, 26.4, 44.4]);
        await ui.click(go);
        /* คำขอไปรอพ่อแม่: ปุ่มเปลี่ยนเป็นสถานะรอ */
        ui.gone(['.use', go]);
        const wait = [
          html`
            <div style="display: flex; align-items: center; gap: 12px">
              <svg class="a" style="width: 48px; height: 48px"><use href="#ice" /></svg>
              <b style="font-size: 16px; font-weight: 600">ไอศกรีม</b>
            </div>
          `,
          `<p class="wt" style="font-size: 16px; font-weight: 600; align-self: flex-start">รอพ่อแม่ให้… · 30 ดาว</p>`,
          '<p class="muted" style="font-size:14px">ยังไม่หักดาว พ่อแม่จะดูให้อีกทีนะ</p>',
          '<span class="btn line">ยกเลิกคำขอ</span>',
        ].map((h) => ui.add(goal, h, fine));
        await Promise.all([
          ui.show(wait, { from: 'fade', ms: 260, gap: 50 }),
          ui.tween('.bal', { marginTop: '-104px' }, { ms: 460 }),
        ]);
        await Promise.all([ui.rest(), ui.ring('.wt', { pad: 5, hold: 1000 })]);
      },
    },
  ],
};
