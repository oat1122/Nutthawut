const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const freeBox = root.querySelector('[data-vl-free]');
  if (freeBox) {
    const lines = [...freeBox.querySelectorAll('[data-vl-line]')];
    const stepBtn = freeBox.querySelector('[data-vl-step]');
    const playBtn = freeBox.querySelector('[data-vl-play]');
    const playLabel = freeBox.querySelector('[data-vl-play-label]');
    const badge = freeBox.querySelector('[data-vl-badge]');
    const playhead = freeBox.querySelector('[data-vl-playhead]');
    const heapCounts = [0, 1, 2, 0, 0];
    const xOffsets = [0, 130, 260, 390, 520];
    let step = 0;
    let timer = null;

    const renderFree = () => {
      for (const l of lines) l.classList.toggle('is-active', Number(l.dataset.vlLine) === step);
      const count = heapCounts[step];
      badge.textContent = `Heap: ${count} alloc${count === 1 ? '' : 's'}`;
      badge.className = `viz-badge ${step >= 3 ? 'viz-status--good' : ''}`.trim();
      if (playhead) playhead.style.transform = `translateX(${xOffsets[step]}px)`;
    };
    const stop = () => {
      clearInterval(timer);
      timer = null;
      playBtn.classList.remove('is-playing');
      playBtn.setAttribute('aria-pressed', 'false');
      playLabel.textContent = isEn ? 'Auto-play' : 'เล่นอัตโนมัติ';
    };
    const start = () => {
      if (timer) return;
      playBtn.classList.add('is-playing');
      playBtn.setAttribute('aria-pressed', 'true');
      playLabel.textContent = isEn ? 'Auto-playing' : 'กำลังเล่นสด';
      timer = setInterval(() => {
        step = (step + 1) % lines.length;
        renderFree();
      }, 1300);
    };
    stepBtn.addEventListener('click', () => {
      stop();
      step = (step + 1) % lines.length;
      renderFree();
    });
    playBtn.addEventListener('click', () => (timer ? stop() : start()));
    renderFree();
    if (!reduceMotion) start();
    else stop();
  }

  const compBox = root.querySelector('[data-vl-comp]');
  if (compBox) {
    const fBtns = [...compBox.querySelectorAll('[data-vl-field]')];
    const tBtns = [...compBox.querySelectorAll('[data-vl-target]')];
    const out = compBox.querySelector('[data-vl-out]');
    const active = new Set(['id', 'name', 'role']);
    const types = { id: 'int', name: 'string', role: 'string', active: 'bool' };
    let target = 'json';

    const renderComp = () => {
      for (const b of fBtns) {
        const on = active.has(b.dataset.vlField);
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      }
      for (const b of tBtns) {
        const on = b.dataset.vlTarget === target;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      }
      const list = [...active];
      if (!list.length) {
        out.textContent = '// Select at least one field above';
        return;
      }
      if (target === 'json') {
        out.textContent = `// Expanded at compile time (JSON)\nfn to_json(u User) string {\n  return '{' +\n${list.map((f) => `    '"${f}":' + u.${f}.str() // ${types[f]}`).join(',\n')}\n  + '}'\n}`;
      } else if (target === 'sql') {
        out.textContent = `// Expanded at compile time (SQL INSERT)\nconst cols = '${list.join(', ')}'\nconst vals = '${list.map(() => '?').join(', ')}'`;
      } else {
        out.textContent = `// Expanded at compile time (Validator)\nfn validate(u User) ! {\n${list.map((f) => (types[f] === 'string' ? `  if u.${f} == '' { return error('${f} required') }` : `  // ${f} (${types[f]}) checked`)).join('\n')}\n}`;
      }
    };

    for (const b of fBtns) {
      b.addEventListener('click', () => {
        const k = b.dataset.vlField;
        if (active.has(k)) active.delete(k);
        else active.add(k);
        renderComp();
      });
    }
    for (const b of tBtns) {
      b.addEventListener('click', () => {
        target = b.dataset.vlTarget;
        renderComp();
      });
    }
    renderComp();
  }
}
