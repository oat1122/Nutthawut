// RankPilot: หน้าเว็บหนึ่งหน้า ร่างที่ AI เขียน และคนที่กดอนุมัติ
import { html } from '../../js/core/html.js';

const SPIN = html`
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
      stroke-linecap="round" style="flex: none; display: block">
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
`;
const card = (title, body) => html`
  <section class="card" style="margin-top: 24px">
    <div class="in ct">${title}</div>
    <div class="in" style="margin-top: 24px">${body}</div>
  </section>
`;
/* the cards that stand below the draft on the same page: what the crawler read, the score, and the
   advice that was approved */
const page = (ui) => {
  const row = ([k, v], i) => html`
    <div class="sm"
        style="position: relative; display: grid; grid-template-columns: 128px 1fr; gap: 8px; padding: 6px 0;
            ${i ? 'border-top:1px solid var(--border)' : ''}">
      <span class="mut">${k}</span>
      <span${v === '—' ? ' class="mut" style="font-style:italic"' : ''}>${v}</span>
    </div>
  `;
  const read = ui.add(
    'main',
    card(
      'On-page',
      [
        ['Title', 'สั่งเค้กวันเกิด เชียงใหม่ | บ้านผากาแฟ'],
        ['Meta desc', '—'],
        ['H1', '—'],
        ['Canonical', 'https://baanphakafe.example/order-cake'],
        ['Robots', 'index, follow'],
        ['Word count', '184'],
        ['Links', '14 internal / 2 external'],
        ['Images', '12 (missing alt: 12)'],
        ['CWV', 'LCP 3200 · CLS 140 · INP 190'],
      ]
        .map(row)
        .join(''),
    ),
  );
  const flag = ([t, ok]) => html`
    <span class="xs"
        style="display: inline-flex; align-items: center; gap: 3px; border-radius: 4px; padding: 2px 6px;
            ${ok ? 'background:rgba(34,197,94,.15);color:#15803d' : 'background:var(--muted);color:var(--muted-foreground)'}">
      ${ok ? '✓' : '✕'} ${t}
    </span>
  `;
  const cut = ([k, n]) => html`
    <div style="display: flex; justify-content: space-between; margin-top: 2px">
      <span>${k}</span>
      <span class="num" style="color: var(--destructive)">−${n}</span>
    </div>
  `;
  ui.add(
    'main',
    card(
      'คะแนน SEO',
      html`
        <div style="display: flex; gap: 4px">
          ${[['Title', 1], ['URL'], ['H1'], ['H2'], ['Intro', 1]].map(flag).join('')}
        </div>
        <div class="xs mut" style="margin-top: 6px">
          ${[
            ['missing_meta', 5],
            ['no_h1', 10],
            ['thin_content', 10],
            ['missing_alt', 15],
            ['slow_lcp', 10],
            ['slow_cls', 5],
          ]
            .map(cut)
            .join('')}
        </div>
      `,
    ),
  );
  const advice = ui.add(
    'main',
    card('คำแนะนำจาก AI', '<p class="mut sm">ยังไม่มีคำแนะนำ — กด “AI แนะนำ (หน้านี้)” ด้านบน</p>'),
  );
  return { read, advice, below: ui.$$('main > .card:not(#draft)') };
};
const wide = () => innerWidth >= 700;

