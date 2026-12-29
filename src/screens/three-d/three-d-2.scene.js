// 3D viewer with the finished lamp. The lamp is drawn live by the graphics card, so it can really be turned
// and taken apart.
import { html } from '../../js/core/html.js';

const { sin, cos, sqrt, max, min, hypot, tan } = Math,
  PI = Math.PI,
  TAU = PI * 2,
  clamp = (v) => min(1, max(0, v)),
  smooth = (t) => t * t * (3 - 2 * t),
  smoother = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const sub = (a, b) => a.map((v, i) => v - b[i]),
  mixv = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t),
  dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  unit = (v) => {
    const l = hypot(...v) || 1;
    return v.map((x) => x / l);
  };
const W = 1280,
  H = 800,
  AZ = 0.62,
  FOV = (27 * PI) / 180;
/* heights of the lamp in millimetres */
const B = 27,
  Y = 160,
  GY = 232,
  RIM = 233;

/* ---------- shapes: every one adds triangles [x y z, normal, u v] to a list ---------- */
const solid = () => {
  const by = {};
  let out;
  const s = {
    into(part, mat) {
      const k = part + ' ' + mat;
      out = by[k] ||= [];
      return s;
    },
    by,
    quad(a, b, c, d) {
      out.push(...a, ...b, ...c, ...a, ...c, ...d);
    },
    /* a profile [radius, height] turned around the axis */
    lathe(pts, x = 0, y = 0, z = 0, seg = 120, put = (p, n) => [p, n], uv) {
      const nr = pts.map((_, i) => {
        const e = [0, 0];
        for (const j of [i - 1, i])
          if (pts[j] && pts[j + 1]) {
            const dx = pts[j + 1][0] - pts[j][0],
              dy = pts[j + 1][1] - pts[j][1],
              l = hypot(dx, dy) || 1;
            e[0] += dy / l;
            e[1] -= dx / l;
          }
        const l = hypot(...e) || 1;
        return [e[0] / l, e[1] / l];
      });
      const at = (i, j) => {
        const a = (j / seg) * TAU,
          c = cos(a),
          q = sin(a),
          r = pts[i][0],
          [p, n] = put([r * q, pts[i][1], r * c], [nr[i][0] * q, nr[i][1], nr[i][0] * c]);
        return [p[0] + x, p[1] + y, p[2] + z, ...n, ...(uv ? uv(p, j / seg) : [0, 0])];
      };
      for (let i = 0; i + 1 < pts.length; i++)
        for (let j = 0; j < seg; j++) s.quad(at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i + 1, j));
      return s;
    },
    disc(r, h, b = 1.6, x, y, z, seg, uv) {
      const p = [[0, 0]];
      for (let i = 0; i <= 5; i++) {
        const a = -PI / 2 + ((i / 5) * PI) / 2;
        p.push([r - b + cos(a) * b, b + sin(a) * b]);
      }
      for (let i = 0; i <= 5; i++) {
        const a = ((i / 5) * PI) / 2;
        p.push([r - b + cos(a) * b, h - b + sin(a) * b]);
      }
      p.push([0, h]);
      return s.lathe(p, x, y, z, seg, undefined, uv);
    },
    tube(r, h, x, y, z, seg) {
      return s.lathe(
        [
          [r, 0],
          [r, h],
        ],
        x,
        y,
        z,
        seg,
      );
    },
    box(w, h, d, x, y, z, turn = 0) {
      const c = cos(turn),
        q = sin(turn),
        go = (p) => [p[0] * c + p[2] * q, p[1], p[2] * c - p[0] * q];
      for (const k of [0, 1, 2])
        for (const g of [-1, 1]) {
          const n = [0, 0, 0];
          n[k] = g;
          const u = [0, 0, 0],
            v = [0, 0, 0];
          u[(k + 1) % 3] = 1;
          v[(k + 2) % 3] = 1;
          const N = go(n),
            f = (a, b) => {
              const p = go([w / 2, h / 2, d / 2].map((e, i) => e * (n[i] + a * u[i] + b * v[i])));
              return [p[0] + x, p[1] + y, p[2] + z, ...N, 0, 0];
            };
          s.quad(f(-g, -1), f(g, -1), f(g, 1), f(-g, 1));
        }
      return s;
    },
    ring(R, r, y, seg = 180, m = 10) {
      const p = [];
      for (let i = 0; i <= m; i++) {
        const a = -PI / 2 + (i / m) * TAU;
        p.push([R + cos(a) * r, sin(a) * r]);
      }
      return s.lathe(p, 0, y, 0, seg);
    },
    ball(rx, ry, y) {
      const p = [];
      for (let i = 0; i <= 60; i++) {
        const a = -PI / 2 + (i / 60) * PI;
        p.push([rx * cos(a), ry * sin(a)]);
      }
      return s.lathe(p, 0, y, 0, 140);
    },
    /* a round line through points */
    rope(pts, r, n = 220, m = 14) {
      const all = [
          sub(
            pts[0].map((v) => v * 2),
            pts[1],
          ),
          ...pts,
          sub(
            pts.at(-1).map((v) => v * 2),
            pts.at(-2),
          ),
        ],
        c = (t) => {
          const f = t * (pts.length - 1),
            i = min(pts.length - 2, Math.floor(f)),
            u = f - i,
            [a, b, d, e] = all.slice(i, i + 4);
          return a.map(
            (_, k) =>
              0.5 *
              (2 * b[k] +
                (d[k] - a[k]) * u +
                (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * u * u +
                (3 * b[k] - a[k] - 3 * d[k] + e[k]) * u * u * u),
          );
        };
      const dir = (t) => unit(sub(c(min(1, t + 0.002)), c(max(0, t - 0.002)))),
        rows = [];
      for (let i = 0; i <= n; i++) {
        const p = c(i / n),
          t = dir(i / n),
          a = unit(cross(t, [0, 1, 0])),
          b = cross(a, t);
        rows.push(
          [...Array(m + 1)].map((_, j) => {
            const w = (j / m) * TAU,
              q = a.map((v, k) => v * cos(w) + b[k] * sin(w));
            return [...p.map((v, k) => v + q[k] * r), ...q, (i / n) * 70, (j / m) * 2];
          }),
        );
      }
      for (let i = 0; i < n; i++)
        for (let j = 0; j < m; j++) s.quad(rows[i][j], rows[i][j + 1], rows[i + 1][j + 1], rows[i + 1][j]);
      return { end: c(1), dir: dir(1) };
    },
  };
  return s;
};
const dome = (r, h) =>
  [...Array(61)].map((_, i) => {
    const t = ((i / 60) * PI) / 2;
    return [r * cos(t) ** 0.86, h * sin(t) ** 0.98];
  });
