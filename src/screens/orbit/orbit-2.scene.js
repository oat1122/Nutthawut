// Orbit: เว็บที่ดูแลทั้งหมด

/* การ์ดที่ไม่ตรงหายไป ใบที่เหลือเลื่อนมาชิดกันเป็นใบแรก */
const only = async (ui, keep) => {
  const out = ui.$$('.cd').filter((c) => c !== keep);
  ui.text(ui.$$('.rs i')[0], '1');
  await ui.leave(out, { ms: 200 });
  await ui.flip([keep], () => ui.gone(out), { ms: 480 });
};
export default {
  points: [
    {
      /* 1 กดชิป "มีปัญหา" เหลือการ์ดเดียว สาเหตุเขียนอยู่ในการ์ดเลย */
      set(ui) {
        ui.html(
          ui.$('.cd.failed .r3').querySelector('span'),
          'deploy ล้ม 26 ธ.ค. 2569 09:12 · <span class="why">no index.html at the root</span>',
        );
      },
      async run(ui) {
        const small = innerWidth < 700,
          chip = ui.$$('.fb'),
          card = ui.$('.cd.failed');
        await ui.look(small ? [40.5, 9, 30.4, 13] : [19.9, 9.6, 78.8, 46]);
        await ui.click(chip[2]);
        ui.cls(chip[0], '', 'on');
        ui.cls(chip[2], 'on');
        await only(ui, card);
        await Promise.all([ui.look(small ? [20.3, 29.3, 30.4, 14.9] : [19.9, 27.3, 39.6, 23.6]), ui.rest()]);
        await ui.ring('.why', { pad: 5, hold: 1700 });
        await ui.wait(250);
      },
    },
    {
      /* 2 พิมพ์โดเมนในช่องค้นหา เจอการ์ดเดียว: โดเมนอยู่บรรทัดบน วันที่ขึ้นล่าสุดอยู่บรรทัดล่าง */
      set(ui) {
        const q = ui.$('.fl .q');
        q.lastChild.remove();
        ui.add(q, '<span class="qt" style="white-space:nowrap">ค้นหาชื่อ ไซต์ หรือโดเมน</span>');
      },
      async run(ui) {
        const small = innerWidth < 700,
          card = ui.$$('.cd')[0],
          date = card.querySelector('.r3 span');
        await ui.look(small ? [20, 9, 30.4, 13] : [19.9, 9.6, 39.6, 41.4]);
        await ui.click('.fl .q', { x: 0.3, still: true });
        ui.css('.fl .q', { borderColor: 'var(--b4)', boxShadow: '0 0 0 3px rgba(124,58,237,.25)' });
        ui.css('.qt', { color: 'var(--t)' });
        await Promise.all([
          ui.type('.qt', 'lungphon', { per: 85 }),
          ui.wait(175).then(() => only(ui, card)),
          ui.rest(),
        ]);
        if (small) await ui.look([20.3, 29.3, 30.4, 14.9]);
        await ui.ring(card.querySelector('.r2 b'), { pad: 5, hold: 1050 });
        await ui.wait(120);
        await ui.ring(date, { pad: 5, hold: 1250 });
        await ui.wait(250);
      },
    },
  ],
};
