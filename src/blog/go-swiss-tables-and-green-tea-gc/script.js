const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Demo 1: Auto-cycling Swiss Tables vs Legacy Buckets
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
    const keys = ['erp', 'rag', 'vps'];
    const modeBtns = [...mapBox.querySelectorAll('[data-map-mode]')];
    const keyBtns = [...mapBox.querySelectorAll('[data-map-key]')];
    const autoBtn = mapBox.querySelector('[data-map-auto]');
    const autoLabel = mapBox.querySelector('[data-map-auto-label]');
    const ctrlEl = mapBox.querySelector('[data-map-ctrl]');
    const slotEl = mapBox.querySelector('[data-map-slots]');
    const slotLabel = mapBox.querySelector('[data-map-slot-label]');
    const hopsBadge = mapBox.querySelector('[data-map-hops]');
    const noteEl = mapBox.querySelector('[data-map-note]');

    let mode = 'swiss';
    let targetKey = 'erp';
    let autoTimer = null;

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
          const cls = i === targetIndex ? 'go-cell is-hit' : probed.includes(i) ? 'go-cell is-probed' : 'go-cell';
          return `<div class="${cls}">${mode === 'swiss' ? s.h2 : '--'}</div>`;
        })
        .join('');
      slotEl.innerHTML = slots
        .map((s, i) => {
          const cls = i === targetIndex ? 'go-cell is-hit' : probed.includes(i) ? 'go-cell is-probed' : 'go-cell';
          return `<div class="${cls}">${s.key}</div>`;
        })
        .join('');

      slotLabel.textContent = mode === 'swiss' ? 'SLOTS (FLAT GROUP)' : 'BUCKETS (LINKED SCAN)';
      const probes = mode === 'swiss' ? 1 : targetIndex + 1;
      hopsBadge.textContent = `${probes} cache probe${probes > 1 ? 's' : ''}`;
      hopsBadge.className = `viz-badge ${mode === 'swiss' ? 'viz-status--good' : 'viz-status--bad'}`;
      noteEl.className = `viz-log ${mode === 'swiss' ? 'is-good' : 'is-bad'}`;
      noteEl.textContent =
        mode === 'swiss'
          ? isEn
            ? `Swiss Tables matched h2="${slots[targetIndex].h2}" for "${targetKey}" in 1 group probe.`
            : `Swiss Tables เจอ h2="${slots[targetIndex].h2}" ของคีย์ "${targetKey}" ใน 1 รอบทันที`
          : isEn
            ? `Legacy bucket chain walked ${probes} slot${probes > 1 ? 's' : ''} before finding "${targetKey}".`
            : `Bucket แบบเดิมต้องไล่เปิด ${probes} ช่องกว่าจะเจอคีย์ "${targetKey}"`;
    };

    const stopAuto = () => {
      clearInterval(autoTimer);
      autoTimer = null;
      autoBtn.classList.remove('is-playing');
      autoBtn.setAttribute('aria-pressed', 'false');
      autoLabel.textContent = isEn ? 'Auto-cycle' : 'สลับอัตโนมัติ';
    };

    const startAuto = () => {
      if (autoTimer) return;
      autoBtn.classList.add('is-playing');
      autoBtn.setAttribute('aria-pressed', 'true');
      autoLabel.textContent = isEn ? 'Auto-cycling' : 'สลับสด';
      let kIdx = keys.indexOf(targetKey);
      autoTimer = setInterval(() => {
        kIdx = (kIdx + 1) % keys.length;
        targetKey = keys[kIdx];
        if (kIdx === 0) mode = mode === 'swiss' ? 'legacy' : 'swiss';
        renderMap();
      }, 1700);
    };

    for (const b of modeBtns) {
      b.addEventListener('click', () => {
        stopAuto();
        mode = b.dataset.mapMode;
        renderMap();
      });
    }
    for (const b of keyBtns) {
      b.addEventListener('click', () => {
        stopAuto();
        targetKey = b.dataset.mapKey;
        renderMap();
      });
    }
    autoBtn.addEventListener('click', () => (autoTimer ? stopAuto() : startAuto()));

    renderMap();
    if (!reduceMotion) startAuto();
    else stopAuto();
  }

  // Demo 2: Auto-running Green Tea GC vs Classic GC
  const gcBox = root.querySelector('[data-go-gc]');
  if (gcBox) {
    const grid = gcBox.querySelector('[data-gc-grid]');
    const runBtn = gcBox.querySelector('[data-gc-run]');
    const modeBtns = [...gcBox.querySelectorAll('[data-gc-btn]')];
    const missesEl = gcBox.querySelector('[data-gc-misses]');
    const locEl = gcBox.querySelector('[data-gc-locality]');
    const pctEl = gcBox.querySelector('[data-gc-pct]');
    const liveMask = [1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 1, 1, 1, 0, 1, 1];
    let gcMode = 'green';
    let scanTimer = null;

    const buildGrid = () => {
      grid.innerHTML = liveMask
        .map((live, i) => `<div class="go-heap-cell${live ? ' is-live' : ''}">${live ? `OBJ${i}` : '·'}</div>`)
        .join('');
    };

    const runScan = () => {
      clearInterval(scanTimer);
      buildGrid();
      const cells = [...grid.querySelectorAll('.go-heap-cell')];
      const liveIndices = liveMask.map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
      const order = gcMode === 'green' ? liveIndices : liveIndices.slice().sort((a, b) => ((a * 7) % 19) - ((b * 7) % 19));

      missesEl.textContent = gcMode === 'green' ? '2' : '11';
      locEl.textContent = gcMode === 'green' ? (isEn ? 'High (contiguous)' : 'สูง (contiguous)') : isEn ? 'Low (scattered)' : 'ต่ำ (กระโดดข้าม)';

      if (reduceMotion) {
        for (const i of order) cells[i].classList.add(gcMode === 'green' ? 'is-done' : 'is-miss');
        pctEl.textContent = '100%';
        return;
      }

      let step = 0;
      scanTimer = setInterval(() => {
        if (step > 0) {
          const prev = cells[order[step - 1]];
          prev.classList.remove('is-scanning');
          prev.classList.add(gcMode === 'green' ? 'is-done' : 'is-miss');
        }
        if (step >= order.length) {
          clearInterval(scanTimer);
          pctEl.textContent = '100%';
          return;
        }
        cells[order[step]].classList.add('is-scanning');
        step += 1;
        pctEl.textContent = `${Math.round((step / order.length) * 100)}%`;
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
    runScan();
  }

  // Demo 3: K8s cgroup GOMAXPROCS slider
  const k8s = root.querySelector('[data-go-k8s]');
  if (k8s) {
    const range = k8s.querySelector('[data-cpu-range]');
    const valEl = k8s.querySelector('[data-cpu-val]');
    const newEl = k8s.querySelector('[data-k8s-new]');
    const sync = () => {
      const v = Number(range.value);
      valEl.textContent = `${v} vCPU`;
      newEl.textContent = `GOMAXPROCS = ${v}`;
    };
    range.addEventListener('input', sync);
    sync();
  }
}