const build = () => {
  const s = solid(),
    woodUV = (p) => [p[0] / 230 + 0.5 + p[1] * 0.0012, p[2] / 230 + 0.5 + p[1] * 0.004];
  s.into('foot', 'rubber').disc(100, 5);
  for (const r of [60, 74, 88]) s.ring(r, 0.8, 5, 120, 6);
  s.into('weight', 'steel').disc(94, 7, 1, 0, 7);
  s.into('weight', 'hole').disc(12, 0.5, 0.2, 0, 13.8, 0, 40);
  for (const a of [0.5, 2.6, 4.7]) s.disc(5, 0.5, 0.2, cos(a) * 60, 13.8, sin(a) * 60, 24);
  s.into('board', 'pcb').disc(37, 3, 0.8, 58, 14, 0, 90);
  s.into('board', 'alu').box(20, 9, 20, 66, 21, 0).box(9, 4, 12, 28, 19, 0);
  s.into('board', 'brass').tube(5, 26, 66, 17, 0, 40).disc(5, 1, 0.4, 66, 42.6, 0, 40);
  s.into('board', 'black')
    .box(13, 3.4, 13, 44, 18.6, 17, 0.5)
    .lathe(
      [
        [6, 0],
        [6, 8],
        [0, 8],
      ],
      42,
      17,
      -19,
      36,
    )
    .lathe(
      [
        [5, 0],
        [5, 8],
        [0, 8],
      ],
      57,
      17,
      -26,
      36,
    );
  s.into('board', 'gold')
    .box(7, 2.4, 3.6, 66, 18.2, 22)
    .box(7, 2.4, 3.6, 77, 18.2, 19)
    .box(3.6, 2.4, 7, 84, 18.2, -10);
  s.into('base', 'wood').disc(108, 22, 4, 0, 5, 0, 200, woodUV);
  s.into('base', 'hole')
    .disc(15, 0.5, 0.2, 0, B - 0.2, 0, 60)
    .disc(9, 0.5, 0.2, 66, B - 0.2, 0, 40);
  s.into('stem', 'brass')
    .disc(27, 7, 1.4, 0, B)
    .tube(9.5, 128, 0, B, 0, 80)
    .disc(13.5, 13, 1.2, 0, B + 120);
  s.into('stem', 'hole').disc(7, 0.3, 0.1, 0, B + 132.9, 0, 40);
  s.into('sink', 'alu')
    .disc(51, 5, 1, 0, Y)
    .disc(51, 5, 1, 0, Y + 27)
    .tube(36, 24, 0, Y + 3, 0, 80);
  for (let i = 0; i < 44; i++) {
    const a = (i / 44) * TAU;
    s.box(12, 24, 1.8, cos(a) * 42, Y + 15, sin(a) * 42, -a);
  }
  s.into('led', 'white').disc(56, 4, 0.8, 0, GY - 30, 0, 100);
  const chips = [...Array(18)].map((_, i) => (i < 6 ? [22, (i / 6) * TAU] : [44, (i / 12) * TAU]));
  s.into('led', 'lit');
  for (const [r, a] of chips) s.box(8, 2.6, 8, cos(a) * r, GY - 24.8, sin(a) * r, -a);
  s.into('globe', 'brass').disc(40, 10, 1, 0, Y + 32);
  s.into('globe', 'glass').ball(86, 42, GY);
  s.into('shade', 'red').lathe(dome(150, 96), 0, RIM, 0, 200).ring(148.8, 1.9, RIM, 200);
  s.into('shade', 'inner').lathe(dome(147.6, 93.4), 0, RIM, 0, 160, (p, n) => [p, n.map((v) => -v)]);
  s.into('shade', 'brass')
    .disc(15, 5, 1.2, 0, RIM + 95, 0, 80)
    .disc(8, 11, 1.6, 0, RIM + 99, 0, 60);
  /* knob with ribs */
  s.into('knob', 'brass');
  const n = 128,
    rib = (i) => {
      const a = (i / n) * TAU,
        q = 26.4 - (i % 2 ? 1 : 0);
      return [cos(a) * q, sin(a) * q];
    };
  for (let i = 0; i < n; i++) {
    const [a, b] = rib(i),
      [c, d] = rib(i + 1),
      N = unit([d - b, 0, a - c]).map((v, k) => (dot(unit([d - b, 0, a - c]), [a, 0, b]) < 0 ? -v : v)),
      p = (x, y, z, m = N) => [x + 66, y, z, ...m, 0, 0];
    s.quad(p(a, 28.6, b), p(c, 28.6, d), p(c, 44, d), p(a, 44, b));
    const e = unit([a, 14, b]),
      f = unit([c, 14, d]);
    s.quad(p(a, 44, b, N), p(c, 44, d, N), p(c * 0.93, 45.6, d * 0.93, f), p(a * 0.93, 45.6, b * 0.93, e));
  }
  s.lathe(
    [
      [24.6, 0],
      [20, 0.05],
    ],
    66,
    45.6,
    0,
    100,
  );
  s.into('knob', 'cap').disc(20, 0.8, 0.2, 66, 45.4, 0, 90);
  s.into('knob', 'mark').box(13, 1, 2.6, 66 + 9 * cos(0.5), B + 19.3, 9 * sin(0.5), -0.5);
  s.into('cable', 'cable');
  const { end, dir } = s.rope(
    [
      [-93.6, 12, -62],
      [-175, 7, -22],
      [-228, 4, 76],
      [-198, 4, 153],
      [-120, 4, 160],
      [-94, 4, 153],
    ],
    3.6,
  );
  const q = unit([...cross([0, 1, 0], dir), 1 + dir[1]]),
    turn = (v) => {
      const a = cross(q, v).map((x, i) => x + q[3] * v[i]),
        b = cross(q, a);
      return v.map((x, i) => x + 2 * b[i]);
    };
  const plug = (r, flat, l, off) => {
    const p = [];
    for (let i = 0; i <= 12; i++) {
      const a = -PI / 2 + (i / 12) * PI;
      p.push([r * cos(a), r * sin(a) + (i < 6 ? -l / 2 : l / 2)]);
    }
    s.lathe(p, ...end.map((v, k) => v + dir[k] * off), 40, (v, m) => [
      turn([v[0], v[1], v[2] * flat]),
      turn(unit([m[0], m[1], m[2] / flat])),
    ]);
  };
  s.into('cable', 'alu');
  plug(6.6, 0.7, 18, 12);
  s.into('cable', 'tip');
  plug(4, 0.475, 12, 29);
  return s.by;
};

