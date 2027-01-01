const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const chBox = root.querySelector('[data-ch-demo]');
  if (chBox) {
    const capBtns = [...chBox.querySelectorAll('[data-ch-cap]')];
    const autoBtn = chBox.querySelector('[data-ch-auto]');
    const autoLabel = chBox.querySelector('[data-ch-auto-label]');
    const sendBtn = chBox.querySelector('[data-ch-send]');
    const recvBtn = chBox.querySelector('[data-ch-recv]');
    const tube = chBox.querySelector('[data-ch-tube]');
    const senderNode = chBox.querySelector('[data-ch-sender]');
    const senderState = chBox.querySelector('[data-ch-sender-state]');
    const recvCount = chBox.querySelector('[data-ch-recv-count]');
    const note = chBox.querySelector('[data-ch-note]');

    let cap = 2;
    let queue = [1];
    let nextId = 2;
    let received = 0;
    let blocked = false;
    let autoTimer = null;

    const renderCh = () => {
      for (const b of capBtns) {
        const active = Number(b.dataset.chCap) === cap;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      }
      if (cap === 0) {
        tube.innerHTML = `<span class="ch-slot${blocked ? ' is-filled' : ''}">${blocked ? 'WAIT' : 'SYNC'}</span>`;
      } else {
        tube.innerHTML = Array.from({ length: cap }, (_, i) => {
          const item = queue[i];
          return `<span class="ch-slot${item ? ' is-filled' : ''}">${item ? `J${item}` : '·'}</span>`;
        }).join('');
      }
      senderNode.classList.toggle('is-blocked', blocked);
      senderState.textContent = blocked ? (isEn ? 'BLOCKED!' : 'ติดรอ!') : isEn ? 'Ready' : 'พร้อมส่ง';
      recvCount.textContent = isEn ? `Received: ${received}` : `รับแล้ว: ${received}`;
    };

    const doSend = () => {
      if (cap === 0) {
        blocked = true;
        note.className = 'viz-log is-bad';
        note.textContent = isEn ? 'Unbuffered (cap=0): Sender waits for Receiver!' : 'Unbuffered (cap=0): ผู้ส่งต้องรอ Receiver ทันที!';
      } else if (queue.length >= cap) {
        blocked = true;
        note.className = 'viz-log is-bad';
        note.textContent = isEn ? `Buffer FULL (${cap}/${cap}) — Sender BLOCKED.` : `ท่อเต็ม (${cap}/${cap}) — ผู้ส่งโดนบล็อกชั่วคราว`;
      } else {
        queue.push(nextId++);
        blocked = false;
        note.className = 'viz-log is-good';
        note.textContent = isEn ? `Queued job (${queue.length}/${cap}) — Sender stays free.` : `หย่อนงานสำเร็จ (${queue.length}/${cap}) — Sender ไม่ต้องรอ`;
      }
      renderCh();
    };

    const doRecv = () => {
      if (cap === 0 && blocked) {
        blocked = false;
        received += 1;
        note.className = 'viz-log is-good';
        note.textContent = isEn ? 'Handoff complete! Sender unblocked.' : 'ส่งมอบมือถึงมือสำเร็จ! ปลดล็อกผู้ส่งแล้ว';
      } else if (queue.length > 0) {
        queue.shift();
        received += 1;
        blocked = false;
        note.className = 'viz-log';
        note.textContent = isEn ? `Received 1 job (${queue.length}/${cap} remaining).` : `รับงานออก 1 ชิ้น (เหลือ ${queue.length}/${cap})`;
      }
      renderCh();
    };

    const stopAuto = () => {
      clearInterval(autoTimer);
      autoTimer = null;
      autoBtn.classList.remove('is-playing');
      autoBtn.setAttribute('aria-pressed', 'false');
      autoLabel.textContent = isEn ? 'Auto-run' : 'วิ่งอัตโนมัติ';
    };

    const startAuto = () => {
      if (autoTimer) return;
      autoBtn.classList.add('is-playing');
      autoBtn.setAttribute('aria-pressed', 'true');
      autoLabel.textContent = isEn ? 'Auto-running' : 'กำลังวิ่งสด';
      let step = 0;
      autoTimer = setInterval(() => {
        if (step % 3 === 2 || (cap > 0 && queue.length >= cap)) doRecv();
        else doSend();
        step += 1;
      }, 1150);
    };

    for (const b of capBtns) {
      b.addEventListener('click', () => {
        cap = Number(b.dataset.chCap);
        queue = queue.slice(0, cap);
        blocked = false;
        renderCh();
      });
    }
    sendBtn.addEventListener('click', () => {
      stopAuto();
      doSend();
    });
    recvBtn.addEventListener('click', () => {
      stopAuto();
      doRecv();
    });
    autoBtn.addEventListener('click', () => (autoTimer ? stopAuto() : startAuto()));

    renderCh();
    if (!reduceMotion) startAuto();
    else stopAuto();
  }

  const poolBox = root.querySelector('[data-pool-demo]');
  if (poolBox) {
    const nBtns = [...poolBox.querySelectorAll('[data-pool-n]')];
    const startBtn = poolBox.querySelector('[data-pool-start]');
    const cancelBtn = poolBox.querySelector('[data-pool-cancel]');
    const lanesEl = poolBox.querySelector('[data-pool-lanes]');
    const statEl = poolBox.querySelector('[data-pool-stat]');
    const noteEl = poolBox.querySelector('[data-pool-note]');
    let workerCount = 2;
    let timers = [];
    let cancelled = false;
    let done = 0;

    const clearTimers = () => {
      for (const t of timers) clearTimeout(t);
      timers = [];
    };

    const initLanes = () => {
      lanesEl.innerHTML = Array.from(
        { length: workerCount },
        (_, i) => `<div class="pool-lane"><span class="pool-lane__label">W${i + 1}</span><div class="pool-lane__track" data-lane="${i}"></div></div>`,
      ).join('');
    };

    const startPool = () => {
      clearTimers();
      initLanes();
      cancelled = false;
      done = 0;
      statEl.textContent = isEn ? 'Done 0 / 12' : 'เสร็จ 0 / 12';
      noteEl.className = 'viz-log';
      noteEl.textContent = isEn ? `Dispatching 12 jobs across ${workerCount} goroutines...` : `กำลังกระจาย 12 งานลง ${workerCount} goroutines...`;

      const tracks = [...lanesEl.querySelectorAll('[data-lane]')];
      let nextJob = 0;
      const runOne = (idx) => {
        if (cancelled || nextJob >= 12) return;
        const jobId = ++nextJob;
        const chip = document.createElement('span');
        chip.className = 'pool-job is-running';
        chip.textContent = `J${jobId}`;
        tracks[idx].append(chip);
        const t = setTimeout(() => {
          if (cancelled) return;
          chip.classList.remove('is-running');
          done += 1;
          statEl.textContent = isEn ? `Done ${done} / 12` : `เสร็จ ${done} / 12`;
          if (done === 12) {
            noteEl.className = 'viz-log is-good';
            noteEl.textContent = isEn ? `✓ Finished 12/12 jobs with ${workerCount} workers.` : `✓ จบครบ 12/12 งานด้วย ${workerCount} workers`;
          } else runOne(idx);
        }, reduceMotion ? 40 : 400);
        timers.push(t);
      };
      for (let i = 0; i < workerCount; i += 1) runOne(i);
    };

    for (const b of nBtns) {
      b.addEventListener('click', () => {
        workerCount = Number(b.dataset.poolN);
        for (const x of nBtns) {
          const active = Number(x.dataset.poolN) === workerCount;
          x.classList.toggle('is-active', active);
          x.setAttribute('aria-pressed', String(active));
        }
        startPool();
      });
    }
    startBtn.addEventListener('click', startPool);
    cancelBtn.addEventListener('click', () => {
      cancelled = true;
      clearTimers();
      noteEl.className = 'viz-log is-bad';
      noteEl.textContent = isEn ? `ctx.Done() fired — stopped cleanly at ${done}/12.` : `ctx.Done() ทำงาน — หยุดสะอาดที่ ${done}/12 งาน`;
    });

    startPool();
  }
}
