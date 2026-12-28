#!/usr/bin/env node
// فحص التحميل الحقيقي في متصفح — من غير أي حزم خارجية (Chrome + CDP مباشرة).
//
// بيجاوب على سؤالين مش بيبانوا في الفحص الثابت:
//   1) هل فيه نداء شبكة (نفس الموقع) بيرجع 404/410 وقت تحميل الصفحة؟
//   2) هل فيه نص ظاهر على الشاشة خطه أصغر من 12px بعد الحساب الفعلي؟
//
// استخدام:
//   node tools/render-check.mjs --base https://samisaleh875-ai.github.io/ [--pages 8] [--json out.json]
//   node tools/render-check.mjs --list urls.txt --base URL
//
// الخروج: 0 = نضيف، 1 = فيه أعطال، 3 = مفيش متصفح (تخطّي، مش عطل).

import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = { base: null, pages: 6, json: null, list: null, minFont: 12, waitMs: 1500, verbose: false };
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--base') opt.base = args[++i];
  else if (a === '--pages') opt.pages = parseInt(args[++i], 10);
  else if (a === '--json') opt.json = args[++i];
  else if (a === '--list') opt.list = args[++i];
  else if (a === '--min-font') opt.minFont = parseFloat(args[++i]);
  else if (a === '--wait') opt.waitMs = parseInt(args[++i], 10);
  else if (a === '--verbose') opt.verbose = true;
  else { console.error('وسيط غير معروف: ' + a); process.exit(2); }
}
if (!opt.base) { console.error('لازم --base'); process.exit(2); }

