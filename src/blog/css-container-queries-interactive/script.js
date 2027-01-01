const root = document.querySelector('[data-post-body]');

if (root) {
  const isEnglish = document.documentElement.lang === 'en';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =========================================================
     DEMO 1: @media vs @container Signal Battle
     ========================================================= */
  const battle = root.querySelector('[data-battle]');
  if (battle) {
    const modeButtons = [...battle.querySelectorAll('[data-battle-mode]')];
    const sideButtons = [...battle.querySelectorAll('[data-battle-sidebar]')];
    const autoBtn = battle.querySelector('[data-battle-auto]');
    const autoLabel = battle.querySelector('[data-battle-auto-label]');
    const verdict = battle.querySelector('[data-battle-verdict]');
    const sidePx = battle.querySelector('[data-battle-side-px]');
    const sideSvg = battle.querySelector('[data-battle-side-svg]');

    const widths = { narrow: '200px', medium: '270px', wide: '340px' };
    let mode = 'container';
    let sidebar = 'narrow';
    let autoTimer = null;

    const renderBattle = () => {
      battle.dataset.mode = mode;
      battle.dataset.sidebar = sidebar;
      battle.style.setProperty('--cq-battle-side', widths[sidebar]);

      for (const btn of modeButtons) {
        const active = btn.dataset.battleMode === mode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      }
      for (const btn of sideButtons) {
        const active = btn.dataset.battleSidebar === sidebar;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      }

      if (sidePx) sidePx.textContent = widths[sidebar];
      if (sideSvg) {
        sideSvg.textContent = isEnglish ? `Sidebar: ${widths[sidebar]}` : `กล่องซ้าย: ${widths[sidebar]}`;
      }
      if (verdict) {
        if (mode === 'media' && sidebar === 'narrow') {
          verdict.textContent = isEnglish ? '✗ Cramped & clipped!' : '✗ บีบจนอ่านไม่ได้!';
        } else if (mode === 'media') {
          verdict.textContent = isEnglish ? '! Ignores parent width' : '! ไม่สนความกว้างกล่องแม่';
        } else {
          verdict.textContent = isEnglish ? '✓ Fits every slot' : '✓ อ่านง่ายทุกช่อง';
        }
      }
    };

    const stopBattleAuto = () => {
      clearInterval(autoTimer);
      autoTimer = null;
      if (autoBtn) {
        autoBtn.classList.remove('is-playing');
        autoBtn.setAttribute('aria-pressed', 'false');
      }
      if (autoLabel) {
        autoLabel.textContent = isEnglish ? 'Auto-switch' : 'สลับอัตโนมัติ';
      }
    };

    const startBattleAuto = () => {
      if (autoTimer) return;
      if (autoBtn) {
        autoBtn.classList.add('is-playing');
        autoBtn.setAttribute('aria-pressed', 'true');
      }
      if (autoLabel) {
        autoLabel.textContent = isEnglish ? 'Auto-switching' : 'กำลังสลับอัตโนมัติ';
      }
      autoTimer = setInterval(() => {
        mode = mode === 'container' ? 'media' : 'container';
        renderBattle();
      }, 2800);
    };

    for (const btn of modeButtons) {
      btn.addEventListener('click', () => {
        stopBattleAuto();
        mode = btn.dataset.battleMode;
        renderBattle();
      });
    }

    for (const btn of sideButtons) {
      btn.addEventListener('click', () => {
        stopBattleAuto();
        sidebar = btn.dataset.battleSidebar;
        renderBattle();
      });
    }

    if (autoBtn) {
      autoBtn.addEventListener('click', () => {
        if (autoTimer) stopBattleAuto();
        else startBattleAuto();
      });
    }

    renderBattle();
    if (!reduceMotion) startBattleAuto();
    else stopBattleAuto();
  }

  /* =========================================================
     DEMO 2: Live Resize Studio (Auto-Sweep + Drag + Mobile Auto-Scale)
     ========================================================= */
  const studio = root.querySelector('[data-studio]');
  if (studio) {
    const viewport = studio.querySelector('[data-cq-viewport]');
    const scaler = studio.querySelector('[data-cq-scaler]');
    const stage = studio.querySelector('[data-cq-stage]');
    const range = studio.querySelector('[data-cq-range]');
    const readout = studio.querySelector('[data-cq-readout]');
    const scaleBadge = studio.querySelector('[data-cq-scale]');
    const handle = studio.querySelector('[data-cq-handle]');
    const playBtn = studio.querySelector('[data-cq-play]');
    const playLabel = studio.querySelector('[data-cq-play-label]');
    const presets = [...studio.querySelectorAll('[data-cq-width]')];
    const zones = [...studio.querySelectorAll('[data-cq-zone]')];
    const rules = [...studio.querySelectorAll('[data-cq-rule]')];

    const minW = Number(range.min) || 240;
    const maxW = Number(range.max) || 700;
    let currentWidth = Number(range.value) || 460;
    let isPlaying = false;
    let rafId = 0;
    let direction = 1;
    let lastTime = 0;

    const activeKeyFor = (w) => {
      if (w >= 560) return 'wide';
      if (w >= 360) return 'horizontal';
      return 'stacked';
    };

    const syncScale = () => {
      const avail = Math.max(180, viewport.clientWidth - 28);
      const scale = currentWidth > avail ? avail / currentWidth : 1;
      const stageHeight = stage.offsetHeight || 220;

      scaler.style.width = `${currentWidth}px`;
      scaler.style.height = `${Math.ceil(stageHeight * scale)}px`;
      if (scale < 0.999) {
        stage.style.transform = `scale(${scale.toFixed(4)})`;
        stage.style.transformOrigin = 'top left';
        scaler.style.width = `${Math.ceil(currentWidth * scale)}px`;
        if (scaleBadge) {
          scaleBadge.hidden = false;
          scaleBadge.textContent = `Auto-Scale ${Math.round(scale * 100)}%`;
        }
      } else {
        stage.style.transform = '';
        if (scaleBadge) scaleBadge.hidden = true;
      }
    };

    const applyWidth = (raw) => {
      const clamped = Math.min(maxW, Math.max(minW, Math.round(Number(raw))));
      if (!Number.isFinite(clamped)) return;
      currentWidth = clamped;
      stage.style.setProperty('--cq-width', `${clamped}px`);
      range.value = String(clamped);
      if (readout) readout.textContent = `${clamped}px`;

      const key = activeKeyFor(clamped);
      for (const btn of presets) {
        const match = Number(btn.dataset.cqWidth) === clamped;
        btn.classList.toggle('is-active', match);
        btn.setAttribute('aria-pressed', String(match));
      }
      for (const zone of zones) {
        zone.classList.toggle('is-active', zone.dataset.cqZone === key);
      }
      for (const rule of rules) {
        rule.classList.toggle('is-active', rule.dataset.cqRule === key);
      }

      syncScale();
    };

    const stopPlay = () => {
      isPlaying = false;
      cancelAnimationFrame(rafId);
      if (playBtn) {
        playBtn.classList.remove('is-playing');
        playBtn.setAttribute('aria-pressed', 'false');
      }
      if (playLabel) {
        playLabel.textContent = isEnglish ? 'Auto-sweep' : 'เล่นอัตโนมัติ';
      }
    };

    const tick = (now) => {
      if (!isPlaying) return;
      if (!lastTime) lastTime = now;
      const dt = Math.min(50, now - lastTime);
      lastTime = now;

      let next = currentWidth + direction * dt * 0.14;
      if (next >= maxW) {
        next = maxW;
        direction = -1;
      } else if (next <= minW) {
        next = minW;
        direction = 1;
      }
      applyWidth(next);
      rafId = requestAnimationFrame(tick);
    };

    const startPlay = () => {
      if (isPlaying) return;
      isPlaying = true;
      lastTime = 0;
      if (playBtn) {
        playBtn.classList.add('is-playing');
        playBtn.setAttribute('aria-pressed', 'true');
      }
      if (playLabel) {
        playLabel.textContent = isEnglish ? 'Pause sweep' : 'หยุดอัตโนมัติ';
      }
      rafId = requestAnimationFrame(tick);
    };

    range.addEventListener('input', () => {
      stopPlay();
      applyWidth(range.value);
    });

    for (const btn of presets) {
      btn.addEventListener('click', () => {
        stopPlay();
        applyWidth(btn.dataset.cqWidth);
      });
    }

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        if (isPlaying) stopPlay();
        else startPlay();
      });
    }

    if (handle) {
      let dragging = false;
      let startX = 0;
      let startW = 0;

      handle.addEventListener('pointerdown', (event) => {
        event.preventDefault();
        stopPlay();
        dragging = true;
        startX = event.clientX;
        startW = currentWidth;
        handle.classList.add('is-dragging');
        handle.setPointerCapture(event.pointerId);
      });

      handle.addEventListener('pointermove', (event) => {
        if (!dragging) return;
        const avail = Math.max(180, viewport.clientWidth - 28);
        const factor = currentWidth > avail ? currentWidth / avail : 1;
        applyWidth(startW + (event.clientX - startX) * factor * 2);
      });

      const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        handle.classList.remove('is-dragging');
      };

      handle.addEventListener('pointerup', endDrag);
      handle.addEventListener('pointercancel', endDrag);
    }

    addEventListener('resize', syncScale, { passive: true });
    if ('ResizeObserver' in window) {
      new ResizeObserver(syncScale).observe(stage);
    }

    applyWidth(currentWidth);
    if (!reduceMotion) startPlay();
    else stopPlay();
  }

  /* =========================================================
     DEMO 3: 1 Card, 3 Real Slots
     ========================================================= */
  const slotsBox = root.querySelector('[data-slots]');
  if (slotsBox) {
    const pickButtons = [...slotsBox.querySelectorAll('[data-slot-pick]')];
    const tourBtn = slotsBox.querySelector('[data-slot-tour]');
    const tourLabel = slotsBox.querySelector('[data-slot-tour-label]');
    const order = ['sidebar', 'feed', 'hero', 'all'];
    let tourTimer = null;

    const selectSlot = (slot) => {
      slotsBox.dataset.slot = slot;
      for (const btn of pickButtons) {
        const active = btn.dataset.slotPick === slot;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      }
    };

    const stopTour = () => {
      clearInterval(tourTimer);
      tourTimer = null;
      if (tourBtn) {
        tourBtn.classList.remove('is-playing');
        tourBtn.setAttribute('aria-pressed', 'false');
      }
      if (tourLabel) {
        tourLabel.textContent = isEnglish ? 'Auto-tour slots' : 'ย้ายทีละช่องอัตโนมัติ';
      }
    };

    const startTour = () => {
      if (tourTimer) return;
      if (tourBtn) {
        tourBtn.classList.add('is-playing');
        tourBtn.setAttribute('aria-pressed', 'true');
      }
      if (tourLabel) {
        tourLabel.textContent = isEnglish ? 'Stop tour' : 'หยุดย้ายอัตโนมัติ';
      }
      let idx = order.indexOf(slotsBox.dataset.slot);
      tourTimer = setInterval(() => {
        idx = (idx + 1) % order.length;
        selectSlot(order[idx]);
      }, 2200);
    };

    for (const btn of pickButtons) {
      btn.addEventListener('click', () => {
        stopTour();
        selectSlot(btn.dataset.slotPick);
      });
    }

    if (tourBtn) {
      tourBtn.addEventListener('click', () => {
        if (tourTimer) stopTour();
        else startTour();
      });
    }
  }

  /* =========================================================
     DEMO 4: Fluid cqw Units & Animated SVG Gauge
     ========================================================= */
  const fluidBox = root.querySelector('[data-fluid]');
  if (fluidBox) {
    const fluidRange = fluidBox.querySelector('[data-fluid-range]');
    const fluidReadout = fluidBox.querySelector('[data-fluid-readout]');
    const pulseBtn = fluidBox.querySelector('[data-fluid-pulse]');
    const pctEls = [...fluidBox.querySelectorAll('[data-fluid-pct]')];
    const values = [76, 94, 48, 86, 62];
    const circumference = 201.06;
    let valueIndex = 0;

    const applyFluidWidth = (raw) => {
      const w = Math.round(Number(raw));
      if (!Number.isFinite(w)) return;
      fluidBox.style.setProperty('--cq-fluid-width', `${w}px`);
      if (fluidReadout) fluidReadout.textContent = `${w}px`;
    };

    const applyGauge = (pct) => {
      const offset = circumference * (1 - pct / 100);
      fluidBox.style.setProperty('--cq-gauge-offset', offset.toFixed(2));
      for (const el of pctEls) el.textContent = `${pct}%`;
    };

    if (fluidRange) {
      fluidRange.addEventListener('input', () => applyFluidWidth(fluidRange.value));
      applyFluidWidth(fluidRange.value);
    }

    if (pulseBtn) {
      pulseBtn.addEventListener('click', () => {
        valueIndex = (valueIndex + 1) % values.length;
        applyGauge(values[valueIndex]);
      });
    }

    applyGauge(values[0]);
  }
}
