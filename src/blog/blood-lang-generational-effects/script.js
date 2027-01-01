const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';

  const genBox = root.querySelector('[data-bl-gen]');
  if (genBox) {
    const ptrEl = genBox.querySelector('[data-gen-ptr]');
    const slotEl = genBox.querySelector('[data-gen-slot]');
    const ptrBox = genBox.querySelector('[data-gen-ptr-box]');
    const slotBox = genBox.querySelector('[data-gen-slot-box]');
    const verdict = genBox.querySelector('[data-gen-verdict]');
    const note = genBox.querySelector('[data-gen-note]');
    let slotGen = 1;
    let ptrGen = 1;
    let alive = true;

    const resetCls = () => {
      ptrBox.classList.remove('is-ok', 'is-bad');
      slotBox.classList.remove('is-ok', 'is-bad');
    };
    const sync = () => {
      ptrEl.textContent = `gen: ${ptrGen}`;
      slotEl.textContent = `gen: ${slotGen}${alive ? ' (LIVE)' : ' (FREED)'}`;
    };

    for (const btn of genBox.querySelectorAll('[data-gen-act]')) {
      btn.addEventListener('click', () => {
        const act = btn.dataset.genAct;
        resetCls();
        if (act === 'alloc') {
          slotGen += 1;
          ptrGen = slotGen;
          alive = true;
          ptrBox.classList.add('is-ok');
          slotBox.classList.add('is-ok');
          verdict.textContent = `✓ Match (${ptrGen} == ${slotGen})`;
          verdict.className = 'viz-badge viz-status--good';
          note.className = 'viz-log is-good';
          note.textContent = isEn ? `Allocated new slot at gen ${slotGen}.` : `จองแรมใหม่ที่เลขรุ่น gen ${slotGen} สำเร็จ`;
        } else if (act === 'read') {
          if (alive && ptrGen === slotGen) {
            ptrBox.classList.add('is-ok');
            slotBox.classList.add('is-ok');
            verdict.textContent = `✓ Read OK (${ptrGen} == ${slotGen})`;
            verdict.className = 'viz-badge viz-status--good';
            note.className = 'viz-log is-good';
            note.textContent = isEn ? 'Generation matches — safe memory read!' : 'เลขรุ่นตรงกัน — อ่านข้อมูลได้ปลอดภัย!';
          } else {
            ptrBox.classList.add('is-bad');
            slotBox.classList.add('is-bad');
            verdict.textContent = `✗ TRAP (${ptrGen} != ${slotGen})`;
            verdict.className = 'viz-badge viz-status--bad';
            note.className = 'viz-log is-bad';
            note.textContent = isEn ? 'Use-after-free trapped immediately!' : 'ดักจับ Use-After-Free ได้ทันที!';
          }
        } else if (act === 'free') {
          if (alive) {
            alive = false;
            slotGen += 1;
          }
          slotBox.classList.add('is-bad');
          verdict.textContent = `Slot → gen ${slotGen}`;
          verdict.className = 'viz-badge';
          note.className = 'viz-log';
          note.textContent = isEn ? `Freed! Slot bumped to gen ${slotGen}, pointer still holds gen ${ptrGen}.` : `คืนแรมแล้ว! ช่องขยับเป็น gen ${slotGen} แต่ตัวชี้เก่ายังถือ gen ${ptrGen}`;
        } else if (act === 'dangling') {
          if (alive && ptrGen === slotGen) {
            alive = false;
            slotGen += 1;
          }
          ptrBox.classList.add('is-bad');
          slotBox.classList.add('is-bad');
          verdict.textContent = `✗ TRAP (${ptrGen} != ${slotGen})`;
          verdict.className = 'viz-badge viz-status--bad';
          note.className = 'viz-log is-bad';
          note.textContent = isEn ? `TRAP: stale pointer (${ptrGen} != ${slotGen}) blocked before corruption!` : `TRAP: ดักตัวชี้เก่า (${ptrGen} != ${slotGen}) ก่อนหน่วยความจำพัง!`;
        }
        sync();
      });
    }
    sync();
  }

  const fxBox = root.querySelector('[data-bl-fx]');
  if (fxBox) {
    const btns = [...fxBox.querySelectorAll('[data-fx-mode]')];
    const target = fxBox.querySelector('[data-fx-target]');
    const title = fxBox.querySelector('[data-fx-title]');
    const desc = fxBox.querySelector('[data-fx-desc]');
    const badge = fxBox.querySelector('[data-fx-badge]');
    const log = fxBox.querySelector('[data-fx-log]');
    const map = {
      prod: {
        isTest: false,
        title: 'Real SQLite + OS Clock',
        desc: isEn ? 'Persists to bookmarks.db and reads real OS timestamps.' : 'บันทึกลง bookmarks.db จริงและอ่านเวลาจากเครื่อง',
        badge: 'SQLite + Real Clock',
        cls: 'viz-status--good',
        log: 'perform Clock.now() → 2027-01-01T21:40Z | perform Store.put(url) → COMMIT',
      },
      test: {
        isTest: true,
        title: isEn ? 'In-Memory Mock + Fixed Clock' : 'Memory Mock + เวลาคงที่',
        desc: isEn ? 'Deterministic unit test with zero disk I/O.' : 'เทสต์แม่นยำ 100% ไม่แตะไฟล์จริง',
        badge: 'Deterministic Mock',
        cls: '',
        log: 'perform Clock.now() → 2027-01-01T00:00Z | perform Store.put(url) → MEM_MAP[1]',
      },
      dry: {
        isTest: true,
        title: isEn ? 'Dry-Run Audit Logger' : 'Dry-Run Audit (ไม่เขียนจริง)',
        desc: isEn ? 'Logs intended writes for safe previewing.' : 'บันทึกเฉพาะ log ว่าจะทำอะไรโดยไม่แก้ฐานข้อมูล',
        badge: 'Read-Only Dry Run',
        cls: '',
        log: '[DRY-RUN] would write url at 2027-01-01T21:40Z (0 bytes written)',
      },
    };

    for (const b of btns) {
      b.addEventListener('click', () => {
        const mode = b.dataset.fxMode;
        const m = map[mode];
        for (const x of btns) {
          const active = x.dataset.fxMode === mode;
          x.classList.toggle('is-active', active);
          x.setAttribute('aria-pressed', String(active));
        }
        target.classList.toggle('is-test', m.isTest);
        title.textContent = m.title;
        desc.textContent = m.desc;
        badge.textContent = m.badge;
        badge.className = `viz-badge ${m.cls}`.trim();
        log.textContent = m.log;
      });
    }
  }
}
