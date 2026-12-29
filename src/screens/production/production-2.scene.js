// Superlist: หน้าตรวจงานตีกลับ
import { html } from '../../js/core/html.js';

const tiny = (ui) => ui.isSmall();
const go = (ui, r) => {
  if (tiny(ui)) ui.camera.look(null);
  return ui.look(r);
};
const ico = (d, s = 16, w = 2) => html`
  <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}"
      stroke-linecap="round" stroke-linejoin="round" style="flex: none">
    ${d}
  </svg>
`;
const BACK = '<path d="M20 20v-7a4 4 0 0 0-4-4H4"/><path d="M9 14 4 9l5-5"/>',
  LEFT = '<path d="m15 18-6-6 6-6"/>',
  PEN = `<path d="M21.2 6.8a1 1 0 0 0-4-4L3.8 16.2a2 2 0 0 0-.5.8L2 21.4a.5.5 0 0 0 .6.6l4.4-1.3a2 2 0 0 0 .8-.5z" />`,
  OK = '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>';
const money = (n) => n.toFixed(2);
const toast = (ui, t) =>
  ui.add(
    'screen-body',
    html`
      <div style="position: absolute; right: 24px; top: 18px; width: 300px; height: 52px;
              border: 1px solid #bfe3cd; background: #e9f6ee; color: #15803d; border-radius: 10px;
              display: flex; align-items: center; gap: 8px; padding: 0 16px; font-size: 14px;
              font-weight: 500; box-shadow: 0 4px 12px rgba(0,0,0,.1); z-index: 9">
        ${ico(OK)}
        ${t}
      </div>
    `,
  );

/* ตารางค่าเดิมกับค่าใหม่: เตรียมให้ค่าใหม่ยังไม่มา แล้วให้แต่ละค่าเลื่อนออกจากช่องค่าเดิมไปเป็นค่าใหม่ */
const wrap = (ui) =>
  ui.$$('.ch2 tbody tr').map((r) => {
    const [, o, n] = [...r.children].map((c) => {
      if (!c.firstElementChild) c.innerHTML = `<span style="display:inline-block">${c.innerHTML}</span>`;
      return c.firstElementChild;
    });
    return { row: r, o, n };
  });
const slide = (ui, rows, { ms = 560, gap = 250 } = {}) =>
  Promise.all(
    rows.map(async ({ row, o, n }, i) => {
      const to = n.textContent,
        a = parseFloat(o.textContent),
        b = parseFloat(to),
        cash = /^\d+\.\d\d$/.test(to),
        pct = /%$/.test(to),
        dx = (ui.box(o).x + ui.box(o).w - ui.box(n).x - ui.box(n).w) * 12.8,
        plain = row.classList.contains('d');
      await ui.wait(i * gap);
      n.style.visibility = '';
      await Promise.all([
        ui.run(
          [n],
          {
            transform: [`translateX(${dx}px)`, 'none'],
            opacity: [0, 1, 1],
            color: plain ? undefined : ['#e82020', '#15803d'],
          },
          { ms },
        ),
        (cash || pct) && !Number.isNaN(a)
          ? ui.count(n, b, { from: a, ms: ms - 60, fmt: cash ? money : (x) => Math.round(x) + '%' })
          : null,
      ]);
      n.textContent = to;
    }),
  );

