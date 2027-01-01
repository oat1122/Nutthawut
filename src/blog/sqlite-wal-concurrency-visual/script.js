const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';

  const lab = root.querySelector('[data-wal-lab]');
  if (lab) {
    const modeBtns = [...lab.querySelectorAll('[data-wal-mode]')];
    const actorsEl = lab.querySelector('[data-wal-actors]');
    let mode = 'wal';
    let w1 = true;
    let readers = true;
    let w2 = false;

    const render = () => {
      for (const b of modeBtns) {
        const active = b.dataset.walMode === mode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      }
      const rCls = !readers ? '' : mode === 'rollback' && w1 ? 'is-busy' : 'is-ok';
      const rTxt = !readers
        ? isEn
          ? 'Idle'
          : 'ว่าง'
        : mode === 'rollback' && w1
          ? 'SQLITE_BUSY!'
          : isEn
            ? '✓ Reading snapshot'
            : '✓ อ่านพร้อมกันได้';
      const w2Cls = !w2 ? '' : w1 ? 'is-busy' : 'is-active';
      const w2Txt = !w2
        ? isEn
          ? 'Idle'
          : 'ว่าง'
        : w1
          ? 'SQLITE_BUSY (1 writer)'
          : isEn
            ? 'Writing...'
            : 'กำลังเขียน...';

      actorsEl.innerHTML = [
        `<div class="wal-actor ${w1 ? 'is-active' : ''}"><b>Writer #1</b><span>${w1 ? (mode === 'wal' ? 'Append .db-wal' : 'Exclusive Lock') : isEn ? 'Idle' : 'ว่าง'}</span></div>`,
        `<div class="wal-actor ${rCls}"><b>Readers (×4)</b><span>${rTxt}</span></div>`,
        `<div class="wal-actor ${w2Cls}"><b>Writer #2</b><span>${w2Txt}</span></div>`,
      ].join('');
    };

    for (const b of modeBtns) {
      b.addEventListener('click', () => {
        mode = b.dataset.walMode;
        render();
      });
    }
    for (const b of lab.querySelectorAll('[data-wal-act]')) {
      b.addEventListener('click', () => {
        const act = b.dataset.walAct;
        if (act === 'w1') w1 = !w1;
        if (act === 'r') readers = !readers;
        if (act === 'w2') w2 = !w2;
        render();
      });
    }
    render();
  }

  const ckBox = root.querySelector('[data-wal-ckpt]');
  if (ckBox) {
    const framesEl = ckBox.querySelector('[data-ck-frames]');
    const statEl = ckBox.querySelector('[data-ck-stat]');
    const noteEl = ckBox.querySelector('[data-ck-note]');
    const pinBtn = ckBox.querySelector('[data-ck-pin]');
    let frames = [
      { id: 1, flushed: false },
      { id: 2, flushed: false },
      { id: 3, flushed: false },
      { id: 4, flushed: false },
    ];
    let pinned = false;

    const renderCk = () => {
      pinBtn.classList.toggle('is-active', pinned);
      const pending = frames.filter((f) => !f.flushed).length;
      statEl.textContent = `WAL: ${pending} pending`;
      framesEl.innerHTML = frames
        .map((f) => {
          const cls = f.flushed ? 'is-flushed' : pinned && f.id === 2 ? 'is-pinned' : '';
          const sub = f.flushed ? '→ .db' : pinned && f.id === 2 ? 'PINNED' : 'in -wal';
          return `<div class="wal-frame ${cls}">F#${f.id}<br>${sub}</div>`;
        })
        .join('');
    };

    for (const b of ckBox.querySelectorAll('[data-ck-act]')) {
      b.addEventListener('click', () => {
        const act = b.dataset.ckAct;
        if (act === 'append') {
          if (frames.length < 8) frames.push({ id: frames.length + 1, flushed: false });
        } else if (act === 'pin') {
          pinned = !pinned;
          noteEl.textContent = pinned
            ? isEn
              ? 'Reader pinned at F#2 — Checkpoint can only flush up to F#2.'
              : 'Reader ปักหมุดอยู่ที่ F#2 — Checkpoint จะล้างเฟรมที่ใหม่กว่าไม่ได้'
            : isEn
              ? 'Reader released — Checkpoint can flush all frames.'
              : 'ปลดหมุด Reader แล้ว — Checkpoint ล้างได้ทุกเฟรม';
        } else if (act === 'ckpt') {
          for (const f of frames) {
            if (!pinned || f.id <= 2) f.flushed = true;
          }
          noteEl.textContent = pinned
            ? isEn
              ? 'Partial checkpoint! Frames after F#2 remain pinned in .db-wal.'
              : 'Checkpoint ได้แค่บางส่วน! เฟรมหลัง F#2 ยังค้างอยู่ใน .db-wal เพราะ Reader เก่า'
            : isEn
              ? 'Full checkpoint complete — every frame flushed into .db.'
              : 'Checkpoint เต็มรูปแบบสำเร็จ — ย้ายทุกเฟรมกลับเข้า .db แล้ว';
        }
        renderCk();
      });
    }
    renderCk();
  }
}
