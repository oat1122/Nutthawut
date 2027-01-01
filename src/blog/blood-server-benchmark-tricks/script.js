const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';

  const bench = root.querySelector('[data-bb-bench]');
  if (bench) {
    const btns = [...bench.querySelectorAll('[data-bb-ver]')];
    const barsEl = bench.querySelector('[data-bb-bars]');
    const head = bench.querySelector('[data-bb-headline]');

    const rows = [
      { label: isEn ? 'Read whole list' : 'อ่านทั้งรายการ', py: 53, v1: 148, v2: 5071, times: 95 },
      { label: isEn ? 'Read 1 bookmark' : 'อ่านลิงก์เดียว', py: 2944, v1: 4200, v2: 177056, times: 60 },
      { label: isEn ? 'Search common word' : 'ค้นคำที่เจอบ่อย', py: 26, v1: 72, v2: 1001, times: 38 },
      { label: isEn ? '20 reads / 1 write' : 'อ่าน 20 เขียน 1', py: 2880, v1: 5400, v2: 67549, times: 23 },
      { label: isEn ? 'Stats page' : 'เปิดหน้าสถิติ', py: 29, v1: 48, v2: 190, times: 6.6 },
    ];

    const renderBench = (ver) => {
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
          ? isEn
            ? 'List read: 53 req/s (baseline)'
            : 'อ่านทั้งรายการ: 53 req/s (ฐานเทียบ)'
          : ver === 'v1'
            ? isEn
              ? 'List read: ~148 req/s (2.8×)'
              : 'อ่านทั้งรายการ: ~148 req/s (2.8×)'
            : isEn
              ? 'List read: 5,071 req/s (95×)'
              : 'อ่านทั้งรายการ: 5,071 req/s (95×)';
    };

    for (const b of btns) b.addEventListener('click', () => renderBench(b.dataset.bbVer));
    renderBench('v2');
  }

  const sliceBox = root.querySelector('[data-bb-slice]');
  if (sliceBox) {
    const btns = [...sliceBox.querySelectorAll('[data-slice-id]')];
    const buf = sliceBox.querySelector('[data-slice-buf]');
    const range = sliceBox.querySelector('[data-slice-range]');
    const items = [
      { id: 1, text: '{"id":1,"url":"go.dev"}', start: 1, end: 24 },
      { id: 2, text: '{"id":2,"url":"rust-lang.org"}', start: 25, end: 55 },
      { id: 3, text: '{"id":3,"url":"blood-lang.org"}', start: 56, end: 87 },
      { id: 4, text: '{"id":4,"url":"vlang.io"}', start: 88, end: 113 },
    ];

    const renderSlice = (idx) => {
      for (const b of btns) {
        const active = Number(b.dataset.sliceId) === idx;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      }
      buf.innerHTML = items
        .map((it, i) => `<span class="bb-chunk${i === idx ? ' is-selected' : ''}">${it.text}</span>`)
        .join('');
      const sel = items[idx];
      range.textContent = `slice[${sel.start}..${sel.end}]`;
    };

    for (const b of btns) b.addEventListener('click', () => renderSlice(Number(b.dataset.sliceId)));
    renderSlice(0);
  }
}
