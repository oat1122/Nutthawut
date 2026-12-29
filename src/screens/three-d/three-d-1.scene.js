// 3D viewer.
import { html } from '../../js/core/html.js';

const PLAY_MS = 2350,
  LABELS_AT = 0.97,
  HOME = { k: 1.3, x: 50 };
/* [share of the sequence, dx, dy] from the place in the finished picture; the first entry is the
   assembled lamp */
const TRAVEL = {
  shade: [
    [0, 0, 185],
    [0.25, 0, 0],
  ],
  knob: [
    [0.05, -132, 151],
    [0.16, -62, 142],
    [0.32, 0, 0],
  ],
  globe: [
    [0.16, 0, 99],
    [0.4, 0, 0],
  ],
  led: [
    [0.29, 0, 18],
    [0.48, 0, 0],
  ],
  foot: [
    [0.46, 0, -178],
    [0.72, 0, 0],
  ],
  weight: [
    [0.5, 0, -130],
    [0.79, 0, 0],
  ],
  base: [
    [0.54, 0, -75],
    [0.8, 0, 0],
  ],
  stem: [
    [0.56, 0, -37],
    [0.82, 0, 0],
  ],
  sink: [
    [0.6, 0, -20],
    [0.78, 0, 0],
  ],
  board: [
    [0.54, -196, 38],
    [0.76, -86, 112],
    [0.88, -6, 84],
    [1, 0, 0],
  ],
  cable: [
    [0.6, 0, -150],
    [0.94, 0, 0],
  ],
};
const clamp = (v) => Math.min(1, Math.max(0, v)),
  smooth = (t) => t * t * (3 - 2 * t),
  smoother = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const at = (way, a) => {
  let was = way[0];
  if (a <= was[0]) return [was[1], was[2]];
  for (const next of way.slice(1)) {
    if (a < next[0]) {
      const t = smooth((a - was[0]) / (next[0] - was[0]));
      return [was[1] + (next[1] - was[1]) * t, was[2] + (next[2] - was[2]) * t];
    }
    was = next;
  }
  return [was[1], was[2]];
};
/* the same curve the pointer moves on, so the slider stays under it */
const hand = (p) => {
  const f = (t, a, b) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * b + t ** 3;
  let lo = 0,
    hi = 1;
  for (let i = 0; i < 22; i++) {
    const m = (lo + hi) / 2;
    f(m, 0.45, 0.2) < p ? (lo = m) : (hi = m);
  }
  return f(lo, 0.05, 1);
};
const drive = async (ui, ms, fn) => {
  ui.live();
  if (!ui.isInstant) {
    const t0 = performance.now();
    for (;;) {
      const p = (performance.now() - t0) / ms;
      if (p >= 1) break;
      fn(p);
      await ui.wait(15);
    }
  }
  fn(1);
};

/* the lamp: amount 0 = together, 1 = apart; glide 0 = camera close, 1 = camera on the whole spread */
const lamp = (ui) => {
  const stage = ui.$('#stage'),
    parts = Object.entries(TRAVEL).map(([k, way]) => [ui.$('#p-' + k), way]),
    labels = ui.$('#labels'),
    slider = ui.$('#explode-amount'),
    button = ui.$('#explode-toggle');
  stage.insertBefore(ui.$('#p-board'), ui.$('#p-base'));
  labels.style.transition = ui.isInstant ? '' : 'opacity .25s';
  const s = { a: 1, g: 1 };
  s.paint = () => {
    const k = HOME.k + (1 - HOME.k) * s.g,
      x = HOME.x * (1 - s.g);
    parts.forEach(([e, way]) => {
      const [dx, dy] = at(way, s.a);
      e.setAttribute('transform', `translate(${640 + x} 400) scale(${k}) translate(${dx - 640} ${dy - 400})`);
    });
    labels.style.opacity = s.a > LABELS_AT ? 1 : 0;
  };
  s.control = (v) => {
    slider.value = v;
    button.textContent = v > 0 ? 'ประกอบกลับ' : 'ถอดชิ้นส่วน';
  };
  s.put = (a, g = a > 0 ? 1 : 0) => {
    s.a = a;
    s.g = g;
    s.control(a);
    s.paint();
  };
  /* the button: the control jumps, the parts go at their own pace */
  s.play = (to, ms = PLAY_MS) => {
    const a0 = s.a,
      g0 = s.g;
    s.control(to);
    return drive(ui, ms, (p) => {
      s.a = a0 + (to - a0) * p;
      s.g = g0 + (to - g0) * smoother(to ? clamp((p * ms) / 1400) : clamp((p - 0.3) / 0.7));
      s.paint();
    });
  };
  /* the slider: the parts follow the hand */
  s.slide = (to, ms) => {
    const a0 = s.a,
      start = s.g;
    return Promise.all([
      ui.to('#explode-amount', { x: 0.04 + 0.92 * to, y: 0.5, ms, stay: 0 }),
      drive(ui, ms, (p) => {
        s.a = a0 + (to - a0) * hand(p);
        if (start < 1) s.g = Math.max(start, smoother(p));
        s.control(s.a);
        s.paint();
      }),
    ]);
  };
  return s;
};

