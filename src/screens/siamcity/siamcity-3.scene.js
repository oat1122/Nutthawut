// Siam City Chem: หน้าทำใบเสนอราคา
import { html } from '../../js/core/html.js';

const tiny = (ui) => ui.isSmall();
const go = (ui, r) => {
  if (tiny(ui)) ui.camera.look(null);
  return ui.look(r);
};
const baht = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const WARN = html`
  <svg width="13" height="13" viewBox="0 0 24 24">
    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 8v5M12 16.5v.1" />
  </svg>
`;
/* ใบเสนอราคาหนึ่งใบ: แก้ค่าไหน ทุกที่ที่ใช้ค่านั้นเปลี่ยนตามในจังหวะเดียวกัน */
const sheet = (ui, first) => {
  const L = [
    [500, 64, 2],
    [1000, 27, 5],
    [100, 118, 0],
  ].map(([qty, price, disc]) => ({ qty, price, disc }));
  Object.assign(L[0], first[0]);
  Object.assign(L[2], first[2]);
  const tr = ui.$$('.li tr').slice(1),
    dd = ui.$$('.tot dd'),
    pv = ui.$$('.pr2 > div').slice(1),
    s = ui.$('.pp .s'),
    net = (l) => l.qty * l.price * (1 - l.disc / 100);
  s.innerHTML = '<span></span><b></b>';
  const vatP = s.children[0],
    sumP = s.children[1];
  const cell = tr.map((r) => ({
    qty: r.querySelector('.sp i'),
    price: r.querySelectorAll('.ax i')[0],
    disc: r.querySelectorAll('.ax i')[1],
    net: r.querySelector('.n'),
    plus: r.querySelector('.sp u:last-child'),
  }));
  const show = () => {
    const gross = L.reduce((a, l) => a + l.qty * l.price, 0),
      sum = L.reduce((a, l) => a + net(l), 0),
      vat = sum * 0.07;
    L.forEach((l, i) => {
      cell[i].qty.textContent = l.qty;
      cell[i].net.textContent = '฿' + baht(net(l));
      const [, q, n] = pv[i].children;
      q.textContent = l.qty.toLocaleString('en-US');
      n.textContent = baht(net(l));
    });
    dd[0].textContent = '฿' + baht(gross);
    dd[1].textContent = '−฿' + baht(gross - sum);
    dd[2].textContent = '฿' + baht(vat);
    dd[3].textContent = '฿' + baht(sum + vat);
    vatP.textContent = 'VAT 7% ฿' + baht(vat);
    sumP.textContent = 'รวม ฿' + baht(sum + vat);
  };
  const put = (el, v, caret) => {
    el.innerHTML =
      v + (caret ? '<s style="width:1.5px;height:17px;margin-left:1px;background:var(--ink)"></s>' : '');
  };
  L.forEach((l, i) => {
    put(cell[i].price, l.price);
    put(cell[i].disc, l.disc);
  });
  show();
  return {
    cell,
    pv,
    sumP,
    dd,
    set(i, o) {
      ui.live();
      Object.assign(L[i], o);
      show();
      ui.html('.sv', WARN + 'มีการแก้ไขที่ยังไม่บันทึก<i> · ร่างจากคำขอของลูกค้า</i>');
      ui.css('.sv', { color: 'var(--warn)' });
    },
    /* ช่องที่กำลังพิมพ์มีขอบเขียวตามจริง */
    focus(i, k) {
      const b = cell[i][k].parentNode;
      ui.css(b, { borderColor: 'var(--teal)', boxShadow: '0 0 0 3px #cfe7dc' });
      put(cell[i][k], '', true);
    },
    async type(i, k, text, gap) {
      let v = '';
      for (const x of text) {
        v += x;
        put(cell[i][k], v, true);
        this.set(i, { [k]: +v });
        await ui.wait(gap);
      }
    },
    blur(i, k) {
      ui.css(cell[i][k].parentNode, { borderColor: '', boxShadow: '' });
      put(cell[i][k], cell[i][k].textContent);
    },
  };
};

export default {
  points: [
    {
      /* 1 กดเพิ่มจำนวนสองครั้ง แล้วพิมพ์ส่วนลด: ยอดบรรทัด ส่วนลด ภาษี และยอดรวมเปลี่ยนทุกครั้ง */
      set(ui) {
        sheet(ui, { 0: { qty: 400, disc: 0 } });
      },
      async run(ui) {
        const small = tiny(ui),
          q = sheet(ui, { 0: { qty: 400, disc: 0 } }),
          c = q.cell[0];
        if (small) await go(ui, [37, 38.5, 29.5, 23]);
        await ui.click(c.plus, { still: true, after: 0 });
        q.set(0, { qty: 450 });
        await ui.wait(480);
        await ui.tap();
        q.set(0, { qty: 500 });
        await ui.wait(small ? 500 : 650);
        await ui.click(c.disc, { still: true, x: 0.72, y: 0.72, after: 0 });
        q.focus(0, 'disc');
        await ui.wait(260);
        const totals = small ? go(ui, [47.3, 65, 22.8, 15.6]) : null;
        if (small) {
          await totals;
          await ui.wait(250);
        }
        await q.type(0, 'disc', '2', 420);
        await ui.ring(small ? ui.$('.tot dd.g') : ui.$('.tot dl'), { pad: small ? 4 : 9, hold: 1250 });
        q.blur(0, 'disc');
      },
    },
    {
      /* 2 รายการสุดท้ายยังไม่มีราคา พิมพ์ทีละตัวเลข แล้วใบทางขวาเปลี่ยนตามทุกตัว */
      set(ui) {
        sheet(ui, { 2: { price: 0 } });
        const hd = ui.$('.li .hd');
        ui.css(hd, { height: hd.offsetHeight + 'px', paddingTop: '0', paddingBottom: '0' });
        ui.add(
          '.li .hd h3',
          html`
            <small class="np"
                style="display: block; font-size: 13px; font-weight: 400; line-height: 1.35;
                    color: var(--warn)">
              ยังไม่ใส่ราคา 1 รายการ — ใส่ราคาก่อนส่งให้ลูกค้า
            </small>
          `,
        );
      },
      async run(ui) {
        const small = tiny(ui),
          q = sheet(ui, { 2: { price: 0 } }),
          line = q.pv[2],
          price = q.cell[2].price;
        if (small) await go(ui, [44.2, 56, 27, 24.6]);
        else await ui.look([22.2, 28.2, 75.6, 54]);
        await ui.click(price, { still: true, x: 0.78, y: 0.72, after: 0 });
        q.focus(2, 'price');
        await ui.wait(320);
        let v = '';
        const add = (x) => {
          v += x;
          q.focus(2, 'price');
          price.firstChild.before(v);
          q.set(2, { price: +v });
          if (v === '1') ui.gone('.np');
        };
        add('1');
        await ui.wait(small ? 380 : 260);
        if (small) await go(ui, [71.4, 37.3, 26.1, 31.6]);
        const eyes = ui.ring(line, { pad: 3, hold: 1500 });
        await ui.wait(420);
        add('1');
        await ui.wait(560);
        add('8');
        await eyes;
        await ui.ring(ui.$('.pp .s'), { pad: 5, hold: 1100 });
        q.blur(2, 'price');
      },
    },
  ],
};