export default {
  points: [
    {
      /* 1 หน้านี้ยังไม่มีคำอธิบายใน Google กดให้ AI แนะนำ แล้วร่างพร้อมเหตุผลก็มา */
      set(ui) {
        ui.gone('#draft');
        const { read } = page(ui);
        ui.css(read, { marginTop: 0 });
        ui.add(
          read.querySelectorAll('.sm')[1],
          '<i id="none" style="position:absolute;inset:0 auto 0 0;width:150px"></i>',
        );
        ui.$$('.dr').forEach((e) => {
          e.dataset.say = e.textContent;
        });
        ui.text('.dr', '');
        ui.css('.dr', { minHeight: '33px' });
        ui.hide(['#tt .fl:last-child', '#mt .fl:last-child']);
        ui.camera.look(wide() ? [10.6, 7.6, 78.8, 39] : [62, 7.6, 27, 14]);
      },
      async run(ui) {
        const go = ui.$('.hdr .btn.bp'),
          spark = go.querySelector('svg'),
          draft = ui.$('#draft'),
          below = ui.$$('main > .card:not(#draft)'),
          say = ui.$$('.dr').map((e) => e.dataset.say);
        if (wide()) await ui.ring('#none', { pad: 2, hold: 650 });
        await ui.click(go, { after: 0 });
        const load = ui.add(go, SPIN, spark);
        ui.gone(spark);
        ui.css(go, { opacity: '.5' });
        ui.rest();
        await ui.run([load], { transform: ['rotate(0deg)', 'rotate(340deg)'] }, { ms: 850, ease: 'linear' });
        ui.del(load);
        ui.css(spark, { display: 'block' });
        ui.css(go, { opacity: '' });
        ui.camera.look(wide() ? [12, 42, 56, 38] : [13, 42, 42, 19]);
        await Promise.all([
          ui.show(draft, { from: 'up', ms: 420 }),
          ui.flip(below, () => ui.css(below[0], { marginTop: '24px' }), { ms: 420 }),
        ]);
        await ui.type('#tt .dr', say[0], { per: 20 });
        await ui.show('#tt .fl:last-child', { ms: 260 });
        if (wide()) await ui.type('#mt .dr', say[1], { per: 13 });
        else ui.text('#mt .dr', say[1]);
        await ui.show('#mt .fl:last-child', { ms: 260 });
        await ui.wait(300);
      },
    },
    {
      /* 2 คนอ่านแล้วเลือกเอง พอกดอนุมัติ ร่างจึงย้ายไปเป็นคำแนะนำของหน้านี้ */
      set(ui) {
        page(ui);
      },
      async run(ui) {
        const [yes, no] = ui.$$('#act .btn'),
          draft = ui.$('#draft'),
          main = ui.$('main'),
          below = ui.$$('main > .card:not(#draft)'),
          advice = below[2],
          list = advice.lastElementChild;
        await ui.to(no, { stay: 60 });
        ui.css(no, { background: 'rgba(239,68,68,.9)' });
        await ui.wait(450);
        await ui.to(yes, { stay: 0 });
        ui.css(no, { background: '' });
        ui.css(yes, { background: 'rgba(5,150,105,.9)' });
        await ui.wait(260);
        await ui.click(yes, { after: 0 });
        ui.css([yes, no], { opacity: '.5' });
        ui.camera.look(wide() ? [11.2, 58, 88, 41.5] : [69.5, 85, 29.5, 14]);
        await ui.wait(420);
        ui.css([yes, no], { opacity: '' });
        ui.css(yes, { background: '' });
        ui.rest();
        const note = ui.add(
          '.wrap',
          html`
            <div class="note"
                style="position: absolute; z-index: 20; right: 24px; bottom: 24px; width: 356px;
                    display: flex; align-items: center; gap: 6px; padding: 16px; border: 1px solid #bffcd9;
                    border-radius: 10px; background: #ecfdf3; color: #008a2e; font-size: 13px;
                    line-height: 1.5; font-weight: 500; box-shadow: 0 4px 12px rgba(0,0,0,.1)">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex: none">
                <circle cx="12" cy="12" r="10" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              อนุมัติแล้ว
              <span style="position: absolute; left: -7px; top: -7px; width: 20px; height: 20px;
                      border-radius: 50%; border: 1px solid #bffcd9; background: #ecfdf3; display: grid;
                      place-items: center">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="2" stroke-linecap="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </span>
            </div>
          `,
        );
        await ui.show(note, { from: 'up', ms: 320 });
        await ui.wait(900);
        /* the background job is done: the draft is no longer waiting, it is stored as advice for this page */
        ui.html(
          list,
          ['#dg', '#tt', '#mt', '#pr']
            .map((s, i) => {
              const e = ui.$(s).cloneNode(true);
              e.removeAttribute('id');
              const tag = e.firstElementChild,
                line = document.createElement('div');
              line.className = 'row';
              line.style.width = 'fit-content';
              tag.before(line);
              line.append(tag);
              line.insertAdjacentHTML('beforeend', '<span class="badge bsec">suggested</span>');
              e.style.cssText = `padding-bottom:12px;margin-top:${i ? 16 : 0}px;${i < 3 ? 'border-bottom:1px solid var(--border)' : ''}`;
              return e.outerHTML;
            })
            .join(''),
        );
        await ui.leave(draft, { ms: 240 });
        ui.camera.look(wide() ? [11.2, 8.6, 60, 62] : [11.2, 35.9, 40, 19.6]);
        await Promise.all([
          ui.flip(
            [ui.$('.hdr'), ...below],
            () => {
              ui.gone(draft);
              ui.css(below[0], { marginTop: 0 });
              ui.css(main, { top: main.offsetTop + 84 - ui.box(advice).y * 8 + 'px' });
            },
            { ms: 1000 },
          ),
          ui.leave(note, { to: 'up', ms: 300 }),
        ]);
        ui.del(note);
        await ui.ring(list.children[1].firstElementChild, { pad: 4, hold: 900 });
      },
    },
  ],
};
