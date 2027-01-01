const root = document.querySelector('[data-post-body]');

if (root) {
  const freeBox = root.querySelector('[data-vl-free]');
  if (freeBox) {
    const lines = [...freeBox.querySelectorAll('[data-vl-line]')];
    const stepBtn = freeBox.querySelector('[data-vl-step]');
    const resetBtn = freeBox.querySelector('[data-vl-reset]');
    const badge = freeBox.querySelector('[data-vl-badge]');
    const heapCounts = [0, 1, 2, 0, 0];
    let step = 0;

    const renderFree = () => {
      for (const l of lines) l.classList.toggle('is-active', Number(l.dataset.vlLine) === step);
      const count = heapCounts[step];
      badge.textContent = `Heap: ${count} alloc${count === 1 ? '' : 's'}`;
      badge.className = `viz-badge ${step >= 3 ? 'viz-status--good' : count > 0 ? '' : ''}`;
    };

    stepBtn.addEventListener('click', () => {
      step = (step + 1) % lines.length;
      renderFree();
    });
    resetBtn.addEventListener('click', () => {
      step = 0;
      renderFree();
    });
    renderFree();
  }

  const compBox = root.querySelector('[data-vl-comp]');
  if (compBox) {
    const btns = [...compBox.querySelectorAll('[data-vl-field]')];
    const out = compBox.querySelector('[data-vl-out]');
    const active = new Set(['id', 'name', 'role']);
    const types = { id: 'int', name: 'string', role: 'string', active: 'bool' };

    const renderComp = () => {
      for (const b of btns) {
        const on = active.has(b.dataset.vlField);
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      }
      const list = [...active];
      const body = list.length
        ? list.map((f) => `  out.write('${f}:' + u.${f}.str()) // ${types[f]}`).join('\n')
        : '  // No fields selected';
      out.textContent = `// Expanded by V compiler (zero runtime reflection)\nfn serialize_user(u User) {\n${body}\n}`;
    };

    for (const b of btns) {
      b.addEventListener('click', () => {
        const key = b.dataset.vlField;
        if (active.has(key)) active.delete(key);
        else active.add(key);
        renderComp();
      });
    }
    renderComp();
  }
}
