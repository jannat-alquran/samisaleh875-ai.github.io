#!/usr/bin/env node
/**
 * site-gate.mjs — بوابة فحص قبل/بعد النشر لمواقع سامي.
 *
 * بتفتح كل صفحة في كروم هيدلس على ٣ مقاسات، وبتفحص:
 *   ١. حالة HTTP وحلقات التحويل
 *   ٢. إعادة تحميل الصفحة لنفسها (service worker أو سكربت)
 *   ٣. تسجيل service worker من الصفحة + سلوك مشبوه جوه sw.js
 *   ٤. عنصرين ثابتين متراكبين فوق بعض
 *   ٥. سحب أفقي / عنصر طالع برّه الشاشة
 *   ٦. أخطاء الكونسول
 *
 * الاستخدام:
 *   node site-gate.mjs <config.json> [--out report.json]
 *   node site-gate.mjs --url https://example.com/ --widths 390,1366
 *
 * كود الخروج: 0 = كله عدّى، 1 = فيه رفض.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';

const args = process.argv.slice(2);
function argVal(name, def = null) {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : def;
}
const configPath = args[0] && !args[0].startsWith('--') ? args[0] : null;
let targets = [];
let widths = (argVal('--widths', '360,390,1366')).split(',').map(Number);
if (args.includes('--light')) widths = [390];
if (configPath) {
  const cfg = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  targets = cfg.sites;
  if (cfg.widths) widths = cfg.widths;
} else if (argVal('--url')) {
  targets = [{ name: argVal('--url'), url: argVal('--url') }];
} else {
  console.error('usage: node site-gate.mjs <config.json> | --url URL');
  process.exit(2);
}
const outPath = argVal('--out', null);

/* ---------- وضع النشر: لازم حالة البناء والاختبارات تتبعت، وإلا رفض ---------- */
const publishMode = args.includes('--publish');
const buildOk = argVal('--build-ok', null);
const testsOk = argVal('--tests-ok', null);
const builtSha = argVal('--built-sha', 'unknown');
if (publishMode) {
  const missing = [];
  if (buildOk === null) missing.push('--build-ok');
  if (testsOk === null) missing.push('--tests-ok');
  if (missing.length) {
    console.log('❌ رفض: حالة البناء/الاختبارات مش مبعوتة (' + missing.join(', ') + ') — البوابة بترفض على المجهول.');
    process.exit(1);
  }
  if (buildOk !== 'true') {
    console.log('❌ رفض: البناء فشل (--build-ok=' + buildOk + ').');
    process.exit(1);
  }
  if (testsOk !== 'true') {
    console.log('❌ رفض: الاختبارات فشلت أو مش مؤكدة (--tests-ok=' + testsOk + ').');
    process.exit(1);
  }
  console.log('بناء ناجح + اختبارات ناجحة (sha=' + builtSha + ') — بنكمل الفحص الحقيقي.');
}

/* ---------- CDP ---------- */
const chrome = spawn('/usr/bin/google-chrome', [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
  '--remote-debugging-port=0', '--no-first-run', '--no-default-browser-check',
  '--disable-extensions', '--disable-background-networking', 'about:blank'
], { stdio: ['ignore', 'ignore', 'pipe'] });

const wsUrl = await new Promise((resolve, reject) => {
  let buf = '';
  const t = setTimeout(() => reject(new Error('chrome did not start')), 20000);
  chrome.stderr.on('data', (d) => {
    buf += d.toString();
    const m = buf.match(/ws:\/\/[^\s]+/);
    if (m) { clearTimeout(t); resolve(m[0]); }
  });
});

const ws = new WebSocket(wsUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let msgId = 0;
const pending = new Map();
const listeners = [];
ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
  } else if (msg.method) {
    for (const l of listeners) l(msg);
  }
});
function send(method, params = {}, sessionId) {
  const id = ++msgId;
  const payload = { id, method, params };
  if (sessionId) payload.sessionId = sessionId;
  ws.send(JSON.stringify(payload));
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
}

const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
const S = (m, p) => send(m, p, sessionId);

await S('Page.enable');
await S('Runtime.enable');
await S('Network.enable');
await S('Log.enable');
// عدّاد تحميل الصفحة: لو زاد عن ١ يبقى الصفحة عملت reload لنفسها
await S('Page.addScriptToEvaluateOnNewDocument', {
  source: 'window.__gateLoads = (window.__gateLoads || 0) + 1;'
});


