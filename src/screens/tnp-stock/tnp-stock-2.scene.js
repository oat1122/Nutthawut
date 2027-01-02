// TNP Stock: แผนผังคลัง 3 มิติและโหมดสแกนบาร์โค้ดมือถือ /m

export default {
  points: [
    {
      /* 1 โฟกัสชั้นวาง B2 และอัปเดตตัวเลขความจุในแผงรายละเอียดโซน */
      set(ui) {
        ui.cls('.iso-stage', '', 'is-zoomed-b2 is-updated');
        ui.cls('#rack-b2', '', 'is-focused is-pulsing is-updated');
        ui.cls('.rack', '', 'is-dimmed');
        ui.cls('#zone-inspector', '', 'is-updated');
        ui.cls('#zone-fill-bar', 'fill-72', 'fill-86 fill-62 is-confirmed');
        ui.text('#zone-fill-pct', '72%');
        ui.text('#zone-qty', '36 / 50 ม้วน');
        ui.text('#zone-updated', '14:32');
        ui.text('#b2-badge-text', 'B2 · 72%');
        ui.text('#b2-floor-label', 'B2 · 72%');
        ui.text('#zone-state-text', 'เลือกดูรายละเอียด');
      },
      async run(ui) {
        await ui.wait(240);
        await ui.click('#rack-b2', { still: true });
        ui.cls('.rack', 'is-dimmed');
        ui.cls('#rack-b2', 'is-focused is-pulsing', 'is-dimmed');
        ui.cls('.iso-stage', 'is-zoomed-b2');
        ui.cls('#zone-inspector', 'is-updated');
        ui.cls('#zone-fill-bar', 'fill-86', 'fill-72');
        ui.text('#zone-state-text', 'กำลังดู · B2');
        ui.text('#zone-qty', '43 / 50 ม้วน');
        ui.text('#zone-updated', '14:38');
        await Promise.all([
          ui.count('#zone-fill-pct', 86, { from: 72, ms: 620, fmt: (n) => `${Math.round(n)}%` }),
          ui.count('#b2-badge-text', 86, { from: 72, ms: 620, fmt: (n) => `B2 · ${Math.round(n)}%` }),
          ui.count('#b2-floor-label', 86, { from: 72, ms: 620, fmt: (n) => `B2 · ${Math.round(n)}%` }),
        ]);
        await ui.ring('#rack-b2', { pad: 4, hold: 700 });
        await ui.ring('#zone-inspector', { pad: 4, hold: 900 });
      },
    },
    {
      /* 2 สแกนบาร์โค้ด FAB-CT20-NV บน /m แล้วกดบันทึกตรวจนับ */
      set(ui) {
        ui.cls('#scanner', '', 'is-scanning is-scanned');
        ui.text('#scan-status', 'เล็งบาร์โค้ดในกรอบ');
        ui.cls('#scan-result', 'is-pending');
        ui.cls('#scan-qty-wrap', 'is-pending');
        ui.cls('#scan-confirm', '', 'is-saved');
        ui.text('#scan-confirm-label', 'บันทึกตรวจนับ');
        ui.cls('#scan-toast', '', 'is-visible');
        ui.cls('.iso-stage', '', 'is-updated');
        ui.cls('#rack-b2', 'is-focused', 'is-pulsing is-updated');
        ui.cls('#zone-fill-bar', 'fill-62', 'fill-72 fill-86 is-confirmed');
        ui.text('#zone-fill-pct', '62%');
        ui.text('#zone-qty', '31 / 50 ม้วน');
        ui.text('#zone-updated', '14:20');
        ui.text('#b2-badge-text', 'B2 · 62%');
        ui.text('#b2-floor-label', 'B2 · 62%');
        ui.text('#decoded-stock', 'ในระบบ 31 ม้วน');
        ui.text('#qty-preview', 'ยอดใหม่ 43 ม้วน');
      },
      async run(ui) {
        await ui.wait(220);
        ui.cls('#scanner', 'is-scanning');
        ui.text('#scan-status', 'กำลังสแกนบาร์โค้ด...');
        await ui.wait(1080);
        ui.cls('#scanner', 'is-scanned', 'is-scanning');
        ui.text('#scan-status', 'อ่านรหัสสำเร็จ · FAB-CT20-NV');
        ui.cls('#scan-result', '', 'is-pending');
        ui.cls('#scan-qty-wrap', '', 'is-pending');
        await ui.show('#scan-result', { from: 'up', ms: 320 });
        await ui.wait(260);
        await ui.click('#scan-confirm');
        ui.cls('#scan-confirm', 'is-saved');
        ui.text('#scan-confirm-label', 'บันทึกตรวจนับแล้ว');
        ui.cls('#scan-toast', 'is-visible');
        ui.cls('.iso-stage', 'is-updated');
        ui.cls('#rack-b2', 'is-updated');
        ui.cls('#zone-fill-bar', 'fill-86 is-confirmed', 'fill-62');
        ui.text('#zone-fill-pct', '86%');
        ui.text('#zone-qty', '43 / 50 ม้วน');
        ui.text('#zone-updated', 'เมื่อสักครู่');
        ui.text('#b2-badge-text', 'B2 · 86%');
        ui.text('#b2-floor-label', 'B2 · 86%');
        await ui.wait(140);
        await ui.ring('#scan-toast', { pad: 4, hold: 950 });
      },
    },
  ],
};
