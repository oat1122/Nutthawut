// npm run lighthouse: builds dist/, serves it with gzip & caching matching GitHub Pages,
// and audits key pages on Desktop and Mobile with Lighthouse.
// Zero impact on scripts/build.mjs and scripts/test.mjs (which stay dependency-free for CI).
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { gzipSync } from 'node:zlib';
import * as chromeLauncher from 'chrome-launcher';
import lighthouse from 'lighthouse';
import { site } from '../src/content/site.js';
import { output, root } from './lib/files.mjs';

const BASE = new URL(site.url).pathname;
const DEFAULT_URLS = [
  '/',
  '/en/',
  '/work/',
  '/work/erp/',
  '/freelance/',
  '/blood/',
  '/blog/',
  '/blog/css-container-queries-interactive/',
];

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
};

const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.json', '.md', '.txt', '.xml', '.svg']);

function parseArgs(argv) {
  const args = new Set(argv);
  const urlsArg = argv.find((a) => a.startsWith('--urls='));
  const desktopOnly = args.has('--desktop');
  const mobileOnly = args.has('--mobile');
  const modes =
    desktopOnly && !mobileOnly
      ? ['desktop']
      : mobileOnly && !desktopOnly
        ? ['mobile']
        : ['mobile', 'desktop'];
  const urls = urlsArg
    ? urlsArg
        .slice('--urls='.length)
        .split(',')
        .map((u) => u.trim())
        .filter(Boolean)
        .map((u) => (u.startsWith('/') ? u : `/${u}`))
    : DEFAULT_URLS;
  return {
    modes,
    urls,
    save: args.has('--save'),
    noBuild: args.has('--no-build'),
  };
}

function findChromePath() {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  return candidates.find((p) => existsSync(p));
}

const build = () =>
  new Promise((resolve, reject) => {
    spawn(process.execPath, [join(root, 'scripts/build.mjs')], { stdio: 'inherit' }).on('exit', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Build failed with code ${code}`));
    });
  });

function fileFor(pathname) {
  const rel = normalize(decodeURIComponent(pathname.slice(BASE.length)));
  if (rel.startsWith('..')) return null;
  const file = join(output, rel);
  if (existsSync(file) && statSync(file).isFile()) return file;
  const index = join(file, 'index.html');
  return existsSync(index) ? index : null;
}

function startServer() {
  return new Promise((resolve) => {
    const server = createServer(async (req, res) => {
      try {
        const reqUrl = new URL(req.url, 'http://127.0.0.1');
        const { pathname, searchParams } = reqUrl;
        if (pathname === '/robots.txt') {
          const robots = await readFile(join(output, 'robots.txt'));
          res.writeHead(200, {
            'content-type': 'text/plain; charset=utf-8',
            'cache-control': 'public, max-age=600',
          });
          res.end(robots);
          return;
        }
        if (!pathname.startsWith(BASE)) {
          res.writeHead(302, { location: BASE }).end();
          return;
        }
        const found = fileFor(pathname);
        if (!pathname.endsWith('/') && found?.endsWith('index.html') && !pathname.endsWith('.html')) {
          res.writeHead(301, { location: `${pathname}/` }).end();
          return;
        }
        const file = found ?? join(output, '404.html');
        const type = extname(file).toLowerCase();
        const raw = await readFile(file);
        const acceptGzip = /\bgzip\b/.test(req.headers['accept-encoding'] ?? '');
        const shouldGzip = acceptGzip && COMPRESSIBLE.has(type) && raw.length >= 256;
        const body = shouldGzip ? gzipSync(raw) : raw;
        const isVersionedAsset = searchParams.has('v');
        const cacheControl =
          isVersionedAsset && type !== '.html'
            ? 'public, max-age=31536000, immutable'
            : 'public, max-age=600';
        const headers = {
          'content-type': TYPES[type] ?? 'application/octet-stream',
          'cache-control': cacheControl,
          vary: 'Accept-Encoding',
        };
        if (shouldGzip) headers['content-encoding'] = 'gzip';
        res.writeHead(found ? 200 : 404, headers);
        res.end(body);
      } catch (err) {
        res.writeHead(500).end(String(err));
      }
    });
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, origin: `http://127.0.0.1:${port}` });
    });
  });
}

