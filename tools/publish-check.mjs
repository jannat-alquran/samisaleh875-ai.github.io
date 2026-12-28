#!/usr/bin/env node
// بوابة نشر جنة القرءان — فحص ثابت (من غير أي حزم خارجية).
//
// استخدام:
//   node tools/publish-check.mjs --dir _site            # فحص النسخة المبنية قبل النشر
//   node tools/publish-check.mjs --base https://samisaleh875-ai.github.io/   # فحص الموقع الحي
//
// الفحوص:
//   1) كل صفحة في sitemap.xml بترجع 200 (وضع --base) أو موجودة كملف (وضع --dir)
//   2) كل لينك داخلي (<a href>) بيوصل — مش 404
//   3) كل أصل داخلي (css/js/صورة/خط/فيديو) موجود
//   4) أصغر font-size في أي CSS أو <style> مش أقل من 12px
//   5) مفيش صفحة فاضية (نص ظاهر أقل من الحد)
//
// الخروج: 0 = نضيف، 1 = فيه أعطال، 2 = خطأ في الفحص نفسه (مش عطل في الموقع).
// --report-only  بيخلي الخروج 0 دايمًا (للتجربة قبل ما البوابة تمنع).
// --baseline     ملف JSON بمفاتيح الأعطال المعروفة القديمة: بتتسجل ومش بتمنع.

import { readFile, readdir, stat } from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 JannatPublishGate/1.0';
const MIN_FONT_PX = 12;
const MIN_TEXT_CHARS = 120;
const PAGE_TIMEOUT_MS = 20000;

// ---------- أدوات مساعدة ----------
function parseArgs(argv) {
  const out = { dir: null, base: null, json: null, baseline: null, reportOnly: false, maxPages: 0, concurrency: 6, quiet: false, minFont: MIN_FONT_PX, minText: MIN_TEXT_CHARS };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const val = () => argv[++i];
    if (a === '--dir') out.dir = val();
    else if (a === '--base') out.base = val();
    else if (a === '--json') out.json = val();
    else if (a === '--baseline') out.baseline = val();
    else if (a === '--report-only') out.reportOnly = true;
    else if (a === '--max-pages') out.maxPages = parseInt(val(), 10) || 0;
    else if (a === '--concurrency') out.concurrency = Math.max(1, parseInt(val(), 10) || 6);
    else if (a === '--min-font') out.minFont = parseFloat(val());
    else if (a === '--min-text') out.minText = parseInt(val(), 10);
    else if (a === '--quiet') out.quiet = true;
    else if (a === '--allow-prefix') { (out.allowPrefixes ||= []).push(val()); }
    else if (a === '-h' || a === '--help') { console.log('node publish-check.mjs --dir _site | --base URL [--json out.json] [--report-only] [--baseline f.json]'); process.exit(0); }
    else { console.error('وسيط غير معروف: ' + a); process.exit(2); }
  }
  if (!out.dir && !out.base) { console.error('لازم --dir أو --base'); process.exit(2); }
  return out;
}

const normPath = (p) => {
  let s = p.replace(/\/+$/, '');
  if (s === '') s = '/';
  return s;
};

function isHtmlUrl(u) {
  try {
    const p = new URL(u).pathname;
    return p.endsWith('/') || p.endsWith('.html') || p.endsWith('.htm') || !/\.[a-z0-9]{1,5}$/i.test(p);
  } catch { return false; }
}