function numbersCheck() {
  return (async () => {
    const ar = "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";
    const f = (x) => {
      let t = String(x || '').replace(/[\u0660-\u0669]/g, (d) => ar.indexOf(d));
      const m = t.replace(/[^0-9]/g, '');
      return m ? Number(m) : null;
    };
    const out = { total: null, parts: [], sections: null, cards: 0, jsonTotal: null, problems: [] };
    const numEl = document.querySelector('.bc-num, [data-count="total"]');
    if (numEl) out.total = f(numEl.textContent);
    // ٢٧ ديسمبر ٢٠٢٦: الصفحة فيها بلوكين بوحدتين مختلفين —
    // .bc-grid = «تقرأه دلوقتي» (لازم يساوي الرقم الكبير)، .statbar = سجلات المكتبة (لازم يساوي visible).
    const sumBlock = (sel) => {
      const vals = [];
      document.querySelectorAll(sel).forEach((li) => {
        const lab = li.textContent || '';
        if (!/\u0628\u0627\u0644\u0639\u0631\u0628\u064a\u0629|\u0628\u0644\u063a\u0627\u062a|\u0644\u063a\u0627\u062a \u0623\u062e\u0631\u0649/.test(lab)) return;
        const b = li.querySelector('b') || li;
        const v = f(b.textContent);
        if (v !== null) vals.push(v);
      });
      return vals.length >= 2 ? vals.reduce((a, b) => a + b, 0) : null;
    };
    out.parts = [];
    const heroSum = sumBlock('.bc-grid li');
    const footSum = sumBlock('.statbar li');
    if (heroSum !== null) out.parts = [heroSum];
    document.querySelectorAll('.bc-grid li, .statbar li').forEach((li) => {
      const lab = li.textContent || '';
      if (/\u0642\u0633\u0645/.test(lab)) {
        const b = li.querySelector('b') || li;
        const v = f(b.textContent);
        if (v !== null) out.sections = v;
      }
    });
    out.cards = document.querySelectorAll('.catcard').length;
    if (out.total !== null && heroSum !== null && heroSum !== out.total) {
      out.problems.push('\u062a\u0641\u0635\u064a\u0644 \u00ab\u062a\u0642\u0631\u0623\u0647 \u062f\u0644\u0648\u0642\u062a\u064a\u00bb ' + heroSum + ' \u2260 \u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0643\u0628\u064a\u0631 ' + out.total);
    }
    if (out.sections !== null && out.cards > 0 && out.sections !== out.cards) {
      out.problems.push('\u0639\u062f\u062f \u0627\u0644\u0623\u0642\u0633\u0627\u0645 \u0627\u0644\u0645\u0643\u062a\u0648\u0628 ' + out.sections + ' \u2260 \u0639\u062f\u062f \u0627\u0644\u0643\u0631\u0648\u062a ' + out.cards);
    }
    const m = location.pathname.match(/^(\/[^\/]+\/)/) || [null, '/'];
    /* الصفحة مش بتنادي على counts.json؟ يبقى مفيش ملف نتوقعه — منطلبوش أصلًا */
    const usesCounts = (document.documentElement.innerHTML || '').indexOf('counts.json') > -1;
    try {
      if (!usesCounts) return JSON.stringify(out);
      const r = await fetch(m[1] + 'counts.json?v=' + Date.now(), { cache: 'no-store' });
      if (r.ok) {
        const c = await r.json();
        out.jsonTotal = typeof c.readable === 'number' ? c.readable : (typeof c.visible === 'number' ? c.visible : null);
        if (out.total !== null && out.jsonTotal !== null && out.jsonTotal !== out.total) {
          out.problems.push('\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a \u0627\u0644\u0645\u0639\u0631\u0648\u0636 ' + out.total + ' \u2260 counts.json ' + out.jsonTotal);
        }
        if (footSum !== null && typeof c.visible === 'number' && footSum !== c.visible) {
          out.problems.push('\u062a\u0641\u0635\u064a\u0644 \u0627\u0644\u0645\u0643\u062a\u0628\u0629 ' + footSum + ' \u2260 counts.json visible ' + c.visible);
        }
      }
    } catch (e) {}
    return JSON.stringify(out);
  })();
}
const NUM_CHECK = '(' + numbersCheck.toString() + ')()';

