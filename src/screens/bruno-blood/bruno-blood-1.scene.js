// bruno-blood: Native macOS API client — collection tree, Lua request editor, response assertions

function setActiveItem(ui, fileKey, methodLabel, methodClass, scheme, path, crumb) {
  for (const item of ui.$$('.tree-item')) {
    if (item.dataset.file === fileKey) ui.cls(item, 'is-active');
    else ui.cls(item, '', 'is-active');
  }
  const pill = ui.$('.url-method');
  ui.text(pill, methodLabel);
  ui.cls(pill, methodClass, 'method-pill--post method-pill--grpc');
  ui.text('.url-scheme', scheme);
  ui.text('.url-path', path);
  ui.text('.file-crumb__text', crumb);
}

function setActiveTab(ui, tabKey) {
  for (const tab of ui.$$('.tab')) {
    if (tab.dataset.tab === tabKey) ui.cls(tab, 'is-active');
    else ui.cls(tab, '', 'is-active');
  }
  if (tabKey === 'lua') {
    ui.cls('.req-view--body', 'is-hidden');
    ui.cls('.req-view--lua', '', 'is-hidden');
  } else {
    ui.cls('.req-view--lua', 'is-hidden');
    ui.cls('.req-view--body', '', 'is-hidden');
  }
}

export default {
  points: [
    {
      /* 1 สลับไฟล์ .api ข้ามโปรโตคอล (HTTP -> gRPC) และชี้ป้าย plain-text Git / Keychain */
      async run(ui) {
        const grpcItem = ui.$('[data-file="quote-service"]');
        const postItem = ui.$('[data-file="create-order"]');
        await ui.wait(280);
        await ui.click(grpcItem);
        setActiveItem(
          ui,
          'quote-service',
          'gRPC',
          'method-pill--grpc',
          'grpc://',
          '/QuoteService/GetQuote',
          'grpc/quote-service.api',
        );
        await ui.wait(650);
        await ui.ring('.git-badge', { pad: 4, hold: 780 });
        await ui.ring('.key-row', { pad: 4, hold: 620 });
        await ui.click(postItem);
        setActiveItem(
          ui,
          'create-order',
          'POST',
          'method-pill--post',
          'https://',
          '/v2/orders',
          'orders/create-order.api',
        );
        await ui.rest();
      },
    },
    {
      /* 2 สลับแท็บไป Lua Tests ไล่ไฮไลต์คำสั่ง assert แล้วกด Send */
      async run(ui) {
        const luaTab = ui.$('[data-tab="lua"]');
        const sendBtn = ui.$('.send-btn');
        const sendLabel = ui.$('.send-label');
        const assertLines = ui.$$('[data-assert]');
        await ui.wait(240);
        await ui.click(luaTab);
        setActiveTab(ui, 'lua');
        await ui.wait(220);
        for (const line of assertLines) {
          ui.cls(line, 'is-lit');
          await ui.wait(300);
        }
        await ui.wait(240);
        await ui.click(sendBtn);
        ui.cls(sendBtn, 'is-sending');
        ui.text(sendLabel, 'Sending…');
        await ui.wait(650);
        ui.cls(sendBtn, '', 'is-sending');
        ui.text(sendLabel, 'Send');
        await ui.ring(sendBtn, { pad: 5, hold: 680 });
        await ui.rest();
      },
    },
    {
      /* 3 แสดงผลตอบกลับ 200 OK พร้อมนับเวลา 14 ms และตรวจ Lua assertion ทีละข้อ */
      set(ui) {
        ui.cls('.res-status', 'is-waiting');
        ui.text('.res-status', 'PENDING');
        ui.text('.res-latency', '0 ms');
        ui.cls('.res-json', 'is-dim');
        ui.cls('.assert-summary', 'is-pending');
        ui.text('.assert-summary', '0 / 3 pending');
        for (const row of ui.$$('.assert-row')) {
          ui.cls(row, 'is-pending', 'is-pass');
        }
      },
      async run(ui) {
        const rows = ui.$$('.assert-row');
        await ui.wait(260);
        ui.cls('.res-status', '', 'is-waiting');
        ui.text('.res-status', '200 OK');
        ui.cls('.res-json', '', 'is-dim');
        await ui.count('.res-latency', 14, {
          from: 0,
          ms: 520,
          fmt: (value) => `${Math.round(value)} ms`,
        });
        await ui.wait(160);
        for (let index = 0; index < rows.length; index++) {
          ui.cls(rows[index], 'is-pass', 'is-pending');
          ui.text('.assert-summary', `${index + 1} / 3 passed`);
          await ui.wait(320);
        }
        ui.cls('.assert-summary', '', 'is-pending');
        await ui.ring('.assert-summary', { pad: 5, hold: 900 });
      },
    },
  ],
};