/* ---------- paint and light ---------- */
const lin = (h, k = 1) =>
  [1, 3, 5].map((i) => {
    const v = parseInt(h.slice(i, i + 2), 16) / 255;
    return (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4) * k;
  });
/* colour, metal, roughness, lacquer, own light, picture */
const MAT = {
  red: ['#b84d2c', 0, 0.36, 0.55],
  inner: ['#f3e2c6', 0, 0.7],
  brass: ['#d3a45c', 0.92, 0.3],
  alu: ['#b9bcc0', 1, 0.36],
  wood: ['#ffffff', 0, 0.52, 0.22, 0, 1],
  rubber: ['#625b53', 0, 0.92],
  glass: ['#fff3df', 0, 0.4, 0, lin('#ffc98a', 1.12)],
  cable: ['#ffffff', 0, 0.9, 0, 0, 2],
  cap: ['#e2b872', 1, 0.34],
  mark: ['#7c2a18', 0, 0.5],
  tip: ['#8d9196', 1, 0.3],
  steel: ['#9aa1a8', 0.9, 0.42],
  hole: ['#1c1209', 0, 0.9],
  pcb: ['#1d8a5c', 0, 0.42],
  black: ['#22252a', 0, 0.5],
  gold: ['#d9b06a', 0.6, 0.4],
  white: ['#e6d3b0', 0, 0.6],
  lit: ['#ffd89a', 0, 0.5, 0, lin('#ffb03c', 1.5)],
};
/* the room: strip lights around the lamp [azimuth, width, height, y, colour, power] and a round one above */
const ROOM = [
  [AZ - 0.95, 3.4, 13, 4, '#fff6ec', 2.6],
  [AZ + 0.8, 1.3, 13, 4, '#fafaff', 1.9],
  [AZ + 1.9, 3, 16, 3, '#f0f3ff', 2.2],
  [AZ - 2.2, 2.5, 16, 3, '#fff6ea', 1.7],
  [AZ, 8, 3, 11, '#ffffff', 1.1],
  [AZ + PI, 13, 6, 3.4, '#ffe6c4', 0.9],
]
  .map(([a, w, h, y, c, p]) => ({
    c: [sin(a) * 10, y, cos(a) * 10],
    u: [cos(a), 0, -sin(a)],
    v: [0, 1, 0],
    n: [sin(a), 0, cos(a)],
    s: [w / 2, h / 2],
    e: lin(c, p),
  }))
  .concat({ c: [0, 9, 0], u: [1, 0, 0], v: [0, 0, 1], n: [0, 1, 0], s: [7, -7], e: lin('#fff1dc', 1.15) });