/* works/sample-knot: TorusKnotGeometry(1, .32) in #b5533c, painted here on a flat canvas */
const knot = (canvas) => {
  const c = canvas.getContext('2d'),
    W = canvas.width,
    H = canvas.height,
    TAU = Math.PI * 2;
  const p = (u) => {
    const q = 1.5 * u,
      r = (2 + Math.cos(q)) * 0.5;
    return [r * Math.cos(u), r * Math.sin(u), Math.sin(q) * 0.5];
  };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    unit = (v) => {
      const l = Math.hypot(...v);
      return v.map((x) => x / l);
    };
  let N,
    M,
    V,
    O,
    slow = 0;
  const build = (n, m) => {
    N = n;
    M = m;
    V = [];
    O = [];
    for (let i = 0; i <= N; i++) {
      const u = (i / N) * 2 * TAU,
        a = p(u),
        b = p(u + 0.01),
        T = b.map((x, k) => x - a[k]),
        S = b.map((x, k) => x + a[k]),
        B = unit(cross(T, S)),
        R = unit(cross(B, T));
      for (let j = 0; j < M; j++) {
        const v = (j / M) * TAU,
          cx = -0.32 * Math.cos(v),
          cy = 0.32 * Math.sin(v),
          d = R.map((x, k) => cx * x + cy * B[k]);
        V.push(a.map((x, k) => x + d[k]));
        O.push(d.map((x) => x / 0.32));
      }
    }
  };
  build(190, 44);
  const L1 = unit([0.45, 0.8, 0.55]),
    L2 = unit([-0.7, 0.25, 0.6]),
    HV = unit([0.3, 0.62, 1]),
    HW = unit([-0.5, 0.3, 1]);
  const paint = (yaw, pitch = 0.14) => {
    const cy = Math.cos(yaw),
      sy = Math.sin(yaw),
      cp = Math.cos(pitch),
      sp = Math.sin(pitch),
      turn = ([x, y, z]) => {
        const X = x * cy + z * sy,
          Z = z * cy - x * sy;
        return [X, y * cp - Z * sp, y * sp + Z * cp];
      };
    const D = 6.4,
      F = H * 1.18,
      P = V.map((v) => {
        const [x, y, z] = turn(v),
          k = F / (D - z);
        return [W * 0.5 + x * k, H * 0.52 - y * k, z];
      }),
      Q = O.map(turn),
      quads = [];
    for (let i = 0; i < N; i++)
      for (let j = 0; j < M; j++) {
        const a = i * M + j,
          b = i * M + ((j + 1) % M),
          d = a + M,
          e = b + M,
          n = [0, 1, 2].map((k) => (Q[a][k] + Q[b][k] + Q[d][k] + Q[e][k]) / 4);
        if (n[2] < -0.28) continue;
        quads.push([P[a], P[b], P[e], P[d], n, P[a][2] + P[b][2] + P[d][2] + P[e][2]]);
      }
    quads.sort((a, b) => a[5] - b[5]);
    c.clearRect(0, 0, W, H);
    c.lineWidth = 1.2;
    c.lineJoin = 'round';
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    for (const [a, b, e, d, n] of quads) {
      const f = 0.44 + 0.22 * n[1] + 0.5 * Math.max(0, dot(n, L1)) + 0.16 * Math.max(0, dot(n, L2)),
        s = 0.55 * Math.max(0, dot(n, HV)) ** 42 + 0.2 * Math.max(0, dot(n, HW)) ** 22,
        rgb = [181, 83, 60].map((x) => Math.round(Math.min(255, x * f + 255 * s)));
      c.fillStyle = c.strokeStyle = `rgb(${rgb})`;
      c.beginPath();
      c.moveTo(a[0], a[1]);
      c.lineTo(b[0], b[1]);
      c.lineTo(e[0], e[1]);
      c.lineTo(d[0], d[1]);
      c.closePath();
      c.fill();
      c.stroke();
    }
  };
  return (yaw, still) => {
    if (still) build(330, 64);
    const t = performance.now();
    paint(yaw);
    if (!still && M > 24 && performance.now() - t > 24) {
      slow += 1;
      if (slow > 2) build(130, 24);
    }
  };
};

