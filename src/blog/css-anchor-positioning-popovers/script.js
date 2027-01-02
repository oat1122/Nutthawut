const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';

  /* Demo 1: 9-Zone Anchor Positioning & Edge Flip Simulator */
  const studio = root.querySelector('[data-ap-studio]');
  if (studio) {
    const posBtns = [...studio.querySelectorAll('[data-ap-pos]')];
    const xRange = studio.querySelector('[data-ap-x]');
    const yRange = studio.querySelector('[data-ap-y]');
    const anchorEl = studio.querySelector('[data-ap-anchor]');
    const tipEl = studio.querySelector('[data-ap-tip]');
    const tipLabel = studio.querySelector('[data-ap-tip-label]');
    const logEl = studio.querySelector('[data-ap-log]');

    let chosen = 'bottom';

    const applyPlacement = (pos) => {
      tipEl.style.top = '';
      tipEl.style.bottom = '';
      tipEl.style.left = '';
      tipEl.style.right = '';
      tipEl.style.transform = '';

      if (pos.includes('top')) tipEl.style.bottom = 'calc(100% + 8px)';
      if (pos.includes('bottom')) tipEl.style.top = 'calc(100% + 8px)';
      if (pos === 'top' || pos === 'bottom') {
        tipEl.style.left = '50%';
        tipEl.style.transform = 'translateX(-50%)';
      }
      if (pos === 'left') {
        tipEl.style.right = 'calc(100% + 8px)';
        tipEl.style.top = '50%';
        tipEl.style.transform = 'translateY(-50%)';
      }
      if (pos === 'right') {
        tipEl.style.left = 'calc(100% + 8px)';
        tipEl.style.top = '50%';
        tipEl.style.transform = 'translateY(-50%)';
      }
      if (pos.endsWith('-left')) tipEl.style.right = '0';
      if (pos.endsWith('-right')) tipEl.style.left = '0';
    };

    const update = () => {
      const x = Number(xRange.value);
      const y = Number(yRange.value);
      anchorEl.style.left = `${x}%`;
      anchorEl.style.top = `${y}%`;

      let resolved = chosen;
      let flipped = false;

      if (resolved.includes('bottom') && y > 68) {
        resolved = resolved.replace('bottom', 'top');
        flipped = true;
      } else if (resolved.includes('top') && y < 32) {
        resolved = resolved.replace('top', 'bottom');
        flipped = true;
      }
      if (resolved === 'left' && x < 34) {
        resolved = 'right';
        flipped = true;
      } else if (resolved === 'right' && x > 66) {
        resolved = 'left';
        flipped = true;
      } else if (resolved.endsWith('-left') && x < 28) {
        resolved = resolved.replace('-left', '-right');
        flipped = true;
      } else if (resolved.endsWith('-right') && x > 72) {
        resolved = resolved.replace('-right', '-left');
        flipped = true;
      }

      applyPlacement(resolved);
      tipEl.classList.toggle('is-flipped', flipped);
      tipLabel.textContent = `position-area: ${resolved.replace('-', ' ')}`;

      if (flipped) {
        logEl.className = 'viz-log is-good';
        logEl.textContent = isEn
          ? `↻ Collision detected! @position-try flipped "${chosen}" → "${resolved}" to prevent clipping.`
          : `↻ ชนขอบกล่อง! @position-try สลับ "${chosen}" → "${resolved}" ให้อัตโนมัติ`;
      } else {
        logEl.className = 'viz-log';
        logEl.textContent = isEn
          ? `Placed at position-area: ${resolved.replace('-', ' ')} (${x}%, ${y}%) — fits cleanly.`
          : `วางที่ position-area: ${resolved.replace('-', ' ')} (${x}%, ${y}%) — พื้นที่พอดีไม่ตกขอบ`;
      }
    };

    for (const btn of posBtns) {
      btn.addEventListener('click', () => {
        chosen = btn.dataset.apPos;
        for (const other of posBtns) {
          const active = other.dataset.apPos === chosen;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', String(active));
        }
        update();
      });
    }

    xRange.addEventListener('input', update);
    yRange.addEventListener('input', update);
    update();
  }

  /* Demo 2: Top Layer Escape vs Legacy Clip */
  const layerBox = root.querySelector('[data-ap-layer]');
  if (layerBox) {
    const btns = [...layerBox.querySelectorAll('[data-ap-layer-mode]')];
    const clipShell = layerBox.querySelector('[data-ap-clip]');
    const badge = layerBox.querySelector('[data-ap-layer-badge]');
    const toggleBtn = layerBox.querySelector('[data-ap-toggle-pop]');
    const menu = layerBox.querySelector('[data-ap-menu]');

    const setMode = (mode) => {
      clipShell.dataset.layer = mode;
      menu.hidden = false;
      for (const btn of btns) {
        const active = btn.dataset.apLayerMode === mode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      }
      if (mode === 'top') {
        badge.className = 'viz-badge viz-status--good';
        badge.textContent = isEn ? 'Unclipped' : 'ไม่โดนตัดขอบ';
      } else {
        badge.className = 'viz-badge viz-status--bad';
        badge.textContent = isEn ? 'Clipped by Card' : 'ถูกขอบการ์ดตัด!';
      }
    };

    for (const btn of btns) {
      btn.addEventListener('click', () => setMode(btn.dataset.apLayerMode));
    }
    toggleBtn.addEventListener('click', () => {
      menu.hidden = !menu.hidden;
    });
    setMode('top');
  }
}
