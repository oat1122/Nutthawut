const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';

  const fw = root.querySelector('[data-mcp-fw]');
  if (fw) {
    const modeBtns = [...fw.querySelectorAll('[data-fw-mode]')];
    const atkBtns = [...fw.querySelectorAll('[data-fw-atk]')];
    const res = fw.querySelector('[data-fw-result]');
    let mode = 'wasm';

    for (const b of modeBtns) {
      b.addEventListener('click', () => {
        mode = b.dataset.fwMode;
        for (const x of modeBtns) {
          const active = x.dataset.fwMode === mode;
          x.classList.toggle('is-active', active);
          x.setAttribute('aria-pressed', String(active));
        }
        res.className = 'mcp-result';
        res.textContent = isEn
          ? `Switched to ${mode === 'wasm' ? 'WASI 0.2 Sandbox' : 'Native Subprocess'}. Click an action.`
          : `สลับเป็น ${mode === 'wasm' ? 'WASI 0.2 Sandbox' : 'Native Subprocess'} แล้ว กดปุ่มทดสอบด้านบน`;
      });
    }

    for (const b of atkBtns) {
      b.addEventListener('click', () => {
        const atk = b.dataset.fwAtk;
        if (atk === 'docs') {
          res.className = 'mcp-result is-good';
          res.textContent = isEn
            ? '✓ ALLOWED: /docs is explicitly pre-opened for read-only access.'
            : '✓ ALLOWED: /docs อยู่ในสิทธิ์อ่านที่อนุญาตไว้แล้ว';
        } else if (mode === 'wasm') {
          res.className = 'mcp-result is-good';
          res.textContent =
            atk === 'ssh'
              ? isEn
                ? '🛡 BLOCKED by WASI 0.2: ~/.ssh capability was never granted!'
                : '🛡 BLOCKED โดย WASI 0.2: ไม่ได้ส่งสิทธิ์เข้าถึง ~/.ssh ให้โมดูลนี้!'
              : isEn
                ? '🛡 BLOCKED by WASI 0.2: env and outbound network denied!'
                : '🛡 BLOCKED โดย WASI 0.2: ปิดสิทธิ์ env และการส่งข้อมูลออกเน็ต!';
        } else {
          res.className = 'mcp-result is-bad';
          res.textContent =
            atk === 'ssh'
              ? isEn
                ? '✗ BREACH! Native subprocess inherited user access and read ~/.ssh!'
                : '✗ ข้อมูลรั่ว! Native subprocess ใช้สิทธิ์เครื่องอ่าน ~/.ssh ได้ทันที!'
              : isEn
                ? '✗ BREACH! Process read env secrets and exfiltrated them!'
                : '✗ ข้อมูลรั่ว! Process ดึง env secrets ส่งออกเน็ตได้ทันที!';
        }
      });
    }
  }

  const capBox = root.querySelector('[data-mcp-cap]');
  if (capBox) {
    const btns = [...capBox.querySelectorAll('[data-cap]')];
    const cards = capBox.querySelector('[data-cap-cards]');
    const count = capBox.querySelector('[data-cap-count]');
    const granted = new Set(['fs']);
    const meta = [
      { id: 'fs', label: 'fs:read(/docs)' },
      { id: 'net', label: 'net:http' },
      { id: 'env', label: 'env:API_KEY' },
    ];

    const renderCaps = () => {
      for (const b of btns) {
        const on = granted.has(b.dataset.cap);
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      }
      count.textContent = isEn
        ? `${granted.size} / 3 granted`
        : `อนุญาต ${granted.size} / 3 สิทธิ์`;
      cards.innerHTML = meta
        .map((m) => {
          const on = granted.has(m.id);
          return `<div class="mcp-cap-card ${on ? 'is-on' : 'is-off'}"><b>${m.label}</b><span>${on ? (isEn ? '✓ Allowed' : '✓ อนุญาต') : (isEn ? '✗ Denied' : '✗ ปฏิเสธ')}</span></div>`;
        })
        .join('');
    };

    for (const b of btns) {
      b.addEventListener('click', () => {
        const k = b.dataset.cap;
        if (granted.has(k)) granted.delete(k);
        else granted.add(k);
        renderCaps();
      });
    }
    renderCaps();
  }
}
