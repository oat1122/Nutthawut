const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const race = root.querySelector('[data-v8-race]');
  if (race) {
    const sizeBtns = [...race.querySelectorAll('[data-v8-size]')];
    const playBtn = race.querySelector('[data-v8-play]');
    const playLabel = race.querySelector('[data-v8-play-label]');
    const restartBtn = race.querySelector('[data-v8-restart]');
    const lanesEl = race.querySelector('[data-v8-lanes]');
    const barJs = race.querySelector('[data-v8-bar-js]');
    const timeRust = race.querySelector('[data-v8-time-rust]');
    const timeJs = race.querySelector('[data-v8-time-js]');
    const phases = [...race.querySelectorAll('[data-v8-phase]')];
    const logEl = race.querySelector('[data-v8-log]');

    const scales = {
      medium: { rust: 0.4, js: 4.8 },
      linear: { rust: 6.0, js: 46.0 },
      bench19k: { rust: 1.61, js: 40.1 },
    };
    const laneNames = ['T1 · Parse', 'T2 · Resolve', 'T3 · Transform', 'T4 · Chunk'];
    const laneOffsets = [0, 60, 110, 160];

    lanesEl.innerHTML = laneNames
      .map(
        (name, i) =>
          `<div class="v8-lane"><span>${name}</span><div class="v8-lane__track"><div class="v8-lane__fill" data-v8-lane="${i}"></div></div></div>`,
      )
      .join('');
    const laneBars = [...lanesEl.querySelectorAll('[data-v8-lane]')];

    let size = 'bench19k';
    let raf = 0;
    let loopTimer = null;
    let autoLoop = !reduceMotion;

    const lightPhases = (progress) => {
      const idx = progress < 0.25 ? 0 : progress < 0.5 ? 1 : progress < 0.78 ? 2 : 3;
      phases.forEach((el, i) => {
        el.classList.toggle('is-lit', i <= idx);
      });
    };

    const runRace = () => {
      cancelAnimationFrame(raf);
      clearTimeout(loopTimer);
      const s = scales[size];
      const rustDur = 580;
      const jsDur = Math.min(4800, Math.max(2400, (s.js / s.rust) * 200));
      const start = performance.now();
      let announced = false;

      if (reduceMotion) {
        for (const bar of laneBars) bar.style.width = '100%';
        barJs.style.width = '100%';
        lightPhases(1);
        timeRust.textContent = `${s.rust.toFixed(1)}s / ${s.rust.toFixed(1)}s ✓`;
        timeJs.textContent = `${s.js.toFixed(1)}s / ${s.js.toFixed(1)}s`;
        logEl.className = 'viz-log is-good';
        logEl.textContent = isEn
          ? `Rolldown finished in ${s.rust}s vs Rollup ${s.js}s (~${(s.js / s.rust).toFixed(1)}× faster).`
          : `Rolldown เสร็จใน ${s.rust}s เทียบ Rollup ${s.js}s (เร็วกว่า ~${(s.js / s.rust).toFixed(1)}×)`;
        return;
      }

      logEl.className = 'viz-log';
      logEl.textContent = isEn
        ? 'Running parallel Oxc + Rolldown workers vs single-thread Rollup...'
        : 'กำลังแข่ง Oxc + Rolldown แบบขนาน กับ Rollup เธรดเดียว...';

      const tick = (now) => {
        const el = now - start;
        const pRust = Math.min(1, el / rustDur);
        const pJs = Math.min(1, el / jsDur);

        laneBars.forEach((bar, i) => {
          const local = Math.max(0, Math.min(1, (el - laneOffsets[i]) / (rustDur - 140)));
          bar.style.width = `${(local * 100).toFixed(1)}%`;
        });
        barJs.style.width = `${(pJs * 100).toFixed(1)}%`;
        lightPhases(pRust);

        timeRust.textContent = `${(pRust * s.rust).toFixed(1)}s / ${s.rust.toFixed(1)}s${pRust >= 1 ? ' ✓' : ''}`;
        timeJs.textContent = `${(pJs * s.js).toFixed(1)}s / ${s.js.toFixed(1)}s`;

        if (pRust >= 1 && !announced) {
          announced = true;
          logEl.className = 'viz-log is-good';
          logEl.textContent = isEn
            ? `✓ Vite 8 done in ${s.rust}s (~${(s.js / s.rust).toFixed(1)}×)! Rollup is only at ${Math.round(pJs * 100)}%...`
            : `✓ Vite 8 เสร็จใน ${s.rust}s (~${(s.js / s.rust).toFixed(1)}×)! ขณะที่ Rollup เพิ่งได้ ${Math.round(pJs * 100)}%...`;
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
        ? isEn
          ? 'Live racing'
          : 'กำลังแข่งสด'
        : isEn
          ? 'Auto-loop'
          : 'วนซ้ำอัตโนมัติ';
    };

    for (const btn of sizeBtns) {
      btn.addEventListener('click', () => {
        size = btn.dataset.v8Size;
        for (const other of sizeBtns) {
          const active = other.dataset.v8Size === size;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', String(active));
        }
        runRace();
      });
    }

    playBtn.addEventListener('click', () => {
      autoLoop = !autoLoop;
      syncPlayBtn();
      if (autoLoop) runRace();
    });

    restartBtn.addEventListener('click', runRace);

    syncPlayBtn();
    runRace();
  }

  const archBox = root.querySelector('[data-v8-arch]');
  if (archBox) {
    const modeBtns = [...archBox.querySelectorAll('[data-v8-mode]')];
    const badge = archBox.querySelector('[data-v8-badge]');
    const title = archBox.querySelector('[data-v8-arch-title]');
    const text = archBox.querySelector('[data-v8-arch-text]');

    const copy = {
      legacy: {
        badge: isEn ? 'Dual Pipeline Drift' : 'แยก 2 ไปป์ไลน์',
        cls: 'viz-badge viz-status--bad',
        t: isEn ? 'Two Tools, Two ASTs, Subtle Mismatches' : 'สองเครื่องมือ สอง AST มีโอกาสพฤติกรรมเพี้ยน',
        p: isEn
          ? 'esbuild handles dev transforms in Go while Rollup handles production bundling in JavaScript — duplicating parse work and requiring glue code to keep behavior aligned.'
          : 'esbuild แปลงไฟล์ฝั่ง dev ด้วย Go แต่ Rollup รวม bundle ฝั่ง production ด้วย JavaScript ทำให้ต้อง parse ซ้ำและเขียน glue code คอยเชื่อมพฤติกรรมให้ใกล้เคียงกัน',
      },
      unified: {
        badge: isEn ? 'Unified Dev & Prod' : 'แกนเดียว Dev & Prod',
        cls: 'viz-badge viz-status--good',
        t: isEn ? 'One AST, Zero Cross-Language Serialization' : 'AST ชุดเดียว ไม่ต้อง serialize ข้ามภาษา',
        p: isEn
          ? 'Oxc allocates AST nodes inside a shared memory arena consumed directly by parsing, resolution, transforms, and minification — cutting CPU and RAM while keeping Rollup-compatible plugin hooks working.'
          : 'Oxc เก็บโหนด AST ใน memory arena เดียวกันแล้วส่งต่อให้ parser, resolver, transformer และ minifier ใช้งานต่อทันที จึงลดทั้ง CPU และ RAM พร้อมคง Rollup-compatible plugin API ไว้ให้ปลั๊กอินเดิมทำงานได้ต่อ',
      },
    };

    const renderMode = (mode) => {
      archBox.dataset.mode = mode;
      for (const btn of modeBtns) {
        const active = btn.dataset.v8Mode === mode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      }
      badge.className = copy[mode].cls;
      badge.textContent = copy[mode].badge;
      title.textContent = copy[mode].t;
      text.textContent = copy[mode].p;
    };

    for (const btn of modeBtns) {
      btn.addEventListener('click', () => renderMode(btn.dataset.v8Mode));
    }

    renderMode('unified');
  }
}
