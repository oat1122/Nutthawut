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
    let slotGen = 0;
    let ptrGen = 0;
    let alive = false;

    const resetCls = () => {
      ptrBox.classList.remove('is-ok', 'is-bad');
      slotBox.classList.remove('is-ok', 'is-bad');
    };

    const sync = () => {
      ptrEl.textContent = ptrGen ? `gen: ${ptrGen}` : 'gen: -';
      slotEl.textContent = slotGen ? `gen: ${slotGen}${alive ? ' (LIVE)' : ' (FREED)'}` : 'gen: -';
    };

    for (const btn of genBox.querySelectorAll('[data-gen-act]')) {
      btn.addEventListener('click', () => {
        const act = btn.dataset.genAct;
        resetCls();
        if (act === 'alloc') {
          slotGen = slotGen ? slotGen + 1 : 1;
          ptrGen = slotGen;
          alive = true;
          ptrBox.classList.add('is-ok');
          slotBox.classList.add('is-ok');
          verdict.textContent = `✓ Match (${ptrGen} == ${slotGen})`;
          verdict.className = 'viz-badge viz-status--good';
          note.textContent = isEn
            ? 'Allocated a new value. Both pointer and slot share generation ' + slotGen + '.'
            : 'จองแรมใหม่แล้ว ทั้งตัวชี้และช่องหน่วยความจำมีเลขรุ่น ' + slotGen + ' ตรงกัน';
        } else if (act === 'read') {
          if (!ptrGen) return;
          if (alive && ptrGen === slotGen) {
            ptrBox.classList.add('is-ok');
            slotBox.classList.add('is-ok');
            verdict.textContent = `✓ Read OK (${ptrGen} == ${slotGen})`;
            verdict.className = 'viz-badge viz-status--good';
            note.textContent = isEn ? 'Generation matches — safe memory read!' : 'เลขรุ่นตรงกัน — อ่านข้อมูลได้อย่างปลอดภัย!';
          } else {
            ptrBox.classList.add('is-bad');
            slotBox.classList.add('is-bad');
            verdict.textContent = `✗ TRAP (${ptrGen} != ${slotGen})`;
            verdict.className = 'viz-badge viz-status--bad';
            note.textContent = isEn ? 'Use-after-free caught immediately!' : 'ดักจับ Use-After-Free ได้ทันที!';
          }
        } else if (act === 'free') {
          if (!alive) return;
          alive = false;
          slotGen += 1;
          slotBox.classList.add('is-bad');
          verdict.textContent = `Slot bumped → gen ${slotGen}`;
          verdict.className = 'viz-badge';
          note.textContent = isEn
            ? 'Memory freed! Slot bumped to gen ' + slotGen + ', while the old pointer still holds gen ' + ptrGen + '.'
            : 'คืนแรมแล้ว! ช่องขยับเป็นรุ่น ' + slotGen + ' แต่ตัวชี้เก่ายังถือรุ่น ' + ptrGen;
        } else if (act === 'dangling') {
          if (!ptrGen) {
            slotGen = 2;
            ptrGen = 1;
            alive = false;
          }
          ptrBox.classList.add('is-bad');
          slotBox.classList.add('is-bad');
          verdict.textContent = `✗ TRAP (${ptrGen} != ${slotGen})`;
          verdict.className = 'viz-badge viz-status--bad';
          note.textContent = isEn
            ? 'Runtime caught stale reference (' + ptrGen + ' != ' + slotGen + ') — no silent corruption!'
            : 'ดักตัวชี้เก่าได้ทันที (' + ptrGen + ' != ' + slotGen + ') ไม่ปล่อยให้หน่วยความจำพังเงียบๆ!';
        }
        sync();
      });
    }
  }

  const fxBox = root.querySelector('[data-bl-fx]');
  if (fxBox) {
    const btns = [...fxBox.querySelectorAll('[data-fx-mode]')];
    const target = fxBox.querySelector('[data-fx-target]');
    const title = fxBox.querySelector('[data-fx-title]');
    const desc = fxBox.querySelector('[data-fx-desc]');
    const badge = fxBox.querySelector('[data-fx-badge]');

    for (const b of btns) {
      b.addEventListener('click', () => {
        const mode = b.dataset.fxMode;
        for (const x of btns) {
          const active = x.dataset.fxMode === mode;
          x.classList.toggle('is-active', active);
          x.setAttribute('aria-pressed', String(active));
        }
        const isTest = mode === 'test';
        target.classList.toggle('is-test', isTest);
        title.textContent = isTest
          ? isEn
            ? 'In-Memory Mock + Fixed Clock'
            : 'Memory Mock + เวลาคงที่'
          : isEn
            ? 'Real SQLite + OS Clock'
            : 'Real SQLite + OS Clock';
        desc.textContent = isTest
          ? isEn
            ? 'Deterministic unit test with zero disk I/O and no touching production files.'
            : 'เทสต์แม่นยำ 100% ไม่แตะไฟล์จริง ไม่ขึ้นกับเวลาของเครื่อง'
          : isEn
            ? 'Persists to bookmarks.db and reads real system timestamps.'
            : 'บันทึกลงไฟล์ bookmarks.db จริงและดึงเวลาจากระบบปฏิบัติการ';
        badge.textContent = isTest ? 'Deterministic Mock' : 'SQLite + Real Clock';
        badge.className = `viz-badge ${isTest ? '' : 'viz-status--good'}`;
      });
    }
  }
}