const PAGE_CHECKS = `(() => {
  const vw = window.innerWidth, vh = window.innerHeight;
  // ٢٧ ديسمبر ٢٠٢٦ — قرار سامي: طبقات الزينة مسموحة. البوابة تمنع العطل الحقيقي مش التصميم.
  // زينة = canvas · pointer-events:none · كلاسات (veil/pat/dust/glow/gradient/...) · الترويسة الثابتة.
  // مرفوض = عنصر تفاعلي ثابت فوق عنصر تفاعلي تاني، أو طبقة زينة بـ pointer-events:auto بتغطي زرار/نص.
  const DECO = /(veil|pat\b|pattern|dust|grain|noise|glow|gradient|shader|star|particle|confetti|scrim|overlay|backdrop|ambient|decor|bg-|hero-bg)/i;
  const INTERACTIVE = 'a[href],button,input,select,textarea,label,[role="button"],[onclick],[tabindex]:not([tabindex="-1"])';
  const sig = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className ? '.' + el.className.toString().split(' ')[0] : '');
  const fixed = [];
  for (const el of document.querySelectorAll('body *')) {
    const cs = getComputedStyle(el);
    if (cs.position !== 'fixed' && cs.position !== 'sticky') continue;
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) continue;
    if (r.bottom < 0 || r.top > vh) continue;
    const tag = el.tagName.toLowerCase();
    const deco = tag === 'canvas' || cs.pointerEvents === 'none' ||
                 DECO.test(el.id + ' ' + (el.className || '')) ||
                 el.matches('header.top, header[class*="top"], body > header');
    const interactive = el.matches(INTERACTIVE) || !!el.querySelector(INTERACTIVE);
    fixed.push({ el, tag, id: el.id || '', cls: (el.className || '').toString().slice(0, 40),
                 x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height),
                 z: cs.zIndex, pe: cs.pointerEvents, deco, interactive, name: sig(el) });
  }
  const overlaps = [];
  for (let i = 0; i < fixed.length; i++) for (let j = i + 1; j < fixed.length; j++) {
    const a = fixed[i], b = fixed[j];
    const ix = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
    const iy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
    if (!(ix > 2 && iy > 2 && ix * iy > 200)) continue;
    // زينة شفافة للكليك: مسموحة دايمًا
    if (a.pe === 'none' || b.pe === 'none') continue;
    // زينة فوق زينة: مسموح
    if (a.deco && b.deco) continue;
    // زينة فوق عنصر مش تفاعلي: مسموح
    if (a.deco && !b.interactive) continue;
    if (b.deco && !a.interactive) continue;
    overlaps.push({ a: a.name, b: b.name, px: ix + 'x' + iy,
                    why: (a.deco || b.deco) ? 'طبقة زينة بـpointer-events:auto فوق عنصر تفاعلي' : 'عنصرين تفاعليين متراكبين' });
  }
  // هل طبقة ثابتة بتغطي نص؟ (نخفيها لحظة ونسأل المتصفح إيه اللي تحتها)
  const coversText = [];
  for (const f of fixed) {
    if (f.deco || f.pe === 'none' || f.interactive) continue;
    const prev = f.el.style.visibility;
    f.el.style.visibility = 'hidden';
    const pts = [[f.x + f.w / 2, f.y + f.h / 2], [f.x + 8, f.y + 8], [f.x + f.w - 8, f.y + f.h - 8]];
    for (const [px, py] of pts) {
      if (px < 0 || py < 0 || px > vw || py > vh) continue;
      const under = document.elementFromPoint(px, py);
      if (!under || under === f.el || f.el.contains(under)) continue;
      const hasText = (e) => {
        for (const n of e.childNodes) if (n.nodeType === 3 && n.textContent.trim()) return true;
        return false;
      };
      if (under.matches('p,h1,h2,h3,h4,h5,h6,li,td,th,button,a[href],input,textarea,select') ||
          under.closest('p,h1,h2,h3,h4,h5,h6,button,a[href]') ||
          hasText(under)) {
        coversText.push({ el: f.name, over: sig(under) });
        break;
      }
    }
    f.el.style.visibility = prev;
  }
  const offscreen = [];
  for (const el of document.querySelectorAll('main *, body > *')) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.right > vw + 4 && r.left < vw) offscreen.push(el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + ' right=' + Math.round(r.right));
    if (offscreen.length > 4) break;
  }
  const nav = performance.getEntriesByType('navigation')[0] || {};
  return JSON.stringify({
    url: location.href,
    title: document.title.slice(0, 80),
    readyState: document.readyState,
    redirectCount: nav.redirectCount || 0,
    loads: window.__gateLoads || 1,
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: vw,
    fixedCount: fixed.length,
    overlaps,
    coversText,
    offscreen,
    swController: !!(navigator.serviceWorker && navigator.serviceWorker.controller)
  });
})()`;

const SW_CHECK = `(async () => {
  if (!navigator.serviceWorker) return JSON.stringify({ registrations: 0, inline: null });
  const regs = await navigator.serviceWorker.getRegistrations();
  const inline = /serviceWorker\\.register\\s*\\(/.test(document.documentElement.innerHTML);
  return JSON.stringify({ registrations: regs.length, inline });
})()`;

