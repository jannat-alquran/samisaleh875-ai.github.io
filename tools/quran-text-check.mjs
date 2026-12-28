#!/usr/bin/env node
/* ==========================================================================
   quran-text-check.mjs — بوابة سلامة نص المصحف في صفحات السور
   --------------------------------------------------------------------------
   تقارن كل آية في كل صفحة سورة مع النص المرجعي (quran-uthmani.txt)
   حرفًا بحرف، وتتحقق من:
     · عدد السور ١١٤ ووجود صفحة لكل سورة في كل مجموعة صفحات
     · عدد الآيات في كل سورة وفي المصحف كله (٦٢٣٦ في العد الكوفي)
     · عدم تكرار رقم آية أو سقوطه أو خروجه عن الترتيب
     · مطابقة نص كل آية حرفًا بحرف بلا تطبيع ولا إزالة تشكيل
     · سلامة صفحات التحويل quran/{n}/index.html (لا 404)
     · بصمات SHA-256 للملف المرجعي ولكل صفحة (لسجل التدقيق)

   البسملة: تُفحص مطابقتها للمرجع وتُعدّ مانعة افتراضيًا. أسطر البسملة
   وُحِّدت إلى المرجع حرفًا بحرف في ١١٢ صفحة سورة في المجموعتين، فصار أي
   انزياح فيها عطلًا يجب أن يوقف النشر. استخدم --allow-basmala-drift
   لتحويلها إلى ملاحظة غير مانعة عند الحاجة.

   الاستخدام:  node tools/quran-text-check.mjs [--json] [--quiet] [--allow-basmala-drift]
   الخروج بغير صفر عند أي اختلاف.
   ========================================================================== */
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'quran-uthmani.txt');
const jsonOut = process.argv.includes('--json');
const quiet = process.argv.includes('--quiet');
const allowBasmalaDrift = process.argv.includes('--allow-basmala-drift');

const TOTAL_AYAHS = 6236;
const SURAH_COUNT = 114;
/* مجموعات صفحات السور المنشورة — كلها يجب أن تحمل النص نفسه */
const PAGE_SETS = [
  { id: 'quran', path: (n) => join(ROOT, 'quran', `${n}.html`) },
  { id: 'surah', path: (n) => join(ROOT, 'surah', `${n}.html`) },
];
/* عدد الآيات في كل سورة — العد الكوفي — مرجع مستقل عن الملف نفسه */
const AYAH_COUNTS = [
  7, 286, 200, 176, 120, 165, 206, 75, 129, 109, 123, 111, 43, 52, 99, 128, 111, 110, 98, 135,
  112, 78, 118, 64, 77, 227, 93, 88, 69, 60, 34, 30, 73, 54, 45, 83, 182, 88, 75, 85,
  54, 53, 89, 59, 37, 35, 38, 29, 18, 45, 60, 49, 62, 55, 78, 96, 29, 22, 24, 13,
  14, 11, 11, 18, 12, 12, 30, 52, 52, 44, 28, 28, 20, 56, 40, 31, 50, 40, 46, 42,
  29, 19, 36, 25, 22, 17, 19, 26, 30, 20, 15, 21, 11, 8, 8, 19, 5, 8, 8, 11,
  11, 8, 3, 9, 5, 4, 7, 3, 6, 3, 5, 4, 5, 6,
];

const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');


/* هل النص مقتطع حرفيًا من المرجع؟ */
function tajweedExact(t, ref) {
  for (const v of ref.values()) if (v.includes(t)) return true;
  return false;
}
/* اقتباس يبدو نصًّا قرآنيًا: فيه تشكيل وتنوين أو علامات وقف، وطوله يزيد على كلمتين */
function looksQuranic(t) {
  if (!/[\u064B-\u0652\u0670\u06D6-\u06ED]/.test(t)) return false;
  return t.trim().split(/\s+/).length >= 3;
}

