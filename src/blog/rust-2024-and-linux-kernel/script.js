const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';

  const demo = root.querySelector('[data-rk-demo]');
  if (demo) {
    const layers = [...demo.querySelectorAll('[data-rk-step]')];
    const btns = [...demo.querySelectorAll('[data-rk-run]')];
    const badge = demo.querySelector('[data-rk-badge]');
    const note = demo.querySelector('[data-rk-note]');
    let timer = null;

    const reset = () => {
      for (const l of layers) l.classList.remove('is-active', 'is-ok', 'is-err');
    };

    const run = (mode) => {
      clearInterval(timer);
      reset();
      const seq = [0, 1, 2, 3, 2, 1, 0];
      let idx = 0;
      badge.textContent = mode === 'ok' ? 'Calling...' : 'Faulting...';
      badge.className = 'viz-badge';

      timer = setInterval(() => {
        reset();
        if (idx >= seq.length) {
          clearInterval(timer);
          if (mode === 'ok') {
            layers[0].classList.add('is-ok');
            badge.textContent = '✓ Result::Ok(())';
            badge.className = 'viz-badge viz-status--good';
            note.textContent = isEn
              ? 'Safe Rust driver received Result::Ok(()) cleanly.'
              : 'Safe Rust Driver ได้รับ Result::Ok(()) กลับอย่างปลอดภัย';
          } else {
            layers[0].classList.add('is-err');
            badge.textContent = '✗ Err(ENOMEM)';
            badge.className = 'viz-badge viz-status--bad';
            note.textContent = isEn
              ? 'C returned -ENOMEM; the abstraction converted it to Rust Result::Err(ENOMEM).'
              : 'C คืนค่า -ENOMEM แล้วชั้น Abstraction แปลงเป็น Result::Err(ENOMEM) ให้อัตโนมัติ';
          }
          return;
        }
        const step = seq[idx];
        layers[step].classList.add(mode === 'err' && idx >= 3 ? 'is-err' : 'is-active');
        idx += 1;
      }, 280);
    };

    for (const b of btns) b.addEventListener('click', () => run(b.dataset.rkRun));
  }

  const ed = root.querySelector('[data-rk-ed]');
  if (ed) {
    const btns = [...ed.querySelectorAll('[data-ed]')];
    const desc = ed.querySelector('[data-ed-desc]');
    const code = ed.querySelector('[data-ed-code]');
    const data = {
      async: {
        desc: isEn
          ? 'Async closures (async |x| { ... }) capture borrows cleanly across await points.'
          : 'รองรับ async |x| { ... } ที่ยืม borrow ข้าม await ได้ตรงใจขึ้น',
        snippet: 'let f = async |x: &str| {\n  fetch_item(x).await\n};',
      },
      let: {
        desc: isEn
          ? 'Chain multiple if let conditions cleanly with && without nested pyramids.'
          : 'ต่อเงื่อนไข if let หลายชั้นด้วย && ได้โดยไม่ต้องซ้อนปีกกาเป็นขั้นบันได',
        snippet: 'if let Some(user) = load()\n  && let Some(role) = user.role\n  && role == "admin" {\n  allow();\n}',
      },
      rpit: {
        desc: isEn
          ? 'impl Trait return types capture all in-scope lifetimes by default in Edition 2024.'
          : 'impl Trait ที่คืนค่าจะ capture lifetime ที่อยู่ใน scope โดยปริยายใน Edition 2024',
        snippet: 'fn items(list: &[String]) -> impl Iterator<Item = &str> {\n  list.iter().map(|s| s.as_str())\n}',
      },
    };

    const renderEd = (key) => {
      for (const b of btns) {
        const active = b.dataset.ed === key;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      }
      desc.textContent = data[key].desc;
      code.textContent = data[key].snippet;
    };

    for (const b of btns) b.addEventListener('click', () => renderEd(b.dataset.ed));
    renderEd('async');
  }
}
