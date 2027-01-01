const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const borrowBox = root.querySelector('[data-rs-borrow]');
  if (borrowBox) {
    const btns = [...borrowBox.querySelectorAll('[data-rs-case]')];
    const autoBtn = borrowBox.querySelector('[data-rs-auto]');
    const autoLabel = borrowBox.querySelector('[data-rs-auto-label]');
    const svgEl = borrowBox.querySelector('[data-rs-svg]');
    const slotsEl = borrowBox.querySelector('[data-rs-slots]');
    const verdictEl = borrowBox.querySelector('[data-rs-verdict]');
    const noteEl = borrowBox.querySelector('[data-rs-note]');
    const order = ['move', 'shared', 'mut', 'illegal'];
    let idx = 0;
    let timer = null;

    const scenarios = {
      move: {
        ok: true,
        heapCls: '',
        heapLabel: isEn ? 'Owned uniquely by b' : 'เจ้าของเดียวคือ b',
        leftTitle: 'let a (moved)',
        leftSub: isEn ? 'invalidated' : 'ปิดใช้งานแล้ว',
        leftCls: 'rs-ptr--dead',
        rightTitle: 'let b = a',
        rightSub: isEn ? 'active owner' : 'เจ้าของใหม่',
        rightCls: 'rs-ptr--mut',
        bolt: false,
        cards: [
          { cls: 'is-dead', title: 'let a', text: isEn ? 'Moved (invalid)' : 'ถูกย้ายแล้ว (ใช้ต่อไม่ได้)' },
          { cls: 'is-owner', title: 'let b = a', text: isEn ? 'New Owner' : 'เจ้าของใหม่' },
          { cls: 'is-ok', title: 'Drop', text: isEn ? 'Freed once by b' : 'คืนแรมครั้งเดียวที่ b' },
        ],
        note: isEn ? 'After moving from a to b, binding a is invalidated to prevent double free.' : 'เมื่อย้ายค่าจาก a ไป b แล้ว ตัวแปร a จะถูกปิดใช้งานทันทีเพื่อกัน double free',
      },
      shared: {
        ok: true,
        heapCls: '',
        heapLabel: isEn ? 'Read-only (&T × 2)' : 'อ่านพร้อมกันได้ (&T × 2)',
        leftTitle: 'r1: &x',
        leftSub: isEn ? 'shared reader #1' : 'ผู้อ่านคนที่ 1',
        leftCls: '',
        rightTitle: 'r2: &x',
        rightSub: isEn ? 'shared reader #2' : 'ผู้อ่านคนที่ 2',
        rightCls: '',
        bolt: false,
        cards: [
          { cls: 'is-owner', title: 'owner: x', text: isEn ? 'Frozen (read-only)' : 'ห้ามแก้ไขชั่วคราว' },
          { cls: 'is-ok', title: 'r1: &x', text: isEn ? 'Shared reader #1' : 'ผู้อ่านคนที่ 1' },
          { cls: 'is-ok', title: 'r2: &x', text: isEn ? 'Shared reader #2' : 'ผู้อ่านคนที่ 2' },
        ],
        note: isEn ? 'Multiple immutable borrows (&T) are safe simultaneously.' : 'อ้างอิงอ่านอย่างเดียว (&T) พร้อมกันกี่ตัวก็ได้',
      },
      mut: {
        ok: true,
        heapCls: 'is-mut',
        heapLabel: isEn ? 'Exclusive write (&mut T)' : 'เขียนได้ผู้เดียว (&mut T)',
        leftTitle: 'owner: x',
        leftSub: isEn ? 'frozen while loaned' : 'ล็อกชั่วคราว',
        leftCls: 'rs-ptr--dead',
        rightTitle: 'w: &mut x',
        rightSub: isEn ? 'only writer' : 'ผู้เขียนหนึ่งเดียว',
        rightCls: 'rs-ptr--mut',
        bolt: false,
        cards: [
          { cls: 'is-dead', title: 'owner: x', text: isEn ? 'Locked temporarily' : 'ล็อกชั่วคราว' },
          { cls: 'is-ok', title: 'w: &mut x', text: isEn ? 'Exclusive writer' : 'ผู้เขียนคนเดียว' },
          { cls: 'is-ok', title: 'Data race', text: isEn ? 'Impossible!' : 'เกิดขึ้นไม่ได้!' },
        ],
        note: isEn ? 'Exclusive &mut T guarantees zero data races at compile time.' : 'มี &mut T ได้แค่หนึ่งตัว จึงไม่มี data race ตั้งแต่วินาที compile',
      },
      illegal: {
        ok: false,
        heapCls: 'is-err',
        heapLabel: isEn ? 'ALIASING CONFLICT!' : 'ชนกัน — E0502!',
        leftTitle: 'r: &x',
        leftSub: isEn ? 'active reader' : 'กำลังยืมอ่าน',
        leftCls: 'rs-ptr--err',
        rightTitle: 'w: &mut x',
        rightSub: isEn ? 'blocked by rustc' : 'ถูกบล็อกโดย rustc',
        rightCls: 'rs-ptr--err',
        bolt: true,
        cards: [
          { cls: 'is-owner', title: 'owner: x', text: isEn ? 'Aliasing conflict' : 'ชนกัน!' },
          { cls: 'is-err', title: 'r: &x', text: isEn ? 'Active reader' : 'กำลังยืมอ่าน' },
          { cls: 'is-err', title: 'w: &mut x', text: isEn ? 'E0502 BLOCKED!' : 'E0502 ถูกบล็อก!' },
        ],
        note: isEn ? 'error[E0502]: cannot borrow x as mutable while &x is active.' : 'error[E0502]: ห้ามยืม &mut x ขณะที่ยังมีการยืม &x ใช้งานอยู่',
      },
    };

    const drawSvg = (s) => {
      if (!svgEl) return;
      svgEl.innerHTML = `
        <text class="viz-svg__sub" x="112" y="22" text-anchor="middle">STACK FRAME</text>
        <text class="viz-svg__sub" x="498" y="22" text-anchor="middle">HEAP BUFFER (0x7f3a)</text>
        <rect class="viz-svg__box" x="28" y="34" width="170" height="44" rx="4"></rect>
        <text class="viz-svg__text" x="113" y="54" text-anchor="middle">${s.leftTitle}</text>
        <text class="viz-svg__sub" x="113" y="70" text-anchor="middle">${s.leftSub}</text>
        <rect class="viz-svg__box" x="28" y="96" width="170" height="44" rx="4"></rect>
        <text class="viz-svg__text" x="113" y="116" text-anchor="middle">${s.rightTitle}</text>
        <text class="viz-svg__sub" x="113" y="132" text-anchor="middle">${s.rightSub}</text>
        <rect class="rs-heap-box ${s.heapCls}" x="390" y="42" width="218" height="90" rx="4"></rect>
        <text class="viz-svg__text" x="499" y="74" text-anchor="middle">['h', 'e', 'l', 'l', 'o']</text>
        <text class="viz-svg__sub" x="499" y="98" text-anchor="middle">${s.heapLabel}</text>
        <text class="viz-svg__sub" x="499" y="116" text-anchor="middle">len: 5 · cap: 5</text>
        <path class="rs-ptr ${s.leftCls}" d="M198 56 C275 56, 305 76, 386 76"></path>
        <path class="rs-ptr ${s.rightCls}" d="M198 118 C275 118, 305 98, 386 98"></path>
        ${s.bolt ? '<text class="viz-svg__text" x="305" y="93" text-anchor="middle" fill="#dc2626">✖ E0502</text>' : ''}
      `;
    };

    const render = (key) => {
      const s = scenarios[key];
      for (const b of btns) {
        const active = b.dataset.rsCase === key;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      }
      drawSvg(s);
      slotsEl.innerHTML = s.cards
        .map((c) => `<div class="rs-slot ${c.cls}"><b>${c.title}</b><span>${c.text}</span></div>`)
        .join('');
      verdictEl.textContent = s.ok ? '✓ Compile OK' : '✗ E0502 Error';
      verdictEl.className = `viz-badge ${s.ok ? 'viz-status--good' : 'viz-status--bad'}`;
      noteEl.className = `viz-log ${s.ok ? 'is-good' : 'is-bad'}`;
      noteEl.textContent = s.note;
    };

    const stopAuto = () => {
      clearInterval(timer);
      timer = null;
      autoBtn.classList.remove('is-playing');
      autoBtn.setAttribute('aria-pressed', 'false');
      autoLabel.textContent = isEn ? 'Auto-cycle' : 'สลับอัตโนมัติ';
    };

    const startAuto = () => {
      if (timer) return;
      autoBtn.classList.add('is-playing');
      autoBtn.setAttribute('aria-pressed', 'true');
      autoLabel.textContent = isEn ? 'Auto-cycling' : 'สลับสด';
      timer = setInterval(() => {
        idx = (idx + 1) % order.length;
        render(order[idx]);
      }, 2400);
    };

    for (const b of btns) {
      b.addEventListener('click', () => {
        stopAuto();
        render(b.dataset.rsCase);
      });
    }
    autoBtn.addEventListener('click', () => (timer ? stopAuto() : startAuto()));
    render('move');
    if (!reduceMotion) startAuto();
    else stopAuto();
  }

  const tsBox = root.querySelector('[data-rs-ts]');
  if (tsBox) {
    const nodes = [...tsBox.querySelectorAll('[data-ts-node]')];
    const typeEl = tsBox.querySelector('[data-ts-type]');
    const logEl = tsBox.querySelector('[data-ts-log]');
    const names = { draft: 'Order<Draft>', validated: 'Order<Validated>', paid: 'Order<Paid>', shipped: 'Order<Shipped>' };
    let state = 'draft';

    const update = (msg, kind = '') => {
      for (const n of nodes) n.classList.toggle('is-current', n.dataset.tsNode === state);
      typeEl.textContent = names[state];
      logEl.textContent = msg;
      logEl.className = `viz-log${kind ? ` is-${kind}` : ''}`;
    };

    for (const b of tsBox.querySelectorAll('[data-ts-act]')) {
      b.addEventListener('click', () => {
        const act = b.dataset.tsAct;
        if (act === 'reset') {
          state = 'draft';
          update(isEn ? 'Reset to Order<Draft>.' : 'รีเซ็ตกลับเป็น Order<Draft>');
        } else if (act === 'validate') {
          if (state === 'draft') {
            state = 'validated';
            update(isEn ? '✓ validate(self): Draft → Validated' : '✓ validate(self): Draft → Validated', 'good');
          } else {
            update(isEn ? `✗ error[E0599]: no method validate() on ${names[state]}` : `✗ error[E0599]: ไม่มี validate() บน ${names[state]}`, 'bad');
          }
        } else if (act === 'pay') {
          if (state === 'validated') {
            state = 'paid';
            update(isEn ? '✓ pay(self): Validated → Paid' : '✓ pay(self): Validated → Paid', 'good');
          } else {
            update(isEn ? `✗ error[E0599]: call validate() before pay() (currently ${names[state]})` : `✗ error[E0599]: ต้อง validate() ก่อน pay() (ตอนนี้อยู่ ${names[state]})`, 'bad');
          }
        } else if (act === 'ship') {
          if (state === 'paid') {
            state = 'shipped';
            update(isEn ? '✓ ship(self): Paid → Shipped!' : '✓ ship(self): Paid → Shipped สำเร็จ!', 'good');
          } else {
            update(isEn ? `✗ error[E0599]: cannot ship ${names[state]} — payment required!` : `✗ error[E0599]: ส่ง ${names[state]} ไม่ได้ — ต้องจ่ายเงินก่อน!`, 'bad');
          }
        }
      });
    }
  }
}