const VERT = `#version 300 es
in vec3 p;
in vec3 n;
in vec2 t;
out vec3 P, N;
out vec2 T;
uniform vec3 C, X, Y, Z, D;
uniform vec2 F;

void main() {
  P = p+D;
  N = n;
  T = t;
  vec3 q = P-C;
  float d = -dot(Z, q);
  gl_Position = vec4(dot(X, q), dot(Y, q), F.x*d+F.y, d);
}`;
const FRAG = `#version 300 es
precision highp float;
in vec3 P, N;
in vec2 T;
out vec4 O;
uniform vec3 C, col, own;
uniform vec4 mat;
uniform vec4 Q;
uniform float pic, side;
uniform sampler2D tx;
uniform vec3 ec[7], eu[7], ev[7], en[7], ee[7];
uniform vec2 es[7];
const float PI = 3.14159265;
const vec3 KEY = vec3(${[sin(AZ - 0.7) * 640, 820, cos(AZ - 0.7) * 640].map((v) => v.toFixed(3))});

float ed(float h, float x, float w) {
  return .5*(tanh(clamp((h-x)/w, -9., 9.))+tanh(clamp((h+x)/w, -9., 9.)));
}

vec3 env(vec3 r, float q) {
  float a = q*q, b = .035+a*1.25;
  vec3 s = vec3(${lin('#2c2b2b').map((v) => v.toFixed(5))});
  for (int i = 0; i<7; i++) {
    float d = dot(r, en[i]);
    if (d<.02) continue;
    float t = dot(ec[i], en[i])/d;
    vec3 p = r*t-ec[i];
    float w = b*t, x = abs(dot(p, eu[i])), y = abs(dot(p, ev[i]));
    s += ee[i]*(es[i].y<0. ? ed(es[i].x, length(p), w):ed(es[i].x, x, w)*ed(es[i].y, y, w));
  }
  return s;
}

vec3 around(vec3 n) {
  vec3 s = vec3(${lin('#2c2b2b', PI).map((v) => v.toFixed(5))});
  for (int i = 0; i<7; i++) {
    float d2 = dot(ec[i], ec[i]), A = es[i].y<0. ? PI*es[i].x*es[i].x:4.*es[i].x*es[i].y;
    vec3 l = ec[i]/sqrt(d2);
    float w = .22;
    s += ee[i]*A*dot(l, en[i])/(d2+A/PI)*max(0., (dot(n, l)+w)/(1.+w));
  }
  return s;
}

float ggx(vec3 n, vec3 v, vec3 l, float q) {
  float a = q*q, a2 = a*a;
  vec3 h = normalize(l+v);
  float nl = max(dot(n, l), 0.), nv = max(dot(n, v), .001), nh = max(dot(n, h), 0.), d = nh*nh*(a2-1.)+1.;
  return a2/(PI*d*d)*.5/max(nl*sqrt(a2+(1.-a2)*nv*nv)+nv*sqrt(a2+(1.-a2)*nl*nl), 1e-5);
}

vec2 dfg(float q, float nv) {
  vec4 r = q*vec4(-1, -.0275, -.572, .022)+vec4(1, .0425, 1.04, -.04);
  float a = min(r.x*r.x, exp2(-9.28*nv))*r.x+r.y;
  return vec2(-1.04, 1.04)*a+r.zw;
}

float fr(float c) {
  return pow(1.-clamp(c, 0., 1.), 5.);
}

/* the shade stands between the key light and everything below it */
float open(vec3 p, vec3 l) {
  vec3 r = vec3(150, 96, 150), o = (p-vec3(0, Q.x, 0))/r, d = l/r;
  float a = dot(d, d), b = dot(o, d), c = dot(o, o)-1., k = b*b-a*c;
  float t = (Q.x-p.y)/l.y, q = length(p.xz+l.xz*t), s = t>0. ? smoothstep(112., 186., q):1.;
  if (k>0.) {
    float e = (-b+sqrt(k))/a;
    if (e>0. && p.y+l.y*e>Q.x) s *= 1.-smoothstep(0., .06, k/a);
  }
  return s;
}
vec3 sum;
vec3 n, v, df, f0;

void lamp(vec3 to, vec3 c, float reach, float s) {
  float d = length(to);
  vec3 l = to/d;
  float nl = dot(n, l);
  if (nl <= 0. || s <= 0.) return;
  c *= s/(d*d);
  if (reach>0.) {
    float e = d/reach;
    e = clamp(1.-e*e*e*e, 0., 1.);
    c *= e*e;
  }
  vec3 F = f0+(1.-f0)*fr(dot(v, normalize(l+v)));
  vec3 g = c*nl;
  vec3 r = g*(df/PI+F*ggx(n, v, l, max(mat.y, .06)));
  if (mat.z>0.) {
    float k = .04+.96*fr(dot(v, normalize(l+v)));
    r = r*(1.-mat.z*k)+g*mat.z*k*ggx(n, v, l, .28);
  }
  sum += r;
}

vec3 fit(vec3 c) {
  return (c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);
}

void main() {
  n = normalize(N);
  v = normalize(C-P);
  vec3 base = col;
  if (pic>.5) {
    vec3 q = texture(tx, T).rgb;
    base *= q*q*(q*.305306+.682171)+q*.012523;
  }
  float me = mat.x, q = mat.y;
  df = base*(1.-me);
  f0 = mix(vec3(.04), base, me);
  float nv = max(dot(n, v), .001);
  vec3 r = reflect(-v, n);
  r = normalize(mix(r, n, q*q*q*q));
  vec2 k = dfg(q, nv);
  vec3 ir = around(n)*.62;
  vec3 sp = f0*k.x+k.y;
  float dim = side>1.5 ? .55:1.;
  sum = env(r, q)*.62*sp*dim+ir/PI*(df*(1.-max(sp.x, max(sp.y, sp.z)))+(1.-k.x-k.y)*f0*(f0+(1.-f0)*.0476))*dim;
  if (mat.z>0.) {
    float g = .04+.96*fr(nv);
    vec2 kc = dfg(.28, nv);
    sum = sum*(1.-mat.z*g)+env(reflect(-v, n), .28)*.62*mat.z*(.04*kc.x+kc.y);
  }
  vec3 L = KEY-P;
  float cone = smoothstep(cos(.4), cos(.08), dot(normalize(L), normalize(KEY-vec3(0, 130, 0))));
  lamp(L, vec3(${lin('#fff1df', 950000).map((x) => x.toFixed(0))}), 0., cone*(side>.5 ? (side>1.5 ? 0.:1.):open(P, normalize(L))));
  if (side<.5 || side>1.5) {
    vec3 G = vec3(0, Q.y, 0)-P;
    float s = 1.;
    if (side<.5 && P.y<Q.z) {
      float u = (Q.z-P.y)/G.y;
      s = smoothstep(46., 58., length(P.xz+G.xz*u));
    }
    if (side>1.5) s = .8;
    lamp(G, vec3(${lin('#ffc27a', 50000).map((x) => x.toFixed(0))})*Q.w, 1200., s);
    if (side<.5) for (int i = 0; i<4; i++) {
      float a = float(i)*PI/2.;
      lamp(vec3(62.*cos(a), Q.y-30., 62.*sin(a))-P, vec3(${lin('#ffbe74', 8000).map((x) => x.toFixed(0))})*Q.w, 700., 1.);
    }
  }
  sum += own;
  vec3 c = sum/.6;
  c = mat3(.59719, .076, .0284, .35458, .90834, .13383, .04823, .01566, .83777)*c;
  c = fit(c);
  c = clamp(mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602)*c, 0., 1.);
  O = vec4(mix(c*12.92, 1.055*pow(c, vec3(.41666))-.055, step(.0031308, c)), 1);
}`;
/* the soft halo around the glass */
const HALO = `#version 300 es
precision highp float;
out vec4 O;
uniform vec4 g;
uniform float pw;

void main() {
  vec2 d = (gl_FragCoord.xy-g.xy)/g.z;
  d.y *= d.y>0. ? 1.4:1.;
  float r = dot(d, d), a = (.3*exp(-r/3100.)+.125*exp(-r/10000.))*pw;
  a = max(0., a+(fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)))*43758.5453)-.5)/255.*step(.002, a));
  O = vec4(vec3(1, .72, .4)*a, a);
}`;
const paper = (w, h, draw) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  return c;
};
const wood = () =>
  paper(1024, 1024, (g, w, h) => {
    let seed = 5;
    const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    g.fillStyle = '#c9965f';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 420; i++) {
      const y = R() * h,
        a = 3 + R() * 10,
        ph = R() * 7;
      g.strokeStyle = `rgba(${R() < 0.55 ? '120,76,38' : '236,196,146'},${0.05 + R() * 0.14})`;
      g.lineWidth = 0.8 + R() * 3.4;
      g.beginPath();
      for (let x = 0; x <= w; x += 16) g.lineTo(x, y + sin(x / 210 + ph) * a + sin(x / 67 + ph * 2) * 1.6);
      g.stroke();
    }
    for (let i = 0; i < 900; i++) {
      g.fillStyle = `rgba(110,68,34,${0.08 + R() * 0.16})`;
      g.fillRect(R() * w, R() * h, 8 + R() * 26, 1.1);
    }
  });