/* งานถัดไปในคิว "แก้ไขแล้ว" */
const NEXT = {
  name: 'เสื้อยืดคอกลม คอตตอน 100% สกรีนโลโก้',
  sku: 'TEE-202604-09',
  bg: '#eef1f6',
  art: html`
    <path d="M93 22l-36 16 11 26 13-6v62h64V58l13 6 11-26-36-16c-5 11-35 11-40 0z" fill="#8fa3bd" />
    <circle cx="113" cy="62" r="9" fill="#fff" />
  `,
  why: 'ต้นทุนผิด',
  note: 'ต้นทุนยังไม่รวมค่าสกรีน ช่วยรวมให้ทั้งสองขั้น',
  back: '2026-04-21 15:20:33',
  fixed: '2026-04-22 11:02:19',
  rows: [
    ['ระยะเวลาผลิตตัวอย่าง', '—', '3-5 วัน'],
    ['ขั้น 100+ · ทุน/หน่วย', '98.00', '112.00'],
    ['ขั้น 100+ · มาร์จิน', '55%', '49%', 1],
    ['ขั้น 500+ · ทุน/หน่วย', '78.00', '92.00'],
    ['ขั้น 500+ · มาร์จิน', '42%', '32%', 1],
  ],
};
const job = (ui, d) => {
  ui.text('header h1', d.name);
  ui.text('header p', 'SKU · ' + d.sku);
  ui.text('.pr h2', d.name);
  ui.css('.th', { background: d.bg });
  ui.$('.th svg g').innerHTML = d.art;
  const [a, b] = ui.$$('.pr small');
  ui.text(a, d.sku);
  ui.text(b, `ตีกลับโดย มะลิ · ${d.back} · แก้โดย ใบเตย · ${d.fixed}`);
  ui.html('.warn', `<b>เหตุผลที่ตีกลับ: ${d.why}</b>${d.note}`);
  ui.html(
    '.ch2 tbody',
    d.rows
      .map(
        ([t, o, n, x]) => html`
          <tr${x ? ' class="d"' : ''}>
            <td>${t}</td>
            <td class="num ${x ? '' : 'o'}">${o}</td>
            <td class="num ${x ? '' : 'n'}">${n}</td>
          </tr>
        `,
      )
      .join(''),
  );
  const [t1, t2] = ui.$$('.lg time');
  ui.text(t1, d.fixed);
  ui.text(t2, d.back);
  ui.text('.lg em.t', d.note);
};

/* หน้าสินค้าเดียวกันก่อนถูกตีกลับ: ขั้น 1,000+ ขาย 79 บาท ทั้งที่ทุน 84 บาท */
const PRODUCT = (art) => html`
  <div class="pdp"
      style="width: 1032px; margin: 0 auto; padding-top: 14px; display: flex; flex-direction: column;
          gap: 12px">
    <div class="bk">${ico(LEFT)}กลับไปรายการสินค้า</div>
    <div class="cd"
        style="display: flex; align-items: flex-start; justify-content: space-between; padding: 18px 22px;
            background: linear-gradient(135deg,#f5ece7,#fff)">
      <div>
        <span style="font-size: 13px; font-weight: 500; background: #f5ece7; color: #7a3e2b;
                border-radius: 6px; padding: 2px 8px">
          เครื่องเขียน
        </span>
        <h2 style="font-size: 25px; font-weight: 700; line-height: 1.3; margin: 6px 0 2px">
          สมุดโน้ต A5 ปกหนัง PU ปั๊มจมโลโก้
        </h2>
        <span class="num" style="font-size: 13px; color: #52525b">SKU · NTB-202603-11</span>
      </div>
      <div class="ac" style="margin: 0">
        <span class="rb" style="background: #fbf1e2; border-color: #f0dcb8; color: #b45309">
          ${ico(BACK, 15)}ตีกลับ
        </span>
        <span style="background: #18181b; border-color: #18181b; color: #fff">${ico(PEN, 15)}แก้ไข</span>
      </div>
    </div>
    <div style="display: grid; grid-template-columns: 348px 1fr; gap: 20px">
      <div style="height: 261px; border-radius: 16px; border: 1px solid #e5e5e8; background: #f5ece7;
              display: grid; place-items: center">
        <svg width="210" height="210" viewBox="58 14 112 112">${art}</svg>
      </div>
      <div class="cd">
        <h3>ราคาตามจำนวนสั่งซื้อ</h3>
        <table class="ch2">
          <thead><tr><th>จำนวน</th><th>ทุน/หน่วย</th><th>ราคาขาย/หน่วย</th></tr></thead>
          <tbody>
            ${[
              ['100–499 เล่ม', '110.00', '169.00'],
              ['500–999 เล่ม', '98.00', '145.00'],
              ['1,000+ เล่ม', '84.00', '79.00'],
            ]
              .map(
                ([q, c, p]) =>
                  html`
                    <tr>
                      <td>${q}</td>
                      <td class="num" style="color: #7b7b84">฿${c}</td>
                      <td class="num" style="font-weight: 700">฿${p}</td>
                    </tr>
                  `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>
`;
const chip = (t) => html`
  <span class="why"
      style="border: 1px solid #e5e5e8; border-radius: 99px; padding: 4px 11px; font-size: 13.5px;
          color: #52525b; white-space: nowrap">
    ${t}
  </span>
`;
const DIALOG = html`
  <div class="dlg"
      style="position: absolute; left: 408px; top: 58px; width: 464px; background: #fff; border-radius: 14px;
          box-shadow: 0 0 0 1px rgba(24,24,27,.08),0 18px 40px rgba(15,15,20,.2); overflow: hidden">
    <div style="padding: 17px 20px 16px">
      <b style="font-size: 16.5px; font-weight: 600">ตีกลับสินค้า</b>
      <p style="font-size: 13.5px; line-height: 1.5; color: #7b7b84; margin: 3px 0 13px">
        “สมุดโน้ต A5 ปกหนัง PU ปั๊มจมโลโก้” จะเข้าคิวรอแก้ไขของฝ่ายผลิต
        <br>
        หน้าสินค้าแสดงข้อมูลเดิมจนกว่าฝ่ายผลิตจะยืนยันการแก้ไข
      </p>
      <b style="font-size: 13.5px; font-weight: 600">ต้องแก้เรื่องอะไร</b>
      <div style="display: flex; gap: 6px; margin: 7px 0 13px">
        ${['ยังไม่ตีราคา', 'ราคาขายผิด', 'ต้นทุนผิด', 'ข้อมูลไม่ครบ', 'อื่น ๆ'].map(chip).join('')}
      </div>
      <b style="font-size: 13.5px; font-weight: 600">
        รายละเอียด <span style="font-weight: 400; color: #7b7b84">(ไม่บังคับ)</span>
      </b>
      <div class="nt"
          style="height: 66px; margin-top: 7px; border: 1px solid #e5e5e8; border-radius: 10px;
              padding: 8px 12px; font-size: 14.5px; line-height: 1.5"></div>
    </div>
    <div class="ac" style="margin: 0; border-top: 1px solid #e5e5e8; background: #fafafa; padding: 12px 20px">
      <span>ยกเลิก</span>
      <span class="send" style="background: #fbf1e2; border-color: #f0dcb8; color: #b45309; opacity: .5">
        ยืนยันตีกลับ
      </span>
    </div>
  </div>
`;
const WHY = 'ขั้น 1,000 ขายต่ำกว่าทุน ช่วยเช็กราคากับโรงงานอีกรอบ';