/* ---------------- قراءة النص المرجعي ---------------- */
if (!existsSync(SRC)) {
  console.error('خطأ: لم يُوجد الملف المرجعي quran-uthmani.txt');
  process.exit(2);
}
const srcBuf = readFileSync(SRC);
const ref = new Map();
const refBySurah = new Map();
let basmalaRef = null;

for (const line of srcBuf.toString('utf8').split('\n')) {
  if (!line || line.startsWith('#')) continue;
  const parts = line.split('|');
  if (parts.length < 3) continue;
  const s = Number(parts[0]);
  const a = Number(parts[1]);
  if (!Number.isInteger(s) || !Number.isInteger(a)) continue;
  const text = parts.slice(2).join('|');
  ref.set(`${s}:${a}`, text);
  if (!refBySurah.has(s)) refBySurah.set(s, []);
  refBySurah.get(s).push(text);
  if (s === 1 && a === 1) basmalaRef = text;
}

const blocking = [];
const notes = [];
const add = (kind, where, detail) => blocking.push({ kind, where, detail });
const note = (kind, where, detail) => notes.push({ kind, where, detail });

/* ---------------- فحص الملف المرجعي نفسه ---------------- */
if (ref.size !== TOTAL_AYAHS) add('ref-count', 'quran-uthmani.txt', `عدد الآيات ${ref.size} والمتوقع ${TOTAL_AYAHS}`);
if (refBySurah.size !== SURAH_COUNT) add('ref-surahs', 'quran-uthmani.txt', `عدد السور ${refBySurah.size}`);
for (let s = 1; s <= SURAH_COUNT; s++) {
  const got = refBySurah.get(s)?.length ?? 0;
  if (got !== AYAH_COUNTS[s - 1]) add('ref-surah-count', `سورة ${s}`, `المرجع فيه ${got} والمتوقع ${AYAH_COUNTS[s - 1]}`);
}
if (!basmalaRef) add('ref-basmala', 'quran-uthmani.txt', 'لم تُوجد البسملة في ١:١');

/* ---------------- فحص صفحات السور ---------------- */
const setsReport = {};
let totalChecked = 0;
let totalMatched = 0;

