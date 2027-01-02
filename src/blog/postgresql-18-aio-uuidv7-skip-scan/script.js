const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Demo 1: Async I/O Queue Simulator */
  const aioBox = root.querySelector('[data-pg-aio]');
  if (aioBox) {
    const modeBtns = [...aioBox.querySelectorAll('[data-pg-io]')];
    const latInput = aioBox.querySelector('[data-pg-lat]');
    const latOut = aioBox.querySelector('[data-pg-lat-out]');
    const runBtn = aioBox.querySelector('[data-pg-run]');
    const pagesOut = aioBox.querySelector('[data-pg-pages]');
    const elapsedOut = aioBox.querySelector('[data-pg-elapsed]');
    const grid = aioBox.querySelector('[data-pg-grid]');
    const logEl = aioBox.querySelector('[data-pg-log]');

    const TOTAL = 16;
    grid.innerHTML = Array.from({ length: TOTAL }, (_, i) => `<div class="pg-page" data-pg-p="${i}">P${i + 1}</div>`).join('');
    const cells = [...grid.querySelectorAll('[data-pg-p]')];

    let method = 'io_uring';
    let timer = null;

    const labelLatency = (ms) => {
      if (ms <= 1) return isEn ? 'NVMe 1ms' : 'NVMe 1ms';
      if (ms <= 2) return isEn ? 'SSD 2ms' : 'SSD 2ms';
      return isEn ? `Cloud ${ms}ms` : `Cloud ${ms}ms`;
    };

    const runScan = () => {
      clearInterval(timer);
      const latMs = Number(latInput.value) || 3;
      const batch = method === 'io_uring' ? 4 : 1;
      latOut.textContent = labelLatency(latMs);

      for (const cell of cells) cell.className = 'pg-page';

      if (reduceMotion) {
        for (const cell of cells) cell.className = 'pg-page is-done';
        const totalMs = Math.ceil(TOTAL / batch) * latMs;
        pagesOut.textContent = `${TOTAL} / ${TOTAL}`;
        elapsedOut.textContent = `${totalMs} ms`;
        logEl.className = method === 'io_uring' ? 'viz-log is-good' : 'viz-log';
        logEl.textContent = isEn
          ? `${method}: read ${TOTAL} pages in ~${totalMs} ms (${batch} in flight).`
          : `${method}: อ่านครบ ${TOTAL} หน้าใน ~${totalMs} ms (พร้อมกัน ${batch} คำขอ)`;
        return;
      }

      let cursor = 0;
      let elapsed = 0;
      pagesOut.textContent = `0 / ${TOTAL}`;
      elapsedOut.textContent = '0 ms';
      logEl.className = 'viz-log';
      logEl.textContent = isEn
        ? `Scanning 16 pages with io_method = ${method} (queue depth ${batch})...`
        : `กำลังสแกน 16 pages ด้วย io_method = ${method} (คิวขนาน ${batch})...`;

      const step = () => {
        for (let i = Math.max(0, cursor - batch); i < Math.min(TOTAL, cursor); i += 1) {
          cells[i].className = 'pg-page is-done';
        }
        if (cursor >= TOTAL) {
          clearInterval(timer);
          pagesOut.textContent = `${TOTAL} / ${TOTAL}`;
          elapsedOut.textContent = `${elapsed} ms`;
          logEl.className = method === 'io_uring' ? 'viz-log is-good' : 'viz-log is-bad';
          logEl.textContent = isEn
            ? method === 'io_uring'
              ? `✓ io_uring finished 16 pages in ${elapsed} ms (~4× fewer wait rounds than sync).`
              : `sync finished 16 pages in ${elapsed} ms — blocked on every single disk read.`
            : method === 'io_uring'
              ? `✓ io_uring อ่านครบ 16 หน้าใน ${elapsed} ms (ลดรอบรอ I/O ลงราว 4× เทียบ sync)`
              : `sync อ่านครบ 16 หน้าใน ${elapsed} ms — ติดบล็อกรออ่านทีละหน้า`;
          return;
        }
        const end = Math.min(TOTAL, cursor + batch);
        for (let i = cursor; i < end; i += 1) cells[i].className = 'pg-page is-inflight';
        cursor = end;
        elapsed += latMs;
        pagesOut.textContent = `${cursor} / ${TOTAL}`;
        elapsedOut.textContent = `${elapsed} ms`;
      };

      step();
      timer = setInterval(step, 140 + latMs * 70);
    };

    for (const btn of modeBtns) {
      btn.addEventListener('click', () => {
        method = btn.dataset.pgIo;
        for (const other of modeBtns) {
          const active = other.dataset.pgIo === method;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', String(active));
        }
        runScan();
      });
    }

    latInput.addEventListener('input', () => {
      latOut.textContent = labelLatency(Number(latInput.value) || 3);
    });
    latInput.addEventListener('change', runScan);
    runBtn.addEventListener('click', runScan);

    runScan();
  }

  /* Demo 2: UUIDv4 vs UUIDv7 B-tree Leaf Scatter */
  const uuidBox = root.querySelector('[data-pg-uuid]');
  if (uuidBox) {
    const verBtns = [...uuidBox.querySelectorAll('[data-pg-ver]')];
    const insertBtn = uuidBox.querySelector('[data-pg-insert]');
    const resetBtn = uuidBox.querySelector('[data-pg-reset]');
    const leavesEl = uuidBox.querySelector('[data-pg-leaves]');
    const logEl = uuidBox.querySelector('[data-pg-uuid-log]');

    const LEAVES = 8;
    const CAP = 10;
    let ver = 'v7';
    let counts = Array(LEAVES).fill(0);
    let splits = 0;

    const renderLeaves = () => {
      leavesEl.innerHTML = counts
        .map((n, i) => {
          const pct = Math.min(100, (n / CAP) * 100);
          const isSplit = ver === 'v4' && n > CAP;
          const cls = isSplit ? 'pg-leaf is-split' : 'pg-leaf';
          return `<div class="${cls}"><div class="pg-leaf__bar" style="height:${pct}%"></div><div class="pg-leaf__meta"><span>L${i + 1}</span><span>${n}</span></div></div>`;
        })
        .join('');
    };

    const reset = () => {
      counts = Array(LEAVES).fill(0);
      splits = 0;
      renderLeaves();
      logEl.className = 'viz-log';
      logEl.textContent = isEn
        ? 'Click Insert to watch how writes hit B-tree leaf pages.'
        : 'กด Insert เพื่อดูว่าแถวใหม่เขียนลง B-tree leaf page ไหนบ้าง';
    };

    const insertBatch = () => {
      let touched = new Set();
      if (ver === 'v7') {
        for (let i = 0; i < 16; i += 1) {
          let target = counts.findIndex((c) => c < CAP);
          if (target === -1) target = LEAVES - 1;
          counts[target] += 1;
          touched.add(target);
        }
        renderLeaves();
        logEl.className = 'viz-log is-good';
        logEl.textContent = isEn
          ? `UUIDv7 appended sequentially to only ${touched.size} hot leaf page(s) — optimal cache locality.`
          : `UUIDv7 เขียนต่อท้ายแค่ ${touched.size} leaf page — เก็บ hot page ใน cache ได้คุ้มค่า`;
      } else {
        for (let i = 0; i < 16; i += 1) {
          const idx = Math.floor(Math.random() * LEAVES);
          counts[idx] += 1;
          if (counts[idx] > CAP) splits += 1;
          touched.add(idx);
        }
        renderLeaves();
        logEl.className = splits > 0 ? 'viz-log is-bad' : 'viz-log';
        logEl.textContent = isEn
          ? `UUIDv4 scattered writes across ${touched.size} / ${LEAVES} leaf pages (overflow/splits: ${splits}).`
          : `UUIDv4 กระจายเขียนสุ่มถึง ${touched.size} / ${LEAVES} leaf pages (ล้น/เกิด split: ${splits})`;
      }
    };

    for (const btn of verBtns) {
      btn.addEventListener('click', () => {
        ver = btn.dataset.pgVer;
        for (const other of verBtns) {
          const active = other.dataset.pgVer === ver;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', String(active));
        }
        reset();
      });
    }

    insertBtn.addEventListener('click', insertBatch);
    resetBtn.addEventListener('click', reset);

    reset();
    insertBatch();
  }
}
