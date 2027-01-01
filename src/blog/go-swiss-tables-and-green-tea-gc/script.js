const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';

  // Demo 1: Swiss Tables vs Legacy Bucket Map
  const mapBox = root.querySelector('[data-go-map]');
  if (mapBox) {
    const slots = [
      { key: 'api', h2: 'A3' },
      { key: 'erp', h2: '7F' },
      { key: 'crm', h2: '1C' },
      { key: 'bot', h2: '90' },
      { key: 'rag', h2: '5B' },
      { key: 'seo', h2: '2E' },
      { key: 'cli', h2: 'D1' },
      { key: 'vps', h2: '44' },
    ];
    const modeBtns = [...mapBox.querySelectorAll('[data-map-mode]')];
    const keyBtns = [...mapBox.querySelectorAll('[data-map-key]')];
    const ctrlEl = mapBox.querySelector('[data-map-ctrl]');
    const slotEl = mapBox.querySelector('[data-map-slots]');
    const slotLabel = mapBox.querySelector('[data-map-slot-label]');
    const hopsBadge = mapBox.querySelector('[data-map-hops]');
    const noteEl = mapBox.querySelector('[data-map-note]');

    let mode = 'swiss';
    let targetKey = 'erp';

    const renderMap = () => {
      const targetIndex = slots.findIndex((s) => s.key === targetKey);
      const probed = mode === 'legacy' ? slots.map((_, i) => i).filter((i) => i < targetIndex) : [];

      for (const b of modeBtns) {
        const active = b.dataset.mapMode === mode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      }
      for (const b of keyBtns) {
        const active = b.dataset.mapKey === targetKey;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      }

      ctrlEl.innerHTML = slots
        .map((s, i) => {
          const cls =
            mode === 'swiss'
              ? i === targetIndex
                ? 'go-cell is-hit'
                : 'go-cell'
              : probed.includes(i)
                ? 'go-cell is-probed'
                : i === targetIndex
                  ? 'go-cell is-hit'
                  : 'go-cell';
          return `<div class="${cls}">${mode === 'swiss' ? s.h2 : '--'}</div>`;
        })
        .join('');

      slotEl.innerHTML = slots
        .map((s, i) => {
          const cls =
            i === targetIndex
              ? 'go-cell is-hit'
              : probed.includes(i)
                ? 'go-cell is-probed'
                : 'go-cell';
          return `<div class="${cls}">${s.key}</div>`;
        })
        .join('');

      if (slotLabel) {
        slotLabel.textContent =
          mode === 'swiss' ? 'SLOTS (FLAT GROUP)' : 'BUCKETS (LINKED SCAN)';
      }

      const probes = mode === 'swiss' ? 1 : targetIndex + 1;
      hopsBadge.textContent = `${probes} cache probe${probes > 1 ? 's' : ''}`;
      hopsBadge.className = `viz-badge ${mode === 'swiss' ? 'viz-status--good' : 'viz-status--bad'}`;

      if (noteEl) {
        noteEl.textContent =
          mode === 'swiss'
            ? isEn
              ? `Swiss Tables matched tag "${slots[targetIndex].h2}" immediately in 1 metadata group check.`
              : `Swiss Tables เจอ tag "${slots[targetIndex].h2}" ทันทีใน 1 รอบโดยไม่ต้องไล่เปิดทุกช่อง`
            : isEn
              ? `Legacy bucket scan had to check ${probes} slot${probes > 1 ? 's' : ''} linearly across pointer hops.`
              : `Bucket แบบเดิมต้องไล่เปิดดูถึง ${probes} ช่องกว่าจะเจอคีย์ "${targetKey}"`;
      }
    };

    for (const b of modeBtns) {
      b.addEventListener('click', () => {
        mode = b.dataset.mapMode;
        renderMap();
      });
    }
    for (const b of keyBtns) {
      b.addEventListener('click', () => {
        targetKey = b.dataset.mapKey;
        renderMap();
      });
    }
    renderMap();
  }

  // Demo 2: Classic GC vs Green Tea GC
  const gcBox = root.querySelector('[data-go-gc]');
  if (gcBox) {
    const grid = gcBox.querySelector('[data-gc-grid]');
    const runBtn = gcBox.querySelector('[data-gc-run]');
    const modeBtns = [...gcBox.querySelectorAll('[data-gc-btn]')];
    const missesEl = gcBox.querySelector('[data-gc-misses]');
    const locEl = gcBox.querySelector('[data-gc-locality]');
    const liveMask = [
      1, 1, 0, 1, 1, 0, 1, 1,
      1, 0, 1, 1, 0, 1, 1, 0,
      0, 1, 1, 1, 1, 0, 1, 1,
    ];
    let gcMode = 'green';
    let scanTimer = null;

    const buildGrid = () => {
      grid.innerHTML = liveMask
        .map((live, i) => `<div class="go-heap-cell${live ? ' is-live' : ''}" data-idx="${i}">${live ? `OBJ${i}` : '·'}</div>`)
        .join('');
    };

    const runScan = () => {
      clearInterval(scanTimer);
      buildGrid();
      const cells = [...grid.querySelectorAll('.go-heap-cell')];
      const liveIndices = liveMask.map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
      const order =
        gcMode === 'green'
          ? liveIndices
          : liveIndices.slice().sort((a, b) => ((a * 7) % 19) - ((b * 7) % 19));

      let step = 0;
      const misses = gcMode === 'green' ? 2 : 11;
      missesEl.textContent = String(misses);
      locEl.textContent =
        gcMode === 'green'
          ? isEn
            ? 'High (contiguous)'
            : 'สูง (contiguous)'
          : isEn
            ? 'Low (scattered)'
            : 'ต่ำ (กระโดดข้าม)';

      scanTimer = setInterval(() => {
        if (step > 0) {
          const prev = cells[order[step - 1]];
          prev.classList.remove('is-scanning');
          prev.classList.add(gcMode === 'green' ? 'is-done' : 'is-miss');
        }
        if (step >= order.length) {
          clearInterval(scanTimer);
          return;
        }
        cells[order[step]].classList.add('is-scanning');
        step += 1;
      }, 95);
    };

    for (const b of modeBtns) {
      b.addEventListener('click', () => {
        gcMode = b.dataset.gcBtn;
        for (const x of modeBtns) {
          const active = x.dataset.gcBtn === gcMode;
          x.classList.toggle('is-active', active);
          x.setAttribute('aria-pressed', String(active));
        }
        runScan();
      });
    }
    runBtn.addEventListener('click', runScan);
    buildGrid();
  }
}