export default {
  points: [
    {
      /* 1 ค่าใหม่เลื่อนออกจากค่าเดิมทีละแถว ดูแถวที่ผิด แล้วกดอนุมัติ งานถัดไปในคิวขึ้นมาแทนเอง */
      set(ui) {
        wrap(ui).forEach(({ n }) => ui.hide(n));
      },
      async run(ui) {
        const small = tiny(ui),
          rows = wrap(ui),
          bad = rows[3],
          ok = ui.$('.ok2');
        await ui.wait(120);
        await slide(ui, rows);
        await ui.to(bad.n, { x: 0.7, y: 0.75, stay: 0 });
        await Promise.all([ui.ring(bad.o, { pad: 5, hold: 800 }), ui.ring(bad.n, { pad: 5, hold: 800 })]);
        await ui.click(ok, { after: 0 });
        ui.css(ok, { opacity: '.5' });
        ok.lastChild.data = 'กำลังอนุมัติ…';
        await ui.wait(420);
        const t = toast(ui, 'อนุมัติแล้ว'),
          cards = ui.$$('.cd');
        ui.text(ui.$$('.nav')[3].querySelector('b'), '2');
        ok.lastChild.data = 'อนุมัติ';
        ui.css(ok, { opacity: '' });
        job(ui, NEXT);
        /* ถอยออกให้เห็นว่างานใหม่เป็นสินค้าตัวไหน และถูกตีกลับเพราะอะไร */
        await Promise.all([
          ui.show(t, { from: 'down', ms: 240 }),
          go(ui, small ? [24.3, 13.6, 44.6, 20.4] : [17.4, 0.6, 82.3, 75.8]),
          ui.run(cards, { opacity: [0.2, 1] }, { ms: 420 }),
        ]);
        await ui.wait(900);
        await ui.leave(t, { ms: 200 });
        ui.del(t);
      },
    },
    {
      /* 2 ตอนตีกลับต้องเลือกว่าผิดเรื่องอะไร แล้วเขียนว่าตรงไหน คนที่เปิดงานเห็นข้อความเดียวกันนี้ */
      set(ui) {
        ui.gone('.w');
        ui.add('main', PRODUCT(ui.$('.th svg').innerHTML));
        ui.css('screen-body', { position: 'relative' });
        ui.add(
          'screen-body',
          '<div class="veil" style="position:absolute;inset:0;background:rgba(0,0,0,.5)"></div>',
        );
        ui.add('screen-body', DIALOG);
      },
      async run(ui) {
        const small = tiny(ui),
          why = ui.$$('.why')[1],
          send = ui.$('.send'),
          dlg = ui.$('.dlg');
        await Promise.all([
          go(ui, small ? [31.1, 5.8, 37.8, 44.8] : [31.1, 5.8, 37.8, 44.8]),
          ui.wait(small ? 450 : 150).then(() => ui.click(why)),
        ]);
        ui.css(why, { background: '#fbf1e2', borderColor: '#f0dcb8', color: '#b45309', fontWeight: '600' });
        ui.css(send, { opacity: '' });
        ui.css('.nt', { borderColor: '#a1a1aa', boxShadow: '0 0 0 3px rgba(161,161,170,.25)' });
        await ui.type('.nt', WHY, { per: 20 });
        await ui.click(send, { after: 0 });
        ui.text(send, 'กำลังตีกลับ…');
        ui.css(send, { opacity: '.5' });
        await ui.wait(200);
        /* หน้าสินค้าขึ้นแถบบอกว่าถูกตีกลับ กดแล้วไปหน้างาน */
        const bar = ui.add(
          '.pdp',
          html`
            <div style="border: 1px solid #f0dcb8; background: #fbf1e2; color: #b45309; border-radius: 13px;
                    height: 42px; padding: 0 15px; display: flex; align-items: center; gap: 8px;
                    font-size: 14px">
              ${ico(BACK)}
              <b style="font-weight: 600">สินค้านี้ถูกตีกลับ: ราคาขายผิด</b>
              <span>· รอแก้ไข</span>
              <u style="margin-left: auto; text-underline-offset: 3px">เปิดงานนี้</u>
            </div>
          `,
          ui.$('.pdp').children[1],
        );
        ui.del('.rb');
        await Promise.all([
          ui.leave([dlg, ui.$('.veil')], { ms: 160 }),
          go(ui, small ? [17.7, 12.2, 32, 21] : [17.7, 12.2, 51.2, 21.2]),
          ui
            .wait(small ? 500 : 200)
            .then(() => ui.click(bar.querySelector('b'), { still: true, after: 0, x: 0.9, y: 0.7 })),
        ]);
        ui.del([dlg, ui.$('.veil')]);
        /* หน้างานเดียวกันนี้ ตอนที่ยังรอแก้ไข */
        ui.del('.pdp');
        ui.css('.w', { display: '' });
        ui.text('.bdg', 'รอแก้ไข');
        ui.text(ui.$$('.pr small')[1], 'ตีกลับโดย มะลิ · 2026-04-20 10:12:08');
        const [, fix, log] = ui.$$('.cd');
        ui.text(fix.querySelector('h3'), 'ร่างล่าสุด (ยังไม่ขึ้นหน้าสินค้า)');
        fix.querySelector('table').outerHTML =
          `<p style="font-size: 14px; color: #7b7b84; text-align: center; padding: 26px 0 18px">ยังไม่มีการแก้ไข</p>`;
        ui.html('.warn', `<span style="display:inline-block">${ui.$('.warn').innerHTML}</span>`);
        ui.html(
          fix.querySelector('.ac'),
          html`
            <span style="border-color: transparent">ยกเลิกการตีกลับ</span>
            <span style="background: #18181b; border-color: #18181b; color: #fff">${ico(PEN)}แก้ไขสินค้า</span>
          `,
        );
        ui.del(log.querySelectorAll('.lg')[0]);
        ui.pointer.hide();
        await Promise.all([
          ui.show(ui.$$('.cd'), { ms: 300, gap: 50 }),
          go(ui, small ? [25.1, 24.5, 28, 9] : [24.8, 14.6, 44, 19.2]),
        ]);
        if (small) await ui.wait(500);
        else await ui.ring('.warn > span', { pad: 4, hold: 950 });
      },
    },
  ],
};
