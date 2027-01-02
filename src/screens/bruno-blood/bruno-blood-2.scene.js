// bruno-blood: Apple M4 benchmarks vs Bruno 4.4.0 & DAG parallel collection runner with oha throughput

export default {
  points: [
    {
      /* 1 แสดงแท่งเทียบประสิทธิภาพจริง Startup / Idle RAM / 1,000 req batch */
      set(ui) {
        ui.cls('.bar-fill', 'is-empty');
        ui.cls('.speed-badge', 'is-dim');
        ui.text('.val-blood-start', '0 ms');
        ui.text('.val-bruno-start', '0 ms');
        ui.text('.val-blood-ram', '0 MB');
        ui.text('.val-bruno-ram', '0 MB');
        ui.text('.val-blood-batch', '0.0 s');
        ui.text('.val-bruno-batch', '0 s');
      },
      async run(ui) {
        const fullBars = ui.$$('.bar--bruno-full');
        await ui.wait(220);

        ui.cls(['.bar--blood-start', fullBars[0]], '', 'is-empty');
        await Promise.all([
          ui.count('.val-blood-start', 143, {
            from: 0,
            ms: 620,
            fmt: (n) => (n < 126 ? `${Math.round(n)} ms` : `126–${Math.round(n)} ms`),
          }),
          ui.count('.val-bruno-start', 1540, {
            from: 0,
            ms: 720,
            fmt: (n) => `${Math.round(n).toLocaleString('en-US')} ms`,
          }),
        ]);
        ui.cls('.badge-start', '', 'is-dim');
        await ui.wait(160);

        ui.cls(['.bar--blood-ram', fullBars[1]], '', 'is-empty');
        await Promise.all([
          ui.count('.val-blood-ram', 60, {
            from: 0,
            ms: 620,
            fmt: (n) => (n < 58 ? `${Math.round(n)} MB` : `58–${Math.round(n)} MB`),
          }),
          ui.count('.val-bruno-ram', 351, {
            from: 0,
            ms: 720,
            fmt: (n) => `${Math.round(n)} MB`,
          }),
        ]);
        ui.cls('.badge-ram', '', 'is-dim');
        await ui.wait(160);

        ui.cls(['.bar--blood-batch', fullBars[2]], '', 'is-empty');
        await Promise.all([
          ui.count('.val-blood-batch', 1.4, {
            from: 0,
            ms: 620,
            fmt: (n) => `${n.toFixed(1)} s`,
          }),
          ui.count('.val-bruno-batch', 71, {
            from: 0,
            ms: 820,
            fmt: (n) => `${Math.round(n)} s`,
          }),
        ]);
        ui.cls('.badge-batch', '', 'is-dim');
        await ui.wait(160);
        await ui.ring('.badge-batch', { pad: 6, hold: 950 });
      },
    },
    {
      /* 2 ไล่รัน DAG ตามลำดับ dependency วาดกราฟ throughput แล้วชี้รายงาน JUnit XML */
      set(ui) {
        ui.cls('.dag-node', 'is-pending', 'is-done is-running');
        ui.cls('.wire', '', 'is-done');
        ui.cls('.progress-fill', 'is-empty');
        ui.text('.runner-count', '0 / 1,000');
        ui.cls('.chart-area', 'is-hidden');
        ui.cls('.chart-dot', 'is-hidden');
        ui.cls('.chart-line', 'is-hidden');
      },
      async run(ui) {
        const auth = ui.$('[data-node="auth"]');
        const order = ui.$('[data-node="order"]');
        const stock = ui.$('[data-node="stock"]');
        const invoice = ui.$('[data-node="invoice"]');
        const wire1 = ui.$$('[data-wire="1"]');
        const wire2 = ui.$$('[data-wire="2"]');

        await ui.wait(220);
        ui.cls(auth, 'is-running', 'is-pending');
        await ui.wait(280);
        ui.cls(auth, 'is-done', 'is-running');
        ui.cls(wire1, 'is-done');

        ui.cls('.chart-line', '', 'is-hidden');
        const chartRun = ui.draw('.chart-line', { ms: 960 });
        const countRun = ui.count('.runner-count', 1000, {
          from: 0,
          ms: 1050,
          fmt: (n) => `${Math.round(n).toLocaleString('en-US')} / 1,000`,
        });
        ui.cls('.progress-fill', '', 'is-empty');

        ui.cls([order, stock], 'is-running', 'is-pending');
        await ui.wait(360);
        ui.cls([order, stock], 'is-done', 'is-running');
        ui.cls(wire2, 'is-done');

        ui.cls(invoice, 'is-running', 'is-pending');
        await ui.wait(340);
        ui.cls(invoice, 'is-done', 'is-running');

        await Promise.all([chartRun, countRun]);
        ui.cls('.chart-area', '', 'is-hidden');
        ui.cls('.chart-dot', '', 'is-hidden');
        await ui.wait(220);
        await ui.ring('.ci-badge', { pad: 5, hold: 950 });
      },
    },
  ],
};