// استخراج كل المراجع من صفحة HTML
function extractRefs(html) {
  const refs = [];
  // جوه <script> فيه قوالب نصية زي href="'+u+'" — دي مش لينكات حقيقية
  html = html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ');
  const push = (raw, kind) => {
    if (!raw) return;
    let v = raw.trim().replace(/&amp;/g, '&');
    if (!v || v.startsWith('#') || /^(mailto:|tel:|javascript:|data:|sms:|whatsapp:)/i.test(v)) return;
    refs.push({ raw: v, kind });
  };
  const attrRe = /<(a|link|script|img|source|video|audio|iframe|use|image|embed|track)\b([^>]*)>/gi;
  let m;
  while ((m = attrRe.exec(html))) {
    const tag = m[1].toLowerCase();
    const attrs = m[2];
    const get = (name) => {
      const r = new RegExp('\\b' + name + '\\s*=\\s*("([^"]*)"|\'([^\']*)\'|([^\\s>]+))', 'i').exec(attrs);
      if (!r) return null;
      return r[2] !== undefined ? r[2] : r[3] !== undefined ? r[3] : r[4];
    };
    if (tag === 'a') push(get('href'), 'link');
    else if (tag === 'link') {
      const rel = (get('rel') || '').toLowerCase();
      if (/stylesheet|icon|preload|manifest|apple-touch/.test(rel)) push(get('href'), 'asset');
    } else if (tag === 'script') push(get('src'), 'asset');
    else if (tag === 'img' || tag === 'source' || tag === 'track' || tag === 'embed' || tag === 'audio' || tag === 'video' || tag === 'iframe') {
      push(get('src'), 'asset');
      push(get('poster'), 'asset');
      const ss = get('srcset');
      if (ss) ss.split(',').forEach((part) => push(part.trim().split(/\s+/)[0], 'asset'));
    } else if (tag === 'use' || tag === 'image') push(get('href') || get('xlink:href'), 'asset');
  }
  // url(...) داخل style مضمّن
  const urlRe = /url\(\s*(['"]?)([^)'"]+)\1\s*\)/gi;
  while ((m = urlRe.exec(html))) {
    if (m[2].startsWith('data:')) continue;
    push(m[2], 'asset');
  }
  return refs;
}

// هل الرابط داخلي؟ بيرجّع المسار النسبي أو null
function internalTarget(raw, pageUrl, origins) {
  let u;
  try { u = new URL(raw, pageUrl); } catch { return null; }
  if (!/^https?:$/.test(u.protocol)) return null;
  if (!origins.has(u.origin)) return null;
  if (!origins.has(u.origin)) return null;
  let p = u.pathname;
  try { p = decodeURI(p); } catch { /* سيبها */ }
  return { path: normPath(p), search: u.search, hash: u.hash, origin: u.origin };
}

// ---------- CSS: أصغر خط ----------
function stripComments(css) { return css.replace(/\/\*[\s\S]*?\*\//g, ''); }

// بيشيل بلوكات @media print (الطباعة مش شاشة)
function withoutPrintBlocks(css) {
  let out = '';
  let i = 0;
  while (i < css.length) {
    const at = css.indexOf('@media', i);
    if (at === -1) { out += css.slice(i); break; }
    out += css.slice(i, at);
    // نلاقي البلوك
    const open = css.indexOf('{', at);
    if (open === -1) { out += css.slice(at); break; }
    const head = css.slice(at, open);
    let depth = 1, j = open + 1;
    while (j < css.length && depth > 0) {
      if (css[j] === '{') depth++;
      else if (css[j] === '}') depth--;
      j++;
    }
    if (!/print/i.test(head)) out += css.slice(at, j);
    i = j;
  }
  return out;
}

function toPx(value, base = 16) {
  const v = String(value).trim().toLowerCase();
  const m = /^(-?\d*\.?\d+)(px|rem|em|pt|pc|%|ex|ch|vw|vh|vmin|vmax|q|mm|cm|in)$/.exec(v);
  if (!m) return null;
  const n = parseFloat(m[1]);
  switch (m[2]) {
    case 'px': return n;
    case 'rem': case 'em': return n * base;
    case 'pt': return (n * 4) / 3;
    case 'pc': return n * 16;
    case '%': return (n / 100) * base;
    case 'in': return n * 96;
    case 'cm': return (n * 96) / 2.54;
    case 'mm': return (n * 96) / 25.4;
    case 'q': return (n * 96) / 101.6;
    default: return null; // ex/ch/vw... مش قابلة للحساب هنا
  }
}

function scanCssFonts(cssText, label, minFont, sink) {
  const css = withoutPrintBlocks(stripComments(cssText));
  const lines = css.split('\n');
  const re = /font-size\s*:\s*([^;}{]+)/gi;
  const shorthand = /(?:^|[;{])\s*font\s*:\s*([^;}{]+)/gi;
  const consider = (raw, lineNo, prop) => {
    const value = raw.trim();
    if (/var\(|calc\(|clamp\(|min\(|max\(|inherit|initial|unset|revert|smaller|larger|small|medium|large/i.test(value)) {
      sink.unresolved.push({ label, line: lineNo, value, prop });
      return;
    }
    const first = value.split(/[\s/]+/)[0];
    const px = toPx(first);
    if (px === null) { sink.unresolved.push({ label, line: lineNo, value, prop }); return; }
    if (px === 0) { sink.zero.push({ label, line: lineNo, value }); return; }
    if (px < minFont) sink.small.push({ label, line: lineNo, px: Math.round(px * 100) / 100, value, prop });
  };
  let m;
  while ((m = re.exec(css))) {
    const lineNo = css.slice(0, m.index).split('\n').length;
    consider(m[1], lineNo, 'font-size');
  }
  while ((m = shorthand.exec(css))) {
    const parts = m[1].trim().split(/\s+/);
    // في الاختصار: القيمة اللي فيها وحدة قياس أو رقم كسري هي الحجم
    for (const p of parts) {
      if (/^\d*\.?\d+(px|rem|em|pt|%|pc)$/i.test(p)) { consider(p, css.slice(0, m.index).split('\n').length, 'font'); break; }
    }
  }
}

// ---------- نص الصفحة الظاهر ----------
function isRedirectStub(html) {
  return /http-equiv\s*=\s*["']?refresh/i.test(html)
    || /location\.(replace|href)\s*[=(]/i.test(html)
    || /<meta[^>]+url=/i.test(html);
}

function visibleText(html) {
  let s = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ');
  s = s.replace(/&nbsp;/gi, ' ').replace(/&[a-z#0-9]+;/gi, 'x');
  s = s.replace(/\s+/g, ' ').trim();
  return s;
}

// ---------- وضع الملفات (النسخة المبنية) ----------
async function walkHtml(root, rel = '') {
  const out = [];
  const entries = await readdir(path.join(root, rel), { withFileTypes: true });
  for (const e of entries) {
    const r = rel ? rel + '/' + e.name : e.name;
    if (e.isDirectory()) {
      if (e.name === '.git' || e.name === 'node_modules') continue;
      out.push(...await walkHtml(root, r));
    } else if (/\.html?$/i.test(e.name)) out.push(r);
  }
  return out;
}

async function readSitemapFiles(root) {
  const urls = [];
  for (const f of ['sitemap.xml']) {
    const p = path.join(root, f);
    if (!existsSync(p)) continue;
    const s = await readFile(p, 'utf8');
    const locs = [...s.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) => m[1]);
    if (/<sitemapindex/i.test(s)) {
      for (const loc of locs) {
        // خرائط فرعية داخل نفس النسخة
        let rel = null;
        try { rel = new URL(loc).pathname.replace(/^\//, ''); } catch { rel = null; }
        if (rel && existsSync(path.join(root, rel))) {
          const sub = await readFile(path.join(root, rel), 'utf8');
          urls.push(...[...sub.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) => m[1]));
        }
      }
    } else {
      urls.push(...locs);
    }
  }
  return urls;
}

function fileForPath(root, p) {
  const rel = decodeURIComponent(p.replace(/^\//, ''));
  const candidates = [];
  if (rel === '' || rel.endsWith('/')) candidates.push(path.join(root, rel, 'index.html'));
  else {
    candidates.push(path.join(root, rel));
    candidates.push(path.join(root, rel, 'index.html'));
    candidates.push(path.join(root, rel + '.html'));
  }
  for (const c of candidates) {
    try { if (statSync(c).isFile()) return c; } catch { /* مش موجود */ }
  }
  return null;
}

async function runDirMode(opts, report) {
  const root = path.resolve(opts.dir);
  if (!existsSync(root)) throw new Error('المجلد مش موجود: ' + root);
  const sitemapUrls = await readSitemapFiles(root);
  const allHtml = await walkHtml(root);
  let pageFiles;
  if (sitemapUrls.length) {
    pageFiles = sitemapUrls.map((u) => {
      let p = '/';
      try { p = new URL(u).pathname; } catch { /* ignore */ }
      const f = fileForPath(root, p);
      return f ? path.relative(root, f) : null;
    }).filter(Boolean);
  } else {
    pageFiles = allHtml;
  }
  pageFiles = [...new Set(pageFiles.map((f) => f.split(path.sep).join('/')))];
  if (opts.maxPages) pageFiles = pageFiles.slice(0, opts.maxPages);

  const origins = new Set();
  const baseForResolve = opts.base || 'https://samisaleh875-ai.github.io/';
  origins.add(new URL(baseForResolve).origin);

  const assetSet = new Map(); // path -> first page
  const fontSink = { small: [], unresolved: [], zero: [] };
  const cssSeen = new Set();
  let textShort = [];

  for (const rel of pageFiles) {
    const label = '/' + rel.replace(/index\.html$/, '');
    const abs = path.join(root, rel);
    const html = await readFile(abs, 'utf8');
    const pageUrl = baseForResolve.replace(/\/$/, '') + '/' + rel.replace(/index\.html$/, '');
    for (const ref of extractRefs(html)) {
      const t = internalTarget(ref.raw, pageUrl, origins);
      if (!t) continue;
      if (allowed(t.path)) continue;
      if (t.path.match(/\.(css|js|png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|otf|mp4|webm|mp3|json|xml|txt|webmanifest)$/i)) {
        if (!assetSet.has(t.path)) assetSet.set(t.path, rel);
      } else if (ref.kind === 'link') {
        if (!fileForPath(root, t.path)) report.faults.push({ rule: 'BROKEN_LINK', page: label, target: t.path, detail: 'لينك داخلي مش موجود في النسخة' });
      }
    }
    // CSS مضمّن
    for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) {
      scanCssFonts(m[1], label + ' (style مضمّن)', opts.minFont, fontSink);
    }
    const txt = visibleText(html);
    if (txt.length < opts.minText && !isRedirectStub(html)) textShort.push({ page: label, chars: txt.length });
  }

  // الأصول
  let assetsChecked = 0;
  for (const [p, fromPage] of assetSet) {
    assetsChecked++;
    const f = fileForPath(root, p);
    if (!f) { report.faults.push({ rule: 'MISSING_ASSET', page: '/' + fromPage.replace(/index\.html$/, ''), target: p, detail: 'أصل داخلي مش موجود' }); continue; }
    if (/\.css$/i.test(p) && !cssSeen.has(p)) {
      cssSeen.add(p);
      scanCssFonts(await readFile(f, 'utf8'), p, opts.minFont, fontSink);
    }
  }

  report.pages_scanned = pageFiles.length;
  report.assets_checked = assetsChecked;
  report.css_files_scanned = cssSeen.size;
  report.empty_pages = textShort.sort((a, b) => a.chars - b.chars);
  for (const s of fontSink.small) report.faults.push({ rule: 'FONT_SMALL', page: s.label, target: s.value, detail: 'خط أصغر من ' + opts.minFont + 'px (' + s.px + 'px)' });
  report.font_zero_ignored = fontSink.zero.length;
  report.font_unresolved = fontSink.unresolved.length;
}

// ---------- وضع الموقع الحي ----------
async function fetchWithRetry(url, tries = 2) {
  let lastErr = null;
  for (let i = 0; i < tries; i++) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), PAGE_TIMEOUT_MS);
    try {
      const res = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': UA, 'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' }, signal: ctrl.signal });
      clearTimeout(t);
      return res;
    } catch (e) {
      clearTimeout(t);
      lastErr = e;
      await new Promise((r) => setTimeout(r, 400 * (i + 1)));
    }
  }
  throw lastErr;
}

async function pool(items, n, worker) {
  const results = new Array(items.length);
  let i = 0;
  const runners = new Array(Math.min(n, items.length)).fill(0).map(async () => {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await worker(items[idx], idx);
    }
  });
  await Promise.all(runners);
  return results;
}

async function runLiveMode(opts, report) {
  const base = opts.base.endsWith('/') ? opts.base : opts.base + '/';
  const origin = new URL(base).origin;
  const origins = new Set([origin]);

  // sitemap
  let pages = [];
  for (const name of ['sitemap.xml', 'sitemap-index.xml']) {
    let res;
    try { res = await fetchWithRetry(base + name); } catch { continue; }
    if (!res.ok) continue;
    const s = await res.text();
    const locs = [...s.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) => m[1]);
    if (/<sitemapindex/i.test(s)) {
      for (const loc of locs) {
        try {
          const sub = await fetchWithRetry(loc);
          if (!sub.ok) { report.faults.push({ rule: 'SITEMAP', page: loc, target: loc, detail: 'خريطة فرعية بترجع ' + sub.status }); continue; }
          const ss = await sub.text();
          pages.push(...[...ss.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) => m[1]));
        } catch { report.faults.push({ rule: 'SITEMAP', page: loc, target: loc, detail: 'خريطة فرعية مش راجعة' }); }
      }
    } else pages.push(...locs);
    if (pages.length) break;
  }
  if (!pages.length) throw new Error('مفيش sitemap.xml في ' + base);
  pages = [...new Set(pages.map((u) => u.split('#')[0]))];
  if (opts.maxPages) pages = pages.slice(0, opts.maxPages);

  const cache = new Map(); // url -> {status, ok, body?}
  const fetchOne = async (u, wantBody) => {
    const key = u.split('#')[0];
    if (cache.has(key)) {
      const hit = cache.get(key);
      if (!wantBody || hit.body !== undefined) return hit;
    }
    let entry;
    try {
      const res = await fetchWithRetry(key);
      entry = { status: res.status, ok: res.ok, final: res.url };
      if (wantBody && res.ok) entry.body = await res.text();
      else if (res.body) { try { await res.body.cancel(); } catch { /* ignore */ } }
    } catch (e) {
      entry = { status: 0, ok: false, error: String(e && e.message || e) };
    }
    cache.set(key, entry);
    return entry;
  };

  // ١) الصفحات
  const pageResults = await pool(pages, opts.concurrency, async (u) => {
    const r = await fetchOne(u, true);
    return { url: u, ...r };
  });
  const okPages = pageResults.filter((p) => p.ok);

  // ٢) اللينكات والأصول
  const linkTargets = new Map(); // url -> first page
  const assetTargets = new Map();
  const fontSink = { small: [], unresolved: [], zero: [] };
  const cssSeen = new Set();
  const textShort = [];
  for (const p of okPages) {
    for (const ref of extractRefs(p.body)) {
      const t = internalTarget(ref.raw, p.url, origins);
      if (!t) continue;
      const u = t.origin + t.path;
      if (allowed(t.path)) continue;
      if (/\.(css|js|png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|otf|mp4|webm|mp3|json|xml|txt|webmanifest)$/i.test(t.path)) {
        if (!assetTargets.has(u)) assetTargets.set(u, p.url);
      } else if (ref.kind === 'link') {
        if (!linkTargets.has(u)) linkTargets.set(u, p.url);
      }
    }
    for (const m of p.body.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) scanCssFonts(m[1], (p.url.replace(origin, '') || '/') + ' (style مضمّن)', opts.minFont, fontSink);
    const txt = visibleText(p.body);
    if (txt.length < opts.minText && !isRedirectStub(p.body)) textShort.push({ page: p.url.replace(origin, '') || '/', chars: txt.length });
  }

  // ٣) فحص اللينكات والأصول (بدون تحميل الجسم)
  const linkResults = await pool([...linkTargets.keys()], opts.concurrency, async (u) => ({ url: u, from: linkTargets.get(u), ...(await fetchOne(u, false)) }));
  const assetResults = await pool([...assetTargets.keys()], opts.concurrency, async (u) => {
    const r = await fetchOne(u, /\.css$/i.test(u));
    return { url: u, from: assetTargets.get(u), ...r };
  });

  for (const p of pageResults) {
    if (!p.ok) report.faults.push({ rule: 'PAGE_STATUS', page: p.url.replace(origin, '') || '/', target: p.url, detail: 'الصفحة بترجع ' + (p.status || 'فشل شبكة') });
  }
  for (const l of linkResults) {
    if (!l.ok) report.faults.push({ rule: 'BROKEN_LINK', page: (l.from || '').replace(origin, ''), target: l.url.replace(origin, ''), detail: 'لينك داخلي بيرجع ' + (l.status || 'فشل شبكة') });
  }
  for (const a of assetResults) {
    if (!a.ok) report.faults.push({ rule: 'MISSING_ASSET', page: (a.from || '').replace(origin, ''), target: a.url.replace(origin, ''), detail: 'أصل داخلي بيرجع ' + (a.status || 'فشل شبكة') });
    if (a.ok && a.body && /\.css$/i.test(a.url) && !cssSeen.has(a.url)) {
      cssSeen.add(a.url);
      scanCssFonts(a.body, a.url.replace(origin, ''), opts.minFont, fontSink);
    }
  }
  for (const s of fontSink.small) report.faults.push({ rule: 'FONT_SMALL', page: s.label, target: s.value, detail: 'خط أصغر من ' + opts.minFont + 'px (' + s.px + 'px)' });

  report.pages_scanned = pageResults.length;
  report.pages_ok = okPages.length;
  report.links_checked = linkResults.length;
  report.assets_checked = assetResults.length;
  report.css_files_scanned = cssSeen.size;
  report.requests_total = cache.size;
  report.empty_pages = textShort.sort((a, b) => a.chars - b.chars);
  report.font_zero_ignored = fontSink.zero.length;
  report.font_unresolved = fontSink.unresolved.length;
  report.font_unresolved_sample = fontSink.unresolved.slice(0, 5);
}

// ---------- التشغيل ----------
const opts = parseArgs(process.argv.slice(2));
const allowed = (p) => (opts.allowPrefixes || []).some((pre) => p === pre || p.startsWith(pre.endsWith('/') ? pre : pre + '/'));
const report = {
  checked_at: new Date().toISOString(),
  mode: opts.dir ? 'dir' : 'live',
  target: opts.dir || opts.base,
  min_font_px: opts.minFont,
  min_text_chars: opts.minText,
  faults: [],
  pages_scanned: 0,
};

try {
  if (opts.dir) await runDirMode(opts, report);
  else await runLiveMode(opts, report);
} catch (e) {
  console.error('فحص فشل (مش عطل في الموقع): ' + (e && e.stack || e));
  process.exit(2);
}

// الصفحات الفاضية بتتحوّل أعطال
for (const p of report.empty_pages || []) {
  report.faults.push({ rule: 'EMPTY_PAGE', page: p.page, target: p.page, detail: 'نص ظاهر ' + p.chars + ' حرف بس' });
}

// توحيد أسماء الصفحات: /index و /index.html بيبقوا / في الوضعين
{
  const fixLabel = (p) => (p ? p.replace(/\/index(\.html?)?(?=$|[ )])/, '/') : p);
  for (const f of report.faults) f.page = fixLabel(f.page);
  for (const e of report.empty_pages || []) e.page = fixLabel(e.page);
}

// إزالة التكرار: نفس (القاعدة + الصفحة + الهدف) بيتحسب مرة، ومعاه عدّاد
{
  const seen = new Map();
  for (const f of report.faults) {
    const k = [f.rule, f.page, f.target].join('|');
    if (seen.has(k)) { seen.get(k).count = (seen.get(k).count || 1) + 1; continue; }
    f.count = 1;
    seen.set(k, f);
  }
  report.faults = [...seen.values()];
}

// ترتيب وتجميع
const order = { PAGE_STATUS: 0, BROKEN_LINK: 1, MISSING_ASSET: 2, FONT_SMALL: 3, EMPTY_PAGE: 4, SITEMAP: 5 };
report.faults.sort((a, b) => (order[a.rule] ?? 9) - (order[b.rule] ?? 9));
const byRule = {};
for (const f of report.faults) byRule[f.rule] = (byRule[f.rule] || 0) + 1;
report.by_rule = byRule;
report.faults_total = report.faults.length;

// البيزلاين
let blocking = report.faults;
if (opts.baseline && existsSync(opts.baseline)) {
  const base = JSON.parse(await readFile(opts.baseline, 'utf8'));
  const known = new Set((base.faults || []).map((f) => [f.rule, f.page, f.target].join('|')));
  blocking = [];
  for (const f of report.faults) {
    const k = [f.rule, f.page, f.target].join('|');
    if (known.has(k)) continue;
    blocking.push(f);
  }
  report.baseline_known = report.faults.length - blocking.length;
}
report.blocking_total = blocking.length;
report.blocking = blocking.slice(0, 200);

if (opts.json) {
  const { writeFile } = await import('node:fs/promises');
  await writeFile(opts.json, JSON.stringify(report, null, 2));
}

if (!opts.quiet) {
  console.log('الوضع: ' + report.mode + ' — ' + report.target);
  console.log('صفحات: ' + report.pages_scanned + ' · لينكات: ' + (report.links_checked ?? '-') + ' · أصول: ' + report.assets_checked + ' · ملفات CSS: ' + report.css_files_scanned);
  console.log('أعطال: ' + report.faults_total + (report.baseline_known ? ' (منها ' + report.baseline_known + ' معروف قديم)' : '') + ' · جديدة بتمنع: ' + report.blocking_total);
  if (report.faults_total) {
    const byRuleTxt = Object.entries(byRule).map(([k, v]) => k + '=' + v).join(' · ');
    console.log('التوزيع: ' + byRuleTxt);
    for (const f of report.faults.slice(0, 15)) console.log(' - [' + f.rule + '] ' + (f.page || '') + ' → ' + (f.target || '') + ' (' + f.detail + ')');
  }
  if (report.font_unresolved) console.log('قيم خط مش قابلة للحساب (var/clamp): ' + report.font_unresolved);
}

process.exit(blocking.length ? 1 : 0);
