// Argo: เวิร์กโฟลว์ที่เอเจนต์ส่งงานต่อกันเป็นขั้น
import { html } from '../../js/core/html.js';

/* wires as they stand in the picture: 0 brief-Lead, 1 Lead-Frontend, 2 Lead-Backend, 3
   Frontend-Reviewer, 4 Backend-Reviewer, 5 Reviewer-Tester, 6 Tester-check, 7 check-result */
const wires = (ui) => ui.$$('.wire path').slice(0, 8),
  cards = (ui) => ui.$$('.card.fc'); /* Lead, Frontend, Backend, Reviewer */
const pill = (ui, c, k) => {
  const p = c.querySelector('.pill'),
    [cl, t] = { q: ['', 'อยู่ในคิว'], w: ['w', 'กำลังทำงาน'], d: ['d', 'เสร็จแล้ว'] }[k];
  ui.cls(p, cl, 'w d');
  ui.html(p, `<i></i>${t}`);
};
const state = (ui, c, k) => {
  pill(ui, c, k);
  ui.css(c, { opacity: k === 'q' ? '.6' : '', outline: k === 'w' ? '1.5px solid var(--working)' : '' });
  ui.css(c.querySelector('.gl'), { filter: k === 'q' ? 'grayscale(1)' : '' });
};
const idle = (ui, w) =>
  ui.css(w, { stroke: 'var(--muted)', strokeDasharray: '1 6', strokeLinecap: 'round', opacity: '.65' });
const lit = (ui, w) => ui.css(w, { stroke: '', strokeDasharray: '', strokeLinecap: '', opacity: '' });
/* the dot that carries work along a wire */
const send = async (ui, w, ms = 760) => {
  const tone = w.getAttribute('stroke'),
    d = w.getAttribute('d');
  lit(ui, w);
  const g = ui.add(
    ui.$('.plate').parentNode,
    html`
      <svg class="wire">
        <path d="${d}" pathLength="100"
            style="stroke: ${tone}; stroke-width: 4; stroke-linecap: round; stroke-dasharray: 3 97;
                stroke-dashoffset: 3; opacity: .5" />
        <path d="${d}" pathLength="100"
            style="stroke: ${tone}; stroke-width: 9; stroke-linecap: round; stroke-dasharray: .01 100;
                stroke-dashoffset: .02" />
      </svg>
    `,
    ui.$('.wl'),
  );
  const ease = 'cubic-bezier(.45,0,.3,1)',
    [tail, dot] = g.children;
  await Promise.all([
    ui.run([tail], { strokeDashoffset: [103, 3] }, { ms, ease }),
    ui.run([dot], { strokeDashoffset: [100, 0] }, { ms, ease }),
  ]);
  ui.del(g);
};
/* the message itself, beside the wire: who, what kind, what it says */
const say = (ui, x, y, w, tone, who, tag, text) =>
  ui.add(
    ui.$('.plate').parentNode,
    html`
      <div style="position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; padding: 7px 11px 8px;
              border-radius: 13px; background: #34363a; box-shadow: var(--rim),var(--sh); font-size: 13px;
              line-height: 18px; white-space: nowrap; visibility: hidden">
        <div class="row" style="gap: 6px; color: var(--text-2)">
          <i class="dot" style="width: 7px; height: 7px; background: ${tone}"></i>
          <b style="font-weight: 600">${who}</b>
          <span class="sp"></span>
          <span style="font-weight: 600; padding: 0 6px; border-radius: 6px; color: ${tone};
                  background: color-mix(in srgb,${tone} 16%,transparent)">
            ${tag}
          </span>
        </div>
        <div style="margin-top: 3px">${text}</div>
      </div>
    `,
  );
const log = (ui, t) => ui.$$('.lg').find((x) => x.textContent.includes(t));
const steps = (ui, n) => {
  ui.text(
    ui.$$('.glass.cap .mut').find((x) => x.textContent.includes('ขั้น')),
    `${n} จาก 8 ขั้น · ทำงานอยู่`,
  );
  ui.css('.glass.cap span > i[style*="62%"], .glass.cap span > i.pg', { width: `${(n / 8) * 100}%` });
};

