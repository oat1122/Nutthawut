const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';

  const race = root.querySelector('[data-ts-race]');
  if (race) {
    const sizeBtns = [...race.querySelectorAll('[data-ts-size]')];
    const startBtn = race.querySelector('[data-ts-go]');
    const barGo = race.querySelector('[data-ts-bar-go]');
    const barJs = race.querySelector('[data-ts-bar-js]');
    const timeGo = race.querySelector('[data-ts-time-go]');
    const timeJs = race.querySelector('[data-ts-time-js]');
    const scales = {
      small: { go: 0.4, js: 4.0 },
      medium: { go: 1.0, js: 10.0 },
      vscode: { go: 7.5, js: 77.8 },
    };
    let size = 'medium';
    let raf = 0;

    const updateLabels = () => {
      timeGo.textContent = `~${scales[size].go.toFixed(1)}s`;
      timeJs.textContent = `~${scales[size].js.toFixed(1)}s`;
    };

    for (const b of sizeBtns) {
      b.addEventListener('click', () => {
        size = b.dataset.tsSize;
        for (const x of sizeBtns) {
          const active = x.dataset.tsSize === size;
          x.classList.toggle('is-active', active);
          x.setAttribute('aria-pressed', String(active));
        }
        cancelAnimationFrame(raf);
        barGo.style.width = '0%';
        barJs.style.width = '0%';
        updateLabels();
      });
    }

    startBtn.addEventListener('click', () => {
      cancelAnimationFrame(raf);
      const start = performance.now();
      const goDur = 450;
      const jsDur = 4500;
      const tick = (now) => {
        const el = now - start;
        const pGo = Math.min(100, (el / goDur) * 100);
        const pJs = Math.min(100, (el / jsDur) * 100);
        barGo.style.width = `${pGo.toFixed(1)}%`;
        barJs.style.width = `${pJs.toFixed(1)}%`;
        if (el < jsDur) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    updateLabels();
  }

  const whyBox = root.querySelector('[data-ts-why]');
  if (whyBox) {
    const btns = [...whyBox.querySelectorAll('[data-why]')];
    const title = whyBox.querySelector('[data-why-title]');
    const text = whyBox.querySelector('[data-why-text]');
    const items = {
      ast: {
        t: isEn ? 'Cyclic AST Graphs' : 'โครงสร้าง AST แบบวนลูป (Cyclic Graph)',
        p: isEn
          ? 'TypeScript’s compiler relies on interconnected cyclic AST structures that map naturally to Go without rewriting the entire architecture.'
          : 'Compiler เดิมของ TypeScript มี node อ้างอิงข้ามกันไปมามาก Go ช่วยย้ายโครงสร้างนี้ได้ตรงไปตรงมา',
      },
      gc: {
        t: isEn ? 'GC Ergonomics for Compilers' : 'GC เหมาะกับข้อมูลต้นไม้ซับซ้อน',
        p: isEn
          ? 'Allocating and freeing millions of short-lived compiler nodes is far simpler in a garbage-collected native language.'
          : 'การจัดการ node จำนวนมหาศาลใน compiler ดูแลง่ายและลดความซับซ้อนเมื่อมี garbage collector',
      },
      port: {
        t: isEn ? 'Faithful 1:1 Semantics' : 'พอร์ต logic เดิมได้ 1:1',
        p: isEn
          ? 'Keeping the port close to the original JS codebase preserves 100% conformance with existing TypeScript behavior.'
          : 'โครงสร้างโค้ดที่ใกล้เคียงของเดิมทำให้ผ่าน conformance test ของ TypeScript ได้ครบถ้วน',
      },
      mt: {
        t: isEn ? 'Shared-Memory Goroutines' : 'Goroutines ตรวจไฟล์ขนานหลายคอร์',
        p: isEn
          ? 'Unlike single-threaded Node.js, Go parses, binds, and type-checks across CPU cores simultaneously.'
          : 'ต่างจาก Node.js แบบเธรดเดียว Go กระจายงาน parse, bind และ type-check ลงทุกคอร์ได้พร้อมกัน',
      },
    };
    for (const b of btns) {
      b.addEventListener('click', () => {
        const k = b.dataset.why;
        for (const x of btns) {
          const active = x.dataset.why === k;
          x.classList.toggle('is-active', active);
          x.setAttribute('aria-pressed', String(active));
        }
        title.textContent = items[k].t;
        text.textContent = items[k].p;
      });
    }
  }
}
