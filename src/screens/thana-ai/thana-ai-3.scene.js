// thana: ตอบลูกค้าทาง LINE
import { html } from '../../js/core/html.js';

/* กล้องบนมือถือ: ล้างกรอบเดิมก่อน จะได้ซูมออกกว้างกว่ากรอบของจุดนั้นได้ */
const see = (ui, rc) => {
  ui.camera.look(null);
  ui.camera.look(rc);
};
const ic = (n) => `<svg class="i"><use href="#${n}"/></svg>`;

export default {
  points: [
    {
      /* 1 ร่างมาแล้วแต่ยังไม่ส่ง พนักงานรับร่าง เติมคำของตัวเอง แล้วกดส่งเอง */
      set(ui) {
        ui.gone('#draft');
      },
      async run(ui) {
        const bb = ui.$('.bb'),
          d = ui.$('#draft'),
          cp = ui.$('.cp'),
          box = ui.$('.cp > span'),
          icons = ui.$$('.cp > span ~ svg'),
          hint = box.textContent,
          add = ' เดี๋ยวส่งผ้าสีเขียวจริงให้ดูก่อนด้วยค่ะ',
          msg = ui.$('#draft p').textContent;
        see(ui, [33.8, 57.6, 38, 40.6]);
        await ui.wait(320);
        await Promise.all([
          ui.flip(
            [...bb.children],
            () => {
              ui.css(d, { display: '' });
            },
            { ms: 520 },
          ),
          ui.show(d, { from: 'up', ms: 480 }),
        ]);
        await ui.wait(420);
        await ui.click('#draft .u', { after: 60 });
        /* ร่างลงช่องพิมพ์ ปุ่มใช้ร่างหายไป ปุ่มส่งขึ้นแทนไอคอน */
        const send = ui.add(
          cp,
          html`
            <u style="text-decoration: none; width: 36px; height: 36px; border-radius: 50%; display: grid;
                    place-items: center; flex: none; align-self: flex-end; color: #fff;
                    background: linear-gradient(150deg,var(--hi),var(--pri));
                    box-shadow: 0 6px 14px rgb(43 66 201/.28)">
              ${ic('arrow')}
            </u>
          `,
        );
        ui.gone(icons);
        await Promise.all([
          ui.flip(
            [...bb.children, d],
            () => {
              ui.css(cp, { height: 'auto', minHeight: '50px', padding: '7px 7px 7px 15px' });
              ui.css(box, { color: 'var(--ink)', lineHeight: '1.5', padding: '2px 0' });
              box.innerHTML = `${msg}<span style="visibility:hidden">${add}</span>`;
              ui.hide('#draft .u');
              ui.gone('#draft .u');
            },
            { ms: 420 },
          ),
          ui.show(box, { from: 'up', ms: 320 }),
          ui.show(send, { from: 'scale', ms: 260 }),
          ui.to(box, { x: 0.7, y: 0.85, ms: 520, stay: 0 }),
        ]);
        await ui.wait(120);
        const own = box.querySelector('span');
        own.textContent = '';
        own.style.visibility = '';
        own.style.fontWeight = '500';
        own.style.color = 'var(--pri)';
        await ui.type(own, add, { per: 28 });
        own.style.color = 'var(--ink)';
        own.style.fontWeight = '';
        await ui.click(send, { stay: 240, after: 0 });
        /* ขึ้นในแชททันที การ์ดร่างกับข้อความในช่องหายไป */
        const p = [...bb.children],
          me = ui.add(bb, `<p class="p ou" style="margin-top:8px">${msg}${add}</p>`),
          st = ui.add(bb, '<span class="rdn" style="margin-bottom:0">กำลังส่ง…</span>');
        ui.gone([me, st]);
        await Promise.all([
          ui.flip(
            p,
            () => {
              ui.css([me, st], { display: '' });
              ui.gone(d);
              ui.del(send);
              ui.css(icons, { display: '' });
              cp.removeAttribute('style');
              box.removeAttribute('style');
              box.textContent = hint;
            },
            { ms: 560 },
          ),
          ui.show(me, { from: 'up', ms: 460 }),
          ui.show(st, { from: 'fade', ms: 460 }),
          ui.rest(),
        ]);
        await ui.wait(350);
        st.textContent = '13:08';
        const row = ui.$('.row.on .wh');
        row.className = 'wh';
        row.textContent = '· 13:08';
        ui.text('.row.on .pv', 'ทันค่ะ เสื้อ 250 ตัว…');
        await ui.wait(900);
      },
    },
    {
      /* 2 สั่งให้ AI สรุปใหม่จากแชทล่าสุด แล้วกางข้อที่เหลือดู */
      set(ui) {
        ui.text('.mem', 'ลูกค้าประจำ สั่งเสื้อกีฬาทุกปี ปีที่แล้วสั่ง 200 ตัว รับของครบ จ่ายตรงเวลา ชอบคุยสั้นๆ');
        ui.gone('.f.d');
        ui.$('.f.q').lastChild.data = 'เสื้อกีฬา 200 ตัว';
      },
      async run(ui) {
        const box = ui.$('#sum'),
          mem = ui.$('.mem'),
          fs = ui.$('.fs'),
          r = ui.$('#sum .r1'),
          more = ui.$('.fm'),
          hot = 'ปีนี้ขอ 250 ตัว เพิ่มสีเขียวเข้ม';
        ui.css(box, { minHeight: box.offsetHeight + 'px' });
        await ui.click(r, { still: true, after: 0 });
        /* กำลังอ่านแชท */
        const sk = ui.add(
          box,
          html`
            <div>
              ${[94, 80, 60]
                .map(
                  (w) => html`
                    <i style="display: block; width: ${w}%; height: 12px; margin: 8px 0; border-radius: 6px;
                            background: linear-gradient(90deg,rgb(18 24 41/.09) 25%,rgb(62 91 234/.2) 50%,rgb(18 24 41/.09) 75%) 0 0/200% 100%"></i>
                  `,
                )
                .join('')}
            </div>
          `,
          mem,
        );
        ui.gone([mem, fs]);
        await Promise.all([
          ui.run([r], { transform: ['none', 'rotate(720deg)'] }, { ms: 1250, ease: 'linear' }),
          ui.rest(),
          ui.run(
            [...sk.children],
            { backgroundPosition: ['200% 0', '-100% 0'] },
            { ms: 1250, ease: 'linear' },
          ),
        ]);
        /* สรุปใหม่ เรื่องที่ค้างอยู่ขึ้นก่อน */
        ui.del(sk);
        mem.innerHTML = html`
          ลูกค้าประจำ สั่งเสื้อกีฬาทุกปี <b style="font-weight: inherit; border-radius: 4px;
                  -webkit-box-decoration-break: clone; box-decoration-break: clone;
                  background: linear-gradient(rgb(255 196 0/.42),rgb(255 196 0/.42)) 0 0/0% 100% no-repeat">
            ${hot}
          </b> จ่ายตรงเวลา ชอบคุยสั้นๆ
        `;
        ui.css(
          [mem, fs, '.f.d'].map((x) => ui.$(x)),
          { display: '' },
        );
        ui.$('.f.q').lastChild.data = 'เสื้อกีฬา 250 ตัว';
        const f = ui.$$('.f'),
          mark = mem.querySelector('b');
        ui.hide([...f, more]);
        await ui.show(mem, { from: 'up', ms: 340 });
        await Promise.all([
          ui.run([mark], { backgroundSize: ['0% 100%', '100% 100%'] }, { ms: 620, keep: true }),
          ui.show([...f, more], { from: 'scale', ms: 320, gap: 90 }),
        ]);
        await ui.wait(450);
        await ui.click(more, { stay: 120, after: 40 });
        /* ข้อที่เหลือ */
        const two = [
          ['d', 'calendar', 'ใช้สิ้นเดือนหน้า'],
          ['v', 'user', 'จ่ายตรงเวลา'],
        ].map(([c, i, t]) => ui.add(fs, `<li class="f ${c}"><span>${ic(i)}</span>${t}</li>`, more));
        ui.hide(two);
        more.textContent = 'ย่อ';
        see(ui, [73.4, 22.5, 25.4, 33.9]);
        ui.css(two, { display: 'none' });
        const below = [...box.parentElement.children].slice(
          [...box.parentElement.children].indexOf(box) + 1,
          -1,
        );
        await Promise.all([
          ui.flip(
            [more, ...below],
            () => {
              ui.css(two, { display: '' });
              ui.css('.nt .n', { paddingTop: '4px', paddingBottom: '4px' });
            },
            { ms: 380 },
          ),
          ui.show(two, { from: 'scale', ms: 340, gap: 90 }),
          ui.rest(),
        ]);
        await ui.wait(600);
        ui.css(mark, { backgroundPosition: '100% 0' });
        await ui.run([mark], { backgroundSize: ['100% 100%', '0% 100%'] }, { ms: 340, keep: true });
        await ui.wait(250);
      },
    },
  ],
};