const braid = () =>
  paper(64, 64, (g) => {
    g.fillStyle = '#d8c7aa';
    g.fillRect(0, 0, 64, 64);
    g.strokeStyle = '#8d7a5b';
    g.lineWidth = 5;
    for (let i = -64; i < 128; i += 16) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i + 64, 64);
      g.moveTo(i + 64, 0);
      g.lineTo(i, 64);
      g.stroke();
    }
  });

/* one drawing surface for every time a scene plays; null where the browser has no WebGL */
let GPU;
const gpu = () => {
  if (GPU !== undefined && !(GPU && GPU.gl.isContextLost())) return GPU;
  const cv = document.createElement('canvas'),
    gl = cv.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'low-power' });
  if (!gl) return (GPU = null);
  cv.width = 1920;
  cv.height = 1200;
  const link = (a, b) => {
    const pr = gl.createProgram();
    for (const [k, src] of [
      [gl.VERTEX_SHADER, a],
      [gl.FRAGMENT_SHADER, b],
    ]) {
      const s = gl.createShader(k);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(pr, s);
      if (window.false && !gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
    }
    ['p', 'n', 't'].forEach((k, i) => gl.bindAttribLocation(pr, i, k));
    gl.linkProgram(pr);
    return gl.getProgramParameter(pr, gl.LINK_STATUS) ? pr : null;
  };
  const pr = link(VERT, FRAG),
    hp = link(
      '#version 300 es\nvoid main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0,1);}',
      HALO,
    );
  if (!pr || !hp) return (GPU = null);
  gl.useProgram(pr);
  const at = {},
    u = (k) => (k in at ? at[k] : (at[k] = gl.getUniformLocation(pr, k))),
    v3 = (k, v) => gl.uniform3fv(u(k), v);
  const by = build(),
    draws = [];
  let first = 0,
    all = [];
  const size = {};
  for (const k in by) {
    const [part, mat] = k.split(' '),
      n = by[k].length / 8,
      b = (size[part] ||= [
        [1e9, 1e9, 1e9],
        [-1e9, -1e9, -1e9],
      ]);
    for (let i = 0; i < by[k].length; i += 8)
      for (let j = 0; j < 3; j++) {
        b[0][j] = min(b[0][j], by[k][i + j]);
        b[1][j] = max(b[1][j], by[k][i + j]);
      }
    draws.push({ part, mat, first, n });
    first += n;
    all.push(by[k]);
  }
  const data = new Float32Array(first * 8);
  let o = 0;
  for (const l of all) {
    data.set(l, o);
    o += l.length;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  [
    [3, 0],
    [3, 12],
    [2, 24],
  ].forEach(([n, off], i) => {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, n, gl.FLOAT, false, 32, off);
  });
  const af = gl.getExtension('EXT_texture_filter_anisotropic');
  [wood(), braid()].forEach((im, i) => {
    gl.activeTexture(gl.TEXTURE1 + i);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    if (af) gl.texParameterf(gl.TEXTURE_2D, af.TEXTURE_MAX_ANISOTROPY_EXT, 8);
  });
  ROOM.forEach((e, i) => {
    for (const k of ['c', 'u', 'v', 'n', 'e']) v3(`e${k}[${i}]`, e[k]);
    gl.uniform2fv(u(`es[${i}]`), e.s);
  });
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0, 0, 0, 0);
  /* view: { pos, target }; off: where each part has gone; q: rim height, light height, height that hides
     the light, strength of the light; halo: height and strength */
  const paint = (view, off, q, halo) => {
    const z = unit(sub(view.pos, view.target)),
      x = unit(cross([0, 1, 0], z)),
      y = cross(z, x),
      f = 1 / tan(FOV / 2),
      near = 60,
      far = 6000;
    gl.viewport(0, 0, cv.width, cv.height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    v3('C', view.pos);
    v3(
      'X',
      x.map((v) => (v * f * H) / W),
    );
    v3(
      'Y',
      y.map((v) => v * f),
    );
    v3('Z', z);
    gl.uniform2f(u('F'), (far + near) / (far - near), (-2 * far * near) / (far - near));
    gl.uniform4fv(u('Q'), q);
    for (const d of draws) {
      const [c, me, ro, coat = 0, own, pic = 0] = MAT[d.mat];
      v3('D', off[d.part] || [0, 0, 0]);
      v3('col', lin(c));
      v3('own', own || [0, 0, 0]);
      gl.uniform4f(u('mat'), me, ro, coat, 0);
      gl.uniform1f(u('pic'), pic);
      if (pic) gl.uniform1i(u('tx'), pic);
      gl.uniform1f(u('side'), d.part === 'shade' ? (d.mat === 'inner' ? 2 : 1) : 0);
      gl.drawArrays(gl.TRIANGLES, d.first, d.n);
    }
    const k = cv.width / W,
      c = project(view, [0, halo[0], 0]),
      e = project(view, [0, halo[0] + 10, 0]);
    gl.useProgram(hp);
    gl.uniform4f(gl.getUniformLocation(hp, 'g'), c[0] * k, cv.height - c[1] * k, ((c[1] - e[1]) / 10) * k, 0);
    gl.uniform1f(gl.getUniformLocation(hp, 'pw'), halo[1]);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.ONE_MINUS_DST_COLOR, gl.ONE, gl.ONE_MINUS_DST_ALPHA, gl.ONE);
    gl.disable(gl.DEPTH_TEST);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.disable(gl.BLEND);
    gl.enable(gl.DEPTH_TEST);
    gl.useProgram(pr);
  };
  return (GPU = { gl, cv, paint, size });
};
const project = (view, p) => {
  const z = unit(sub(view.pos, view.target)),
    x = unit(cross([0, 1, 0], z)),
    y = cross(z, x),
    f = 1 / tan(FOV / 2),
    q = sub(p, view.pos),
    d = -dot(z, q);
  return [(((dot(x, q) * f * H) / W / d + 1) / 2) * W, ((1 - (dot(y, q) * f) / d) / 2) * H];
};

