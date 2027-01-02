const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';
  const lab = root.querySelector('[data-rl-lab]');

  if (lab) {
    const algoBtns = [...lab.querySelectorAll('[data-rl-algo]')];
    const hitBtns = [...lab.querySelectorAll('[data-rl-hit]')];
    const capInput = lab.querySelector('[data-rl-cap]');
    const capOut = lab.querySelector('[data-rl-cap-out]');
    const rateInput = lab.querySelector('[data-rl-rate]');
    const rateOut = lab.querySelector('[data-rl-rate-out]');
    const fillEl = lab.querySelector('[data-rl-fill]');
    const levelEl = lab.querySelector('[data-rl-level]');
    const okEl = lab.querySelector('[data-rl-ok]');
    const dropEl = lab.querySelector('[data-rl-drop]');
    const streamEl = lab.querySelector('[data-rl-stream]');
    const logEl = lab.querySelector('[data-rl-log]');

    const WINDOW_MS = 5000;
    let algo = 'token';
    let cap = Number(capInput.value) || 6;
    let rate = Number(rateInput.value) || 1;
    let tokens = cap;
    let queue = 0;
    let fixedCount = 0;
    let windowStart = Date.now();
    let hits = [];
    let okCount = 0;
    let dropCount = 0;
    let lastTick = Date.now();
    let history = [];

    const describeAlgo = () => {
      const map = {
        token: isEn
          ? 'Token Bucket: allows bursts up to capacity and refills tokens steadily.'
          : 'Token Bucket: รองรับ burst ได้เท่าความจุถัง และเติม token กลับอัตโนมัติ',
        leaky: isEn
          ? 'Leaky Bucket: incoming requests fill a queue that drains at a constant rate.'
          : 'Leaky Bucket: คำขอเข้าถังแล้วระบายออกด้วยความเร็วคงที่ ลดโหลดกระชาก',
        fixed: isEn
          ? 'Fixed Window: counts per 5s window and resets abruptly on the boundary.'
          : 'Fixed Window: นับจำนวนต่อหน้าต่าง 5 วินาที แล้วรีเซ็ตทันทีเมื่อครบเวลา',
        sliding: isEn
          ? 'Sliding Window: tracks individual timestamps in the last 5s to stop boundary spikes.'
          : 'Sliding Window: เก็บเวลาแต่ละ request ย้อนหลัง 5 วินาที กัน boundary spike',
      };
      return map[algo];
    };

    const render = () => {
      capOut.textContent = String(cap);
      rateOut.textContent = `${rate}/s`;
      okEl.textContent = String(okCount);
      dropEl.textContent = String(dropCount);

      let pct = 0;
      let label = '';
      if (algo === 'token') {
        pct = (tokens / cap) * 100;
        label = `${Math.floor(tokens)} / ${cap} tokens`;
      } else if (algo === 'leaky') {
        pct = (queue / cap) * 100;
        label = `${Math.ceil(queue)} / ${cap} queued`;
      } else if (algo === 'fixed') {
        pct = (fixedCount / cap) * 100;
        label = `${fixedCount} / ${cap} used`;
      } else {
        pct = (hits.length / cap) * 100;
        label = `${hits.length} / ${cap} active`;
      }
      fillEl.style.height = `${Math.min(100, Math.max(0, pct))}%`;
      levelEl.textContent = label;
      streamEl.innerHTML = history
        .map((ok) => `<span class="rl-pill${ok ? '' : ' is-drop'}">${ok ? '200' : '429'}</span>`)
        .join('');
    };

    const tickState = () => {
      const now = Date.now();
      const dtSec = (now - lastTick) / 1000;
      lastTick = now;

      tokens = Math.min(cap, tokens + dtSec * rate);
      queue = Math.max(0, queue - dtSec * rate);
      if (now - windowStart >= WINDOW_MS) {
        fixedCount = 0;
        windowStart = now;
      }
      hits = hits.filter((ts) => now - ts < WINDOW_MS);
      render();
    };

    const sendOne = () => {
      tickState();
      let allowed = false;
      const now = Date.now();

      if (algo === 'token') {
        if (tokens >= 1) {
          tokens -= 1;
          allowed = true;
        }
      } else if (algo === 'leaky') {
        if (queue + 1 <= cap) {
          queue += 1;
          allowed = true;
        }
      } else if (algo === 'fixed') {
        if (fixedCount < cap) {
          fixedCount += 1;
          allowed = true;
        }
      } else if (hits.length < cap) {
        hits.push(now);
        allowed = true;
      }

      if (allowed) okCount += 1;
      else dropCount += 1;

      history.push(allowed);
      if (history.length > 18) history = history.slice(-18);
      return allowed;
    };

    const reset = () => {
      cap = Number(capInput.value) || 6;
      rate = Number(rateInput.value) || 1;
      tokens = cap;
      queue = 0;
      fixedCount = 0;
      windowStart = Date.now();
      hits = [];
      okCount = 0;
      dropCount = 0;
      history = [];
      lastTick = Date.now();
      logEl.className = 'viz-log';
      logEl.textContent = describeAlgo();
      render();
    };

    for (const btn of algoBtns) {
      btn.addEventListener('click', () => {
        algo = btn.dataset.rlAlgo;
        for (const other of algoBtns) {
          const active = other.dataset.rlAlgo === algo;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', String(active));
        }
        reset();
      });
    }

    for (const btn of hitBtns) {
      btn.addEventListener('click', () => {
        const count = Number(btn.dataset.rlHit) || 1;
        let dropped = 0;
        for (let i = 0; i < count; i += 1) {
          if (!sendOne()) dropped += 1;
        }
        logEl.className = dropped > 0 ? 'viz-log is-bad' : 'viz-log is-good';
        logEl.textContent = isEn
          ? `Sent ${count} request(s): ${count - dropped} returned 200 OK, ${dropped} dropped with 429.`
          : `ส่ง ${count} request: ผ่าน 200 OK จำนวน ${count - dropped}, โดนตัด 429 จำนวน ${dropped}`;
        render();
      });
    }

    capInput.addEventListener('input', reset);
    rateInput.addEventListener('input', () => {
      rate = Number(rateInput.value) || 1;
      render();
    });

    setInterval(tickState, 180);
    reset();
  }

  /* Demo 2: Fixed vs Sliding Window Boundary Spike */
  const spikeBox = root.querySelector('[data-rl-spike]');
  if (spikeBox) {
    const spikeBtns = [...spikeBox.querySelectorAll('[data-rl-spike-mode]')];
    const badge = spikeBox.querySelector('[data-rl-spike-badge]');
    const leftLabel = spikeBox.querySelector('[data-rl-spike-left]');
    const rightLabel = spikeBox.querySelector('[data-rl-spike-right]');
    const caption = spikeBox.querySelector('[data-rl-spike-caption]');
    const logEl = spikeBox.querySelector('[data-rl-spike-log]');

    const renderSpike = (mode) => {
      spikeBox.dataset.mode = mode;
      for (const btn of spikeBtns) {
        const active = btn.dataset.rlSpikeMode === mode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      }
      if (mode === 'fixed') {
        badge.className = 'viz-badge viz-status--bad';
        badge.textContent = isEn ? '12 / 6 Allowed (2×!)' : 'ผ่านจริง 12 / 6 (2×!)';
        leftLabel.textContent = '6 req · 200 OK';
        rightLabel.textContent = '6 req · 200 OK';
        caption.textContent = isEn
          ? '12 requests accepted in 2 seconds! (2× Limit)'
          : '12 req ผ่านจริงใน 2 วินาที! (2× Limit)';
        logEl.className = 'viz-log is-bad';
        logEl.textContent = isEn
          ? 'Fixed Window forgets everything before 01:00, letting 12 requests slip through in 2 seconds.'
          : 'Fixed Window ลืมประวัติก่อน 01:00 ทันที ทำให้ปล่อยผ่าน 12 requests ภายใน 2 วินาที';
      } else {
        badge.className = 'viz-badge viz-status--good';
        badge.textContent = isEn ? '6 / 6 Allowed ✓' : 'ผ่านจริง 6 / 6 ✓';
        leftLabel.textContent = '6 req · 200 OK';
        rightLabel.textContent = '6 req · 429 BLOCK';
        caption.textContent = isEn
          ? 'Rolling 60s window blocks the 6 excess requests!'
          : 'หน้าต่างเลื่อน 60s บล็อก 6 คำขอส่วนเกินได้แม่นยำ!';
        logEl.className = 'viz-log is-good';
        logEl.textContent = isEn
          ? '✓ Sliding Window counts the 6 hits from 00:59 inside the rolling 60s window and returns 429 at 01:01.'
          : '✓ Sliding Window นับรวม 6 คำขอตอน 00:59 ในหน้าต่างย้อนหลัง 60 วินาที จึงตอบ 429 ทันทีตอน 01:01';
      }
    };

    for (const btn of spikeBtns) {
      btn.addEventListener('click', () => renderSpike(btn.dataset.rlSpikeMode));
    }
    renderSpike('fixed');
  }
}
