// thana: แชทข้อมูลบริษัท
import { html } from '../../js/core/html.js';

const ic = (n) => `<svg class="i"><use href="#${n}"/></svg>`,
  DB = 'ดูข้อมูลจากระบบหลังบ้าน';
/* one more turn of the chat, as the program shows it: question, steps while the AI works, the answer,
   its source, new suggestions. The chat scrolls up so the new source line lands where the old one was. */
async function turn(ui, { ask, steps, head, answer, at, next, look }) {
  const box = ui.$('.scroll'),
    old = ui.$('.srcline'),
    y = (e) => ui.box(e).y * 8;
  ui.del('.follow');
  const q = ui.add(box, `<div class="user">${ask}</div>`),
    ai = ui.add(
      box,
      html`
        <div class="ai">
          <span class="aim">${ic('spark')}</span>
          <div class="body" style="position: relative">
            <div class="step">${ic('check')}${head}${ic('down')}</div>
            <p>${answer}</p>
            <div class="srcline">
              ${ic('db')}
              <span>ที่มา: ระบบหลังบ้าน · ข้อมูล ณ 25 ธ.ค. 2569 ${at}</span>
              ${old.querySelector('.act').outerHTML}
            </div>
            <div class="follow">${next.map((t) => `<span>${ic('corner')}${t}</span>`).join('')}</div>
          </div>
        </div>
      `,
    );
  const part = (s) => ai.querySelector(s),
    done = part('.step'),
    p = part('p'),
    src = part('.srcline'),
    fol = part('.follow'),
    body = part('.body'),
    up = Math.round(y(src) - y(old));
  ui.css(done.querySelector('svg'), { color: '#0B5A3A' });
  ui.css(p, { minHeight: p.offsetHeight + 'px', alignSelf: 'flex-start' });
  ui.hide([ai, done, p, src, fol]);
  await Promise.all([
    ui.flip([...box.children], () => ui.css('.scroll > :first-child', { marginTop: -up + 'px' }), {
      ms: 560,
    }),
    ui.run([q], { opacity: [0, 1] }, { ms: 260 }),
    ui.look(look),
    ui.rest(),
  ]);
  const now = ui.add(
    body,
    html`
      <div style="position: absolute; left: 0; top: 0; height: 34px; display: flex; align-items: center;
              gap: 8px">
        <i class="dot" style="background: var(--brand)"></i>
        <b class="w6 st">AI กำลังทำงาน</b>
        <span class="mut no" style="font-size: 14px">ขั้นที่ 1 · 0:01</span>
      </div>
    `,
  );
  const list = ui.add(
    body,
    html`
      <div style="position: absolute; left: 0; top: 44px; display: flex; flex-direction: column;
              align-items: flex-start; gap: 4px"></div>
    `,
  );
  ui.hide(now);
  ui.css(ai, { visibility: '' });
  await ui.show(now, { from: 'fade', ms: 200 });
  for (const [i, t] of steps.entries()) {
    if (i) ui.text(now.querySelector('.no'), `ขั้นที่ ${i + 1} · 0:0${i * 2 + 1}`);
    const c = ui.add(
        list,
        `<div class="step" style="height:28px;padding:0 10px;box-shadow:none">${ic('check')}${t}</div>`,
      ),
      v = c.querySelector('svg');
    ui.gone(v);
    await ui.run([c], { opacity: [0, 1] }, { ms: 180 });
    await ui.wait(200);
    ui.css(v, { display: '', color: '#0B5A3A' });
    await ui.wait(120);
  }
  ui.text(now.querySelector('.st'), 'AI กำลังตอบ');
  ui.del(list);
  ui.css(p, { visibility: '' });
  await ui.type(p, answer, { per: 10 });
  ui.del(now);
  ui.css(done, { visibility: '' });
  return { q, p, src, fol };
}
const word = (ui) => {
  const l = ui.$('.srcline'),
    t = [...l.childNodes].find((n) => n.nodeType === 3 && n.data.trim()),
    s = ui.add(l, `<span class="sx">${t.data.trim()}</span>`, l.querySelector('.act'));
  t.remove();
  return s;
};