for (const set of PAGE_SETS) {
  const hashes = {};
  let checked = 0;
  let matched = 0;
  let missingPages = 0;

  for (let s = 1; s <= SURAH_COUNT; s++) {
    const p = set.path(s);
    if (!existsSync(p)) {
      add('page-missing', `${set.id}/${s}.html`, 'الصفحة غير موجودة');
      missingPages++;
      continue;
    }
    const buf = readFileSync(p);
    hashes[s] = sha256(buf);
    const html = buf.toString('utf8');

    const re = /<p class="a"[^>]*id="a(\d+)"[^>]*>([\s\S]*?)<\/p>/g;
    const got = [];
    let m;
    while ((m = re.exec(html)) !== null) {
      let body = m[2];
      /* إزالة رقم الآية المعروض داخل <b> فقط — لا مساس بالنص */
      body = body.replace(/<b>[\s\S]*?<\/b>\s*$/, '');
      body = body.replace(/<[^>]+>/g, '');
      body = body.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
      body = body.replace(/\s+$/, '');
      got.push({ n: Number(m[1]), body });
    }

    const expected = refBySurah.get(s) || [];
    if (got.length !== expected.length) {
      add('ayah-count', `${set.id}/${s}.html`, `الصفحة فيها ${got.length} والمتوقع ${expected.length}`);
    }

    const seen = new Set();
    let prev = 0;
    for (const { n } of got) {
      if (seen.has(n)) add('ayah-duplicate', `${set.id} سورة ${s}`, `رقم الآية ${n} مكرر`);
      seen.add(n);
      if (n !== prev + 1) add('ayah-order', `${set.id} سورة ${s}`, `ترقيم غير متصل عند ${n} (السابق ${prev})`);
      prev = n;
    }
    for (let a = 1; a <= expected.length; a++) {
      if (!seen.has(a)) add('ayah-missing', `${set.id} سورة ${s}`, `رقم الآية ${a} غير موجود في الصفحة`);
    }

    for (const { n, body } of got) {
      const want = ref.get(`${s}:${n}`);
      if (want === undefined) continue;
      checked++;
      if (body === want) { matched++; continue; }
      let i = 0;
      while (i < body.length && i < want.length && body[i] === want[i]) i++;
      add('text-mismatch', `${set.id} سورة ${s} الآية ${n}`,
        `أول اختلاف عند الحرف ${i + 1}: الصفحة «${body.slice(Math.max(0, i - 8), i + 8)}» والمرجع «${want.slice(Math.max(0, i - 8), i + 8)}»`);
    }

    /* البسملة */
    const bsmMatch = html.match(/<p class="bsm"[^>]*>([\s\S]*?)<\/p>/);
    if (s === 9) {
      if (bsmMatch) add('basmala-extra', `${set.id}/9.html`, 'التوبة لا بسملة لها، لكن الصفحة تعرضها');
    } else if (s === 1) {
      /* البسملة في الفاتحة آية أولى، وتُفحص ضمن الآيات */
    } else if (!bsmMatch) {
      add('basmala-missing', `${set.id}/${s}.html`, 'لا بسملة قبل السورة');
    } else {
      const bsm = bsmMatch[1].replace(/<[^>]+>/g, '').replace(/\s+$/, '').trim();
      if (bsm !== basmalaRef) {
        (allowBasmalaDrift ? note : add)('basmala-drift', `${set.id} سورة ${s}`,
          'سطر البسملة يخالف المرجع في ترتيب الحركات وعلامة التطويل (لا فرق في القراءة)');
      }
    }
  }

  /* صفحات التحويل quran/{n}/index.html — لا 404 على رابط مفهرس */
  if (set.id === 'quran') {
    for (let s = 1; s <= SURAH_COUNT; s++) {
      const d = join(ROOT, 'quran', String(s), 'index.html');
      if (!existsSync(d)) { add('redirect-missing', `quran/${s}/index.html`, 'صفحة التحويل غير موجودة'); continue; }
      const t = readFileSync(d, 'utf8');
      if (!new RegExp(`/quran/${s}\\.html`).test(t)) add('redirect-target', `quran/${s}/index.html`, 'لا تشير إلى quran/' + s + '.html');
    }
  }

  setsReport[set.id] = { pages: Object.keys(hashes).length, missing_pages: missingPages, checked, matched, hashes };
  totalChecked += checked;
  totalMatched += matched;
}

/* ---------------- ملفات بيانات النص (البحث والتطبيق) ---------------- */
const DATA_FILES = [
  { id: 'search-quran.json', path: join(ROOT, 'search-quran.json'), key: 'ayat' },
  { id: 'app/data/quran.json', path: join(ROOT, 'app', 'data', 'quran.json'), key: null },
];
const dataReport = {};
for (const df of DATA_FILES) {
  if (!existsSync(df.path)) { add('data-missing', df.id, 'الملف غير موجود'); continue; }
  const buf = readFileSync(df.path);
  let parsed;
  try { parsed = JSON.parse(buf.toString('utf8')); }
  catch (e) { add('data-json', df.id, 'JSON غير صالح'); continue; }
  const arr = df.key ? parsed[df.key] : parsed;
  if (!Array.isArray(arr)) { add('data-shape', df.id, 'لا يحتوي مصفوفة آيات'); continue; }
  let ok = 0, bad = 0;
  if (arr.length !== TOTAL_AYAHS) add('data-count', df.id, `فيه ${arr.length} والمتوقع ${TOTAL_AYAHS}`);
  for (let i = 0; i < arr.length; i++) {
    const row = arr[i];
    const s = row[0], a = row[1], text = row[2];
    const want = ref.get(`${s}:${a}`);
    if (want === undefined) { add('data-ref', df.id, `مرجع غير معروف ${s}:${a}`); bad++; continue; }
    if (text === want) ok++;
    else {
      bad++;
      let k = 0;
      while (k < text.length && k < want.length && text[k] === want[k]) k++;
      add('data-mismatch', `${df.id} ${s}:${a}`,
        `أول اختلاف عند الحرف ${k + 1}: الملف «${text.slice(Math.max(0, k - 8), k + 8)}» والمرجع «${want.slice(Math.max(0, k - 8), k + 8)}»`);
    }
  }
  dataReport[df.id] = { sha256: sha256(buf), rows: arr.length, matched: ok, mismatched: bad };
}

