// The notes on the Blood page, shortened from .claude/knowledge in the buku repo. `error` is what the screen said.
// `more` are other errors from the same note, each with its fix.
export const bloodNotes = [
  {
    file: 'blood/router-limits.md',
    title: { th: 'คำขอเดียวช้า คนอื่นรอกันหมด', en: 'One slow request made everyone wait' },
    error: '2,712 ms',
    problem: {
      th: 'ตอนที่มีคำขอหนึ่งไปดึงหน้าเว็บ คำขออื่นค้างรอนานสุด 2,712 ms เพราะทุกคำขอทำงานอยู่บน event loop เดียวกัน',
      en: 'While one request was fetching a web page, the others waited up to 2,712 ms. They all ran on the same event loop.',
    },
    fix: {
      th: 'ผมย้ายคำขอที่อาจช้าไปให้ worker ทำ ตอนนี้คำขออื่นรอไม่เกิน 1.7 ms',
      en: 'I moved the requests that may be slow to a worker. Now the others wait 1.7 ms at most.',
    },
  },
  {
    file: 'blood/regex-vs-python.md',
    title: { th: 'ค้นภาษาไทยแล้วได้ผลไม่ตรงกับ Python', en: 'Thai searches did not match Python' },
    error: '\\w  \\b  $',
    problem: {
      th: 'ใช้ regex เดียวกันแต่ได้ผลคนละอย่าง แถมไม่มี error บอก สาเหตุคือ Blood นับสระกับวรรณยุกต์ไทยเป็นตัวอักษร ส่วน Python ไม่นับ',
      en: 'The same regex gave different results, and no error to go on. Blood counts Thai vowel and tone marks as letters. Python does not.',
    },
    fix: {
      th: 'ผมสร้างตารางตัวอักษรตามแบบ Python ให้ regex ใช้ แล้วแปลง syntax ก่อน compile',
      en: 'I built a table of letters the way Python counts them for the regex to use, and I translate the syntax before compiling.',
    },
  },
  {
    file: 'blood/layer-errors.md',
    title: { th: 'error ของ service และ layer', en: 'Errors from services and layers' },
    error: 'linear_not_consumed',
    problem: {
      th: 'compile ไม่ผ่านเวลา fork งานออกไป หรือเวลาเปิดเซิร์ฟเวอร์แล้วบรรทัดถัดไปมีโอกาสล้มเหลว ใน Blood ค่าบางชนิดต้องถูกใช้หรือปิดให้ครบ จะทิ้งไว้เฉยๆ ไม่ได้',
      en: 'The build stopped after a fork, or when a line after opening the server could fail. Some values in Blood have to be used up or closed. You cannot just drop them.',
    },
    fix: {
      th: 'สร้างเสร็จแล้วสั่งปิดด้วย defer ทันที และเปิดเซิร์ฟเวอร์เป็นอย่างสุดท้าย',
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
    title: { th: 'error ที่เจอบ่อยตอนเขียนโค้ด', en: 'Errors from everyday code' },
    error: 'view_escapes',
    problem: {
      th: 'ตัดข้อความหรือรายการมาแค่บางช่วง แล้วส่งออกจากฟังก์ชันไม่ได้ เพราะช่วงที่ตัดมายังชี้ไปที่ข้อมูลเดิม',
      en: 'I could not return a slice of a text or a list from a function, because the slice still points at the old data.',
    },
    fix: { th: 'คัดลอกด้วย clone หรือ to_vec ก่อนส่งออก', en: 'Copy it with clone or to_vec before returning it.' },
    more: [
      { error: 'untyped_literal', fix: { th: 'ใส่ชนิดที่ตัวเลขตัวแรก เช่น -1i64', en: 'Give the first number a type, such as -1i64' } },
      { error: 'duplicate_definition', fix: { th: 'ชื่อ priv ใช้ร่วมกันข้ามไฟล์ ต้องตั้งให้ไม่ซ้ำ', en: 'priv names are shared between files, so pick another' } },
      { error: '\\$ is not an escape', fix: { th: 'เขียน $ สองตัวติดกัน', en: 'Write the $ twice' } },
    ],
  },
  {
    file: 'blood/pkg-fetch.md',
    title: { th: 'เครื่องผม build ผ่าน แต่ clone ใหม่แล้วไม่ผ่าน', en: 'It built for me, but not from a fresh clone' },
    error: 'official dependency bsqlite path cannot be verified',
    problem: {
      th: 'package เก็บอยู่ใน cache ของแต่ละเครื่อง เครื่องผมเคยดึงมาแล้วเลยไม่เห็นปัญหา',
      en: 'Packages live in a cache on each computer. Mine had fetched them long ago, so I never saw the problem.',
    },
    fix: {
      th: 'ต้องสั่ง blood pkg fetch ก่อน build ครั้งแรก หลังจากนั้นผมลองคำสั่งใน README จากโฟลเดอร์ว่างทุกครั้ง',
      en: 'Run blood pkg fetch before the first build. I now try the README commands from an empty folder every time.',
    },
  },
  {
    file: 'ab-keepalive-hang.md',
    title: { th: 'เครื่องมือวัดความเร็วค้าง', en: 'The load tester froze' },
    error: 'apr_pollset_poll: The timeout specified has expired (70007)',
    problem: {
      th: 'ab ค้างทุกครั้งที่ใช้ keep-alive กับเซิร์ฟเวอร์ Blood ผมเดาว่าสองฝั่งเข้าใจ HTTP/1.0 ไม่ตรงกัน แต่ยังไม่ได้พิสูจน์',
      en: 'ab froze whenever it used keep-alive with the Blood server. My guess is that the two disagree about HTTP/1.0, but I have not proved it.',
    },
    fix: { th: 'เลยเขียนตัวยิงคำขอเล็กๆ ด้วยภาษา C มาใช้แทน', en: 'I wrote a small load tester in C and used that instead.' },
  },
  {
    file: 'macos-port-exhaustion.md',
    title: { th: 'วัดไปสักพักแล้ว port หมดเครื่อง', en: 'The computer ran out of ports' },
    error: "[Errno 49] Can't assign requested address",
    problem: {
      th: 'เซิร์ฟเวอร์ยังเปิดอยู่ แต่เริ่มวัดรอบถัดไปไม่ได้ macOS มี port ชั่วคราวราว 16,000 ช่อง และช่องที่เพิ่งปิดยังใช้ซ้ำไม่ได้ทันที',
      en: 'The server was still up, but the next round would not start. macOS has about 16,000 temporary ports, and a closed one cannot be used again right away.',
    },
    fix: {
      th: 'รอให้ port ว่างก่อนเริ่มรอบใหม่ และจำกัดจำนวนคำขอต่อรอบ',
      en: 'I wait for free ports before each round and limit the requests in it.',
    },
  },
  {
    file: 'flask-admin-navbar.md',
    title: { th: 'test ตกทั้งที่ไม่ได้แก้โค้ด', en: 'A test failed and I had not touched the code' },
    error: "At index 0 diff: '/buku/' != '/'",
    problem: {
      th: 'test เรื่อง reverse proxy ฝั่ง Python ตก เพราะ Flask-Admin 2.2.2 เปลี่ยนลิงก์ของโลโก้ และโปรเจกต์นี้ดึงรุ่นใหม่มาเสมอ',
      en: 'A reverse proxy test on the Python side failed. Flask-Admin 2.2.2 had changed the link of the logo, and this project always takes the newest version.',
    },
    fix: { th: 'ผมให้ test รับลิงก์ได้ทั้งสองแบบ จะได้ไม่ต้องล็อกเวอร์ชัน', en: 'I let the test accept both links, so the version does not have to be pinned.' },
  },
  {
    file: 'prompt-eof.md',
    title: { th: 'ถาม y/n แล้วพังตอนรันจาก cron', en: 'A yes or no question crashed under cron' },
    error: 'EOFError',
    problem: {
      th: 'โค้ดเรียก input() ตรงๆ พอรันจาก script หรือ cron ไม่มีใครพิมพ์ตอบ โปรแกรมก็พัง',
      en: 'The code called input() directly. Run from a script or cron there is nobody to type an answer, so the program crashed.',
    },
    fix: {
      th: 'ผมให้ทุกคำถามผ่านฟังก์ชันเดียวกัน ถ้าไม่มีคำตอบให้ถือว่าตอบ “ไม่”',
      en: 'Every question now goes through one function, and no answer counts as no.',
    },
  },
];