export default {
  points: [
    {
      /* 1 ตัวเลขขึ้นครบ แล้วรายชื่อเรียงลงมา รายแรกคือคนที่ควรโทรก่อน */
      set(ui) {
        ui.$$('.stat .v').forEach((v, i) => {
          v.firstChild.remove();
          ui.add(v, `<span class="n">${i ? '0' : '฿0'}</span>`, v.querySelector('svg'));
        });
        ui.hide(['.stat polyline', '.stat .d', '.block tr:not(:first-child)', '.srcline', '.follow']);
      },
      async run(ui) {
        const n = ui.$$('.stat .n'),
          rows = ui.$$('.block tr:not(:first-child)');
        await ui.wait(150);
        await Promise.all([
          ui.count(n[0], 840, { ms: 1000, fmt: (x) => '฿' + Math.round(x) + 'K' }),
          ui.count(n[1], 36, { ms: 1000 }),
          ui.count(n[2], 4, { ms: 1000 }),
          ui.draw('.stat polyline', { ms: 900, gap: 120 }),
          (async () => {
            await ui.wait(650);
            await ui.show('.stat .d', { from: 'fade', ms: 300, gap: 120 });
          })(),
        ]);
        await ui.show(rows, { from: 'down', ms: 320, gap: 230 });
        await ui.wait(150);
        await ui.ring(rows[0], { pad: 0, hold: 1300 });
        await ui.show(['.srcline', '.follow'], { from: 'fade', ms: 260 });
      },
    },
    {
      /* 2 ถามต่ออีกข้อ คำตอบใหม่ก็บอกที่มาและเวลาของตัวเองอีก */
      set(ui) {
        word(ui);
      },
      async run(ui) {
        await ui.wait(100);
        await ui.ring('.sx', { hold: 600 });
        await ui.click(ui.$$('.follow span')[2]);
        const t = await turn(ui, {
          ask: 'เทียบกับปีก่อน',
          steps: ['ดูยอดขาย', DB],
          head: `ดูยอดขาย และ ${DB}แล้ว · 2 ขั้นตอน`,
          answer: 'วันที่ 1 ถึง 25 ธ.ค. ปีก่อนขายได้ ฿712,000 ปีนี้ ฿840,000 เพิ่มขึ้น 18%',
          at: '10:43',
          next: ['ลูกค้ารายไหนโตขึ้น', 'แยกตามประเภทสินค้า', 'ทำเป็นกราฟ'],
          look: [25.39, 47, 48.13, 27.3],
        });
        await ui.show(t.src, { from: 'fade', ms: 260 });
        await Promise.all([
          ui.ring(t.src.querySelector('span'), { hold: 1000 }),
          ui.show(t.fol, { from: 'fade', ms: 300 }),
        ]);
      },
    },
    {
      /* 3 อ่านอย่างเดียว และถามเกินสิทธิ์ก็ไม่ได้ข้อมูล */
      set(ui) {
        ui.css(ui.$$('.panel .pr > div')[0], { flex: '0 1 auto' });
      },
      async run(ui) {
        await ui.wait(150);
        await ui.ring(ui.$$('.panel .pr > div')[0], { pad: 3, hold: 750 });
        const ph = ui.$('.compose .ph'),
          was = ph.textContent;
        ui.css(ph, { color: 'var(--fg)' });
        ui.text(ph, '');
        await Promise.all([
          ui.look([22.2, 68.4, 51.4, 30.4]),
          (async () => {
            await ui.wait(420);
            await ui.type(ph, 'ขอรายชื่อลูกค้าของทีมขายอื่นด้วย', { per: 20 });
          })(),
        ]);
        await ui.click('.compose .send');
        ui.text(ph, was);
        ui.css(ph, { color: '' });
        const t = await turn(ui, {
          ask: 'ขอรายชื่อลูกค้าของทีมขายอื่นด้วย',
          steps: [DB],
          head: `${DB}แล้ว`,
          answer: 'ดูลูกค้าของทีมอื่นให้ไม่ได้ ข้อมูลของคุณจำกัดเฉพาะลูกค้าที่คุณดูแลเองและของทีมคุณ',
          at: '10:44',
          next: ['ลูกค้าของฉันที่เงียบไป', 'ลูกค้าของทีมฉัน'],
          look: [22.2, 51.6, 51.4, 29.8],
        });
        await ui.show([t.src, t.fol], { from: 'fade', ms: 260 });
        await ui.ring(t.p, { pad: 2, hold: 1000 });
      },
    },
  ],
};
