#!/usr/bin/env node
/* ============================================================================
   تخبيز مناسبات السنة الهجرية داخل HTML — جَنَّة القُرءان · قسم التقويم
   ----------------------------------------------------------------------------
   الغرض: يبقى في مصدر الصفحة نصٌّ حقيقي للمناسبات (يفهرسه جوجل ويقرأه من
   أوقف جافاسكربت)، بدل حاوية فاضية تُملأ في المتصفح.
   يعمل بنفس محرك القسم وبياناته (لا منطق مكرر).
   الاستخدام:
     node taqweem/tools/bake.mjs                 # يكتب في taqweem/index.html
     node taqweem/tools/bake.mjs --root _site    # يكتب في نسخة البناء
     node taqweem/tools/bake.mjs --year 1448 --today 2026-12-28
   ========================================================================== */
import fs from 'fs';
import path from 'path';

const args = process.argv.slice(2);
function arg(name, def) { const i = args.indexOf('--' + name); return i >= 0 && args[i + 1] ? args[i + 1] : def; }
const ROOT = arg('root', '.');
const DIR = path.join(ROOT, 'taqweem');
const todayStr = arg('today', new Date().toISOString().slice(0, 10));

global.window = {};
for (const f of ['data/uq.js', 'data/events.js', 'data/announcements.js', 'tq-engine.js']) {
  new Function(fs.readFileSync(path.join(DIR, f), 'utf8'))();
}
const TQ = global.window.TQ;
const EV = global.window.TQ_EVENTS || [];

const [ty, tm, td] = todayStr.split('-').map(Number);
const todayH = TQ.g2h(ty, tm, td, 'umalqura');
const year = +(arg('year', todayH.y));

const AR = '٠١٢٣٤٥٦٧٨٩';
const ar = (v) => String(v).replace(/[0-9]/g, (d) => AR[+d]);
const gDate = (g) => '<b>' + ar(g.d) + '</b> ' + TQ.gName(g.m) + ' ' + ar(g.y) + ' م';
// اسم اليوم قبل التاريخ: يفرّق بين ٥ و٠ المتشابهتين في الأرقام العربية، ويسهّل التحقق
const gFull = (g) => '<span class="g">' + TQ.wName(TQ.weekdayOf(TQ.civilDay(g.y, g.m, g.d))) + ' ' + gDate(g) + '</span>';
const hDate = (h) => ar(h.d) + ' ' + TQ.hName(h.m) + ' ' + ar(h.y) + ' هـ';
const STATUS = { calculated: 'محسوب', famous: 'تاريخ مشهور', disputed: 'مختلف فيه', season: 'موسم', official: 'معلن رسميًا' };

const rows = [];
for (const e of EV) {
  const r = e.rule || {};
  if (r.t === 'h') {
    const g = TQ.h2g(year, r.m, r.d, 'umalqura');
    if (g && g.y) {
      const back = TQ.g2h(g.y, g.m, g.d, 'umalqura');
      if (back.y !== year || back.m !== r.m || back.d !== r.d) {
        console.error('FAIL: التاريخ لا يعود لنفسه: ' + e.ar + ' ' + r.d + '/' + r.m + '/' + year);
        process.exit(1);
      }
      rows.push({ e, h: { y: year, m: r.m, d: r.d }, g, sort: g.y * 10000 + g.m * 100 + g.d });
    }
  } else if (r.t === 'hr') {
    const g = TQ.h2g(year, r.m, r.from, 'umalqura');
    if (g && g.y) rows.push({ e, h: { y: year, m: r.m, d: r.from }, g, to: r.to, sort: g.y * 10000 + g.m * 100 + g.d });
  }
}
// حاجز: أي مناسبتين في نفس الشهر الهجري لازم يتزايد تاريخهما الميلادي مع اليوم الهجري
{
  const byMonth = {};
  for (const r of rows) {
    const k = r.h.m;
    (byMonth[k] = byMonth[k] || []).push(r);
  }
  const bad = [];
  for (const k of Object.keys(byMonth)) {
    const list = byMonth[k].sort((a, b) => a.h.d - b.h.d);
    for (let i = 1; i < list.length; i++) {
      const prev = list[i - 1], cur = list[i];
      if (prev.sort > cur.sort) {
        bad.push(prev.e.ar + ' (' + prev.h.d + ') ' + prev.g.y + '-' + prev.g.m + '-' + prev.g.d +
          ' >= ' + cur.e.ar + ' (' + cur.h.d + ') ' + cur.g.y + '-' + cur.g.m + '-' + cur.g.d);
      }
    }
  }
  if (bad.length) {
    console.error('FAIL: ترتيب التواريخ الميلادية لا يوافق ترتيب الأيام الهجرية داخل الشهر:');
    bad.forEach((b) => console.error('  - ' + b));
    process.exit(1);
  }
}

rows.sort((a, b) => a.sort - b.sort);

const lis = rows.map((x) => {
  const when = x.to
    ? 'من ' + ar(x.h.d) + ' إلى ' + ar(x.to) + ' ' + TQ.hName(x.h.m) + ' ' + ar(year) + ' هـ · يبدأ ' + gFull(x.g)
    : hDate(x.h) + ' · ' + gFull(x.g);
  const st = STATUS[x.e.status] || '';
  return '    <li><b>' + x.e.ar + '</b>' + (st ? ' <span class="st">' + st + '</span>' : '') + '<span class="d">' + when + '</span></li>';
}).join('\n');

const block = `<!--TQ-BAKE:START year=${year} built=${todayStr}-->
<section class="tq-baked" aria-label="مناسبات السنة الهجرية">
  <h2>مناسبات سنة ${ar(year)} هـ</h2>
  <p class="tq-small">قائمة ثابتة في الصفحة لسنة ${ar(year)} هـ (آخر تحديث: ${gDate({ y: ty, m: tm, d: td })}). التواريخ محسوبة على جدول أم القرى، وقد تختلف يومًا عن إعلان بلدك.</p>
  <ul class="tq-baked-list">
${lis}
  </ul>
</section>
<!--TQ-BAKE:END-->`;

const file = path.join(DIR, 'index.html');
let html = fs.readFileSync(file, 'utf8');
const START = '<!--TQ-BAKE:START';
const END = '<!--TQ-BAKE:END-->';
if (html.includes(START) && html.includes(END)) {
  html = html.replace(new RegExp(START.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[\\s\\S]*?' + END.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), block);
} else {
  const anchor = '</main>';
  if (!html.includes(anchor)) throw new Error('موضع الإدراج غير موجود: </main>');
  html = html.replace(anchor, block + '\n' + anchor);
}
fs.writeFileSync(file, html);
console.log('baked', rows.length, 'occasion(s) for', year, 'AH into', file);
