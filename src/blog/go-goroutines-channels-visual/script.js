const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';

  // Demo 1: Channel buffer
  const chBox = root.querySelector('[data-ch-demo]');
  if (chBox) {
    const capBtns = [...chBox.querySelectorAll('[data-ch-cap]')];
    const sendBtn = chBox.querySelector('[data-ch-send]');
    const recvBtn = chBox.querySelector('[data-ch-recv]');
    const tube = chBox.querySelector('[data-ch-tube]');
    const senderNode = chBox.querySelector('[data-ch-sender]');
    const senderState = chBox.querySelector('[data-ch-sender-state]');
    const recvCount = chBox.querySelector('[data-ch-recv-count]');
    const note = chBox.querySelector('[data-ch-note]');

    let cap = 2;
    let queue = [];
    let nextId = 1;
    let received = 0;
    let blocked = false;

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
      senderState.textContent = blocked
        ? isEn
          ? 'BLOCKED!'
          : 'ติดรอ!'
        : isEn
          ? 'Ready'
          : 'พร้อมส่ง';
      recvCount.textContent = isEn ? `Received: ${received}` : `รับแล้ว: ${received}`;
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
      if (cap === 0) {
        blocked = true;
        note.textContent = isEn
          ? 'Unbuffered (cap 0): Sender blocks until Receiver pulls it!'
          : 'Unbuffered (cap 0): ผู้ส่งจะค้างจนกว่า Receiver จะมารับ!';
      } else if (queue.length >= cap) {
        blocked = true;
        note.textContent = isEn
          ? `Buffer full (${cap}/${cap}): Sender blocks until a slot opens.`
          : `ท่อเต็ม (${cap}/${cap}): ผู้ส่งต้องรอให้มีที่ว่างก่อน`;
      } else {
        queue.push(nextId);
        nextId += 1;
        blocked = false;
        note.textContent = isEn
          ? `Queued! (${queue.length}/${cap}) Sender returns immediately.`
          : `หย่อนงานสำเร็จ (${queue.length}/${cap}) ผู้ส่งไปทำอย่างอื่นต่อได้ทันที`;
      }
      renderCh();
    });

    recvBtn.addEventListener('click', () => {
      if (cap === 0 && blocked) {
        blocked = false;
        received += 1;
        note.textContent = isEn
          ? 'Direct handoff complete! Sender unblocked.'
          : 'ส่งมอบมือถึงมือสำเร็จ! ผู้ส่งปลดล็อกแล้ว';
      } else if (queue.length > 0) {
        queue.shift();
        received += 1;
        blocked = false;
        note.textContent = isEn
          ? `Consumed 1 item (${queue.length}/${cap} left).`
          : `ดึงงานออก 1 ชิ้น (เหลือ ${queue.length}/${cap})`;
      } else {
        note.textContent = isEn ? 'Channel empty.' : 'ไม่มีงานในท่อ';
      }
      renderCh();
    });

    renderCh();
  }

  // Demo 2: Worker Pool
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
        (_, i) =>
          `<div class="pool-lane"><span class="pool-lane__label">Worker ${i + 1}</span><div class="pool-lane__track" data-lane="${i}"></div></div>`,
      ).join('');
    };

    const startPool = () => {
      clearTimers();
      initLanes();
      cancelled = false;
      done = 0;
      statEl.textContent = isEn ? 'Done 0 / 12' : 'เสร็จ 0 / 12';
      noteEl.textContent = isEn
        ? `Running 12 jobs across ${workerCount} goroutines...`
        : `กำลังรัน 12 งานด้วย ${workerCount} workers...`;

      const tracks = [...lanesEl.querySelectorAll('[data-lane]')];
      let nextJob = 0;

      const spawnWorker = (idx) => {
        if (cancelled || nextJob >= 12) return;
        const jobId = nextJob + 1;
        nextJob += 1;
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
            noteEl.textContent = isEn
              ? `All 12 jobs finished cleanly with ${workerCount} worker(s)!`
              : `ครบทั้ง 12 งานเรียบร้อยด้วย ${workerCount} worker(s)!`;
          } else {
            spawnWorker(idx);
          }
        }, 420);
        timers.push(t);
      };

      for (let i = 0; i < workerCount; i += 1) spawnWorker(i);
    };

    for (const b of nBtns) {
      b.addEventListener('click', () => {
        clearTimers();
        workerCount = Number(b.dataset.poolN);
        for (const x of nBtns) {
          const active = Number(x.dataset.poolN) === workerCount;
          x.classList.toggle('is-active', active);
          x.setAttribute('aria-pressed', String(active));
        }
        initLanes();
      });
    }

    startBtn.addEventListener('click', startPool);
    cancelBtn.addEventListener('click', () => {
      cancelled = true;
      clearTimers();
      noteEl.textContent = isEn
        ? `ctx.Done() fired — stopped cleanly at ${done}/12 jobs.`
        : `ctx.Done() ทำงาน — หยุดทุก worker สะอาดที่ ${done}/12 งาน`;
    });

    initLanes();
  }
}