/* ---------- the viewer ---------- */
const HOME = { pos: [sin(AZ) * 985, 268, cos(AZ) * 985], target: [0, 150, 0] };
/* how each part travels: [share of the sequence, x, y, z] from its place in the lamp */
const WAY = {
  shade: [
    [0.04, 0, 0, 0],
    [0.29, 0, 170, 0],
  ],
  knob: [
    [0.06, 0, 0, 0],
    [0.17, 0, 42, 0],
    [0.34, 100, 168, 0],
  ],
  globe: [
    [0.16, 0, 0, 0],
    [0.4, 0, 96, 0],
  ],
  led: [
    [0.29, 0, 0, 0],
    [0.48, 0, 62, 0],
  ],
  sink: [
    [0.4, 0, 0, 0],
    [0.58, 0, 44, 0],
  ],
  stem: [
    [0.48, 0, 0, 0],
    [0.64, 0, 22, 0],
  ],
  foot: [
    [0.42, 0, 0, 0],
    [0.64, 0, -64, 0],
  ],
  weight: [
    [0.46, 0, 0, 0],
    [0.68, 0, -36, 0],
  ],
  cable: [
    [0.5, 0, 0, 0],
    [0.72, -34, 0, 0],
  ],
  board: [
    [0.6, 0, 0, 0],
    [0.72, 0, -38, 0],
    [0.87, 114, -30, 0],
    [1, 120, 94, 0],
  ],
};
const NAME = {
  shade: ['ครอบโคม', 'อะลูมิเนียม พ่นสีแดงอิฐ'],
  globe: ['แก้วครอบไฟ', 'สีขาวขุ่น แสงไม่แยงตา'],
  led: ['แผ่นไฟ LED', '18 ดวง แสงสีส้มนวล'],
  sink: ['ครีบระบายความร้อน', 'พาความร้อนออกจากแผ่นไฟ'],
  stem: ['ก้านโคม', 'ทองเหลืองกลวง ร้อยสายไฟข้างใน'],
  cable: ['สายไฟ USB-C', 'สายถักยาว 1.5 เมตร'],
  knob: ['ลูกบิดหรี่ไฟ', 'หมุนปรับแสง กดเพื่อเปิดปิด'],
  board: ['วงจรหรี่ไฟ', 'คุมความสว่าง รับไฟจากช่อง USB-C'],
  base: ['ฐานโคม', 'ไม้บีช กลึงจากชิ้นเดียว'],
  weight: ['แผ่นถ่วงน้ำหนัก', 'เหล็กหนา 6 มม. กันโคมล้ม'],
  foot: ['ยางรองฐาน', 'กันลื่น โต๊ะไม่เป็นรอย'],
};
const gone = (way, a) => {
  if (!way) return [0, 0, 0];
  let was = way[0];
  for (const next of way.slice(1)) {
    if (a <= was[0]) break;
    if (a < next[0]) return mixv(was.slice(1), next.slice(1), smooth((a - was[0]) / (next[0] - was[0])));
    was = next;
  }
  return was.slice(1);
};
const frame = () => new Promise((k) => requestAnimationFrame(k));
const drive = async (ui, ms, fn) => {
  ui.live();
  if (!ui.isInstant) {
    const t0 = performance.now();
    for (;;) {
      await frame();
      ui.live();
      const p = (performance.now() - t0) / ms;
      if (p >= 1) break;
      fn(p);
    }
  }
  fn(1);
};
/* the same curve the pointer moves on, so the lamp stays under the hand */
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

