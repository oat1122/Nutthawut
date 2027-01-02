export default {
  id: 'bruno-blood',
  name: 'bruno-blood',
  logo: 'openapiinitiative',
  status: 'prototype',
  statusLabel: { th: 'ต้นแบบโอเพนซอร์ส', en: 'Open-source prototype' },
  credit: {
    text: {
      th: 'โอเพนซอร์สบน GitHub (เขียนใหม่จาก Bruno 4.4.0)',
      en: 'Open-source on GitHub (rewritten from Bruno 4.4.0)',
    },
    href: 'https://github.com/oat1122/bruno-blood',
  },
  tag: {
    th: 'โปรแกรมทดสอบ API แบบ Native บน macOS ที่เขียนใหม่ด้วยภาษา Blood วาด UI ด้วย GPU เองโดยไม่ใช้ Electron',
    en: 'Native macOS API client rewritten from Bruno 4.4.0 in Blood with a GPU-drawn UI and no Electron',
  },
  question: {
    th: 'เครื่องมือทดสอบ API ต้องหนักระดับเบราว์เซอร์จริงหรือเปล่า',
    en: 'Does an API client really need to ship a whole browser?',
  },
  answer: {
    th: 'เขียนใหม่ด้วยภาษา Blood วาด UI บน GPU เอง ใช้แรมตอนว่างราว 60 MB และเปิดเร็วขึ้นราว 11 เท่า',
    en: 'Rewritten in Blood with a GPU-drawn UI: ~60 MB idle RAM and ~11× faster startup.',
  },
  problem: {
    th: 'API client ที่ทำงานบน Electron อย่าง Bruno 4.4.0 เปิดใช้งานราว 1.5 วินาที กินแรมตอนว่างราว 351 MB และรันชุดคำขอ 1,000 รายการ (เซิร์ฟเวอร์ตอบ 20 ms) ใช้เวลา 71 วินาที จึงทดลองเขียนใหม่ทั้งหมดในภาษา Blood (v0.0.26) เพื่อดูว่าภาษาใหม่นี้สร้างแอปเดสก์ท็อปที่เบาและเร็วได้จริงหรือไม่ — หมายเหตุด้านความปลอดภัย: ระบบเข้ารหัสและ TLS ยังไม่ผ่านการตรวจสอบจากผู้เชี่ยวชาญภายนอก จึงเหมาะสำหรับข้อมูลทดสอบเท่านั้น',
    en: 'Electron-based API clients such as Bruno 4.4.0 take ~1,540 ms to become interactive, sit at ~351 MB idle RAM and finish 1,000 requests (20 ms server) in 71 s. This project rewrites the client from scratch in Blood (v0.0.26) with no Electron, React, Node or webview. Security disclaimer: crypto/TLS has not yet been externally audited, so it is intended for test data only.',
  },
  built: {
    th: 'แยกโครงสร้างเป็น 12 แพ็กเกจใน pkg/ (ai, collection, convert, mac, mock, model, net, request, runner, script, store, widget) และ 2 แอปใน apps/ (cli, desktop) วาดหน้าต่างและวิดเจ็ตด้วย GPU ของเครื่องโดยตรง รองรับ Lua scripting, DAG runner แบบขนาน และทดสอบโหลดด้วย oha บน Apple M4 ได้ราว 247K req/s (HTTP/1.1) และ ~245K req/s (TLS 1.3) ที่ 1 worker, 50 connections, p50 ~0.19 ms',
    en: 'Organized into 12 packages under pkg/ (ai, collection, convert, mac, mock, model, net, request, runner, script, store, widget) and 2 apps under apps/ (cli, desktop). UI widgets render straight on the GPU with Lua scripting and a DAG-ordered parallel runner. In oha load tests on Apple M4, it reached ~247K req/s over HTTP/1.1 and ~245K req/s over TLS 1.3 (1 worker, 50 connections, p50 ~0.19 ms).',
  },
  audience: {
    th: 'นักพัฒนาที่อยากลอง API client แบบ native น้ำหนักเบา และคนที่สนใจภาษา Blood',
    en: 'Developers testing lightweight native API clients and anyone exploring the Blood language',
  },
  features: [
    {
      th: 'รองรับ HTTP/1.1, HTTP/2, GraphQL, gRPC, WebSocket และ Server-Sent Events (SSE) ในตัวเดียว',
      en: 'Supports HTTP/1.1, HTTP/2, GraphQL, gRPC, WebSocket and Server-Sent Events (SSE) natively',
    },
    {
      th: 'DAG-ordered parallel collection runner พร้อมกราฟโหลดสดและ CI CLI ที่ส่งออกรายงาน JUnit',
      en: 'DAG-ordered parallel collection runner with live load-test chart and a CI CLI emitting JUnit reports',
    },
    {
      th: 'เขียนสคริปต์และชุดทดสอบด้วย Lua พร้อมตัวแปลง JS→Lua นำเข้าจาก Bruno, Postman, Insomnia, OpenAPI และ WSDL',
      en: 'Lua scripting and assertions, plus a JS-to-Lua importer for Bruno, Postman, Insomnia, OpenAPI and WSDL',
    },
    {
      th: 'เก็บคำขอเป็นไฟล์ .api แบบข้อความธรรมดาที่เหมาะกับ Git และเก็บความลับไว้ใน macOS Keychain',
      en: 'Git-friendly plain-text .api request files with secrets stored in macOS Keychain',
    },
    {
      th: 'มี mock server ตัวจัดการ cookie เทอร์มินัล และ DevTools ในตัว ไม่พึ่ง Electron หรือ webview',
      en: 'Built-in mock server, cookie jar, terminal and DevTools with zero Electron or webview dependency',
    },
  ],
  stack: ['Blood', 'Lua', 'HTTP/2', 'gRPC', 'GraphQL', 'WebSocket', 'OpenAPI', 'TLS 1.3', 'macOS Keychain'],
  tools: [],
  flow: [
    {
      label: '.api Files',
      text: {
        th: 'ไฟล์ข้อความธรรมดาเหมาะกับ Git ส่วนความลับเก็บใน macOS Keychain',
        en: 'Git-friendly plain text; secrets live in macOS Keychain',
      },
    },
    {
      label: 'Lua Scripts',
      text: {
        th: 'รันสคริปต์ก่อนส่งและตรวจคำตอบหลังได้ผลลัพธ์',
        en: 'Runs pre-request setup and post-response assertions',
      },
    },
    {
      label: 'DAG Runner',
      text: {
        th: 'เรียงลำดับตาม dependency และยิงงานที่อิสระขนานกัน',
        en: 'Orders dependencies and executes independent requests in parallel',
      },
    },
    {
      label: 'Native Net',
      text: {
        th: 'HTTP/1.1, HTTP/2, gRPC, GraphQL, WebSocket และ SSE ผ่าน TLS 1.3',
        en: 'HTTP/1.1, HTTP/2, gRPC, GraphQL, WebSocket and SSE over TLS 1.3',
      },
    },
    {
      label: 'UI / JUnit',
      text: {
        th: 'วาดหน้าจอบน GPU ในแอป หรือออกรายงาน JUnit ใน CI CLI',
        en: 'Draws frames on the GPU in desktop app or emits JUnit in CI CLI',
      },
    },
  ],
  facts: [
    { value: '816', text: { th: 'commit ในคลังโอเพนซอร์ส', en: 'commits in the public repo' } },
    {
      value: '126–143 ms',
      text: {
        th: 'เวลาเปิดแบบ cold/warm เทียบ Bruno 4.4.0 ที่ 1,540 ms (เร็วขึ้น ~11×)',
        en: 'cold/warm interactive startup vs Bruno 4.4.0 at 1,540 ms (~11× faster)',
      },
    },
    {
      value: '58–60 MB',
      text: {
        th: 'แรมตอนว่าง เทียบ Bruno 4.4.0 ที่ 351 MB (เบาลง ~6×)',
        en: 'idle RAM vs Bruno 4.4.0 at 351 MB (~6× lighter)',
      },
    },
    {
      value: '1.4 s',
      text: {
        th: 'รัน 1,000 คำขอ (เซิร์ฟเวอร์ 20 ms) เทียบ Bruno 4.4.0 ที่ 71 s (เร็วขึ้น ~50×)',
        en: 'for 1,000 requests (20 ms server) vs Bruno 4.4.0 at 71 s (~50× faster)',
      },
    },
  ],
  screens: [
    {
      id: 'bruno-blood-1',
      title: {
        th: 'หน้าส่ง Request และทดสอบสคริปต์ Lua แบบ Native',
        en: 'Native request studio and Lua test runner',
      },
      points: [
        {
          area: [1.56, 9.5, 19.38, 86.0],
          text: {
            th: 'ต้นไม้ไฟล์ .api แบบข้อความธรรมดา|รองรับ HTTP/2, GraphQL, gRPC, WebSocket และ SSE',
            en: 'Plain-text .api collection tree covering HTTP/2, GraphQL, gRPC, WebSocket and SSE',
          },
        },
        {
          area: [22.5, 9.5, 75.94, 42.0],
          text: {
            th: 'แถบแก้ไขคำขอ (POST ตัวอย่าง example.com)|พร้อมสคริปต์ Lua ก่อนส่ง',
            en: 'Request editor bar (POST mock https://api.example.com/v2/orders) and Lua pre-script',
          },
        },
        {
          area: [22.5, 53.5, 75.94, 42.0],
          text: {
            th: 'ผลลัพธ์ 200 OK ใน 14 ms|แสดง JSON และผลตรวจ Lua assertion',
            en: 'Response viewer (200 OK, 14 ms, JSON body and Lua assertion checks)',
          },
        },
      ],
    },
    {
      id: 'bruno-blood-2',
      title: {
        th: 'รัน Load Test เทียบผลความเร็วกับ Bruno 4.4.0',
        en: 'Parallel runner and benchmarks vs Bruno 4.4.0',
      },
      points: [
        {
          area: [18.75, 11.25, 79.38, 42.0],
          text: {
            th: 'กราฟเทียบ Bruno 4.4.0|เวลาเปิด แรมตอนว่าง และ 1,000 คำขอ',
            en: 'Benchmark bars vs Bruno 4.4.0: startup, idle RAM and 1,000 requests',
          },
        },
        {
          area: [18.75, 55.75, 79.38, 39.5],
          text: {
            th: 'บันทึกความเร็วของ DAG parallel runner|และสถานะรายงาน JUnit สำหรับ CI',
            en: 'DAG parallel runner live throughput log and JUnit CI report status',
          },
        },
      ],
    },
  ],
  screenNote: {
    th: 'ตัวเลข benchmark มาจาก bench/results/ จริงใน repo ส่วนคำขอในหน้าจอใช้ข้อมูลตัวอย่าง example.com (crypto/TLS ยังไม่ผ่าน audit ภายนอก)',
    en: 'Benchmark figures come from bench/results/ in the repo; request payloads use mock example.com data (crypto/TLS not yet externally audited).',
  },
};
