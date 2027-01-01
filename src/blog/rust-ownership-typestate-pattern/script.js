const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';

  // Demo 1: Borrow Checker
  const borrowBox = root.querySelector('[data-rs-borrow]');
  if (borrowBox) {
    const btns = [...borrowBox.querySelectorAll('[data-rs-case]')];
    const slotsEl = borrowBox.querySelector('[data-rs-slots]');
    const verdictEl = borrowBox.querySelector('[data-rs-verdict]');
    const noteEl = borrowBox.querySelector('[data-rs-note]');

    const scenarios = {
      move: {
        ok: true,
        cards: [
          { cls: 'is-dead', title: 'let a', text: isEn ? 'Moved (invalid)' : 'ถูกย้ายแล้ว (ใช้ต่อไม่ได้)' },
          { cls: 'is-owner', title: 'let b = a', text: isEn ? 'New Owner' : 'เจ้าของใหม่' },
          { cls: 'is-ok', title: 'Drop', text: isEn ? 'Freed once by b' : 'คืนแรมครั้งเดียวที่ b' },
        ],
        note: isEn
          ? 'After moving from a to b, binding a is invalidated to guarantee a single free.'
          : 'เมื่อย้ายค่าจาก a ไป b แล้ว ตัวแปร a จะถูกปิดใช้งานทันทีเพื่อป้องกัน double free',
      },
      shared: {
        ok: true,
        cards: [
          { cls: 'is-owner', title: 'owner: x', text: isEn ? 'Frozen (read-only)' : 'ห้ามแก้ไขชั่วคราว' },
          { cls: 'is-ok', title: 'r1: &x', text: isEn ? 'Shared reader #1' : 'ผู้อ่านคนที่ 1' },
          { cls: 'is-ok', title: 'r2: &x', text: isEn ? 'Shared reader #2' : 'ผู้อ่านคนที่ 2' },
        ],
        note: isEn
          ? 'Multiple immutable references (&T) are always safe because nobody can mutate the data.'
          : 'อ้างอิงอ่านอย่างเดียว (&T) พร้อมกันกี่ตัวก็ได้ เพราะไม่มีใครแก้ค่าได้',
      },
      mut: {
        ok: true,
        cards: [
          { cls: 'is-dead', title: 'owner: x', text: isEn ? 'Locked while borrowed' : 'ล็อกชั่วคราว' },
          { cls: 'is-ok', title: 'w: &mut x', text: isEn ? 'Exclusive writer' : 'ผู้เขียนคนเดียวเท่านั้น' },
          { cls: 'is-ok', title: 'Data race', text: isEn ? 'Impossible!' : 'เกิดขึ้นไม่ได้!' },
        ],
        note: isEn
          ? 'A single exclusive &mut T lets you mutate safely with zero data races.'
          : 'มี &mut T ได้แค่หนึ่งตัว จึงแก้ค่าได้อย่างปลอดภัยโดยไม่มี data race',
      },
      illegal: {
        ok: false,
        cards: [
          { cls: 'is-owner', title: 'owner: x', text: isEn ? 'Aliasing conflict' : 'ชนกัน!' },
          { cls: 'is-err', title: 'r: &x', text: isEn ? 'Immutable borrow' : 'กำลังยืมอ่าน' },
          { cls: 'is-err', title: 'w: &mut x', text: isEn ? 'E0502 BLOCKED!' : 'E0502 ถูกบล็อก!' },
        ],
        note: isEn
          ? 'Compile error E0502: cannot borrow x as mutable while an immutable borrow is still active.'
          : 'Compile error E0502: ห้ามยืม &mut x ขณะที่ยังมีการยืม &x ใช้งานอยู่',
      },
    };

    const render = (key) => {
      const s = scenarios[key];
      for (const b of btns) {
        const active = b.dataset.rsCase === key;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      }
      slotsEl.innerHTML = s.cards
        .map((c) => `<div class="rs-slot ${c.cls}"><b>${c.title}</b><span>${c.text}</span></div>`)
        .join('');
      verdictEl.textContent = s.ok ? '✓ Compile OK' : '✗ E0502 Error';
      verdictEl.className = `viz-badge ${s.ok ? 'viz-status--good' : 'viz-status--bad'}`;
      noteEl.textContent = s.note;
    };

    for (const b of btns) b.addEventListener('click', () => render(b.dataset.rsCase));
    render('move');
  }

  // Demo 2: Typestate
  const tsBox = root.querySelector('[data-rs-ts]');
  if (tsBox) {
    const nodes = [...tsBox.querySelectorAll('[data-ts-node]')];
    const typeEl = tsBox.querySelector('[data-ts-type]');
    const logEl = tsBox.querySelector('[data-ts-log]');
    const acts = [...tsBox.querySelectorAll('[data-ts-act]')];
    let state = 'draft';

    const updateUi = (msg, kind = '') => {
      for (const n of nodes) n.classList.toggle('is-current', n.dataset.tsNode === state);
      const label = state === 'draft' ? 'Order<Draft>' : state === 'paid' ? 'Order<Paid>' : 'Order<Shipped>';
      typeEl.textContent = label;
      logEl.textContent = msg;
      logEl.className = `rs-console${kind ? ` is-${kind}` : ''}`;
    };

    for (const b of acts) {
      b.addEventListener('click', () => {
        const act = b.dataset.tsAct;
        if (act === 'reset') {
          state = 'draft';
          updateUi(isEn ? 'Reset to Order<Draft>.' : 'รีเซ็ตกลับเป็น Order<Draft>');
        } else if (act === 'pay') {
          if (state === 'draft') {
            state = 'paid';
            updateUi(
              isEn
                ? '✓ pay(self) consumed Order<Draft> → returned Order<Paid>!'
                : '✓ pay(self) กิน Order<Draft> ทิ้ง → ได้ Order<Paid>!',
              'ok',
            );
          } else {
            updateUi(
              isEn
                ? '✗ error[E0599]: no method named `pay` found for current state.'
                : '✗ error[E0599]: สถานะนี้ไม่มีเมธอด pay() ให้เรียกซ้ำ!',
              'err',
            );
          }
        } else if (act === 'ship') {
          if (state === 'paid') {
            state = 'shipped';
            updateUi(
              isEn
                ? '✓ ship(self) consumed Order<Paid> → returned Order<Shipped>!'
                : '✓ ship(self) กิน Order<Paid> ทิ้ง → ได้ Order<Shipped>!',
              'ok',
            );
          } else if (state === 'draft') {
            updateUi(
              isEn
                ? '✗ error[E0599]: cannot call `ship()` on `Order<Draft>` — pay first!'
                : '✗ error[E0599]: เรียก ship() บน Order<Draft> ไม่ได้ — ต้อง pay() ก่อน!',
              'err',
            );
          } else {
            updateUi(
              isEn
                ? '✗ error[E0599]: already shipped (`Order<Shipped>`).'
                : '✗ error[E0599]: ส่งแล้ว เรียก ship() ซ้ำไม่ได้!',
              'err',
            );
          }
        }
      });
    }
  }
}
