const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';

  const bench = root.querySelector('[data-bb-bench]');
  if (bench) {
    const btns = [...bench.querySelectorAll('[data-bb-ver]')];
    const barsEl = bench.querySelector('[data-bb-bars]');
    const head = bench.querySelector('[data-bb-headline]');
    const log = bench.querySelector('[data-bb-log]');
    const rows = [
      { label: isEn ? 'Read whole list' : 'อ่านทั้งรายการ', py: 53, v1: 148, v2: 5071, times: 95 },
      { label: isEn ? 'Read 1 bookmark' : 'อ่านลิงก์เดียว', py: 2944, v1: 4200, v2: 177056, times: 60 },
      { label: isEn ? 'Search common word' : 'ค้นคำที่เจอบ่อย', py: 26, v1: 72, v2: 1001, times: 38 },
      { label: isEn ? '20 reads / 1 write' : 'อ่าน 20 เขียน 1', py: 2880, v1: 5400, v2: 67549, times: 23 },
      { label: isEn ? 'Stats page' : 'เปิดหน้าสถิติ', py: 29, v1: 48, v2: 190, times: 6.6 },
    ];

    const render = (ver) => {
      for (const b of btns) {
        const active = b.dataset.bbVer === ver;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      }
      barsEl.innerHTML = rows
        .map((r) => {
          const val = r[ver];
          const pct = Math.max(2, Math.round((val / r.v2) * 100));
          const ratio = ver === 'v2' ? ` (${r.times}×)` : ver === 'v1' ? ` (~${(val / r.py).toFixed(1)}×)` : '';
          return `<div class="bb-row"><div class="bb-row__head"><span>${r.label}</span><b>${val.toLocaleString()} req/s${ratio}</b></div><div class="bb-track"><div class="bb-fill${ver === 'py' ? ' bb-fill--py' : ''}" style="width:${pct}%"></div></div></div>`;
        })
        .join('');

      head.textContent =
        ver === 'py'
          ? 'List Read: 53 req/s (baseline)'
          : ver === 'v1'
            ? 'List Read: ~148 req/s (2.8×)'
            : 'List Read: 5,071 req/s (95×)';
      log.className = `viz-log ${ver === 'v2' ? 'is-good' : ver === 'py' ? 'is-bad' : ''}`;
      log.textContent =
        ver === 'py'
          ? isEn ? 'Python reads SQLite from disk and re-encodes JSON on every request.' : 'Python เปิดอ่าน SQLite และ encode JSON ใหม่ทุกคำขอ'
          : ver === 'v1'
            ? isEn ? 'Blood v1 still hit disk every request — only 2.8× faster than Python!' : 'Blood v1 ยังอ่านไฟล์ทุกคำขอเหมือนเดิม เลยเร็วกว่าแค่ 2.8×!'
            : isEn ? '✓ Fast-path: validate bookmarks.db state and slice pre-rendered JSON from RAM!' : '✓ Fast-path: เช็กสถานะไฟล์แล้วตัด JSON Snapshot จาก RAM ส่งกลับทันที!';
    };

    for (const b of btns) b.addEventListener('click', () => render(b.dataset.bbVer));
    render('v2');
  }

  const sliceBox = root.querySelector('[data-bb-slice]');
  if (sliceBox) {
    const btns = [...sliceBox.querySelectorAll('[data-slice-id]')];
    const cliBtn = sliceBox.querySelector('[data-slice-cli]');
    const buf = sliceBox.querySelector('[data-slice-buf]');
    const range = sliceBox.querySelector('[data-slice-range]');
    const note = sliceBox.querySelector('[data-slice-note]');
    let version = 1;
    let current = 0;

    const getItems = () => [
      { text: `{"id":1,"v":${version},"url":"go.dev"}`, start: 1, end: 30 },
      { text: `{"id":2,"v":${version},"url":"rust-lang.org"}`, start: 31, end: 67 },
      { text: `{"id":3,"v":${version},"url":"blood-lang.org"}`, start: 68, end: 105 },
      { text: `{"id":4,"v":${version},"url":"vlang.io"}`, start: 106, end: 137 },
    ];

    const renderSlice = (idx) => {
      current = idx;
      const items = getItems();
      for (const b of btns) {
        const active = Number(b.dataset.sliceId) === idx;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      }
      buf.innerHTML = items.map((it, i) => `<span class="bb-chunk${i === idx ? ' is-selected' : ''}">${it.text}</span>`).join('');
      range.textContent = `slice[${items[idx].start}..${items[idx].end}]`;
    };

    for (const b of btns) b.addEventListener('click', () => renderSlice(Number(b.dataset.sliceId)));
    cliBtn.addEventListener('click', () => {
      note.className = 'viz-log';
      note.textContent = isEn ? 'CLI modified bookmarks.db — vault.blood watcher detecting change (~60 ms)...' : 'CLI แก้ไฟล์ bookmarks.db แล้ว — vault.blood กำลังตรวจจับ (~60 ms)...';
      setTimeout(() => {
        version += 1;
        renderSlice(current);
        note.className = 'viz-log is-good';
        note.textContent = isEn ? `✓ Snapshot refreshed to v${version}! Open web pages notified.` : `✓ รีเฟรช Snapshot เป็น v${version} และแจ้งหน้าเว็บที่เปิดค้างอยู่แล้ว!`;
      }, 280);
    });
    renderSlice(0);
  }
}
