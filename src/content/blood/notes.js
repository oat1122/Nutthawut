// The notes on the Blood page, shortened from .claude/knowledge in the buku repo. `error` is what the screen said.
// `more` are other errors from the same note, each with its fix.
export const bloodNotes = [
  {
    file: 'blood/router-limits.md',
    title: { th: 'คำขอช้าตัวเดียว ทำทั้งเซิร์ฟเวอร์ค้าง', en: 'One slow request froze the whole server' },
    error: '2,712 ms',
    symptom: {
      th: 'ระหว่างที่มีคำขอหนึ่งไปดึงหน้าเว็บ คำขออื่นต้องรอนานถึง 2,712 ms',
      en: 'While one request fetched a web page, the others waited up to 2,712 ms.',
    },
    cause: { th: 'ทุกคำขอทำงานบน event loop เดียวกัน', en: 'Every request ran on the same event loop.' },
    fix: {
      th: 'ส่งคำขอที่อาจช้าไปให้ worker คำขออื่นจึงรอไม่เกิน 1.7 ms',
      en: 'Requests that may be slow go to a worker. The others now wait 1.7 ms at most.',
    },
  },
  {
    file: 'blood/regex-vs-python.md',
    title: { th: 'ค้นภาษาไทยได้ผลไม่เหมือน Python', en: 'Thai searches did not match Python' },
    error: '\\w  \\b  $',
    symptom: {
      th: 'ค้นด้วย regex เดียวกันแล้วได้ผลต่างจาก Python โดยไม่มี error',
      en: 'The same regex gave other results than Python, without any error.',
    },
    cause: {
      th: 'Blood นับสระและวรรณยุกต์ไทยเป็นตัวอักษร แต่ Python ไม่นับ',
      en: 'Blood counts Thai vowel and tone marks as letters. Python does not.',
    },
    fix: {
      th: 'สร้างตารางตัวอักษรตามแบบ Python แล้วส่งให้ regex ใช้ และแปลง syntax ก่อน compile',
      en: 'I build a table of letters the way Python does, hand it to the regex, and translate the syntax first.',
    },
  },
  {
    file: 'blood/layer-errors.md',
    title: { th: 'error ของ service และ layer', en: 'Errors of services and layers' },
    error: 'linear_not_consumed',
    symptom: {
      th: 'compile ไม่ผ่านเมื่อ fork งานออกไป หรือเมื่อเปิดเซิร์ฟเวอร์แล้วบรรทัดถัดไปอาจล้มเหลว',
      en: 'The build stops after a fork, or when a line after opening the server may fail.',
    },
    cause: {
      th: 'ค่าบางชนิดใน Blood ต้องถูกใช้หรือปิดให้ครบเสมอ ห้ามทิ้งไว้เฉยๆ',
      en: 'Some values in Blood must always be used up or closed. They cannot be dropped.',
    },
    fix: {
      th: 'สั่งปิดด้วย defer ทันทีหลังสร้าง และเปิดเซิร์ฟเวอร์เป็นขั้นสุดท้าย',
      en: 'Close it with defer right after making it, and open the server last.',
    },
    more: [
      { error: 'cannot_mutate_immutable_borrow', fix: { th: 'เก็บค่าที่ต้องแก้ไว้ใน Mutex', en: 'Keep what changes in a Mutex' } },
      { error: 'ambiguous_provider', fix: { th: 'ใช้ layer เดี่ยวแทนชุดรวม', en: 'Use a single layer instead of a bundle' } },
      { error: 'worker_violation', fix: { th: 'อ่านค่าก่อน แล้วส่งเป็นค่าเข้าไป', en: 'Read the value first and pass it in' } },
    ],
  },
  {
    file: 'blood/syntax-errors.md',
    title: { th: 'error ที่เจอตอนเขียนโค้ดทั่วไป', en: 'Errors from everyday code' },
    error: 'view_escapes',
    symptom: {
      th: 'ตัดข้อความหรือรายการมาบางช่วง แล้วส่งออกจากฟังก์ชันไม่ได้',
      en: 'Part of a text or a list could not leave the function that cut it.',
    },
    cause: {
      th: 'ช่วงที่ตัดมาเป็นแค่มุมมองของข้อมูลเดิม ไม่ใช่ข้อมูลของตัวเอง',
      en: 'The part is only a view of the old data. It does not own anything.',
    },
    fix: { th: 'คัดลอกเป็นค่าของตัวเองก่อนด้วย clone หรือ to_vec', en: 'Copy it first with clone or to_vec.' },
    more: [
      { error: 'untyped_literal', fix: { th: 'ใส่ชนิดที่ตัวเลขตัวแรก เช่น -1i64', en: 'Give the first number a type, such as -1i64' } },
      { error: 'duplicate_definition', fix: { th: 'ชื่อ priv ใช้ร่วมกันข้ามไฟล์ ต้องตั้งให้ไม่ซ้ำ', en: 'priv names are shared between files, so pick another' } },
      { error: '\\$ is not an escape', fix: { th: 'เขียน $ สองตัวติดกัน', en: 'Write the $ twice' } },
    ],
  },
  {
    file: 'blood/pkg-fetch.md',
    title: { th: 'เครื่องผม build ผ่าน แต่เครื่องใหม่ไม่ผ่าน', en: 'It built on my computer, but not on a new one' },
    error: 'official dependency bsqlite path cannot be verified',
    symptom: { th: 'clone ใหม่แล้ว build ไม่ผ่านทันที', en: 'A fresh clone would not build.' },
    cause: {
      th: 'package อยู่ใน cache ของแต่ละเครื่อง เครื่องที่เคยดึงแล้วจึงไม่เห็นปัญหา',
      en: 'Packages live in a cache on each computer, so one that had fetched them never saw the problem.',
    },
    fix: {
      th: 'สั่ง blood pkg fetch ก่อน build ครั้งแรก และลองคำสั่งใน README จากโฟลเดอร์ว่างเสมอ',
      en: 'Run blood pkg fetch before the first build, and always try the README from an empty folder.',
    },
  },
  {
    file: 'ab-keepalive-hang.md',
    title: { th: 'เครื่องมือวัดความเร็วค้าง', en: 'The load tester froze' },
    error: 'apr_pollset_poll: The timeout specified has expired (70007)',
    symptom: { th: 'ab ค้างทุกครั้งที่ใช้ keep-alive กับเซิร์ฟเวอร์ Blood', en: 'ab froze whenever it used keep-alive with the Blood server.' },
    cause: {
      th: 'ยังไม่พิสูจน์ คาดว่าสองฝั่งเข้าใจ HTTP/1.0 ไม่ตรงกัน',
      en: 'Not proven. I think the two disagree about HTTP/1.0.',
    },
    fix: { th: 'เขียนตัวยิงคำขอเล็กๆ ด้วยภาษา C มาใช้แทน', en: 'I wrote a small load tester in C.' },
  },
  {
    file: 'macos-port-exhaustion.md',
    title: { th: 'วัดไปสักพักแล้ว port หมดเครื่อง', en: 'The computer ran out of ports' },
    error: "[Errno 49] Can't assign requested address",
    symptom: { th: 'รอบถัดไปเริ่มไม่ได้ ทั้งที่เซิร์ฟเวอร์ยังเปิดอยู่', en: 'The next round could not start, although the server was running.' },
    cause: {
      th: 'macOS มี port ชั่วคราวราว 16,000 ช่อง และยังกันช่องที่เพิ่งปิดไว้อีกพักหนึ่ง',
      en: 'macOS has about 16,000 temporary ports and holds on to closed ones for a while.',
    },
    fix: { th: 'รอให้ port ว่างก่อนเริ่มรอบใหม่ และจำกัดจำนวนคำขอต่อรอบ', en: 'Wait for free ports before each round, and limit the requests.' },
  },
  {
    file: 'flask-admin-navbar.md',
    title: { th: 'test ตกทั้งที่ไม่ได้แก้โค้ด', en: 'A test failed although no code had changed' },
    error: "At index 0 diff: '/buku/' != '/'",
    symptom: { th: 'test เรื่อง reverse proxy ฝั่ง Python ตก', en: 'A reverse proxy test on the Python side failed.' },
    cause: {
      th: 'Flask-Admin 2.2.2 เปลี่ยนลิงก์ของโลโก้ และโปรเจกต์รับรุ่นใหม่เสมอ',
      en: 'Flask-Admin 2.2.2 changed the link of the logo, and the project always takes the newest version.',
    },
    fix: { th: 'ให้ test รับลิงก์ได้ทั้งสองแบบ โดยไม่ต้องล็อกเวอร์ชัน', en: 'The test accepts both links, so the version stays free.' },
  },
  {
    file: 'prompt-eof.md',
    title: { th: 'ถาม y/n แล้วพัง เมื่อไม่มีคนนั่งตอบ', en: 'A yes or no question crashed with nobody there' },
    error: 'EOFError',
    symptom: { th: 'โปรแกรมพังเมื่อรันจาก script หรือ cron', en: 'The program crashed when run from a script or cron.' },
    cause: { th: 'เรียก input() ตรงๆ โดยไม่เผื่อว่าจะไม่มีใครพิมพ์', en: 'It called input() without expecting that nobody would type.' },
    fix: { th: 'ถามผ่านฟังก์ชันกลาง ถ้าไม่มีคำตอบให้นับเป็น “ไม่”', en: 'All questions go through one function, and no answer counts as no.' },
  },
];
