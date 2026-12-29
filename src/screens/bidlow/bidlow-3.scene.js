// BidLow บนมือถือ: เข้าสู่ระบบ สมัครสมาชิก และหน้าจัดการผู้ใช้
import { html } from '../../js/core/html.js';

const tiny = (ui) => ui.isSmall();
/* บัญชีถัดไปในรายการ ต่อจากห้าคนที่เห็นบนจอ */
const MORE = [
  ['theerapat.w', 'ธีรภัทร วัฒนชัย', 'นายทุน', 1, '9 มิ.ย. 2569'],
  ['jintana.r', 'จินตนา รุ่งเรือง', 'ลูกหนี้', 1, '8 มิ.ย. 2569'],
  ['prasit.m', 'ประสิทธิ์ มั่นคง', 'ผู้ประเมิน', 1, '6 มิ.ย. 2569'],
  ['waraporn.d', 'วราภรณ์ ดวงแก้ว', 'นายทุน', 1, '5 มิ.ย. 2569'],
  ['chaiwat.l', 'ชัยวัฒน์ ลิ้มประเสริฐ', 'ลูกหนี้', 1, '4 มิ.ย. 2569'],
  ['nittaya.b', 'นิตยา บัวหลวง', 'ลูกหนี้', 0, '3 มิ.ย. 2569'],
  ['support.fah', 'ฟ้า ทีมซัพพอร์ต', 'ซัพพอร์ต', 1, '2 มิ.ย. 2569'],
];
const role = (r) => `<span class="bd ${r === 'ซัพพอร์ต' ? 'sec' : 'out'}">${r}</span>`,
  seen = (v) => (v ? '<span class="bd sec">ยืนยันแล้ว</span>' : '<span class="bd out">ยังไม่ยืนยัน</span>');

