// LINE Sales Analysis: งานหนึ่งงาน สิ่งที่ AI สรุป และแชทจริงที่เป็นหลักฐาน
import { html } from '../../js/core/html.js';

/* a phrase inside a message or a line gets its own piece, so that it can be pointed at */
const piece = (ui, e, words) => {
  const n = [...e.childNodes].find((x) => x.nodeType === 3 && x.data.includes(words)),
    rest = n.splitText(n.data.indexOf(words));
  rest.data = rest.data.slice(words.length);
  const s = document.createElement('span');
  s.textContent = words;
  rest.before(s);
  return s;
};

export default {
  points: [
    {
      /* 1 เลื่อนอ่านแชท ลูกค้าถามซ้ำโดยไม่มีใครตอบ จนถึงข้อความที่ไฮไลต์ */
      set(ui) {
        const m = ui.$$('.ch2 .m'),
          say = (n, t, x) =>
            ui.add(
              '.ch2',
              `<div class="m"><div><small>#${n} · 2026-11-${t} · ลูกค้า</small>${x}</div></div>`,
              m[4],
            );
        m.slice(0, 4).forEach((e, i) => {
          const s = e.querySelector('small');
          s.textContent = s.textContent.replace(/^#\d+/, '#' + (209 + i));
        });
        say(213, '23 11:24', 'ขอบคุณค่ะ ขอเป็นสีกรมท่านะคะ');
        say(214, '23 16:05', 'ราคาออกหรือยังคะ');
        say(215, '24 09:12', 'สวัสดีค่ะ ขอตามราคาเสื้อโปโลหน่อยนะคะ');
        ui.css('.shh', { background: '#fff', zIndex: 2 });
        ui.css('.sb', { position: 'relative', zIndex: 1 });
      },
      async run(ui) {
        const body = ui.$('.sb'),
          ev = ui.$('#ev'),
          said = piece(ui, ev.firstElementChild, 'สั่งร้านอื่นไปแล้วค่ะ');
        const down = (y) =>
          ui.tween(body, { transform: `translateY(-${y}px)` }, { ms: 520, ease: 'cubic-bezier(.3,.1,.2,1)' });
        await ui.to(ev.previousElementSibling.previousElementSibling.previousElementSibling, {
          x: 0.5,
          y: 0.7,
          stay: 420,
        });
        await down(62);
        await ui.wait(620);
        await down(177);
        await ui.wait(420);
        await ui.rest();
        await ui.ring(said, { pad: 2, hold: 1700 });
      },
    },
    {
      /* 2 คำในแชทกลายเป็นช่องข้อมูลทีละช่อง แล้วเหตุผลที่เสียงานถูกเขียนออกมา */
      set(ui) {
        const f = ui.$$('#fields p'),
          b = ui.$$('.bs .bd');
        ui.text(
          [0, 1, 3, 4, 5].map((i) => f[i]),
          '—',
        );
        ui.gone([b[0], b[3]]);
        ui.html('#why p', '<span>—</span>');
        ui.css('.sh', { overflow: 'hidden' });
      },
      async run(ui) {
        const sh = ui.$('.sh'),
          f = ui.$$('#fields p'),
          b = ui.$$('.bs .bd'),
          m = ui.$$('.ch2 .m > div'),
          why = ui.$('#why p span');
        const words = [
          'โปโล · ปักโลโก้อกซ้าย',
          '120 ตัว (ลูกค้าแจ้ง)',
          '',
          'ปัก',
          '2026-12-18',
          '2026-11-23 ถึง 2026-11-26',
        ];
        const mark = (i, t) => {
          const s = piece(ui, m[i], t);
          ui.css(s, { borderRadius: '4px', transition: 'background-color .2s, box-shadow .2s' });
          return s;
        };
        const w = [
          mark(0, 'เสื้อโปโลปักโลโก้'),
          mark(0, '120 ตัว'),
          mark(0, 'วันที่ 18 ธ.ค.'),
          mark(3, 'เดี๋ยวเช็กราคาให้นะคะ'),
          mark(5, 'สั่งร้านอื่นไปแล้ว'),
        ];
        const tint = (s, on) => {
          const c = on ? (s.closest('.a') ? 'rgba(255,255,255,.26)' : 'rgba(42,120,214,.2)') : 'transparent';
          ui.css(s, { backgroundColor: c, boxShadow: `0 0 0 2px ${c}` });
        };
        /* the words leave a copy behind and travel to the place they belong to */
        const fly = async (wait, s, to, done, early = 720) => {
          await ui.wait(wait);
          tint(s, true);
          await ui.wait(180);
          const a = ui.box(s),
            z = to.nodeType ? ui.box(to) : to(),
            o = ui.box(sh),
            e = ui.add(
              sh,
              html`
                <span style="position: absolute; z-index: 9; left: ${(a.x - o.x) * 12.8}px;
                        top: ${(a.y - o.y) * 8}px; font-size: 14.5px; line-height: 1.5; padding: 0 6px;
                        margin-left: -6px; border-radius: 6px; background: #dcebfb; color: #0d2038;
                        white-space: nowrap; box-shadow: 0 6px 16px rgba(13,32,56,.2)">
                  ${s.textContent}
                </span>
              `,
            );
          await Promise.all([
            ui.wait(early).then(done),
            ui.run(
              [e],
              { transform: ['none', `translate(${(z.x - a.x) * 12.8 + 6}px,${(z.y - a.y) * 8}px)`] },
              { ms: 720, ease: 'cubic-bezier(.4,.05,.2,1)', keep: true },
            ),
          ]);
          await ui.run([e], { opacity: [1, 0] }, { ms: 180, keep: true });
          ui.del(e);
          tint(s, false);
        };
        const fill = (i) => ui.text(f[i], words[i]);
        const tag = (e) => {
          const rest = b.filter((x) => x !== e && x.style.display !== 'none');
          return ui.flip(
            rest,
            () => {
              ui.show(e, { from: 'scale', ms: 260 });
            },
            { ms: 260 },
          );
        };
        if (innerWidth >= 700) ui.camera.look([47.7, 9.4, 52.2, 77]);
        await Promise.all([
          fly(450, w[0], f[0], () => {
            fill(0);
            fill(3);
          }),
          fly(800, w[1], f[1], () => fill(1)),
          fly(1150, w[2], f[4], () => fill(4)),
          fly(
            1480,
            w[3],
            () => {
              const x = ui.box(b[2]);
              return { x: x.x + x.w + 0.55, y: x.y };
            },
            () => tag(b[3]),
          ),
          fly(
            1980,
            w[4],
            ui.$('.bs'),
            () => {
              tag(b[0]);
              fill(5);
            },
            440,
          ),
        ]);
        await Promise.all([
          ui.type(why, 'แอดมินรับปากจะเช็กราคาให้ แต่เงียบไป 3 วัน ลูกค้าจึงสั่งร้านอื่น', { per: 21 }),
          ui.wait(500).then(() => {
            if (innerWidth >= 700) ui.camera.look([48, 10.2, 50.4, 26.4]);
          }),
        ]);
        await ui.ring(why, { pad: 3, hold: 850 });
      },
    },
  ],
};