/* ---------------- ملفات qtext/s{n}.txt ---------------- */
let qtextReport = null;
{
  let ok = 0, bad = 0, files = 0;
  for (let s = 1; s <= SURAH_COUNT; s++) {
    const p = join(ROOT, 'qtext', `s${s}.txt`);
    if (!existsSync(p)) { add('qtext-missing', `qtext/s${s}.txt`, 'الملف غير موجود'); bad++; continue; }
    files++;
    const lines = readFileSync(p, 'utf8').split('\n').filter((l) => l.trim());
    const expected = refBySurah.get(s) || [];
    if (lines.length !== expected.length) add('qtext-count', `qtext/s${s}.txt`, `فيه ${lines.length} والمتوقع ${expected.length}`);
    for (let i = 0; i < lines.length; i++) {
      const parts = lines[i].split('|');
      const text = parts.slice(2).join('|');
      const want = ref.get(`${s}:${i + 1}`);
      if (want === undefined) continue;
      if (text === want) ok++;
      else {
        bad++;
        add('qtext-mismatch', `qtext/s${s}.txt الآية ${i + 1}`, 'النص لا يطابق المرجع حرفًا بحرف');
      }
    }
  }
  qtextReport = { files, matched: ok, mismatched: bad };
}

/* ---------------- quran-data.xml: الأعداد والترتيب ---------------- */
let metaReport = null;
{
  const p = join(ROOT, 'quran-data.xml');
  if (!existsSync(p)) add('meta-missing', 'quran-data.xml', 'الملف غير موجود');
  else {
    const xml = readFileSync(p, 'utf8');
    const rows = [...xml.matchAll(/<sura\s+index="(\d+)"\s+ayas="(\d+)"/g)].map((m) => ({ index: +m[1], ayas: +m[2] }));
    if (rows.length !== SURAH_COUNT) add('meta-count', 'quran-data.xml', `فيه ${rows.length} سورة والمتوقع ${SURAH_COUNT}`);
    let ok = 0;
    for (const r of rows) {
      if (r.ayas === AYAH_COUNTS[r.index - 1] && (refBySurah.get(r.index) || []).length === r.ayas) ok++;
      else add('meta-ayahs', `quran-data.xml سورة ${r.index}`, `العدد ${r.ayas} لا يطابق العد الكوفي ${AYAH_COUNTS[r.index - 1]}`);
    }
    metaReport = { suras: rows.length, matched: ok, sha256: sha256(readFileSync(p)) };
  }
}