export default {
  points: [
    {
      /* 1 แตะเลือกนายทุน สมัคร แล้วบัญชีใหม่ขึ้นในหน้าผู้ดูแลพร้อมบทบาทที่เลือก */
      touch: true,
      set(ui) {
        const [loan, fund] = ui.$('#role .two').children,
          li = ui.$$('#list li'),
          next = li[4].cloneNode(true),
          m = MORE[0];
        ui.cls(loan, 'bp', 'bo');
        ui.cls(fund, 'bo', 'bp');
        next.querySelector('b').textContent = m[1];
        next.querySelector('p').textContent = m[0] + '@example.com';
        next.querySelector('.bot').innerHTML = role(m[2]) + seen(m[3]) + `<small>${m[4]}</small>`;
        ui.$('#list').append(next);
        ui.gone(li[0]);
        ui.html('.h p', ui.$('.h p').innerHTML.replace('53', '52'));
      },
      async run(ui) {
        const small = tiny(ui),
          [loan, fund] = ui.$('#role .two').children,
          li = ui.$$('#list li'),
          badge = li[0].querySelector('.bd');
        await ui.wait(250);
        await ui.click(fund, { ms: 520, after: 0 });
        ui.cls(fund, 'bp', 'bo');
        ui.cls(loan, 'bo', 'bp');
        await ui.wait(520);
        await ui.click('#go', { ms: 460, after: 0 });
        ui.css('#go', { opacity: '.5' });
        await ui.wait(380);
        await Promise.all([ui.rest(), ui.look(small ? [68, 32.7, 28.7, 26] : [36.8, 33.1, 60.6, 39.3])]);
        ui.css('#go', { opacity: '' });
        await Promise.all([
          ui.flip(
            li.slice(1),
            () => {
              ui.css(li[0], { display: '' });
              ui.html('.h p', ui.$('.h p').innerHTML.replace('52', '53'));
            },
            { ms: 560 },
          ),
          ui.show(li[0], { from: 'down', ms: 560 }),
        ]);
        await ui.wait(120);
        await Promise.all([
          ui.ring(badge, { pad: 4, hold: 1300 }),
          !small && ui.ring(fund, { pad: 4, hold: 1300 }),
        ]);
      },
    },
    {
      /* 2 หน้าเดียวกันบนจอกว้างเป็นตาราง ลากขอบให้แคบเท่ามือถือ แถวจัดตัวใหม่เป็นการ์ดเอง */
      set(ui) {
        const ad = ui.$('#ad'),
          li = ui.$$('#list li'),
          nav = ui.$('.pill').innerHTML;
        ui.html('.h p', ui.$('.h p').innerHTML.replace('<br>', '<br> '));
        ui.css(
          li.map((e) => e.querySelector('b')),
          { display: 'block' },
        );
        ui.add('screen-body', '<div class="hold" style="width:380px;height:748px;flex:none"></div>', ad);
        ui.css(ad, { position: 'absolute', right: '36px', top: '26px', width: '1100px', zIndex: 5 });
        ui.cls(ad, 'wide');
        const dot = li[0].querySelector('.dot').outerHTML,
          line = (mail, name, badges, day) => html`
            <tr>
              <td><span>${mail}</span></td>
              <td class="g"><span>${name}</span></td>
              <td>${badges[0]}</td>
              <td>${badges[1]}</td>
              <td class="g"><span>${day}</span></td>
              <td style="text-align: right">${dot}</td>
            </tr>
          `;
        ui.add('#ad main', `<div class="side"><div>${nav}</div></div>`);
        /* ตารางมีความกว้างขั้นต่ำ จอแคบแล้วคอลัมน์ขวาถูกบัง เหมือนของจริงที่ต้องเลื่อนดู */
        ui.add(
          '#ad main',
          html`
            <div class="tb">
              <table>
                <colgroup>
                  <col style="width: 26%">
                  <col style="width: 20.5%">
                  <col style="width: 14%">
                  <col style="width: 15%">
                  <col style="width: 15%">
                  <col style="width: 9.5%">
                </colgroup>
                <thead>
                  <tr>
                    <th>อีเมล</th>
                    <th>ชื่อที่แสดง</th>
                    <th>บทบาท</th>
                    <th>ยืนยันอีเมล</th>
                    <th>สร้างเมื่อ</th>
                    <th style="text-align: right">จัดการ</th>
                  </tr>
                </thead>
                <tbody>
                  ${li
                    .map((e) =>
                      line(
                        e.querySelector('p').textContent,
                        e.querySelector('b').textContent,
                        [...e.querySelectorAll('.bd')].map((b) => b.outerHTML),
                        e.querySelector('small').textContent,
                      ),
                    )
                    .join('')}
                  ${MORE.map((m) => line(m[0] + '@example.com', m[1], [role(m[2]), seen(m[3])], m[4])).join('')}
                </tbody>
              </table>
            </div>
          `,
        );
      },
      async run(ui) {
        const small = tiny(ui),
          ad = ui.$('#ad'),
          li = ui.$$('#list li'),
          tr = ui.$$('#ad tbody tr'),
          ms = 1500,
          ease = 'cubic-bezier(.45,.05,.2,1)',
          at = (e) => e.getBoundingClientRect();
        ui.camera.look(small ? [6, 3, 91.5, 62] : [10.9, 2.6, 86.8, 63]);
        await ui.to(ad, { x: 0, y: 0.46, ms: 820, stay: 260 });
        await ui.tap();
        const turn = async () => {
          await ui.wait(ms * 0.347); /* กว้างเหลือ 768px พอดี */
          const k = ui.unit(),
            from = tr.slice(0, 5).map((r) => {
              const c = [...r.children].map((d) => at(d.firstElementChild));
              return [c[1], c[0], c[2], c[3], c[4], c[5]];
            });
          ui.cls(ad, '', 'wide');
          const bits = li.map((e) => [
            e.querySelector('b'),
            e.querySelector('p'),
            ...e.querySelectorAll('.bd'),
            e.querySelector('small'),
            e.querySelector('.dot'),
          ]);
          await Promise.all([
            ui.run(
              bits.flat(),
              (e, i) => {
                const a = from[Math.floor(i / 6)][i % 6],
                  z = at(e);
                return {
                  transform: [`translate(${(a.left - z.left) / k}px,${(a.top - z.top) / k}px)`, 'none'],
                };
              },
              { ms: 860, ease },
            ),
            ui.run(li, { borderColor: ['transparent', '#e5e5e5'] }, { ms: 860 }),
            ui.run(
              ['.h', '.pill'].map((s) => ui.$(s)),
              { opacity: [0, 1] },
              { ms: 420 },
            ),
          ]);
        };
        await Promise.all([
          ui.to('.hold', { x: 0, y: 0.46, ms, stay: 0 }),
          ui.tween(ad, { width: '380px' }, { ms, ease }),
          turn(),
          (async () => {
            await ui.wait(ms * 0.75);
            await ui.look([68, 32.7, 28.7, 26]);
          })(),
        ]);
        await ui.rest();
        await ui.wait(900);
      },
    },
  ],
};
