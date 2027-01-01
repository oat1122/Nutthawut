const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const lab = root.querySelector('[data-wal-lab]');
  if (lab) {
    const modeBtns = [...lab.querySelectorAll('[data-wal-mode]')];
    const autoBtn = lab.querySelector('[data-wal-auto]');
    const autoLabel = lab.querySelector('[data-wal-auto-label]');
    const actorsEl = lab.querySelector('[data-wal-actors]');
    const noteEl = lab.querySelector('[data-wal-note]');
    let mode = 'wal';
    let w1 = true;
    let readers = true;
    let w2 = false;
    let timer = null;

    const render = () => {
      for (const b of modeBtns) {
        const active = b.dataset.walMode === mode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      }
      const rCls = !readers ? '' : mode === 'rollback' && w1 ? 'is-busy' : 'is-ok';
      const rTxt = !readers ? (isEn ? 'Idle' : 'ว่าง') : mode === 'rollback' && w1 ? 'SQLITE_BUSY!' : isEn ? '✓ Reading snapshot' : '✓ อ่านพร้อมกันได้';
      const w2Cls = !w2 ? '' : w1 ? 'is-busy' : 'is-active';
      const w2Txt = !w2 ? (isEn ? 'Idle' : 'ว่าง') : w1 ? 'SQLITE_BUSY (1W)' : isEn ? 'Writing...' : 'กำลังเขียน...';

      actorsEl.innerHTML = [
        `<div class="wal-actor ${w1 ? 'is-active' : ''}"><b>Writer #1</b><span>${w1 ? (mode === 'wal' ? 'Append .db-wal' : 'Exclusive Lock') : isEn ? 'Idle' : 'ว่าง'}</span></div>`,
        `<div class="wal-actor ${rCls}"><b>Readers (×4)</b><span>${rTxt}</span></div>`,
        `<div class="wal-actor ${w2Cls}"><b>Writer #2</b><span>${w2Txt}</span></div>`,
      ].join('');

      noteEl.className = `viz-log ${mode === 'rollback' && w1 && readers ? 'is-bad' : 'is-good'}`;
      noteEl.textContent =
        mode === 'rollback' && w1 && readers
          ? isEn ? '✗ Rollback mode locked the database — Readers are blocked!' : '✗ Rollback mode ล็อกทั้งไฟล์ — Readers โดนบล็อก!'
          : isEn ? '✓ WAL Mode: Writer #1 appends to -wal while all 4 Readers read snapshots!' : '✓ WAL Mode: Writer #1 เขียนต่อท้ายใน -wal ขณะที่ Readers ทั้ง 4 อ่าน snapshot ได้พร้อมกัน!';
    };

    const stop = () => {
      clearInterval(timer);
      timer = null;
      autoBtn.classList.remove('is-playing');
      autoBtn.setAttribute('aria-pressed', 'false');
      autoLabel.textContent = isEn ? 'Auto-cycle' : 'สลับอัตโนมัติ';
    };
    const start = () => {
      if (timer) return;
      autoBtn.classList.add('is-playing');
      autoBtn.setAttribute('aria-pressed', 'true');
      autoLabel.textContent = isEn ? 'Auto-cycling' : 'สลับสด';
      timer = setInterval(() => {
        mode = mode === 'wal' ? 'rollback' : 'wal';
        render();
      }, 2400);
    };

    for (const b of modeBtns) {
      b.addEventListener('click', () => {
        stop();
        mode = b.dataset.walMode;
        render();
      });
    }
    for (const b of lab.querySelectorAll('[data-wal-act]')) {
      b.addEventListener('click', () => {
        stop();
        const act = b.dataset.walAct;
        if (act === 'w1') w1 = !w1;
        if (act === 'r') readers = !readers;
        if (act === 'w2') w2 = !w2;
        render();
      });
    }
    autoBtn.addEventListener('click', () => (timer ? stop() : start()));
    render();
    if (!reduceMotion) start();
    else stop();
  }

  const ckBox = root.querySelector('[data-wal-ckpt]');
  if (ckBox) {
    const framesEl = ckBox.querySelector('[data-ck-frames]');
    const statEl = ckBox.querySelector('[data-ck-stat]');
    const noteEl = ckBox.querySelector('[data-ck-note]');
    const pinBtn = ckBox.querySelector('[data-ck-pin]');
    const initial = () => [1, 2, 3, 4].map((id) => ({ id, flushed: false }));
    let frames = initial();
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
        if (act === 'reset') {
          frames = initial();
          pinned = false;
          noteEl.className = 'viz-log';
          noteEl.textContent = isEn ? 'Reset to 4 pending WAL frames.' : 'รีเซ็ตกลับเป็น 4 เฟรมค้างใน -wal';
        } else if (act === 'append') {
          if (frames.length < 8) frames.push({ id: frames.length + 1, flushed: false });
        } else if (act === 'pin') {
          pinned = !pinned;
          noteEl.className = pinned ? 'viz-log is-bad' : 'viz-log';
          noteEl.textContent = pinned
            ? isEn ? 'Reader pinned at F#2 — newer frames cannot checkpoint.' : 'Reader ปักหมุดอยู่ที่ F#2 — Checkpoint ล้างเฟรมหลัง F#2 ไม่ได้'
            : isEn ? 'Reader released — full checkpoint possible.' : 'ปลดหมุด Reader แล้ว — ล้างได้ทุกเฟรม';
        } else if (act === 'ckpt') {
          for (const f of frames) {
            if (!pinned || f.id <= 2) f.flushed = true;
          }
          noteEl.className = pinned ? 'viz-log is-bad' : 'viz-log is-good';
          noteEl.textContent = pinned
            ? isEn ? 'Partial checkpoint! Frames after F#2 remain pinned in .db-wal.' : 'Checkpoint ได้แค่บางส่วน! เฟรมหลัง F#2 ยังค้างใน .db-wal'
            : isEn ? '✓ Full checkpoint complete — every frame flushed into .db!' : '✓ Checkpoint เต็มรูปแบบสำเร็จ — ย้ายทุกเฟรมกลับเข้า .db แล้ว!';
        }
        renderCk();
      });
    }
    renderCk();
  }
}