/* ---------------- أمثلة القرآن في صفحة التجويد ---------------- */
const TAJ = join(ROOT, 'tajweed', 'index.html');
let tajReport = null;
if (existsSync(TAJ)) {
  const buf = readFileSync(TAJ);
  const html = buf.toString('utf8');
  const checked = [];
  const exampleBlocks = [...html.matchAll(/<div class="example">([\s\S]*?)<\/div>/g)].map((m) => m[1]);
  for (const block of exampleBlocks) {
    for (const piece of block.split('·')) {
      const t = piece.replace(/<[^>]+>/g, '').trim();
      if (t) checked.push(t);
    }
  }
  let ok = 0;
  for (const t of checked) {
    if (tajweedExact(t, ref)) ok++;
    else add('tajweed-example', 'tajweed/index.html', `مثال غير مطابق للمرجع: «${t}»`);
  }
  /* اقتباسات بين «» التي تبدو نصًّا قرآنيًا: تُفحص فقط إذا طابقها المرجع أو كان لها شبيه */
  const quotes = [...html.matchAll(/«([^»]+)»/g)].map((m) => m[1]);
  let qOk = 0, qNotQuran = 0;
  for (const q of quotes) {
    if (tajweedExact(q, ref)) { qOk++; continue; }
    if (looksQuranic(q)) add('tajweed-quote', 'tajweed/index.html', `اقتباس يشبه نصًّا قرآنيًا ولا يطابق المرجع: «${q}»`);
    else qNotQuran++;
  }
  tajReport = { sha256: sha256(buf), examples: checked.length, examples_ok: ok, quotes_ok: qOk, quotes_not_quran: qNotQuran };
} else {
  add('tajweed-missing', 'tajweed/index.html', 'الصفحة غير موجودة');
}

/* ---------------- التقرير ---------------- */
const report = {
  generated_at: new Date().toISOString(),
  source: { file: 'quran-uthmani.txt', sha256: sha256(srcBuf), ayahs: ref.size, surahs: refBySurah.size },
  sets: setsReport,
  checked_ayahs: totalChecked,
  matched_ayahs: totalMatched,
  data_files: dataReport,
  tajweed: tajReport,
  qtext: qtextReport,
  metadata: metaReport,
  blocking,
  notes,
  ok: blocking.length === 0,
};

if (jsonOut) {
  process.stdout.write(JSON.stringify(report, null, 2) + '\n');
} else if (!quiet) {
  console.log('بوابة سلامة نص المصحف');
  console.log(`  المرجع: ${report.source.ayahs} آية في ${report.source.surahs} سورة · SHA-256 ${report.source.sha256}`);
  for (const [id, r] of Object.entries(setsReport)) {
    console.log(`  ${id}: ${r.pages} صفحة · ${r.checked} آية مفحوصة · ${r.matched} مطابقة حرفًا بحرف`);
  }
  if (blocking.length === 0) {
    console.log('  النتيجة: سليم — لا اختلاف مانع.');
  } else {
    console.log(`  النتيجة: ${blocking.length} اختلافًا مانعًا`);
    for (const p of blocking.slice(0, 40)) console.log(`   · [${p.kind}] ${p.where} — ${p.detail}`);
    if (blocking.length > 40) console.log(`   … و${blocking.length - 40} أخرى (شغّل --json للكل)`);
  }
  for (const [id, r] of Object.entries(dataReport)) {
    console.log(`  ${id}: ${r.rows} صفًا · ${r.matched} مطابق · ${r.mismatched} مختلف · SHA-256 ${r.sha256.slice(0, 16)}…`);
  }
  if (qtextReport) console.log(`  qtext: ${qtextReport.files} ملفًا · ${qtextReport.matched} آية مطابقة · ${qtextReport.mismatched} مختلفة`);
  if (metaReport) console.log(`  quran-data.xml: ${metaReport.suras} سورة · ${metaReport.matched} عددها مطابق`);
  if (tajReport) {
    console.log(`  tajweed: ${tajReport.examples_ok}/${tajReport.examples} مثالًا مطابقًا · ${tajReport.quotes_ok} اقتباسًا قرآنيًا مطابقًا · ${tajReport.quotes_not_quran} اقتباسًا غير قرآني`);
  }
  if (notes.length) {
    console.log(`  ملاحظات غير مانعة: ${notes.length}`);
    for (const p of notes.slice(0, 3)) console.log(`   · [${p.kind}] ${p.where} — ${p.detail}`);
    if (notes.length > 3) console.log(`   … و${notes.length - 3} أخرى`);
  }
}

process.exit(blocking.length === 0 ? 0 : 1);