function findChrome() {
  const cands = [
    process.env.CHROME_BIN,
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/opt/google/chrome/chrome',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    path.join(os.homedir(), '.cache/ms-playwright/chromium/chrome-linux/chrome'),
  ].filter(Boolean);
  for (const c of cands) if (existsSync(c)) return c;
  return null;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const chrome = findChrome();
  if (!chrome) {
    console.error('SKIP: مفيش Chrome على الجهاز — فحص التحميل اتخطّى (مش عطل).');
    process.exit(3);
  }

  const base = opt.base.endsWith('/') ? opt.base : opt.base + '/';
  const origin = new URL(base).origin;
  let urls = [];
  if (opt.list) {
    urls = readFileSync(opt.list, 'utf8').split('\n').map((s) => s.trim()).filter(Boolean);
  } else {
    // الرئيسية + صفحات الأقسام الأساسية من sitemap
    urls = [base];
    try {
      const res = await fetch(base + 'sitemap.xml', { headers: { 'User-Agent': 'JannatPublishGate/1.0' } });
      if (res.ok) {
        const s = await res.text();
        const locs = [...s.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) => m[1]);
        const shallow = locs.filter((u) => {
          try { const p = new URL(u).pathname; return p.split('/').filter(Boolean).length <= 1; } catch { return false; }
        });
        for (const u of shallow) if (!urls.includes(u)) urls.push(u);
      }
    } catch { /* سيب الرئيسية بس */ }
    urls = urls.slice(0, Math.max(1, opt.pages));
  }

  const port = 9400 + Math.floor(Math.random() * 300);
  const profile = path.join(os.tmpdir(), 'jannat-render-' + process.pid);
  mkdirSync(profile, { recursive: true });
  const child = spawn(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage',
    '--no-first-run', '--no-default-browser-check', '--disable-extensions',
    '--hide-scrollbars', '--window-size=390,844',
    '--remote-debugging-port=' + port, '--user-data-dir=' + profile, 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  let chromeErr = '';
  child.stderr.on('data', (d) => { chromeErr += d.toString(); });

  const cleanup = () => { try { child.kill('SIGKILL'); } catch { /* ignore */ } };
  process.on('exit', cleanup);

  let ready = false;
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch('http://127.0.0.1:' + port + '/json/version');
      if (r.ok) { ready = true; break; }
    } catch { /* لسه */ }
    await sleep(250);
  }
  if (!ready) {
    console.error('SKIP: المتصفح ما قامش — فحص التحميل اتخطّى (مش عطل).\n' + chromeErr.slice(-400));
    cleanup();
    process.exit(3);
  }

  const faults = [];
  const pagesReport = [];

  for (const url of urls) {
    const target = await (await fetch('http://127.0.0.1:' + port + '/json/new?' + encodeURIComponent(url), { method: 'PUT' })).json();
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    const net = [];
    let loadFired = false;
    let consoleErrors = [];
    let docStatus = null;
    let msgId = 0;
    const pending = new Map();

    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const id = ++msgId;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });

    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    ws.onmessage = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) {
        const p = pending.get(m.id); pending.delete(m.id);
        if (m.error) p.reject(new Error(JSON.stringify(m.error))); else p.resolve(m.result);
        return;
      }
      if (m.method === 'Network.responseReceived') {
        const r = m.params.response;
        let sameOrigin = false;
        try { sameOrigin = new URL(r.url).origin === origin; } catch { /* ignore */ }
        if (sameOrigin) net.push({ url: r.url, status: r.status, type: m.params.type });
      } else if (m.method === 'Page.loadEventFired') loadFired = true;
      else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
        consoleErrors.push((m.params.args || []).map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 200));
      }
    };

    let fontFaults = [];
    try {
      await send('Network.enable');
      await send('Page.enable');
      await send('Runtime.enable');
      // الصفحة اتفتحت على الرابط أصلًا؛ بس نتأكد إن التحميل بدأ
      for (let i = 0; i < 40 && !loadFired; i++) await sleep(100);
      await sleep(opt.waitMs);
      const evalRes = await send('Runtime.evaluate', {
        returnByValue: true,
        expression: `(() => {
          const out = [];
          const els = document.querySelectorAll('body *');
          for (const el of els) {
            let hasText = false;
            for (const n of el.childNodes) if (n.nodeType === 3 && n.textContent.trim().length > 1) { hasText = true; break; }
            if (!hasText) continue;
            const cs = getComputedStyle(el);
            if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity || '1') === 0) continue;
            const r = el.getBoundingClientRect();
            if (r.width < 4 || r.height < 4) continue;
            const fs = parseFloat(cs.fontSize);
            if (!(fs > 0) || fs >= ${opt.minFont}) continue;
            out.push({ px: Math.round(fs * 100) / 100, tag: el.tagName.toLowerCase(), cls: String(el.className || '').slice(0, 70), text: (el.textContent || '').trim().slice(0, 40) });
          }
          return out.slice(0, 25);
        })()`,
      });
      fontFaults = evalRes.result && evalRes.result.value ? evalRes.result.value : [];
    } catch (e) {
      console.error('تحذير: تعبير الصفحة فشل على ' + url + ': ' + e.message);
    }

    const doc = net.find((n) => n.type === 'Document');
    docStatus = doc ? doc.status : null;
    const badNet = net.filter((n) => n.status >= 400 && n.status !== 0 && n.url !== url
      && !/\/(favicon\.ico|robots\.txt)(\?|$)/.test(n.url));

    if (docStatus && docStatus >= 400) {
      faults.push({ rule: 'PAGE_STATUS', page: url.replace(origin, '') || '/', target: url, detail: 'الصفحة بترجع ' + docStatus + ' في المتصفح' });
    }
    for (const b of badNet) {
      faults.push({ rule: 'NET_404', page: url.replace(origin, '') || '/', target: b.url.replace(origin, ''), detail: 'نداء شبكة بيرجع ' + b.status + ' وقت التحميل (' + b.type + ')' });
    }
    for (const f of fontFaults) {
      faults.push({ rule: 'FONT_SMALL_RENDERED', page: url.replace(origin, '') || '/', target: f.px + 'px ' + f.tag + (f.cls ? '.' + f.cls.split(/\s+/)[0] : ''), detail: 'خط محسوب ' + f.px + 'px: ' + f.text });
    }
    pagesReport.push({ url, doc_status: docStatus, requests: net.length, bad_requests: badNet.length, small_fonts: fontFaults.length, console_errors: consoleErrors.slice(0, 5) });

    try { ws.close(); } catch { /* ignore */ }
    try { await fetch('http://127.0.0.1:' + port + '/json/close/' + target.id); } catch { /* ignore */ }
  }

  const byRule = {};
  for (const f of faults) byRule[f.rule] = (byRule[f.rule] || 0) + 1;
  const report = {
    checked_at: new Date().toISOString(),
    mode: 'render',
    target: base,
    pages_scanned: urls.length,
    min_font_px: opt.minFont,
    faults_total: faults.length,
    by_rule: byRule,
    pages: pagesReport,
    faults,
  };
  if (opt.json) writeFileSync(opt.json, JSON.stringify(report, null, 2));

  console.log('فحص المتصفح: ' + urls.length + ' صفحة — أعطال: ' + faults.length + (Object.keys(byRule).length ? ' (' + Object.entries(byRule).map(([k, v]) => k + '=' + v).join(' · ') + ')' : ''));
  for (const f of faults.slice(0, 15)) console.log(' - [' + f.rule + '] ' + f.page + ' → ' + f.target + ' — ' + f.detail);
  cleanup();
  process.exit(faults.length ? 1 : 0);
}

main().catch((e) => { console.error('فحص المتصفح فشل: ' + (e && e.stack || e)); process.exit(2); });