const viewer = (ui) => {
  const g = gpu();
  if (!g) return null;
  const old = ui.root.querySelector('.lamp3d'),
    cv =
      old ||
      ui.add(
        'screen-body',
        '<canvas class="lamp3d" style="position:absolute;left:0;top:0;width:1280px;height:800px"></canvas>',
        '#picker',
      ),
    c2 = cv.getContext('2d'),
    slider = ui.$('#explode-amount'),
    button = ui.$('#explode-toggle');
  let slow = 0,
    last = 0;
  const v = { a: 0, view: HOME };
  v.paint = () => {
    /* a slow computer gets a smaller picture instead of a jerky one */
    const now = performance.now();
    if (last && now - last < 400 && now - last > 45 && g.cv.width > 1280 && (slow += 1) > 5) {
      g.cv.width = 1280;
      g.cv.height = 800;
    }
    last = now;
    const off = {};
    for (const k in WAY) off[k] = gone(WAY[k], v.a);
    v.off = off;
    const glow = 1 - min(1, v.a / 0.3) * 0.97;
    g.paint(
      v.view,
      off,
      [RIM + off.shade[1], 236 + off.globe[1], 186 + off.sink[1], glow],
      [207 + off.globe[1] * 1.15, 0.22 + 0.78 * glow],
    );
    if (cv.width !== g.cv.width) {
      cv.width = g.cv.width;
      cv.height = g.cv.height;
    }
    c2.globalCompositeOperation = 'copy';
    c2.drawImage(g.cv, 0, 0);
  };
  v.bounds = (part) => g.size[part].map((p) => p.map((x, i) => x + (v.off[part] || [0, 0, 0])[i]));
  /* frameModel: the camera backs off until everything fits, whatever its size */
  v.spread = () => {
    const was = v.a;
    v.a = 1;
    for (const k in WAY) v.off[k] = gone(WAY[k], 1);
    const b = Object.keys(NAME).map(v.bounds),
      lo = [0, 1, 2].map((i) => min(...b.map((x) => x[0][i]))),
      hi = [0, 1, 2].map((i) => max(...b.map((x) => x[1][i]))),
      size = sub(hi, lo),
      target = mixv(lo, hi, 0.5),
      h = tan(FOV / 2),
      d = max(size[1] / 2 / h, size[0] / 2 / h / (W / H)) * 1.25 + size[2] / 2;
    v.a = was;
    return { target, pos: unit([0.16, 0.14, 1]).map((x, i) => x * d + target[i]) };
  };
  /* names in two columns, the same sides as on the first screen */
  v.names = () => {
    const box =
        ui.root.querySelector('#labels') ||
        ui.add('screen-body', '<div id="labels" style="opacity:0"><svg></svg></div>', '#picker'),
      svg = box.querySelector('svg');
    svg.innerHTML = '';
    box.querySelectorAll('.part-label').forEach((e) => e.remove());
    const all = Object.keys(NAME)
      .map((part) => {
        const [x, y] = project(v.view, mixv(...v.bounds(part), 0.5));
        return { part, x, y };
      })
      .sort((a, b) => a.y - b.y);
    const xs = all.map((p) => p.x),
      left = max(333.2, min(...xs) - 126),
      right = min(W - 333.2, max(...xs) + 126),
      onRight = (p) => ['knob', 'board', 'base', 'weight', 'foot'].includes(p.part);
    const column = (l, side, edge) => {
      const rows = l.map((p) => p.y);
      for (let i = 1; i < rows.length; i++) rows[i] = max(rows[i], rows[i - 1] + 58.8);
      for (let i = rows.length - 1; i >= 0; i--)
        rows[i] = min(rows[i], H - 154 - (rows.length - 1 - i) * 58.8);
      l.forEach((p, i) => {
        svg.innerHTML += `<polyline points="${p.x},${p.y} ${edge - side * 28},${rows[i]} ${edge - side * 8.4},${rows[i]}" />`;
        box.insertAdjacentHTML(
          'beforeend',
          html`
            <div class="part-label" data-part="${p.part}" data-side="${side < 0 ? 'left' : 'right'}"
                style="transform: translate(${edge}px,${rows[i]}px)">
              <strong>${NAME[p.part][0]}</strong>
              <span>${NAME[p.part][1]}</span>
            </div>
          `,
        );
      });
    };
    column(
      all.filter((p) => !onRight(p)),
      -1,
      left,
    );
    column(all.filter(onRight), 1, right);
    return box;
  };
  v.control = (x) => {
    slider.value = x;
    button.textContent = x > 0 ? 'ประกอบกลับ' : 'ถอดชิ้นส่วน';
  };
  ui.gone('#stage');
  return v;
};
/* OrbitControls: a hand's width turns the camera, and the turn runs out softly */
const orbit = (v) => {
  const d = sub(HOME.pos, HOME.target),
    R = hypot(...d),
    s = { az: AZ, up: Math.asin(d[1] / R), now: [AZ, Math.asin(d[1] / R)], t: 0 };
  s.place = () => {
    const [a, u] = s.now;
    v.view = {
      target: HOME.target,
      pos: [
        HOME.target[0] + sin(a) * cos(u) * R,
        HOME.target[1] + sin(u) * R,
        HOME.target[2] + cos(a) * cos(u) * R,
      ],
    };
    v.paint();
  };
  s.step = (all) => {
    const t = performance.now(),
      k = all ? 1 : 1 - 0.95 ** (min(400, t - s.t) / 16.7);
    s.t = t;
    s.now = [s.now[0] + (s.az - s.now[0]) * k, s.now[1] + (s.up - s.now[1]) * k];
    s.place();
  };
  s.pull = async (ui, from, to, ms) => {
    const a = s.az,
      u = s.up;
    s.t = performance.now();
    await Promise.all([
      ui.to('screen-body', { x: to[0], y: to[1], ms, stay: 0 }),
      drive(ui, ms, (p) => {
        const q = hand(p);
        s.az = a - (((to[0] - from[0]) * W * TAU) / H) * q;
        s.up = u + (to[1] - from[1]) * TAU * q;
        s.step(ui.isInstant);
      }),
    ]);
  };
  s.settle = (ui, ms) => {
    s.t = performance.now();
    return drive(ui, ms, () => s.step(ui.isInstant));
  };
  /* the last turn runs out to exactly the same pose every time, also on a slow computer */
  s.stop = (ui, ms) => {
    const from = s.now;
    return drive(ui, ms, (p) => {
      const q = 1 - (1 - p) ** 3;
      s.now = [from[0] + (s.az - from[0]) * q, from[1] + (s.up - from[1]) * q];
      s.place();
    });
  };
  return s;
};