const scoreOf = (cat) => (cat?.score == null ? 'N/A' : Math.round(cat.score * 100));
const displayMs = (audit) => {
  if (!audit) return '—';
  const v = audit.numericValue;
  if (typeof v !== 'number') return audit.displayValue ?? '—';
  return v >= 1000 ? `${(v / 1000).toFixed(2)}s` : `${Math.round(v)}ms`;
};
const displayCls = (audit) => (typeof audit?.numericValue === 'number' ? audit.numericValue.toFixed(3) : '—');
const slugOf = (url) => (url === '/' ? 'home' : url.replace(/^\/|\/$/g, '').replace(/\//g, '_'));

function configFor(mode) {
  if (mode === 'desktop') {
    return {
      extends: 'lighthouse:default',
      settings: {
        formFactor: 'desktop',
        screenEmulation: {
          mobile: false,
          width: 1350,
          height: 940,
          deviceScaleFactor: 1,
          disabled: false,
        },
        throttling: {
          rttMs: 40,
          throughputKbps: 10240,
          cpuSlowdownMultiplier: 1,
          requestLatencyMs: 0,
          downloadThroughputKbps: 0,
          uploadThroughputKbps: 0,
        },
        emulatedUserAgent:
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      },
    };
  }
  return { extends: 'lighthouse:default' };
}

async function runAudit() {
  const opts = parseArgs(process.argv.slice(2));
  if (!opts.noBuild) {
    console.log('Building dist/...');
    await build();
  }

  const { server, origin } = await startServer();
  const chromePath = findChromePath();
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const saveDir = join(root, '.lighthouse', timestamp);
  if (opts.save) mkdirSync(saveDir, { recursive: true });

  let chrome;
  const rows = [];
  const findings = [];

  try {
    chrome = await chromeLauncher.launch({
      ...(chromePath ? { chromePath } : {}),
      chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
    });

    for (const url of opts.urls) {
      const fullUrl = `${origin}${BASE}${url.slice(1)}`;
      for (const mode of opts.modes) {
        process.stdout.write(`Auditing ${url} [${mode}]... `);
        const result = await lighthouse(
          fullUrl,
          {
            port: chrome.port,
            output: opts.save ? ['json', 'html'] : 'json',
            logLevel: 'error',
            onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
          },
          configFor(mode),
        );
        const lhr = result.lhr;
        const row = {
          url,
          mode,
          perf: scoreOf(lhr.categories.performance),
          a11y: scoreOf(lhr.categories.accessibility),
          bp: scoreOf(lhr.categories['best-practices']),
          seo: scoreOf(lhr.categories.seo),
          fcp: displayMs(lhr.audits['first-contentful-paint']),
          lcp: displayMs(lhr.audits['largest-contentful-paint']),
          tbt: displayMs(lhr.audits['total-blocking-time']),
          cls: displayCls(lhr.audits['cumulative-layout-shift']),
          si: displayMs(lhr.audits['speed-index']),
        };
        rows.push(row);
        console.log(
          `Perf=${row.perf} A11y=${row.a11y} BP=${row.bp} SEO=${row.seo} FCP=${row.fcp} LCP=${row.lcp} TBT=${row.tbt} CLS=${row.cls}`,
        );

        if (opts.save) {
          const baseName = `${slugOf(url)}-${mode}`;
          const [jsonOut, htmlOut] = Array.isArray(result.report) ? result.report : [result.report, null];
          writeFileSync(join(saveDir, `${baseName}.json`), jsonOut);
          if (htmlOut) writeFileSync(join(saveDir, `${baseName}.html`), htmlOut);
        }

        // Collect failing / sub-1.0 audits for non-perf categories and top perf opportunities
        const issues = [];
        for (const catKey of ['seo', 'accessibility', 'best-practices']) {
          const cat = lhr.categories[catKey];
          for (const ref of cat.auditRefs) {
            const audit = lhr.audits[ref.id];
            if (!audit || audit.score === null || audit.score === 1) continue;
            if (audit.scoreDisplayMode === 'manual' || audit.scoreDisplayMode === 'notApplicable') continue;
            const detail =
              audit.details?.items
                ?.slice(0, 3)
                .map((it) => it.node?.selector || it.node?.snippet || it.url || it.reason || it.description || '')
                .filter(Boolean)
                .join(' ; ') ?? '';
            issues.push({
              cat: catKey,
              id: ref.id,
              score: audit.score,
              title: audit.title,
              display: audit.displayValue ?? '',
              detail: detail.slice(0, 220),
            });
          }
        }

        const perfOpps = lhr.categories.performance.auditRefs
          .map((ref) => ({ id: ref.id, audit: lhr.audits[ref.id] }))
          .filter(
            ({ audit }) =>
              audit &&
              audit.score !== null &&
              audit.score < 0.95 &&
              audit.scoreDisplayMode !== 'informative' &&
              audit.scoreDisplayMode !== 'notApplicable',
          )
          .map(({ id, audit }) => ({
            id,
            score: audit.score,
            title: audit.title,
            display: audit.displayValue ?? '',
            wastedMs: audit.details?.overallSavingsMs ?? audit.metricSavings?.LCP ?? 0,
            wastedBytes: audit.details?.overallSavingsBytes ?? 0,
          }))
          .sort((a, b) => b.wastedMs - a.wastedMs || b.wastedBytes - a.wastedBytes)
          .slice(0, 8);

        if (issues.length || perfOpps.length) {
          findings.push({ url, mode, issues, perfOpps });
        }
      }
    }
  } finally {
    if (chrome) await chrome.kill();
    server.close();
  }

  console.log('\n| URL | Mode | Perf | A11y | BP | SEO | FCP | LCP | TBT | CLS | SI |');
  console.log('| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');
  for (const r of rows) {
    console.log(
      `| ${r.url} | ${r.mode} | ${r.perf} | ${r.a11y} | ${r.bp} | ${r.seo} | ${r.fcp} | ${r.lcp} | ${r.tbt} | ${r.cls} | ${r.si} |`,
    );
  }

  if (findings.length) {
    console.log('\n## Findings (sub-1.0 audits & top perf opportunities)');
    for (const f of findings) {
      console.log(`\n### ${f.url} [${f.mode}]`);
      for (const i of f.issues) {
        console.log(
          `- [${i.cat}] \`${i.id}\` (${Math.round(i.score * 100)}): ${i.title}${i.display ? ` — ${i.display}` : ''}${i.detail ? ` | ${i.detail}` : ''}`,
        );
      }
      for (const p of f.perfOpps) {
        console.log(
          `- [perf] \`${p.id}\` (${Math.round(p.score * 100)}): ${p.title}${p.display ? ` — ${p.display}` : ''}${p.wastedBytes ? ` (~${(p.wastedBytes / 1024).toFixed(0)} KB)` : ''}`,
        );
      }
    }
  }

  if (opts.save) {
    writeFileSync(join(saveDir, 'summary.json'), JSON.stringify({ rows, findings }, null, 2));
    console.log(`\nSaved reports to ${saveDir}`);
  }
}

runAudit().catch((err) => {
  console.error(err);
  process.exit(1);
});