const results = [];
for (const site of targets) {
  for (const width of widths) {
    const rec = { site: site.name, url: site.url, width, fails: [], warns: [], info: {} };
    const consoleErrors = [];
    const onMsg = (m) => {
      if (m.sessionId !== sessionId) return;
      if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
        consoleErrors.push((m.params.args || []).map(a => a.value || a.description || '').join(' ').slice(0, 200));
      }
      if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') {
        consoleErrors.push(String(m.params.entry.text).slice(0, 200));
      }
    };
    listeners.push(onMsg);
    try {
      await S('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 500 });
      const nav = await S('Page.navigate', { url: site.url });
      if (nav.errorText) rec.fails.push('navigate: ' + nav.errorText);
      await new Promise(r => setTimeout(r, 3500));
      const { result } = await S('Runtime.evaluate', { expression: PAGE_CHECKS, returnByValue: true });
      const d = JSON.parse(result.value);
      Object.assign(rec.info, d);
      if (d.loads > 1) rec.fails.push(`الصفحة عملت reload لنفسها ${d.loads} مرات`);
      if (d.redirectCount > 3) rec.fails.push(`تحويلات كتير: ${d.redirectCount}`);
      if (d.overlaps.length) rec.fails.push('عناصر ثابتة متراكبة: ' + JSON.stringify(d.overlaps.slice(0, 3)));
      if (d.coversText && d.coversText.length) rec.fails.push('طبقة ثابتة بتغطي نص/زرار: ' + JSON.stringify(d.coversText.slice(0, 3)));
      if (d.scrollWidth > d.innerWidth + 2) rec.fails.push(`سحب أفقي: ${d.scrollWidth} > ${d.innerWidth}`);
      if (d.offscreen.length) rec.warns.push('عناصر طالعة برّه: ' + d.offscreen.slice(0, 3).join(' | '));
      const sw = await S('Runtime.evaluate', { expression: SW_CHECK, awaitPromise: true, returnByValue: true });
      const swd = JSON.parse(sw.result.value);
      rec.info.sw = swd;
      if (swd.registrations > 0) rec.fails.push(`الصفحة مسجّلة service worker (${swd.registrations})`);
      if (swd.inline) rec.fails.push('فيها استدعاء serviceWorker.register جوه الصفحة');
      try {
        const nm = await S('Runtime.evaluate', { expression: NUM_CHECK, awaitPromise: true, returnByValue: true });
        const nd = JSON.parse(nm.result.value);
        rec.info.numbers = nd;
        for (const p of (nd.problems || [])) rec.fails.push('اتساق الأرقام: ' + p);
      } catch (e) { rec.warns.push('فحص الأرقام ما اشتغلش: ' + e.message.slice(0, 80)); }
      const errs = [...new Set(consoleErrors)].filter(e => !/counts\.json/.test(e));
      if (errs.length) rec.warns.push(`أخطاء كونسول (${errs.length}): ` + errs.slice(0, 2).join(' | '));
    } catch (e) {
      rec.fails.push('فحص فشل: ' + e.message.slice(0, 120));
    }
    listeners.length = 0;
    results.push(rec);
  }
}

/* ---------- فحص sw.js لكل موقع مرة واحدة ---------- */
const swFiles = [];
for (const site of targets) {
  const u = new URL('/sw.js', site.url).href;
  try {
    const res = await fetch(u, { redirect: 'follow' });
    if (res.ok) {
      const body = await res.text();
      const bad = [];
      if (/clients\.navigate\s*\(/.test(body)) bad.push('clients.navigate');
      if (/location\.reload\s*\(/.test(body)) bad.push('location.reload');
      if (/location\.replace\s*\(\s*['"]?\//.test(body) && /clients\.claim/.test(body)) bad.push('replace+claim');
      swFiles.push({ site: site.name, url: u, bytes: body.length, bad });
    }
  } catch {}
}

/* ---------- التقرير ---------- */
let failed = 0;
for (const r of results) {
  const status = r.fails.length ? '❌ رفض' : '✅ عدّى';
  if (r.fails.length) failed++;
  console.log(`${status}  ${r.site} @${r.width}  — ${r.url}`);
  for (const f of r.fails) console.log('    ✗ ' + f);
  for (const w of r.warns) console.log('    ! ' + w);
}
for (const s of swFiles) {
  if (s.bad.length) {
    failed++;
    console.log(`❌ sw.js مشبوه: ${s.site} — ${s.bad.join(', ')}`);
  }
}
console.log(`\nالإجمالي: ${results.length} فحص · رفض: ${failed}`);

const report = { generated_at: new Date().toISOString(), widths, results, swFiles, failed };
if (outPath) fs.writeFileSync(outPath, JSON.stringify(report, null, 1));

ws.close();
chrome.kill('SIGKILL');
process.exit(failed ? 1 : 0);