export default {
  points: [
    /* 1. the lamp comes apart in order, then the parts that were hidden inside are pointed at */
    {
      set(ui) {
        lamp(ui).put(0);
      },
      async run(ui) {
        const l = lamp(ui);
        l.put(0);
        await l.play(1, 3900);
        await ui.wait(260);
        for (const k of ['led', 'board', 'weight'])
          await ui.ring(k === 'led' ? ui.$$('#p-led path')[0] : '#p-' + k, { pad: 8, hold: 430 });
        await ui.wait(400);
      },
    },
    /* 2. the parts follow the slider, the button puts them back */
    {
      set(ui) {
        lamp(ui).put(0);
      },
      async run(ui) {
        const l = lamp(ui);
        l.put(0);
        await Promise.all([
          ui.look([0.9, 1.4, 97.5, 96.5]),
          ui.to('#explode-amount', { x: 0.04, y: 0.5, ms: 760, stay: 60 }),
        ]);
        await ui.tap();
        await l.slide(0.52, 800);
        await l.slide(0.36, 380);
        await l.slide(1, 820);
        await ui.wait(260);
        await ui.click('#explode-toggle', { after: 0 });
        await Promise.all([
          l.play(0),
          (async () => {
            await ui.wait(600);
            await ui.rest();
          })(),
        ]);
        await ui.wait(250);
      },
    },
    /* 3. the last parts settle, the names come up, and each name is followed back to its part */
    {
      set(ui) {
        const l = lamp(ui);
        l.put(0.72, 1);
        l.control(1);
      },
      async run(ui) {
        const l = lamp(ui);
        l.put(0.72, 1);
        await Promise.all([ui.look([47.5, 36.4, 47.5, 53.6]), l.play(1, 1000)]);
        await ui.wait(240);
        const lines = ui.$$('#labels polyline'),
          names = ui.$$('.part-label');
        for (const k of ['knob', 'board', 'base', 'weight', 'foot']) {
          const i = names.findIndex((n) => n.dataset.part === k),
            line = lines[i];
          line.style.stroke = '#e8c79a';
          line.style.strokeOpacity = 1;
          line.style.strokeWidth = 2.2;
          await ui.draw(line, { ms: 300 });
          await ui.ring(names[i], { pad: 6, hold: 460 });
          line.style.stroke = line.style.strokeOpacity = line.style.strokeWidth = '';
        }
        await ui.wait(450);
      },
    },
    /* 4. another piece is chosen, the viewer shows it on its own stage, and it can be turned by hand */
    {
      set() {},
      async run(ui) {
        await ui.click('#work', { x: 0.6, still: true, after: 60 });
        const list = ui.add(
          'screen-body',
          html`
            <div id="pf-list"
                style="position: absolute; left: 0; top: 0; background: #fff; color: #000;
                    border: 1px solid #767676; box-shadow: 0 6px 18px rgba(0,0,0,.35); z-index: 5;
                    font-size: 19.6px; line-height: 1.5; padding: 3px 0">
              <div class="o" style="background: #d3d3d3; padding: 3px 14px">desk-lamp (Three.js)</div>
              <div class="o" style="padding: 3px 14px">sample-knot (Three.js)</div>
              <div class="o" style="padding: 3px 14px">tea-tin (Blender)</div>
            </div>
          `,
        );
        const b = ui.box('#work');
        ui.css(list, {
          left: b.x * 12.8 + 'px',
          top: (b.y + b.h) * 8 + 1 + 'px',
          minWidth: b.w * 12.8 + 'px',
        });
        const [first, second] = ui.$$('#pf-list .o');
        await Promise.all([ui.show(list, { from: 'fade', ms: 110 }), ui.look([0.9, 1.5, 27.5, 23])]);
        await ui.to(second, { x: 0.5, y: 0.6, ms: 480, stay: 0 });
        ui.css(first, { background: '' });
        ui.css(second, { background: '#1967d2', color: '#fff' });
        await ui.wait(200);
        await ui.tap();
        ui.gone(list);
        ui.html('#work', '<option>sample-knot (Three.js)</option>');
        await ui.wait(220);
        /* no parts, no dark stage asked for: plain studio stage, no slider, no names */
        ui.css('screen-body', { background: '#d9dbde', color: '#22252a' });
        ui.gone(['#stage', '#labels', '#explode']);
        const canvas = ui.add(
            'screen-body',
            html`
              <canvas width="1920" height="1200"
                  style="position: absolute; inset: 0; width: 1280px; height: 800px"></canvas>
            `,
            '#picker',
          ),
          paint = knot(canvas);
        let yaw = -0.16;
        paint(yaw);
        await Promise.all([
          ui.look([0.9, 1.4, 97.5, 96]),
          ui.run([canvas], { opacity: [0, 1] }, { ms: 200 }),
        ]);
        await ui.to('screen-body', { x: 0.42, y: 0.56, ms: 480, stay: 40 });
        await ui.tap();
        const from = yaw,
          by = 1.15;
        await Promise.all([
          ui.to('screen-body', { x: 0.62, y: 0.53, ms: 1150, stay: 0 }),
          drive(ui, 1150, (p) => {
            yaw = from + by * hand(p);
            paint(yaw);
          }),
        ]);
        const end = yaw;
        await Promise.all([
          ui.rest(),
          drive(ui, 700, (p) => paint(end + 0.07 * (1 - (1 - p) ** 3), p === 1)),
        ]);
        await ui.wait(350);
      },
    },
  ],
};