export default {
  points: [
    {
      /* 1 ลากสายจาก Frontend ไป Reviewer แล้วงานวิ่งตามสายทีละขั้น พร้อมข้อความที่ส่งให้กัน */
      set(ui) {
        const w = wires(ui),
          c = cards(ui),
          t = ui.$('.card.con');
        ui.cls(
          ui.$$('.glass.cap span > i').find((x) => x.style.width === '62%'),
          'pg',
        );
        idle(ui, [w[1], w[2], w[4], w[5]]);
        ui.hide(w[3]);
        ui.hide('.wl');
        state(ui, c[0], 'w');
        c.slice(1).forEach((x) => state(ui, x, 'q'));
        ui.hide(c.map((x) => x.querySelector('code')));
        pill(ui, t, 'q');
        ui.css(t, { outlineColor: 'transparent' });
        ui.hide(t.querySelector('pre'));
        ui.gone('.lg');
        steps(ui, 1);
        const s = ui.$$('.sec .row span').find((x) => x.style.color === 'var(--working)');
        ui.cls(s, 'rcv');
        ui.css(s, { color: 'var(--muted)' });
        ui.html(s, '<i class="dot" style="background:var(--muted);margin-right:6px"></i>อยู่ในคิว');
      },
      async run(ui) {
        const w = wires(ui),
          [lead, front, back, rev] = cards(ui),
          t = ui.$('.card.con'),
          done = (c) => {
            state(ui, c, 'd');
            return ui.show(c.querySelector('code'), { from: 'fade', ms: 200 });
          };
        /* a wire is pulled from one card to the next */
        await ui.to(front, { x: 0.995, y: 0.476, ms: 420, stay: 90 });
        await ui.tap();
        ui.css(w[3], { visibility: '' });
        await Promise.all([
          ui.to(rev, { x: 0.02, y: 0.492, ms: 520, stay: 60 }),
          ui.run(
            [w[3]],
            { strokeDasharray: ['90 90', '90 90'], strokeDashoffset: [90, 0] },
            { ms: 520, ease: 'cubic-bezier(.45,.05,.2,1)' },
          ),
        ]);
        await ui.tap();
        idle(ui, w[3]);
        await ui.rest();
        /* Lead hands out two jobs */
        await done(lead);
        steps(ui, 2);
        const a = say(ui, 250, 346, 222, '#e0b563', 'Lead', 'ส่งต่องาน', 'เพิ่มแถบบอกยอดที่ขาดก่อนได้ส่งฟรี');
        await Promise.all([
          send(ui, w[1]),
          send(ui, w[2]),
          ui.show(a, { ms: 260 }),
          ui.show(log(ui, 'Lead'), { ms: 260 }),
        ]);
        state(ui, front, 'w');
        state(ui, back, 'w');
        await ui.wait(520);
        /* both finish and pass their work to the reviewer */
        ui.leave(a, { ms: 200 }).catch(() => {});
        await done(front);
        steps(ui, 3);
        await done(back);
        steps(ui, 4);
        const b = say(
          ui,
          697,
          126,
          200,
          '#bfa2eb',
          'Backend',
          'ส่งต่องาน',
          'ย้ายการคิดส่วนลดมาก่อนค่าส่ง<br>เทสต์ผ่าน 9 เคส',
        );
        await Promise.all([
          send(ui, w[3]),
          send(ui, w[4]),
          ui.show(b, { ms: 260 }),
          ui.show([log(ui, 'Frontend → Reviewer'), log(ui, 'Backend → Reviewer')], { ms: 260 }),
        ]);
        state(ui, rev, 'w');
        await ui.wait(620);
        ui.leave(b, { ms: 200 }).catch(() => {});
        /* and the reviewer to the tester */
        await done(rev);
        steps(ui, 5);
        const z = say(ui, 212, 346, 252, '#81cdb4', 'Reviewer', 'ส่งต่องาน', 'คูปองถูกแล้ว ช่วยลองกดสั่งซื้อซ้ำบนมือถือ');
        await Promise.all([
          send(ui, w[5], 950),
          ui.show([ui.$('.wl'), z], { from: 'fade', ms: 260 }),
          ui.show(log(ui, 'Reviewer → Tester'), { ms: 260 }),
        ]);
        pill(ui, t, 'w');
        ui.css(t, { outline: '1.5px solid var(--working)' });
        ui.css(t.querySelector('pre'), { visibility: '' });
        ui.css('.rcv', { color: 'var(--working)' });
        ui.html('.rcv', '<i class="dot" style="background:var(--working);margin-right:6px"></i>กำลังทำงาน');
        await ui.wait(450);
      },
    },
  ],
};
