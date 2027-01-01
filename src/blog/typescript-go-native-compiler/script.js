const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const race = root.querySelector('[data-ts-race]');
  if (race) {
    const sizeBtns = [...race.querySelectorAll('[data-ts-size]')];
    const startBtn = race.querySelector('[data-ts-go]');
    const playBtn = race.querySelector('[data-ts-play]');
    const playLabel = race.querySelector('[data-ts-play-label]');
    const coresEl = race.querySelector('[data-ts-cores]');
    const barJs = race.querySelector('[data-ts-bar-js]');
    const timeGo = race.querySelector('[data-ts-time-go]');
    const timeJs = race.querySelector('[data-ts-time-js]');
    const memGo = race.querySelector('[data-ts-mem-go]');
    const memJs = race.querySelector('[data-ts-mem-js]');
    const ramGo = race.querySelector('[data-ts-ram-go]');
    const ramJs = race.querySelector('[data-ts-ram-js]');
    const logEl = race.querySelector('[data-ts-log]');

    const scales = {
      small: { go: 0.4, js: 4.0, rGo: '0.4 GB', rJs: '0.9 GB', mGo: 18, mJs: 38 },
      medium: { go: 1.5, js: 15.0, rGo: '1.1 GB', rJs: '2.3 GB', mGo: 32, mJs: 64 },
      vscode: { go: 7.5, js: 77.8, rGo: '2.1 GB', rJs: '4.2 GB', mGo: 50, mJs: 100 },
    };
    const coreNames = ['C1 · Parse', 'C2 · Bind', 'C3 · Check', 'C4 · Check', 'C5 · Parse', 'C6 · Bind', 'C7 · Check', 'C8 · Emit'];
    const coreOffsets = [0, 40, 80, 120, 20, 60, 100, 140];

    coresEl.innerHTML = coreNames
      .map((name, i) => `<div class="ts-core"><span>${name}</span><div class="ts-core__track"><div class="ts-core__fill" data-core="${i}"></div></div></div>`)
      .join('');
    const coreBars = [...coresEl.querySelectorAll('[data-core]')];

    let size = 'vscode';
    let raf = 0;
    let loopTimer = null;
    let autoLoop = !reduceMotion;

    const setMem = () => {
      const s = scales[size];
      memGo.style.width = `${s.mGo}%`;
      memJs.style.width = `${s.mJs}%`;
      ramGo.textContent = `~${s.rGo}`;
      ramJs.textContent = `~${s.rJs}`;
    };

    const runRace = () => {
      cancelAnimationFrame(raf);
      clearTimeout(loopTimer);
      setMem();
      const s = scales[size];
      const goDur = 620;
      const jsDur = 4600;
      const start = performance.now();
      let announcedGo = false;

      if (reduceMotion) {
        for (const bar of coreBars) bar.style.width = '100%';
        barJs.style.width = '100%';
        timeGo.textContent = `${s.go.toFixed(1)}s / ${s.go.toFixed(1)}s ✓`;
        timeJs.textContent = `${s.js.toFixed(1)}s / ${s.js.toFixed(1)}s`;
        logEl.className = 'viz-log is-good';
        logEl.textContent = isEn
          ? `tsgo finished in ${s.go}s (~10× faster than tsc ${s.js}s).`
          : `tsgo เสร็จใน ${s.go}s (เร็วกว่า tsc ${s.js}s ราว 10×)`;
        return;
      }

      logEl.className = 'viz-log';
      logEl.textContent = isEn ? 'Racing 8 parallel Go lanes against 1 JS thread...' : 'กำลังแข่ง 8 คอร์ขนานของ Go กับ 1 เธรดของ Node.js...';

      const tick = (now) => {
        const el = now - start;
        const pGo = Math.min(1, el / goDur);
        const pJs = Math.min(1, el / jsDur);

        coreBars.forEach((bar, i) => {
          const local = Math.max(0, Math.min(1, (el - coreOffsets[i]) / (goDur - 140)));
          bar.style.width = `${(local * 100).toFixed(1)}%`;
        });
        barJs.style.width = `${(pJs * 100).toFixed(1)}%`;
        timeGo.textContent = `${(pGo * s.go).toFixed(1)}s / ${s.go.toFixed(1)}s${pGo >= 1 ? ' ✓' : ''}`;
        timeJs.textContent = `${(pJs * s.js).toFixed(1)}s / ${s.js.toFixed(1)}s`;

        if (pGo >= 1 && !announcedGo) {
          announcedGo = true;
          logEl.className = 'viz-log is-good';
          logEl.textContent = isEn
            ? `✓ tsgo DONE in ${s.go}s! tsc is still at ${Math.round(pJs * 100)}%...`
            : `✓ tsgo เสร็จแล้วใน ${s.go}s! ขณะที่ tsc เพิ่งไปได้ ${Math.round(pJs * 100)}%...`;
        }

        if (el < jsDur) {
          raf = requestAnimationFrame(tick);
        } else if (autoLoop) {
          loopTimer = setTimeout(runRace, 1500);
        }
      };

      raf = requestAnimationFrame(tick);
    };

    const syncPlayBtn = () => {
      playBtn.classList.toggle('is-playing', autoLoop);
      playBtn.setAttribute('aria-pressed', String(autoLoop));
      playLabel.textContent = autoLoop
        ? isEn ? 'Live racing' : 'กำลังแข่งสด'
        : isEn ? 'Auto-loop' : 'วนซ้ำอัตโนมัติ';
    };

    for (const b of sizeBtns) {
      b.addEventListener('click', () => {
        size = b.dataset.tsSize;
        for (const x of sizeBtns) {
          const active = x.dataset.tsSize === size;
          x.classList.toggle('is-active', active);
          x.setAttribute('aria-pressed', String(active));
        }
        runRace();
      });
    }
    playBtn.addEventListener('click', () => {
      autoLoop = !autoLoop;
      syncPlayBtn();
      if (autoLoop) runRace();
    });
    startBtn.addEventListener('click', runRace);

    syncPlayBtn();
    runRace();
  }

  const whyBox = root.querySelector('[data-ts-why]');
  if (whyBox) {
    const btns = [...whyBox.querySelectorAll('[data-why]')];
    const nodes = [...whyBox.querySelectorAll('[data-node]')];
    const title = whyBox.querySelector('[data-why-title]');
    const text = whyBox.querySelector('[data-why-text]');
    const badge = whyBox.querySelector('[data-why-badge]');
    const items = {
      ast: {
        node: 'ast',
        badge: 'Cyclic Graph',
        t: isEn ? 'Cyclic AST Graphs' : 'โครงสร้าง AST แบบวนลูป (Cyclic Graph)',
        p: isEn
          ? 'TypeScript’s compiler links AST, Symbol, and Type nodes in dense cycles. Go handles cyclic pointer graphs natively without redesigning the entire compiler.'
          : 'Compiler เดิมของ TypeScript มี node อ้างอิงข้ามไปมาระหว่าง AST, Symbol และ Type — Go จัดการ pointer กราฟลักษณะนี้ได้ตรงไปตรงมาโดยไม่ต้องรื้อสถาปัตยกรรมใหม่ทั้งหมด',
      },
      gc: {
        node: 'gc',
        badge: 'Lower Complexity',
        t: isEn ? 'GC Ergonomics Over Lifetimes' : 'GC เหมาะกับโหนดจำนวนมหาศาล',
        p: isEn
          ? 'Millions of short-lived type nodes are far simpler to manage with Go’s fast GC than threading explicit lifetimes through every AST struct.'
          : 'การจอง-คืน node ชั่วคราวหลักล้านตัวใน compiler ดูแลง่ายและลดบั๊กมากเมื่อมี GC ที่เร็วของ Go',
      },
      port: {
        node: 'port',
        badge: '100% Parity',
        t: isEn ? 'Faithful 1:1 Port Semantics' : 'พอร์ต logic เดิมได้ 1:1',
        p: isEn
          ? 'Mirroring the existing JS compiler structure lets the team pass TypeScript’s massive conformance suite with identical error messages.'
          : 'โครงสร้างโค้ดที่ใกล้เคียงต้นฉบับช่วยให้ผ่าน conformance test และคืน error message ตรงกับ tsc เดิม',
      },
      lsp: {
        node: 'ast',
        badge: 'Instant IDE',
        t: isEn ? 'Shared-Memory LSP Concurrency' : 'LSP & Editor เร็วขึ้นผิดหูผิดตา',
        p: isEn
          ? 'Parallel parsing, binding, and checking power instant autocomplete, find-all-references, and diagnostics inside VS Code.'
          : 'ใช้ goroutines กระจายงานข้ามคอร์ ทำให้โหลดโปรเจกต์ Autocomplete และ Find References ใน VS Code ไวขึ้นชัดเจน',
      },
    };

    const render = (key) => {
      for (const x of btns) {
        const active = x.dataset.why === key;
        x.classList.toggle('is-active', active);
        x.setAttribute('aria-pressed', String(active));
      }
      for (const n of nodes) n.classList.toggle('is-lit', n.dataset.node === items[key].node);
      title.textContent = items[key].t;
      text.textContent = items[key].p;
      badge.textContent = items[key].badge;
    };

    for (const b of btns) b.addEventListener('click', () => render(b.dataset.why));
    render('ast');
  }
}
