// RankPilot: รายงานของทั้งเว็บ
import { html } from '../../js/core/html.js';

const SPIN = (n = 16) => html`
  <svg class="ld" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="2" stroke-linecap="round" style="flex: none; display: block">
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
`;
const turn = (ui, e) => {
  if (!ui.isInstant)
    e.animate({ transform: ['rotate(0deg)', 'rotate(360deg)'] }, { duration: 1000, iterations: Infinity });
};
/* while a job runs, its button shows the loader and every button waits */
const busy = (ui, b, on) => {
  const own = b.querySelector('svg:not(.ld)');
  if (on) {
    ui.gone(own);
    turn(ui, ui.add(b, SPIN(), own));
  } else {
    ui.del(b.querySelector('.ld'));
    ui.css(own, { display: 'block' });
  }
  ui.css(['#run .btn', '#run .inp', '#c2 .btn'], { opacity: on ? '.5' : '' });
};
/* a phone shows one part at a time, so there the camera follows: the button, the step, the numbers */
const phone = () => innerWidth < 700;

export default {
  points: [
    {
      /* 1 ไล่ตรวจทั้งเว็บสามขั้น แล้วคะแนนของทุกหน้ารวมเป็นค่าเฉลี่ย */
      set(ui) {
        const v = ui.$$('#avg .v');
        ui.text(v, '—');
        ui.text(v[2], '0');
        if (phone()) ui.camera.look([11.6, 35.6, 25.7, 12.4]);
      },
      async run(ui) {
        const [health, word, pages] = ui.$$('#avg .v'),
          go = ui.$('#run .bp');
        /* one score per page of the made-up site; the averages are 82 and 61, as on the finished screen */
        const H = [
            95, 45, 80, 85, 84, 63, 100, 74, 90, 58, 88, 95, 79, 85, 70, 92, 100, 66, 85, 90, 74, 95, 80, 85,
            62, 90, 100, 78, 85, 95, 70, 86,
          ],
          K = [
            80,
            40,
            null,
            60,
            80,
            20,
            80,
            60,
            40,
            60,
            80,
            80,
            40,
            60,
            60,
            80,
            60,
            40,
            60,
            80,
            60,
            80,
            40,
            60,
            60,
            80,
            80,
            60,
            40,
            60,
            60,
            60,
          ];
        const mean = (l) => {
          const n = l.filter((x) => x !== null);
          return Math.round(n.reduce((a, b) => a + b, 0) / n.length);
        };
        await ui.click(go, { after: 0 });
        busy(ui, go, true);
        const say = ui.add('#run', '<span class="mut sm"></span>');
        ui.rest();
        if (phone()) ui.camera.look([37.6, 35.6, 25.7, 12.4]);
        for (const t of ['กำลัง crawl เว็บ…', 'กำลังดึง Ahrefs…', 'กำลังวิเคราะห์…']) {
          ui.text(say, t);
          await ui.wait(640);
        }
        ui.del(say);
        busy(ui, go, false);
        if (phone()) ui.camera.look([11.6, 26.6, 25.7, 12.4]);
        for (let i = 1; i <= 32; i++) {
          ui.text(pages, String(i));
          ui.text(health, String(mean(H.slice(0, i))));
          ui.text(word, String(mean(K.slice(0, i))));
          await ui.wait(i < 5 ? 110 : 45);
        }
        await ui.wait(150);
        if (phone()) {
          await ui.ring(health.parentNode, { pad: 1, hold: 350 });
          await ui.ring(word.parentNode, { pad: 1, hold: 600 });
        } else
          await Promise.all([
            ui.ring(health.parentNode, { pad: 1, hold: 1300 }),
            ui.ring(word.parentNode, { pad: 1, hold: 1300 }),
          ]);
      },
    },
    {
      /* 2 คนเข้าและมูลค่าบวกขึ้นทีละคีย์เวิร์ด จนครบ 276 คำ */
      set(ui) {
        ui.text('#nums .v', '—');
        ui.gone('#comp');
        busy(ui, ui.$('#c2 .btn'), true);
        ui.add(
          '#run',
          html`
            <span class="mut sm busy" style="display: inline-flex; align-items: center; gap: 6px">
              ${SPIN(12)}กำลังดึง Ahrefs…
            </span>
          `,
        );
        turn(ui, ui.$('.busy .ld'));
      },
      async run(ui) {
        const [dr, ref, visits, worth, words] = ui.$$('#nums .v'),
          n = (x) => Math.round(x).toLocaleString('en-US');
        await ui.wait(550);
        ui.del('.busy');
        busy(ui, ui.$('#c2 .btn'), false);
        ui.text(dr, '18');
        ui.text(ref, '94');
        /* the site's total is the sum over its keywords; a few of them bring most of the visits */
        const steps = ui.isInstant ? 1 : 54;
        for (let i = 1; i <= steps; i++) {
          const k = Math.max(1, Math.round(276 * (i / steps) ** 1.5)),
            p = k / 276;
          ui.text(words, String(k));
          ui.text(visits, n(3240 * (1 - (1 - p) ** 2.6)));
          ui.text(worth, '$' + n(1184 * (1 - (1 - p) ** 2)));
          await ui.wait(33);
        }
        ui.hide('#comp .badge');
        await Promise.all([
          ui.flip('#c3', () => ui.css('#comp', { display: '' }), { ms: 320 }),
          ui.show('#comp .badge', { from: 'fade', ms: 200, gap: 45 }),
          ui.ring(visits.parentNode, { pad: 1, hold: 1100 }),
        ]);
        await ui.ring(worth.parentNode, { pad: 1, hold: 1200 });
      },
    },
  ],
};
