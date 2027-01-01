const root = document.querySelector('[data-post-body]');

if (root) {
  const isEn = document.documentElement.lang === 'en';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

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
      if (reduceMotion) {
        layers[0].classList.add(mode === 'ok' ? 'is-ok' : 'is-err');
        badge.textContent = mode === 'ok' ? '✓ Result::Ok(())' : '✗ Err(ENOMEM)';
        badge.className = `viz-badge ${mode === 'ok' ? 'viz-status--good' : 'viz-status--bad'}`;
        return;
      }
      const seq = [0, 1, 2, 3, 2, 1, 0];
      let idx = 0;
      badge.textContent = mode === 'ok' ? 'Tracing call...' : 'Fault injected...';
      badge.className = 'viz-badge';
      note.className = 'viz-log';
      note.textContent = isEn ? 'Crossing Rust ↔ C FFI boundary...' : 'กำลังส่งคำสั่งข้ามเส้น Rust ↔ C FFI...';

      timer = setInterval(() => {
        reset();
        if (idx >= seq.length) {
          clearInterval(timer);
          if (mode === 'ok') {
            layers[0].classList.add('is-ok');
            badge.textContent = '✓ Result::Ok(())';
            badge.className = 'viz-badge viz-status--good';
            note.className = 'viz-log is-good';
            note.textContent = isEn ? '✓ Driver received Result::Ok(()) cleanly.' : '✓ Driver ได้รับ Result::Ok(()) กลับอย่างปลอดภัย';
          } else {
            layers[0].classList.add('is-err');
            badge.textContent = '✗ Err(ENOMEM)';
            badge.className = 'viz-badge viz-status--bad';
            note.className = 'viz-log is-bad';
            note.textContent = isEn ? '✗ C returned -ENOMEM → wrapped into Err(ENOMEM).' : '✗ C คืน -ENOMEM → Abstraction แปลงเป็น Err(ENOMEM) ทันที';
          }
          return;
        }
        layers[seq[idx]].classList.add(mode === 'err' && idx >= 3 ? 'is-err' : 'is-active');
        idx += 1;
      }, 280);
    };

    for (const b of btns) b.addEventListener('click', () => run(b.dataset.rkRun));
    run('ok');
  }

  const ed = root.querySelector('[data-rk-ed]');
  if (ed) {
    const btns = [...ed.querySelectorAll('[data-ed]')];
    const oldEl = ed.querySelector('[data-ed-old]');
    const newEl = ed.querySelector('[data-ed-new]');
    const desc = ed.querySelector('[data-ed-desc]');
    const data = {
      async: {
        old: '|x: &str| async move {\n  // clone needed for borrow\n  fetch(x.to_owned()).await\n}',
        next: 'async |x: &str| {\n  // captures borrow cleanly\n  fetch(x).await\n}',
        desc: isEn ? 'Async closures capture borrows cleanly across .await points.' : 'Async closure ยืม borrow ข้าม .await ได้โดยไม่ต้อง clone พร่ำเพรื่อ',
      },
      let: {
        old: 'if let Some(u) = load() {\n  if let Some(r) = u.role {\n    if r == "admin" { ok(); }\n  }\n}',
        next: 'if let Some(u) = load()\n  && let Some(r) = u.role\n  && r == "admin" {\n  ok();\n}',
        desc: isEn ? 'Flat let-chains eliminate deeply nested pyramids.' : 'ตัดปีกกาซ้อนหลายชั้นให้เหลือบล็อกเดียวอ่านง่าย',
      },
      rpit: {
        old: 'fn items(l: &[String])\n  -> impl Iterator<Item=&str> + \'_ {\n  l.iter().map(|s| s.as_str())\n}',
        next: 'fn items(l: &[String])\n  -> impl Iterator<Item=&str> {\n  l.iter().map(|s| s.as_str())\n}\n// Or narrow explicitly with + use<\'a>',
        desc: isEn ? 'impl Trait captures all in-scope lifetimes by default in Edition 2024; narrow with use<..> when needed.' : 'impl Trait capture lifetime ที่อยู่ใน scope อัตโนมัติใน Edition 2024 และคุมเจาะจงได้ด้วย use<..>',
      },
      extern: {
        old: 'extern "C" {\n  fn foo(x: i32) -> i32;\n  static BAR: u32;\n}',
        next: 'unsafe extern "C" {\n  pub safe fn get_ver() -> u32;\n  pub unsafe fn foo(x: i32) -> i32;\n}',
        desc: isEn ? 'Edition 2024 forces explicit unsafe on extern blocks and lets you mark safe FFI symbols individually.' : 'Edition 2024 บังคับเขียน unsafe บน extern block ชัดเจน และระบุรายฟังก์ชันได้ว่าอันไหน safe จริง',
      },
    };
    const renderEd = (key) => {
      for (const b of btns) {
        const active = b.dataset.ed === key;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      }
      oldEl.textContent = data[key].old;
      newEl.textContent = data[key].next;
      desc.textContent = data[key].desc;
    };
    for (const b of btns) b.addEventListener('click', () => renderEd(b.dataset.ed));
    renderEd('async');
  }
}