export default {
  points: [
    /* 1. the lamp is turned all the way round by hand, then looked at from below, where the light is */
    {
      set(ui) {
        const v = viewer(ui);
        if (v) v.paint();
      },
      async run(ui) {
        const v = viewer(ui);
        if (!v) {
          await ui.look([14, 4, 72, 86]);
          await ui.wait(1500);
          await ui.look([28.6, 7.4, 43, 43]);
          return;
        }
        const o = orbit(v),
          A = [0.33, 0.5],
          full = H / W; /* a full turn is one screen height of dragging */
        await Promise.all([
          ui.look([1, 1.6, 98, 96.8]),
          ui.to('screen-body', { x: A[0], y: A[1], ms: 640, stay: 60 }),
        ]);
        await ui.tap();
        await o.pull(ui, A, [A[0] + full * 0.55, 0.497], 960);
        await o.settle(ui, 120);
        await Promise.all([ui.to('screen-body', { x: A[0], y: A[1], ms: 400, stay: 40 }), o.settle(ui, 440)]);
        await ui.tap();
        await o.pull(ui, A, [A[0] + full * 0.45, 0.503], 880);
        await Promise.all([ui.look([28.6, 7.4, 43, 43]), o.settle(ui, 780)]);
        await ui.to('screen-body', { x: 0.5, y: 0.27, ms: 380, stay: 40 });
        await ui.tap();
        await o.pull(ui, [0.5, 0.27], [0.512, 0.212], 800);
        await Promise.all([ui.rest(), o.stop(ui, 820)]);
        await ui.wait(150);
      },
    },
    /* 2. one press: the control jumps, the camera backs off, the parts leave one after another and get
       their names */
    {
      set(ui) {
        const v = viewer(ui);
        if (v) v.paint();
      },
      async run(ui) {
        const v = viewer(ui);
        if (!v) {
          await ui.to('#explode-toggle');
          await ui.wait(900);
          return;
        }
        v.paint();
        await ui.click('#explode-toggle', { after: 0 });
        v.control(1);
        const from = v.view,
          to = v.spread(),
          ms = 3600;
        let box = null;
        await Promise.all([
          ui.look([1, 1.6, 98, 96.8]),
          (async () => {
            await ui.wait(700);
            await ui.rest();
          })(),
          drive(ui, ms, (p) => {
            const t = smoother(clamp((p * ms) / 1400));
            v.a = p;
            v.view = { pos: mixv(from.pos, to.pos, t), target: mixv(from.target, to.target, t) };
            v.paint();
            if (p > 0.97) {
              box = v.names();
              if (!box.style.transition) {
                box.style.transition = ui.isInstant ? '' : 'opacity .25s';
                void box.offsetWidth;
              }
              box.style.opacity = 1;
            }
          }),
        ]);
        await ui.wait(1100);
      },
    },
  ],
};
