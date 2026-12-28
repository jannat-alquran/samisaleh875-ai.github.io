/* ==========================================================================
   ayah-tools.js — أدوات الآية في صفحات السور · جَنَّة القُرءَان
   --------------------------------------------------------------------------
   ١) تفسير لكل آية: الميسر · السعدي · ابن كثير · الطبري · القرطبي.
      النصوص ملفات ثابتة في /tafsir-data/ — مفيش أي طلب لخدمة خارجية وقت التصفح،
      والتفسير الفاضي ما بيتعرضش أبدًا (قايمة المتاح لكل تفسير في index.json).
   ٢) مشغّل آية بآية: تشغيل/إيقاف بزرار واحد · تظليل الآية · انتقال تلقائي ·
      تكرار الآية ١–٩٩ · تكرار مقطع · سرعة · مؤقت نوم · اختيار القارئ.
      الصوت من everyayah.com (أرشيف مفتوح، نفس مصدر «آية بآية» المعتمد في الموقع).
   ٣) مفضلة الآيات وملاحظات شخصية على الجهاز وحده + تصدير/استيراد.
   نص القرءان ما بيتلمسش: كل الإضافات عناصر جديدة بعد كل آية.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__jqAyahTools) return;
  window.__jqAyahTools = 1;

  var MAIN = document.querySelector('main');
  if (!MAIN) return;
  var m = location.pathname.match(/\/quran(?:-stage)?\/(\d{1,3})(?:\.html)?\/?$/);
  var S = m ? parseInt(m[1], 10) : 0;
  if (!(S >= 1 && S <= 114)) return;

  var SURAHS = ["الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس", "هود", "يوسف", "الرعد", "إبراهيم", "الحجر", "النحل", "الإسراء", "الكهف", "مريم", "طه", "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم", "لقمان", "السجدة", "الأحزاب", "سبإ", "فاطر", "يس", "الصافات", "ص", "الزمر", "غافر", "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية", "الأحقاف", "محمد", "الفتح", "الحجرات", "ق", "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة", "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم", "الحاقة", "المعارج", "نوح", "الجن", "المزمل", "المدثر", "القيامة", "الانسان", "المرسلات", "النبإ", "النازعات", "عبس", "التكوير", "الانفطار", "المطففين", "الانشقاق", "البروج", "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد", "الشمس", "الليل", "الضحى", "الشرح", "التين", "العلق", "القدر", "البينة", "الزلزلة", "العاديات", "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر", "المسد", "الإخلاص", "الفلق", "الناس"];
  var AY = [].slice.call(MAIN.querySelectorAll('p.a[id^="a"]')).map(function (p) {
    return { el: p, n: parseInt(p.id.slice(1), 10) };
  }).filter(function (o) { return o.n > 0; });
  if (!AY.length) return;
  var N = AY.length;

  /* ---------------- أدوات صغيرة ---------------- */
  var D = '٠١٢٣٤٥٦٧٨٩';
  function ar(x) { return String(x).replace(/[0-9]/g, function (c) { return D[+c]; }); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function pad3(x) { return ('00' + x).slice(-3); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function ls(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function ss(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  var toastT = null;
  function toast(msg) {
    var t = document.getElementById('jq-toast');
    if (!t) {
      t = el('div', 'jq-toast'); t.id = 'jq-toast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite');
      document.body.appendChild(t);
    }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('on'); }, 3200);
  }

  /* ---------------- المصادر ---------------- */
  /* ٢٨ ديسمبر ٢٠٢٦: أُوقفت تفاسير ابن كثير والطبري والقرطبي.
     السبب: نصوصها مأخوذة من Quran.com، وشروط Quran Foundation تمنع
     تخزين المحتوى في مستودع عام أو تقديمه من ملفات ثابتة (إعادة توزيع).
     الأعمال نفسها ملك عام، وتُعاد بعد استبدال النص بنسخة موثّقة المصدر. */
  var EDS = [
    { k: 'm', n: 'الميسر', book: 'تفسير الميسر', who: 'مجمع الملك فهد لطباعة المصحف الشريف' },
    { k: 's', n: 'السعدي', book: 'تيسير الكريم الرحمن', who: 'عبد الرحمن بن ناصر السعدي' }
  ];
  var ED_BY_K = {}; EDS.forEach(function (e) { ED_BY_K[e.k] = e; });

  var RECS = [
    { d: 'Minshawy_Murattal_128kbps', n: 'محمد صديق المنشاوي', s: 'مرتّل' },
    { d: 'Minshawy_Mujawwad_192kbps', n: 'محمد صديق المنشاوي', s: 'مجوّد' },
    { d: 'Abdul_Basit_Murattal_192kbps', n: 'عبد الباسط عبد الصمد', s: 'مرتّل' },
    { d: 'Abdul_Basit_Mujawwad_128kbps', n: 'عبد الباسط عبد الصمد', s: 'مجوّد' },
    { d: 'Husary_128kbps', n: 'محمود خليل الحصري', s: 'مرتّل' },
    { d: 'Husary_128kbps_Mujawwad', n: 'محمود خليل الحصري', s: 'مجوّد' },
    { d: 'MaherAlMuaiqly128kbps', n: 'ماهر المعيقلي', s: 'مرتّل' },
    { d: 'Abdurrahmaan_As-Sudais_192kbps', n: 'عبد الرحمن السديس', s: 'مرتّل' },
    { d: 'Abu_Bakr_Ash-Shaatree_128kbps', n: 'أبو بكر الشاطري', s: 'مرتّل' },
    { d: 'Muhammad_Ayyoub_128kbps', n: 'محمد أيوب', s: 'مرتّل' },
    { d: 'Hudhaify_128kbps', n: 'علي الحذيفي', s: 'مرتّل' },
    { d: 'Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net', n: 'أحمد بن علي العجمي', s: 'مرتّل' },
    { d: 'Muhammad_Jibreel_128kbps', n: 'محمد جبريل', s: 'مرتّل' },
    { d: 'Mohammad_al_Tablaway_128kbps', n: 'محمد محمود الطبلاوي', s: 'مرتّل' },
    { d: 'Abdullah_Basfar_192kbps', n: 'عبد الله بصفر', s: 'مرتّل' },
    { d: 'Ghamadi_40kbps', n: 'سعد الغامدي', s: 'مرتّل' }
  ];

  /* ---------------- الأنماط ---------------- */
  var CSS = [
    ':root{--jq-ink:#0b2035;--jq-ink2:#22384c;--jq-muted:#41586d;--jq-line:#c6d7e6;--jq-page:#ffffff;--jq-soft:#eef4fa;--jq-gold:#7d5510;--jq-gold-bg:#fdf4e0;--jq-now:#fff6d8;--jq-now-line:#8a5f16;--jq-btn:#ffffff;--jq-focus:#0b3f63}',
    'html[data-jn-dark="1"],html[data-jn-theme="dark"]{--jq-ink:#e8f0f8;--jq-ink2:#cfdded;--jq-muted:#a8bacd;--jq-line:#2f3f4f;--jq-page:#131f2c;--jq-soft:#182535;--jq-gold:#e4c778;--jq-gold-bg:#1c2734;--jq-now:#1d2a1d;--jq-now-line:#e4c778;--jq-btn:#16202c;--jq-focus:#e4c778}',
    '.jqt{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:-6px 0 16px;padding:0;box-sizing:border-box;max-width:100%;font-family:var(--rd-sans,system-ui,Tahoma,sans-serif)}',
    '.jqt-b{display:inline-flex;align-items:center;gap:5px;min-height:42px;padding:5px 11px;border:1px solid var(--jq-line);border-radius:11px;background:var(--jq-btn);color:var(--jq-ink);font:inherit;font-size:15.5px;font-weight:600;line-height:1.3;cursor:pointer;box-sizing:border-box}',
    '.jqt-b:hover{border-color:var(--jq-gold)}',
    '.jqt-b:focus-visible,.jqt select:focus-visible,.jqp button:focus-visible,.jqp select:focus-visible,.jqt textarea:focus-visible{outline:3px solid var(--jq-focus);outline-offset:2px}',
    '.jqt-b[aria-pressed="true"]{background:var(--jq-gold-bg);border-color:var(--jq-gold);color:var(--jq-gold)}',
    '.jqt-l{display:inline-flex;align-items:center;gap:6px;min-height:42px;padding:0 10px;border:1px solid var(--jq-line);border-radius:11px;background:var(--jq-btn);box-sizing:border-box;max-width:100%}',
    '.jqt-l>span{font-size:15px;font-weight:600;color:var(--jq-muted);white-space:nowrap}',
    '.jqt select{min-height:34px;max-width:100%;border:0;background:transparent;color:var(--jq-ink);font:inherit;font-size:15.5px;font-weight:600;padding:2px 2px;cursor:pointer}',
    '.jqt select option{background:var(--jq-page);color:var(--jq-ink)}',
    '.jqt-taf,.jqt-nt{box-sizing:border-box;max-width:100%;margin:0 0 16px;padding:12px 14px;border:1px solid var(--jq-line);border-inline-start:4px solid var(--jq-gold);border-radius:12px;background:var(--jq-soft);color:var(--jq-ink);font-family:var(--rd-sans,system-ui,Tahoma,sans-serif)}',
    '.jqt-taf[hidden],.jqt-nt[hidden]{display:none}',
    '.jqt-taf-h{margin:0 0 8px;font-size:16.5px;font-weight:700;color:var(--jq-ink);display:flex;flex-wrap:wrap;align-items:center;gap:8px}',
    '.jqt-taf-x{margin-inline-start:auto;min-height:34px;padding:3px 10px;border:1px solid var(--jq-line);border-radius:9px;background:var(--jq-btn);color:var(--jq-muted);font:inherit;font-size:14.5px;font-weight:600;cursor:pointer}',
    '.jqt-taf-h b{color:var(--jq-gold);font-size:17.5px}',
    '.jqt-taf-s{display:block;margin-top:3px;font-size:14.5px;font-weight:500;color:var(--jq-muted)}',
    '.jqt-taf-b{margin:0;font-size:18px;line-height:2.05;color:var(--jq-ink2);text-align:start;overflow-wrap:break-word}',
    '.jqt-taf-b p{margin:0 0 10px}',
    '.jqt-taf-b p:last-child{margin-bottom:0}',
    '.jqt-taf-f{margin:10px 0 0;padding-top:8px;border-top:1px solid var(--jq-line);font-size:13.5px;color:var(--jq-muted)}',
    '.jqt-nt-l{display:block;margin:0 0 6px;font-size:15.5px;font-weight:700;color:var(--jq-ink)}',
    '.jqt-nt textarea{display:block;width:100%;min-height:88px;box-sizing:border-box;padding:10px;border:1px solid var(--jq-line);border-radius:10px;background:var(--jq-page);color:var(--jq-ink);font:inherit;font-size:17px;line-height:1.8;resize:vertical}',
    '.jqt-nt-a{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}',
    '.jqt-nv{margin:-8px 0 16px;padding:8px 12px;border:1px dashed var(--jq-gold);border-radius:10px;background:var(--jq-gold-bg);color:var(--jq-ink);font-size:16.5px;line-height:1.85;box-sizing:border-box;max-width:100%;overflow-wrap:break-word}',
    '.jqt-nv b{color:var(--jq-gold);font-size:14.5px;display:block;margin-bottom:2px}',
    'p.a.jq-now{background:var(--jq-now)!important;box-shadow:inset 4px 0 0 var(--jq-now-line);border-radius:10px}',
    'p.a.jq-flash{animation:jqflash 2.4s ease-out 1}',
    '@keyframes jqflash{0%,40%{background:var(--jq-gold-bg)}100%{background:transparent}}',
    '.jqp{box-sizing:border-box;max-width:100%;margin:0 0 14px;padding:8px 10px;border:1px solid var(--jq-line);border-radius:14px;background:var(--jq-page);color:var(--jq-ink);box-shadow:0 2px 10px rgba(15,36,56,.08);font-family:var(--rd-sans,system-ui,Tahoma,sans-serif)}',
    '.jqp.sticky{position:sticky;top:var(--jqp-top,0px);z-index:840}',
    '.jqp-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;max-width:100%}',
    '.jqp-row+.jqp-row{margin-top:8px}',
    '.jqp-opts[hidden]{display:none}',
    '.jqp-opts{margin-top:8px;padding-top:8px;border-top:1px solid var(--jq-line)}',
    '.jqp-play{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:104px;min-height:48px;padding:6px 14px;border:2px solid var(--jq-gold);border-radius:12px;background:var(--jq-gold);color:#fff;font:inherit;font-size:17px;font-weight:700;cursor:pointer}',
    'html[data-jn-dark="1"] .jqp-play,html[data-jn-theme="dark"] .jqp-play{color:#131f2c}',
    '.jqp-play[aria-pressed="true"]{background:var(--jq-page);color:var(--jq-gold)}',
    '.jqp-now{display:flex;align-items:center;gap:8px;min-height:34px;font-size:16px;font-weight:600;color:var(--jq-ink)}',
    '.jqp-now b{display:inline-block;min-width:38px;padding:2px 8px;border:1px solid var(--jq-gold);border-radius:8px;background:var(--jq-gold-bg);color:var(--jq-gold);text-align:center;font-size:16px}',
    '.jqp-st{font-size:14.5px;font-weight:500;color:var(--jq-muted)}',
    '.jqp-l{display:inline-flex;align-items:center;gap:5px;min-height:40px;padding:0 9px;border:1px solid var(--jq-line);border-radius:10px;background:var(--jq-btn);box-sizing:border-box;max-width:100%}',
    '.jqp-l>span{font-size:14.5px;font-weight:600;color:var(--jq-muted);white-space:nowrap}',
    '.jqp select,.jqp input[type="number"]{min-height:30px;max-width:100%;border:0;background:transparent;color:var(--jq-ink);font:inherit;font-size:15px;font-weight:600;padding:1px 2px}',
    '.jqp select option{background:var(--jq-page);color:var(--jq-ink)}',
    '.jqp input[type="number"]{width:58px;border:1px solid var(--jq-line);border-radius:8px;padding:3px 4px;text-align:center}',
    '.jqp-mini{min-height:38px;padding:4px 10px;border:1px solid var(--jq-line);border-radius:10px;background:var(--jq-btn);color:var(--jq-ink);font:inherit;font-size:14.5px;font-weight:600;cursor:pointer}',
    '.jqp-chk{display:inline-flex;align-items:center;gap:6px;min-height:40px;font-size:15px;font-weight:600;color:var(--jq-ink);cursor:pointer}',
    '.jqp-chk input{width:20px;height:20px;accent-color:#8a5f16}',
    '.jq-toast{position:fixed;inset-inline:0;bottom:18px;margin:auto;width:fit-content;max-width:92vw;padding:10px 16px;border-radius:12px;background:#0b2035;color:#fff;font:600 16px/1.5 system-ui,Tahoma,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25);opacity:0;pointer-events:none;transition:opacity .2s;z-index:9999}',
    '.jq-toast.on{opacity:1}',
    '@media(max-width:520px){.jqt{gap:5px}.jqt-b,.jqt-l{font-size:15px;padding:4px 9px;min-height:44px}.jqt-snd span,.jqt-note span,.jqt-l>span{display:none}.jqt select{min-height:34px;font-size:15px}.jqp-play{min-width:92px;min-height:46px;font-size:16px}.jqp-now{font-size:15px}.jqt-taf-b{font-size:17px}}',
    '@media print{.jqt,.jqp,.jqt-nt,.jqt-nv,.jq-toast{display:none!important}}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'jq-ayah-css'; st.textContent = CSS;
  document.head.appendChild(st);

  /* ---------------- المفضلة والملاحظات ---------------- */
  var FAV_K = 'jq_ayah_favs', NOTE_K = 'jq_ayah_notes';
  function favList() { var a = ls(FAV_K, []); return Array.isArray(a) ? a : []; }
  function noteList() { var a = ls(NOTE_K, []); return Array.isArray(a) ? a : []; }
  function hasFav(n) { return favList().some(function (x) { return +x.s === S && +x.n === n; }); }
  function getNote(n) { var r = noteList().filter(function (x) { return +x.s === S && +x.n === n; })[0]; return r ? r.x : ''; }
  function setFav(n, on) {
    var L = favList().filter(function (x) { return !(+x.s === S && +x.n === n); });
    if (on) L.push({ s: S, n: n, t: Date.now() });
    ss(FAV_K, L);
  }
  function setNote(n, txt) {
    var L = noteList().filter(function (x) { return !(+x.s === S && +x.n === n); });
    if (txt) L.push({ s: S, n: n, x: txt, t: Date.now() });
    ss(NOTE_K, L);
  }

  /* ---------------- التفسير ---------------- */
  var MISSING = {};       // {k: {'s:n':1}}
  var CHUNKSIDX = {};     // {k: {sura: [starts]}}
  var IDX_READY = false;
  var IDX_WAIT = [];
  function idxReady(cb) { if (IDX_READY) return cb(); IDX_WAIT.push(cb); }
  (function loadIndex() {
    fetch('/tafsir-data/index.json?v=20261224a', { cache: 'force-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (j && j.chunks) CHUNKSIDX = j.chunks;
        if (j && j.missing) {
          Object.keys(j.missing).forEach(function (k) {
            MISSING[k] = {};
            (j.missing[k] || []).forEach(function (key) { MISSING[k][key] = 1; });
          });
        }
        IDX_READY = true; IDX_WAIT.forEach(function (f) { try { f(); } catch (e) {} }); IDX_WAIT = [];
      })
      .catch(function () { IDX_READY = true; IDX_WAIT.forEach(function (f) { try { f(); } catch (e) {} }); IDX_WAIT = []; });
  })();
  function avail(k, n) { return !(MISSING[k] && MISSING[k][S + ':' + n]); }

  function chunkStart(k, n) {
    var arr = CHUNKSIDX[k] && CHUNKSIDX[k][String(S)];
    if (arr && arr.length) {
      var lo = 0, hi = arr.length - 1, best = arr[0];
      while (lo <= hi) { var mid = (lo + hi) >> 1; if (arr[mid] <= n) { best = arr[mid]; lo = mid + 1; } else hi = mid - 1; }
      return best;
    }
    return Math.floor((n - 1) / 20) * 20 + 1;
  }
  var CHUNKS = {};        // k|sura|from -> promise
  function chunk(k, from) {
    var key = k + '|' + S + '|' + from;
    if (!CHUNKS[key]) {
      CHUNKS[key] = fetch('/tafsir-data/' + k + '/' + S + '-' + from + '.json?v=20261224a', { cache: 'force-cache' })
        .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
        .catch(function (e) { CHUNKS[key] = null; throw e; });
    }
    return CHUNKS[key];
  }

  function showTaf(host, n, k) {
    var box = host.querySelector('.jqt-taf');
    var ed = ED_BY_K[k];
    if (!ed) { box.hidden = true; box.innerHTML = ''; return; }
    if (!avail(k, n)) {
      box.hidden = true; box.innerHTML = '';
      toast('تفسير ' + ed.n + ' غير متاح لهذه الآية');
      var sel = host.querySelector('.jqt-ed'); if (sel) sel.value = '';
      return;
    }
    box.hidden = false;
    box.innerHTML = '<div class="jqt-taf-h"><b>' + esc(ed.book) + '</b><span class="jqt-taf-s">' + esc(ed.who) + '</span></div><div class="jqt-taf-b">جارٍ التحميل…</div>';
    idxReady(function () {
      var from = chunkStart(k, n);
      if (!avail(k, n)) { box.hidden = true; box.innerHTML = ''; toast('تفسير ' + ed.n + ' غير متاح لهذه الآية'); return; }
      chunk(k, from).then(function (j) {
        var txt = j && j.x ? j.x[String(n)] : '';
        if (!txt) {
          box.hidden = true; box.innerHTML = '';
          toast('تفسير ' + ed.n + ' غير متاح لهذه الآية');
          var s2 = host.querySelector('.jqt-ed'); if (s2) s2.value = '';
          return;
        }
        var body = txt.split('\n').filter(function (l) { return l.trim(); })
          .map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('');
        box.innerHTML = '<div class="jqt-taf-h"><b>' + esc(ed.book) + '</b><button type="button" class="jqt-taf-x" aria-label="إخفاء التفسير">× إخفاء</button><span class="jqt-taf-s">' + esc(ed.who) + '</span></div><div class="jqt-taf-b">' + body + '</div><div class="jqt-taf-f">النص كما هو عند المصدر، بلا تعديل ولا اختصار — جَنَّة القُرءَان</div>';
        var xb = box.querySelector('.jqt-taf-x');
        if (xb) xb.addEventListener('click', function () { box.hidden = true; box.innerHTML = ''; var se = host.querySelector('.jqt-ed'); if (se) se.value = ''; });
      }).catch(function () {
        box.innerHTML = '<div class="jqt-taf-h"><b>' + esc(ed.book) + '</b></div><div class="jqt-taf-b">تعذّر تحميل التفسير الآن. تأكد من الاتصال ثم اختر التفسير تاني.</div>';
      });
    });
  }

  /* ---------------- المشغّل ---------------- */
  var audio = document.createElement('audio');
  audio.preload = 'none';
  audio.setAttribute('playsinline', '');
  var P = ls('jq_ayah_player', {}) || {};
  var state = {
    i: 1, playing: false, rep: Math.min(Math.max(parseInt(P.rep, 10) || 1, 1), 99),
    rate: parseFloat(P.rate) || 1, rec: P.rec || RECS[0].d,
    sleepMin: 0, sleepAt: 0, sleepTick: null,
    range: null
  };
  if (!RECS.some(function (r) { return r.d === state.rec; })) state.rec = RECS[0].d;
  function saveP() { ss('jq_ayah_player', { rec: state.rec, rate: state.rate, rep: state.rep }); }

  var bar = el('section', 'jqp');
  bar.setAttribute('aria-label', 'مشغّل الآيات');
  bar.innerHTML = [
    '<div class="jqp-row">',
    '<button type="button" class="jqp-play" aria-pressed="false" aria-label="تشغيل التلاوة">▶ <span>تشغيل</span></button>',
    '<div class="jqp-now"><span class="jqp-st">الآية</span> <b class="jqp-n">١</b> <span class="jqp-st jqp-name"></span></div>',
    '<button type="button" class="jqp-mini jqp-more" aria-expanded="false" aria-controls="jqp-opts">خيارات</button>',
    '</div>',
    '<div class="jqp-opts" id="jqp-opts" hidden>',
    '<div class="jqp-row">',
    '<button type="button" class="jqp-mini jqp-stop">إيقاف</button>',
    '<label class="jqp-l"><span>القارئ</span><select class="jqp-rec" aria-label="اختيار القارئ">' +
      RECS.map(function (r) { return '<option value="' + r.d + '">' + esc(r.n) + ' · ' + esc(r.s) + '</option>'; }).join('') +
      '</select></label>',
    '<label class="jqp-l"><span>تكرار الآية</span><select class="jqp-rep" aria-label="تكرار الآية">' +
      [1,2,3,4,5,6,7,8,9,10,15,20,25,30,40,50,60,70,80,90,99].map(function (v) { return '<option value="' + v + '">' + (v === 1 ? 'مرة واحدة' : ar(v) + ' مرات') + '</option>'; }).join('') +
      '</select></label>',
    '<label class="jqp-l"><span>السرعة</span><select class="jqp-rate" aria-label="سرعة التلاوة">' +
      [0.5,0.75,0.9,1,1.1,1.25,1.5].map(function (v) { return '<option value="' + v + '">' + (v === 1 ? 'عادي' : String(v).replace('.', '٫')) + '</option>'; }).join('') +
      '</select></label>',
    '<label class="jqp-l"><span>مؤقت النوم</span><select class="jqp-sleep" aria-label="مؤقت النوم">' +
      [[0,'بدون'],[5,'٥ دقائق'],[10,'١٠ دقائق'],[15,'١٥ دقيقة'],[30,'٣٠ دقيقة'],[45,'٤٥ دقيقة'],[60,'ساعة']].map(function (p) { return '<option value="' + p[0] + '">' + p[1] + '</option>'; }).join('') +
      '</select></label>',
    '</div>',
    '<div class="jqp-row">',
    '<label class="jqp-chk"><input type="checkbox" class="jqp-range-on" aria-label="تكرار مقطع"> تكرار مقطع</label>',
    '<label class="jqp-l"><span>من آية</span><input type="number" class="jqp-from" min="1" max="' + N + '" value="1" aria-label="من آية"></label>',
    '<label class="jqp-l"><span>إلى آية</span><input type="number" class="jqp-to" min="1" max="' + N + '" value="' + Math.min(5, N) + '" aria-label="إلى آية"></label>',
    '<label class="jqp-l"><span>تكرار المقطع</span><select class="jqp-rtimes" aria-label="تكرار المقطع">' +
      [1,2,3,5,7,10].map(function (v) { return '<option value="' + v + '">' + ar(v) + '</option>'; }).join('') +
      '</select></label>',
    '<button type="button" class="jqp-mini jqp-go">ابدأ المقطع</button>',
    '</div>',
    '</div>'
  ].join('');

  var playBtn = bar.querySelector('.jqp-play'), nowN = bar.querySelector('.jqp-n'),
      nowName = bar.querySelector('.jqp-name'), recSel = bar.querySelector('.jqp-rec'),
      repSel = bar.querySelector('.jqp-rep'), rateSel = bar.querySelector('.jqp-rate'),
      sleepSel = bar.querySelector('.jqp-sleep'), rangeOn = bar.querySelector('.jqp-range-on'),
      fromI = bar.querySelector('.jqp-from'), toI = bar.querySelector('.jqp-to'),
      rtimesSel = bar.querySelector('.jqp-rtimes'), goBtn = bar.querySelector('.jqp-go');

  recSel.value = state.rec; repSel.value = String(state.rep); rateSel.value = String(state.rate);

  function ayahEl(n) { for (var i = 0; i < AY.length; i++) if (AY[i].n === n) return AY[i].el; return null; }
  function mark(n) {
    [].forEach.call(MAIN.querySelectorAll('p.a.jq-now'), function (p) { p.classList.remove('jq-now'); });
    var e = ayahEl(n);
    if (e) {
      e.classList.add('jq-now');
      try { e.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (err) { e.scrollIntoView(); }
    }
    nowN.textContent = ar(n);
  }
  function setStatus(t) { nowName.textContent = t || ''; }
  function srcFor(n) { return 'https://everyayah.com/data/' + state.rec + '/' + pad3(S) + pad3(n) + '.mp3'; }

  function play(n) {
    if (n) state.i = Math.min(Math.max(n, 1), N);
    audio.src = srcFor(state.i);
    audio.playbackRate = state.rate;
    mark(state.i);
    var pr = audio.play();
    if (pr && pr.catch) pr.catch(function () {
      state.playing = false; paint(); setStatus('تعذّر التشغيل — تحقق من الاتصال');
    });
  }
  function paint() {
    playBtn.setAttribute('aria-pressed', state.playing ? 'true' : 'false');
    playBtn.innerHTML = state.playing ? '⏸ <span>إيقاف مؤقت</span>' : '▶ <span>تشغيل</span>';
    playBtn.setAttribute('aria-label', state.playing ? 'إيقاف مؤقت' : 'تشغيل التلاوة');
  }
  function stopAll(msg) {
    try { audio.pause(); } catch (e) {}
    state.playing = false; paint(); setStatus(msg || '');
  }
  function next() {
    var R = state.range;
    if (R) {
      if (state.i < R.to) { play(state.i + 1); return; }
      R.done = (R.done || 0) + 1;
      if (R.done < R.times) { play(R.from); return; }
      state.range = null; rangeOn.checked = false;
      stopAll('خلص تكرار المقطع'); return;
    }
    state.repDone = (state.repDone || 0) + 1;
    if (state.repDone < state.rep) { play(state.i); return; }
    state.repDone = 0;
    if (state.i >= N) { stopAll('تمّت السورة'); return; }
    play(state.i + 1);
  }
  audio.addEventListener('ended', next);
  audio.addEventListener('error', function () { if (audio.src) { stopAll('تعذّر تحميل التلاوة — جرّب قارئًا آخر'); } });
  audio.addEventListener('playing', function () { state.playing = true; paint(); setStatus(''); });

  /* دوسة على الآية تسمعها (مع تظليل الآية اللي بتتقرأ) */
  AY.forEach(function (o) {
    o.el.style.cursor = 'pointer';
    o.el.setAttribute('title', 'اضغط لسماع الآية');
    o.el.addEventListener('click', function (ev) {
      var sel = window.getSelection ? String(window.getSelection()) : '';
      if (sel && sel.trim()) return;
      if (ev && ev.target && ev.target.closest && ev.target.closest('a,button,input,select')) return;
      if (state.playing && state.i === o.n) { stopAll(''); return; }
      state.range = null; if (rangeOn) rangeOn.checked = false;
      play(o.n);
    });
  });

  playBtn.addEventListener('click', function () {
    if (state.playing) { audio.pause(); state.playing = false; paint(); setStatus('موقوف مؤقتًا'); }
    else play(state.i);
  });
  var moreBtn = bar.querySelector('.jqp-more'), opts = bar.querySelector('#jqp-opts');
  moreBtn.addEventListener('click', function () {
    var open = opts.hidden;
    opts.hidden = !open;
    moreBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    moreBtn.textContent = open ? 'إخفاء الخيارات' : 'خيارات';
  });
  bar.querySelector('.jqp-stop').addEventListener('click', function () { state.range = null; rangeOn.checked = false; stopAll(''); });
  recSel.addEventListener('change', function () { state.rec = recSel.value; saveP(); if (state.playing) play(state.i); });
  repSel.addEventListener('change', function () { state.rep = parseInt(repSel.value, 10) || 1; state.repDone = 0; saveP(); });
  rateSel.addEventListener('change', function () { state.rate = parseFloat(rateSel.value) || 1; audio.playbackRate = state.rate; saveP(); });
  sleepSel.addEventListener('change', function () {
    var v = parseInt(sleepSel.value, 10) || 0;
    state.sleepMin = v;
    clearInterval(state.sleepTick); state.sleepTick = null;
    if (!v) { setStatus(state.playing ? '' : ''); return; }
    state.sleepAt = Date.now() + v * 60000;
    state.sleepTick = setInterval(function () {
      var left = state.sleepAt - Date.now();
      if (left <= 0) {
        clearInterval(state.sleepTick); state.sleepTick = null; sleepSel.value = '0'; state.sleepMin = 0;
        stopAll('انتهى مؤقت النوم'); toast('انتهى مؤقت النوم — وقف التشغيل');
        return;
      }
      var mm = Math.floor(left / 60000), ssx = Math.floor((left % 60000) / 1000);
      setStatus('مؤقت النوم: ' + ar(mm) + ':' + ar(('0' + ssx).slice(-2)));
    }, 1000);
  });
  rangeOn.addEventListener('change', function () {
    if (!rangeOn.checked) { state.range = null; return; }
    var f = Math.min(Math.max(parseInt(fromI.value, 10) || 1, 1), N);
    var t = Math.min(Math.max(parseInt(toI.value, 10) || f, f), N);
    fromI.value = f; toI.value = t;
    state.range = { from: f, to: t, times: parseInt(rtimesSel.value, 10) || 1, done: 0 };
    toast('مقطع من ' + ar(f) + ' إلى ' + ar(t) + ' — ' + ar(state.range.times) + ' مرة');
  });
  goBtn.addEventListener('click', function () {
    rangeOn.checked = true;
    rangeOn.dispatchEvent(new Event('change'));
    play(state.range ? state.range.from : 1);
  });
  rtimesSel.addEventListener('change', function () { if (state.range) state.range.times = parseInt(rtimesSel.value, 10) || 1; });

  /* ---------------- بناء الأشرطة تحت الآيات ---------------- */
  var ED_OPTS = '<option value="">التفسير</option>' + EDS.map(function (e) { return '<option value="' + e.k + '">' + esc(e.n) + '</option>'; }).join('');
  AY.forEach(function (o) {
    var n = o.n;
    var host = el('div', 'jqt'); host.setAttribute('data-n', n);
    host.innerHTML = [
      '<button type="button" class="jqt-b jqt-snd" aria-label="استمع إلى الآية ' + ar(n) + '">▶ <span>استماع</span></button>',
      '<label class="jqt-l"><span>التفسير</span><select class="jqt-ed" aria-label="اختيار التفسير للآية ' + ar(n) + '">' + ED_OPTS + '</select></label>',
      '<button type="button" class="jqt-b jqt-fav" aria-pressed="' + (hasFav(n) ? 'true' : 'false') + '" aria-label="أضف الآية ' + ar(n) + ' إلى المفضلة" title="المفضلة">' + (hasFav(n) ? '★' : '☆') + '</button>',
      '<button type="button" class="jqt-b jqt-note" aria-label="ملاحظة على الآية ' + ar(n) + '">✎ <span>ملاحظة</span></button>'
    ].join('');
    var taf = el('div', 'jqt-taf'); taf.hidden = true; host.appendChild(taf);
    var nt = el('div', 'jqt-nt'); nt.hidden = true;
    nt.innerHTML = '<label class="jqt-nt-l">ملاحظتك على الآية ' + ar(n) + '</label><textarea class="jqt-nt-t" rows="3" placeholder="اكتب ملاحظتك هنا — تُحفظ على جهازك وحده"></textarea><div class="jqt-nt-a"><button type="button" class="jqt-b jqt-nt-save">حفظ الملاحظة</button><button type="button" class="jqt-b jqt-nt-del">حذف</button><button type="button" class="jqt-b jqt-nt-x">إغلاق</button></div>';
    host.appendChild(nt);
    var nv = el('div', 'jqt-nv'); nv.hidden = true; host.appendChild(nv);

    o.el.parentNode.insertBefore(host, o.el.nextSibling);

    // استماع
    host.querySelector('.jqt-snd').addEventListener('click', function () { state.range = null; rangeOn.checked = false; play(n); });
    // تفسير
    host.querySelector('.jqt-ed').addEventListener('change', function () {
      var k = this.value;
      if (!k) { taf.hidden = true; taf.innerHTML = ''; return; }
      showTaf(host, n, k);
    });
    // مفضلة
    host.querySelector('.jqt-fav').addEventListener('click', function () {
      var on = !hasFav(n);
      setFav(n, on);
      this.setAttribute('aria-pressed', on ? 'true' : 'false');
      this.textContent = on ? '★' : '☆';
      toast(on ? 'أُضيفت الآية ' + ar(n) + ' إلى المفضلة' : 'أُزيلت الآية ' + ar(n) + ' من المفضلة');
    });
    // ملاحظة
    var ta = nt.querySelector('.jqt-nt-t');
    host.querySelector('.jqt-note').addEventListener('click', function () {
      nt.hidden = !nt.hidden;
      if (!nt.hidden) { ta.value = getNote(n); ta.focus(); }
    });
    nt.querySelector('.jqt-nt-x').addEventListener('click', function () { nt.hidden = true; });
    nt.querySelector('.jqt-nt-save').addEventListener('click', function () {
      var v = ta.value.trim();
      setNote(n, v); renderNote();
      nt.hidden = true;
      toast(v ? 'حُفظت الملاحظة على جهازك' : 'مسحت الملاحظة');
    });
    nt.querySelector('.jqt-nt-del').addEventListener('click', function () {
      setNote(n, ''); ta.value = ''; renderNote(); nt.hidden = true; toast('مسحت الملاحظة');
    });
    function renderNote() {
      var v = getNote(n);
      if (!v) { nv.hidden = true; nv.innerHTML = ''; return; }
      nv.hidden = false;
      nv.innerHTML = '<b>ملاحظتك</b>' + esc(v);
    }
    renderNote();
  });

  // المشغّل قبل <main>
  MAIN.parentNode.insertBefore(bar, MAIN);
  document.body.appendChild(audio);
  paint();
  nowN.textContent = ar(1);
  setStatus('');

  // ارتفاع الهيدر الثابت
  function fixTop() {
    var best = 0;
    [].forEach.call(document.querySelectorAll('body > *'), function (e) {
      if (e === bar || e === audio) return;
      var cs = getComputedStyle(e);
      if (cs.position !== 'sticky' && cs.position !== 'fixed') return;
      var r = e.getBoundingClientRect();
      if (r.height > 20 && r.top <= 4) best = Math.max(best, Math.round(r.bottom));
    });
    bar.style.setProperty('--jqp-top', best + 'px');
    bar.classList.add('sticky');
  }
  fixTop(); setTimeout(fixTop, 600); setTimeout(fixTop, 2000);
  window.addEventListener('resize', fixTop);
  if (window.ResizeObserver) { try { new ResizeObserver(fixTop).observe(document.body); } catch (e) {} }

  // رابط مباشر لآية
  function deep() {
    var h = location.hash.match(/^#a(\d+)$/);
    if (!h) return;
    var n = parseInt(h[1], 10);
    var e = ayahEl(n);
    if (!e) return;
    mark(n);
    e.classList.add('jq-flash');
    setTimeout(function () { e.classList.remove('jq-flash'); }, 2600);
  }
  setTimeout(deep, 300);
  window.addEventListener('hashchange', deep);

  // تظليل الكلمة أثناء التلاوة: وحدة مستقلة تتحمّل عند فتح الصفحة،
  // ولو بيانات القارئ مش متاحة بتسكت ويفضل تظليل الآية زي ما هو.
  try {
    var wh = document.createElement('script');
    wh.src = '/js/word-highlight.js?v=20261224a';
    wh.async = true;
    document.head.appendChild(wh);
  } catch (e) {}

  // أدوات للصفحات التانية (المفضلة) تستخدم نفس المفاتيح
  window.JQAyah = { favKey: FAV_K, noteKey: NOTE_K, surahs: SURAHS };
})();
