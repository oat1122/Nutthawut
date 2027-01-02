const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';

  /* Demo 1: Browser -> Edge -> Origin Request Simulator */
  const sim = root.querySelector('[data-hc-sim]');
  if (sim) {
    const modeBtns = [...sim.querySelectorAll('[data-hc-mode]')];
    const sendBtn = sim.querySelector('[data-hc-send]');
    const expireBtn = sim.querySelector('[data-hc-expire]');
    const browserNode = sim.querySelector('[data-hc-node="browser"]');
    const edgeNode = sim.querySelector('[data-hc-node="edge"]');
    const originNode = sim.querySelector('[data-hc-node="origin"]');
    const wireEdge = sim.querySelector('[data-hc-wire="edge"]');
    const wireOrigin = sim.querySelector('[data-hc-wire="origin"]');
    const bState = sim.querySelector('[data-hc-browser-state]');
    const eState = sim.querySelector('[data-hc-edge-state]');
    const oState = sim.querySelector('[data-hc-origin-state]');
    const hop1 = sim.querySelector('[data-hc-hop-1]');
    const hop2 = sim.querySelector('[data-hc-hop-2]');
    const latencyOut = sim.querySelector('[data-hc-latency]');
    const bytesOut = sim.querySelector('[data-hc-bytes]');
    const hitsOut = sim.querySelector('[data-hc-origin-hits]');
    const ageOut = sim.querySelector('[data-hc-age]');
    const logEl = sim.querySelector('[data-hc-log]');

    let mode = 'swr';
    let hasBrowser = false;
    let hasEdge = false;
    let stale = false;
    let originHits = 0;
    let version = 1;

    const resetLights = () => {
      browserNode.classList.remove('is-hit', 'is-miss');
      edgeNode.classList.remove('is-hit', 'is-miss');
      originNode.classList.remove('is-hit', 'is-miss');
      wireEdge.className.baseVal = 'hc-wire';
      wireOrigin.className.baseVal = 'hc-wire';
    };

    const syncLabels = () => {
      bState.textContent = hasBrowser ? (stale ? `v${version} (stale)` : `v${version} (fresh)`) : 'Empty';
      eState.textContent = hasEdge ? (stale ? `v${version} (stale)` : `v${version} (fresh)`) : 'Empty';
      oState.textContent = `v${version} · 48 KB`;
      hitsOut.textContent = String(originHits);
      ageOut.textContent = stale ? (isEn ? 'expired (stale)' : 'หมดอายุ (stale)') : isEn ? '0s (fresh)' : '0s (สด)';
    };

    const sendRequest = () => {
      resetLights();
      if (mode === 'nostore') {
        originHits += 1;
        wireEdge.className.baseVal = 'hc-wire is-origin';
        wireOrigin.className.baseVal = 'hc-wire is-origin';
        originNode.classList.add('is-miss');
        hop1.textContent = 'BYPASS';
        hop2.textContent = '200 OK · 48 KB';
        latencyOut.textContent = '210 ms';
        bytesOut.textContent = '48 KB';
        logEl.className = 'viz-log is-bad';
        logEl.textContent = isEn
          ? 'no-store bypassed Browser and CDN — Origin sent full 48 KB (210 ms).'
          : 'no-store ข้าม Browser และ CDN — ต้องดึงจาก Origin เต็ม 48 KB (210 ms)';
      } else if (mode === 'immutable') {
        if (!hasBrowser) {
          hasBrowser = true;
          hasEdge = true;
          originHits += 1;
          wireEdge.className.baseVal = 'hc-wire is-origin';
          wireOrigin.className.baseVal = 'hc-wire is-origin';
          originNode.classList.add('is-miss');
          hop1.textContent = 'MISS';
          hop2.textContent = '200 OK · 48 KB';
          latencyOut.textContent = '195 ms';
          bytesOut.textContent = '48 KB';
          logEl.className = 'viz-log';
          logEl.textContent = isEn
            ? 'Cold load: fetched 48 KB once and stored as immutable for 1 year.'
            : 'รอบแรกโหลด 48 KB เก็บไว้เป็น immutable นาน 1 ปี';
        } else {
          browserNode.classList.add('is-hit');
          hop1.textContent = 'DISK HIT';
          hop2.textContent = 'skipped';
          latencyOut.textContent = '2 ms';
          bytesOut.textContent = '0 KB';
          logEl.className = 'viz-log is-good';
          logEl.textContent = isEn
            ? '✓ Served from local Browser cache in 2 ms — zero network bytes!'
            : '✓ ตอบจาก Browser cache ใน 2 ms — ไม่วิ่งออกเครือข่ายเลย!';
        }
      } else if (mode === 'etag') {
        if (!hasBrowser) {
          hasBrowser = true;
          stale = false;
          originHits += 1;
          wireEdge.className.baseVal = 'hc-wire is-origin';
          wireOrigin.className.baseVal = 'hc-wire is-origin';
          originNode.classList.add('is-miss');
          hop1.textContent = 'MISS';
          hop2.textContent = '200 + ETag';
          latencyOut.textContent = '185 ms';
          bytesOut.textContent = '48 KB';
          logEl.className = 'viz-log';
          logEl.textContent = isEn
            ? `First load cached v${version} with ETag "v${version}a9".`
            : `รอบแรกเก็บ v${version} พร้อม ETag "v${version}a9"`;
        } else if (stale) {
          originHits += 1;
          stale = false;
          wireEdge.className.baseVal = 'hc-wire is-hot';
          wireOrigin.className.baseVal = 'hc-wire is-hot';
          originNode.classList.add('is-hit');
          hop1.textContent = 'If-None-Match';
          hop2.textContent = '304 · 0.3 KB';
          latencyOut.textContent = '42 ms';
          bytesOut.textContent = '0.3 KB';
          logEl.className = 'viz-log is-good';
          logEl.textContent = isEn
            ? '✓ ETag matched! 304 Not Modified saved 99% bandwidth (0.3 KB).'
            : '✓ ETag ตรงกัน! 304 Not Modified ประหยัด bandwidth เกิน 99% (0.3 KB)';
        } else {
          browserNode.classList.add('is-hit');
          hop1.textContent = 'FRESH HIT';
          hop2.textContent = 'skipped';
          latencyOut.textContent = '2 ms';
          bytesOut.textContent = '0 KB';
          logEl.className = 'viz-log is-good';
          logEl.textContent = isEn
            ? '✓ Still within max-age — instant Browser cache hit (2 ms).'
            : '✓ ยังไม่หมดอายุ max-age — ตอบทันใจจาก Browser (2 ms)';
        }
      } else {
        if (!hasEdge) {
          hasBrowser = true;
          hasEdge = true;
          stale = false;
          originHits += 1;
          wireEdge.className.baseVal = 'hc-wire is-origin';
          wireOrigin.className.baseVal = 'hc-wire is-origin';
          originNode.classList.add('is-miss');
          hop1.textContent = 'MISS';
          hop2.textContent = '200 OK · 48 KB';
          latencyOut.textContent = '190 ms';
          bytesOut.textContent = '48 KB';
          logEl.className = 'viz-log';
          logEl.textContent = isEn
            ? 'Initial fill cached at CDN Edge and Browser.'
            : 'รอบแรกดึงจาก Origin มาเติมทั้ง CDN Edge และ Browser';
        } else if (stale) {
          stale = false;
          originHits += 1;
          version += 1;
          edgeNode.classList.add('is-hit');
          wireEdge.className.baseVal = 'hc-wire is-hot';
          wireOrigin.className.baseVal = 'hc-wire is-hot';
          hop1.textContent = 'STALE HIT 12ms';
          hop2.textContent = 'async refresh';
          latencyOut.textContent = '12 ms';
          bytesOut.textContent = '48 KB';
          logEl.className = 'viz-log is-good';
          logEl.textContent = isEn
            ? `✓ SWR returned cached copy in 12 ms while refreshing Origin to v${version} in the background!`
            : `✓ SWR คืนไฟล์เก่าทันใจใน 12 ms พร้อมอัปเดต Origin เป็น v${version} เบื้องหลัง!`;
        } else {
          edgeNode.classList.add('is-hit');
          wireEdge.className.baseVal = 'hc-wire is-hot';
          hop1.textContent = 'EDGE HIT';
          hop2.textContent = 'skipped';
          latencyOut.textContent = '12 ms';
          bytesOut.textContent = '48 KB';
          logEl.className = 'viz-log is-good';
          logEl.textContent = isEn
            ? '✓ Fresh CDN Edge hit (12 ms) — Origin workload is zero.'
            : '✓ ตอบจาก CDN Edge ทันที (12 ms) — Origin ไม่ถูกแตะเลย';
        }
      }
      syncLabels();
    };

    const resetMode = (next) => {
      mode = next;
      hasBrowser = false;
      hasEdge = false;
      stale = false;
      originHits = 0;
      version = 1;
      resetLights();
      for (const btn of modeBtns) {
        const active = btn.dataset.hcMode === mode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      }
      hop1.textContent = 'HIT / MISS';
      hop2.textContent = 'Origin fetch';
      latencyOut.textContent = '0 ms';
      bytesOut.textContent = '0 KB';
      syncLabels();
      sendRequest();
    };

    for (const btn of modeBtns) {
      btn.addEventListener('click', () => resetMode(btn.dataset.hcMode));
    }
    sendBtn.addEventListener('click', sendRequest);
    expireBtn.addEventListener('click', () => {
      stale = true;
      syncLabels();
      logEl.className = 'viz-log';
      logEl.textContent = isEn
        ? 'Clock fast-forwarded — cache is now stale. Click "Send Request"!'
        : 'เร่งเวลาเลยอายุ cache แล้ว — กด "ส่ง Request" เพื่อดูพฤติกรรมถัดไป!';
    });

    resetMode('swr');
  }

  /* Demo 2: Cache-Control Header Builder */
  const builder = root.querySelector('[data-hc-builder]');
  if (builder) {
    const scopeEl = builder.querySelector('[data-hc-scope]');
    const maxEl = builder.querySelector('[data-hc-maxage]');
    const smaxEl = builder.querySelector('[data-hc-smaxage]');
    const swrEl = builder.querySelector('[data-hc-swr]');
    const immEl = builder.querySelector('[data-hc-immutable]');
    const mustEl = builder.querySelector('[data-hc-mustrev]');
    const outCode = builder.querySelector('[data-hc-output]');
    const outBrowser = builder.querySelector('[data-hc-out-browser]');
    const outEdge = builder.querySelector('[data-hc-out-edge]');
    const outStale = builder.querySelector('[data-hc-out-stale]');

    const update = () => {
      const scope = scopeEl.value;
      const maxAge = Number(maxEl.value);
      const smax = scope === 'public' && smaxEl.value ? Number(smaxEl.value) : null;
      const swr = swrEl.value ? Number(swrEl.value) : null;

      const parts = [scope, `max-age=${maxAge}`];
      if (smax !== null) parts.push(`s-maxage=${smax}`);
      if (swr !== null) parts.push(`stale-while-revalidate=${swr}`);
      if (immEl.checked) parts.push('immutable');
      if (mustEl.checked) parts.push('must-revalidate');

      outCode.textContent = `Cache-Control: ${parts.join(', ')}`;

      outBrowser.textContent =
        maxAge === 0
          ? isEn
            ? 'Always revalidates with ETag / If-None-Match before reusing.'
            : 'เช็กกับเซิร์ฟเวอร์ผ่าน ETag ทุกครั้งก่อนใช้ไฟล์เดิม'
          : isEn
            ? `Serves locally from browser cache for ${maxAge}s without touching the network.`
            : `ใช้ไฟล์จากดิสก์ในเครื่อง ${maxAge} วินาทีแรก ไม่แตะเครือข่ายเลย`;

      outEdge.textContent =
        scope === 'private'
          ? isEn
            ? 'Blocked from CDN/shared caches — stored strictly per user browser.'
            : 'ห้าม CDN แคชเด็ดขาด — เก็บได้เฉพาะในเครื่องของผู้ใช้คนนั้น'
          : smax !== null
            ? isEn
              ? `CDN shares one copy across all visitors for ${smax}s.`
              : `แชร์ไฟล์เดียวกันให้ผู้ใช้ทุกคนนาน ${smax} วินาทีก่อนเช็กใหม่`
            : isEn
              ? `CDN falls back to max-age (${maxAge}s) for shared storage.`
              : `CDN จะอ้างอิงเวลาจาก max-age (${maxAge} วินาที)`;

      outStale.textContent =
        mustEl.checked
          ? isEn
            ? 'Once expired, cache MUST revalidate before serving — never serve stale on errors.'
            : 'หมดอายุแล้วห้ามเสิร์ฟไฟล์เก่าเด็ดขาด ต้องติดต่อ Origin ให้สำเร็จก่อน'
          : swr !== null
            ? isEn
              ? `Serves stale copy instantly for ${swr}s while refreshing asynchronously.`
              : `หลังหมดอายุ ยังตอบไฟล์เดิมทันทีนาน ${swr} วินาที พร้อมอัปเดตเบื้องหลัง`
            : isEn
              ? 'No stale window — expired requests block until fresh bytes arrive.'
              : 'ไม่มีช่วง stale — ผู้ใช้ต้องรอโหลดข้อมูลใหม่ทันทีที่หมดอายุ';
    };

    for (const el of [scopeEl, maxEl, smaxEl, swrEl, immEl, mustEl]) {
      el.addEventListener('change', update);
    }
    update();
  }
}
