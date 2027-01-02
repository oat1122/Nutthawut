// TNP Stock: ภาพรวม KPI, บัญชีเคลื่อนไหว append-only และการซ่อนต้นทุนตามสิทธิ์
import { html } from '../../js/core/html.js';
import { whole } from '../../js/stage/scene-parts.js';

const bahtWhole = (number) => `฿${whole(number)}`;

const NEW_MOVEMENT_ROW = html`
  <tr class="is-new">
    <td>
      <span class="mv mv--in">IN</span>
    </td>
    <td>
      <div class="sku-cell">
        <code>FAB-CT20-NV</code>
        <span>ผ้าคอตตอน 20s กรมท่า</span>
      </div>
    </td>
    <td class="num qty qty--in">+12 ม้วน</td>
    <td class="num bal">296</td>
    <td class="actor">สมชาย (คลัง)</td>
    <td class="num time">14:38</td>
  </tr>
`;

export default {
  points: [
    {
      /* 1 ตัวชี้วัดหลัก 4 ใบวิ่งขึ้นพร้อมเน้นเตือนสินค้าใกล้หมด */
      set(ui) {
        ui.text('#kpi-low', '0');
        ui.text('#kpi-pending', '0');
        ui.text('#kpi-moves', '0');
        ui.text('#kpi-value', '฿0');
        ui.cls('.kpi__sub', 'is-muted');
        ui.cls('.kpi--low', '', 'is-alert-pulse');
      },
      async run(ui) {
        await ui.wait(220);
        await Promise.all([
          ui.count('#kpi-low', 7, { ms: 680 }),
          ui.count('#kpi-pending', 12, { ms: 720 }),
          ui.count('#kpi-moves', 84, { ms: 800 }),
          ui.count('#kpi-value', 1284500, { ms: 880, fmt: bahtWhole }),
        ]);
        ui.cls('.kpi__sub', '', 'is-muted');
        ui.cls('.kpi--low', 'is-alert-pulse');
        await ui.wait(160);
        await ui.ring('.kpi--low', { pad: 4, hold: 950 });
      },
    },
    {
      /* 2 เพิ่มแถวใหม่ใน stock_movements แบบ append-only และขยับตัวนับวันนี้ */
      set(ui) {
        ui.text('#kpi-moves', '84');
        ui.cls('#kpi-moves-card', '', 'is-bumped');
        ui.cls('#ledger-lock', '', 'is-active');
      },
      async run(ui) {
        await ui.wait(240);
        const row = ui.add('#ledger-body', NEW_MOVEMENT_ROW);
        await Promise.all([
          ui.show(row, { from: 'left', ms: 420 }),
          ui.count('#kpi-moves', 85, { from: 84, ms: 420 }),
        ]);
        ui.cls('#kpi-moves-card', 'is-bumped');
        await ui.ring(row, { pad: 2, hold: 700 });
        ui.cls('#ledger-lock', 'is-active');
        await ui.ring('#ledger-lock', { pad: 5, hold: 950 });
      },
    },
    {
      /* 3 สลับบทบาทเป็นพนักงานฝ่ายผลิตแล้วซ่อนต้นทุนและมูลค่ารวมด้วยคลาส CSS */
      set(ui) {
        ui.cls('#role-btn-mgr', 'is-active');
        ui.cls('#role-btn-prod', '', 'is-active');
        ui.cls('#role-panel', '', 'is-redacted');
        ui.cls('#kpi-value-card', '', 'is-redacted');
        ui.cls('#perm-banner', '', 'is-restricted');
        ui.text('#perm-status', 'สิทธิ์เต็ม: แสดงราคาทุนและมูลค่ารวม');
        ui.text('#topbar-role-label', 'ผู้จัดการ');
      },
      async run(ui) {
        await ui.wait(260);
        await ui.click('#role-btn-prod');
        ui.cls('#role-btn-mgr', '', 'is-active');
        ui.cls('#role-btn-prod', 'is-active');
        ui.cls('#role-panel', 'is-redacted');
        ui.cls('#kpi-value-card', 'is-redacted');
        ui.cls('#perm-banner', 'is-restricted');
        ui.text('#perm-status', 'จำกัดสิทธิ์: ปิดบังราคาทุนทั้งหมด');
        ui.text('#topbar-role-label', 'พนักงานฝ่ายผลิต');
        await ui.show('.rbac .cost-mask', { from: 'fade', ms: 260, gap: 45 });
        await ui.wait(120);
        await ui.ring('#first-mask', { pad: 5, hold: 850 });
        await ui.ring('#panel-total-mask', { pad: 5, hold: 850 });
      },
    },
  ],
};
