export default {
  root: 'bruno-blood',
  summary: {
    th: 'แยกแอป desktop/cli ออกจาก 12 แพ็กเกจใน pkg/ พร้อมผล benchmark และชุดเทียบความเข้ากันได้',
    en: 'Separates desktop/cli apps from 12 packages in pkg/, plus benchmarks and compatibility suites',
  },
  reasons: [
    {
      title: {
        th: 'วาด UI บน GPU เอง ไม่พึ่ง Electron หรือ webview',
        en: 'Draw the UI on the GPU with zero Electron or webview',
      },
      why: {
        th: 'ตัด Chromium และ Node.js ออกทั้งชุด ทำให้เวลาเปิดลดเหลือ 126–143 ms และใช้แรมตอนว่างเพียง 58–60 MB เทียบกับ Bruno 4.4.0 ที่ 1,540 ms และ 351 MB',
        en: 'Removing Chromium and Node.js cuts interactive startup to 126–143 ms and idle RAM to 58–60 MB versus 1,540 ms and 351 MB in Bruno 4.4.0',
      },
      price: {
        th: 'ต้องสร้างวิดเจ็ต เลย์เอาต์ และการเชื่อมต่อระบบปฏิบัติการเองทั้งหมดใน pkg/widget และ pkg/mac',
        en: 'Every widget, layout engine and OS integration has to be built and maintained in pkg/widget and pkg/mac',
      },
    },
    {
      title: {
        th: 'ใช้ Lua เป็นสคริปต์แทนการฝัง JavaScript runtime',
        en: 'Use Lua scripting instead of embedding a JS runtime',
      },
      why: {
        th: 'Lua เบาและเรียกใช้ได้เร็วในแอป native ส่วนสคริปต์เดิมจาก Bruno หรือ Postman แปลงเข้ามาได้ผ่านตัวแปลง JS→Lua ใน pkg/convert',
        en: 'Lua stays tiny and fast inside a native binary, while existing Bruno or Postman scripts migrate via the JS-to-Lua converter in pkg/convert',
      },
      price: {
        th: 'JavaScript ขั้นสูงบางแบบแปลงเป็น Lua ตรง ๆ ไม่ได้ อาจต้องแก้มือหลังนำเข้า',
        en: 'Complex JavaScript scripts do not always translate cleanly to Lua and may need manual tweaks after import',
      },
    },
    {
      title: {
        th: 'เก็บคำขอเป็นไฟล์ .api และแยกความลับไปไว้ที่ Keychain',
        en: 'Keep requests as plain-text .api files and secrets in Keychain',
      },
      why: {
        th: 'ทีม review diff บน Git ได้เหมือนโค้ดทั่วไป และไม่เผลอ commit token หรือรหัสผ่านขึ้น repo',
        en: 'Teams can diff and review requests in Git like normal code without committing tokens or passwords',
      },
      price: {
        th: 'crypto และ TLS ของตัวยังเขียนในระยะต้นแบบและยังไม่ผ่านการตรวจสอบภายนอก จึงใช้กับข้อมูลทดสอบเท่านั้น',
        en: 'The crypto/TLS stack is still unaudited prototype code, so this client is intended strictly for test data',
      },
    },
  ],
  tree: [
    {
      name: 'apps/',
      note: {
        th: 'แอป 2 ตัวที่ใช้แกนกลางใน pkg/ ชุดเดียวกัน',
        en: 'Two apps built on the shared pkg/ core',
      },
      why: {
        th: 'แยกตัวติดต่อผู้ใช้แบบหน้าต่างกับโหมด CI ออกจากกัน แต่ใช้ runner และ protocol stack เดียวกันผลจึงตรงกัน',
        en: 'Keeps the GUI and CI runner separate while sharing the same execution engine so results match everywhere',
      },
      worksWith: ['pkg'],
      children: [
        {
          name: 'desktop/',
          note: {
            th: 'แอป macOS native วาดหน้าต่างด้วย GPU เอง ไม่มี Electron',
            en: 'Native macOS app with GPU-drawn UI and no Electron',
          },
          worksWith: ['pkg/mac', 'pkg/widget', 'pkg/request'],
        },
        {
          name: 'cli/',
          note: {
            th: 'ตัวรันชุดทดสอบสำหรับ CI และส่งออกรายงาน JUnit',
            en: 'Headless CI runner emitting JUnit test reports',
          },
          worksWith: ['pkg/runner', 'pkg/collection'],
        },
      ],
    },
    {
      name: 'pkg/',
      note: {
        th: 'แกนกลางภาษา Blood แยกเป็น 12 แพ็กเกจตามหน้าที่',
        en: 'Core Blood codebase split into 12 focused packages',
      },
      worksWith: ['apps', 'compat'],
      children: [
        {
          name: 'net/',
          note: {
            th: 'HTTP/1.1, HTTP/2, gRPC, WebSocket, SSE และ TLS 1.3',
            en: 'HTTP/1.1, HTTP/2, gRPC, WebSocket, SSE and TLS 1.3',
          },
          worksWith: ['pkg/request', 'pkg/mock', 'bench/results'],
        },
        {
          name: 'request/',
          note: {
            th: 'สร้างคำขอ ประกอบ header/body และจัดการ cookie',
            en: 'Builds requests, headers/bodies and manages cookies',
          },
          worksWith: ['pkg/net', 'pkg/script', 'pkg/model'],
        },
        {
          name: 'runner/',
          note: {
            th: 'DAG-ordered parallel runner และบันทึกผลโหลดสด',
            en: 'DAG-ordered parallel runner and live load-test metrics',
          },
          worksWith: ['pkg/request', 'pkg/script', 'apps/cli'],
        },
        {
          name: 'script/',
          note: {
            th: 'Lua runtime สำหรับสคริปต์ก่อนส่งและ assertion หลังตอบ',
            en: 'Lua runtime for pre-request scripts and test assertions',
          },
          worksWith: ['pkg/runner', 'pkg/convert'],
        },
        {
          name: 'convert/',
          note: {
            th: 'นำเข้า Bruno, Postman, Insomnia, OpenAPI, WSDL พร้อมตัวแปลง JS→Lua',
            en: 'Imports Bruno, Postman, Insomnia, OpenAPI, WSDL with JS-to-Lua conversion',
          },
          logo: 'openapiinitiative',
          worksWith: ['pkg/collection', 'pkg/script', 'compat'],
        },
        {
          name: 'collection/',
          note: {
            th: 'ต้นไม้ collection สภาพแวดล้อม และตัวแปร',
            en: 'Collection tree, environments and variable resolution',
          },
          worksWith: ['pkg/store', 'pkg/runner'],
        },
        {
          name: 'store/',
          note: {
            th: 'อ่านเขียนไฟล์ .api แบบข้อความธรรมดาและเชื่อม macOS Keychain',
            en: 'Plain-text .api file storage and macOS Keychain integration',
          },
          logo: 'git',
          worksWith: ['pkg/collection', 'pkg/mac'],
        },
        {
          name: 'mock/',
          note: {
            th: 'mock server ในเครื่องสำหรับจำลองปลายทางทดสอบ',
            en: 'Local mock server for testing endpoints',
          },
          worksWith: ['pkg/net', 'bench/results'],
        },
        {
          name: 'mac/',
          note: {
            th: 'ตัวเชื่อมระบบ macOS หน้าต่าง Keychain และเทอร์มินัล',
            en: 'macOS native bridge for windows, Keychain and terminal',
          },
          worksWith: ['apps/desktop', 'pkg/store', 'pkg/widget'],
        },
        {
          name: 'widget/',
          note: {
            th: 'วิดเจ็ต UI วาดบน GPU เอง พร้อม DevTools และกราฟโหลด',
            en: 'GPU-drawn UI widgets, DevTools and live load-test chart',
          },
          worksWith: ['apps/desktop', 'pkg/mac'],
        },
        {
          name: 'model/',
          note: {
            th: 'โครงสร้างข้อมูลกลางของคำขอ คำตอบ และรายงานผล',
            en: 'Shared data models for requests, responses and reports',
          },
          logo: 'json',
          worksWith: ['pkg/request', 'pkg/collection'],
        },
        {
          name: 'ai/',
          note: {
            th: 'ตัวช่วยเชื่อมต่อ GitHub Copilot provider สำหรับงานเขียนคำขอ',
            en: 'GitHub Copilot provider integration for request assistance',
          },
          worksWith: ['apps/desktop', 'pkg/request'],
        },
      ],
    },
    {
      name: 'bench/',
      note: {
        th: 'ชุดวัดความเร็วเทียบกับ Bruno 4.4.0 และทดสอบโหลดด้วย oha',
        en: 'Speed benchmarks vs Bruno 4.4.0 and oha load tests',
      },
      logo: 'markdown',
      why: {
        th: 'แยกสคริปต์และผลวัดออกมาเพื่อให้ตรวจสอบตัวเลขเวลาเปิด แรม และ throughput บน Apple M4 ย้อนหลังได้',
        en: 'Keeps scripts and measured reports separate so startup, RAM and Apple M4 throughput claims stay reproducible',
      },
      worksWith: ['pkg/net', 'pkg/runner'],
      children: [
        {
          name: 'results/',
          note: {
            th: 'รายงานผลวัด: 126–143 ms startup, 58–60 MB RAM, ~247K req/s HTTP/1.1',
            en: 'Recorded reports: 126–143 ms startup, 58–60 MB RAM, ~247K req/s HTTP/1.1',
          },
          logo: 'markdown',
          worksWith: ['README.md'],
        },
      ],
    },
    {
      name: 'compat/',
      note: {
        th: 'ชุดทดสอบความเข้ากันได้ของไฟล์ Bruno, Postman, Insomnia, OpenAPI และ WSDL',
        en: 'Compatibility fixtures for Bruno, Postman, Insomnia, OpenAPI and WSDL',
      },
      logo: 'openapiinitiative',
      worksWith: ['pkg/convert'],
    },
    {
      name: 'README.md',
      note: {
        th: 'ภาพรวมสถาปัตยกรรม ผล benchmark และคำเตือนด้านความปลอดภัย crypto/TLS',
        en: 'Architecture overview, benchmark summary and crypto/TLS security disclaimer',
      },
      logo: 'markdown',
      worksWith: ['bench/results'],
    },
  ],
};
