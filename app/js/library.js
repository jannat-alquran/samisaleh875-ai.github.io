/* المكتبة الإسلامية — أحاديث بالتخريج، أدعية قرآنية، قصص الأنبياء من القرآن، ودليل علامات الوقوف.
   كل نص هنا له مصدره مكتوب تحته. لا حديث دون رقمه وكتابه. */
(function () {
  'use strict';
  var sheet, body, out, tab = 'hadith';
  var HAD = null, SUN = null, DUA = null, PRO = null, SIR = null, MAW = null, loading = {}, q = '', book = 'all', shown = 25, openIdx = -1;
  var SUNAN = [['abudawud','أبو داود'],['tirmidhi','الترمذي'],['nasai','النسائي'],['ibnmajah','ابن ماجه'],['malik','مالك']];
  function isSunan(k){ return SUNAN.some(function(x){return x[0]===k;}); }

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(a, e) { return isAr() ? a : e; }
  function ar(n) { return (window.QAPP && QAPP.ar) ? QAPP.ar(n) : String(n); }
  function suraName(s) { var S = window.QSURAS || []; return S[s - 1] ? S[s - 1].name : ('سورة ' + s); }
  function esc(s) { return String(s).replace(/ﷺ/g, 'صلى الله عليه وسلم').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function load(name) {
    if (loading[name]) return loading[name];
    loading[name] = fetch('data/' + name + '.json').then(function (r) { return r.json(); });
    return loading[name];
  }

  var WAQF = [
    { s: 'ۖ', n: 'صلى', d: L('الوصل أولى: يجوز أن تقف، لكن الأفضل أن تصل.','Continuing is preferred: you may stop, but continuing is better.') },
    { s: 'ۗ', n: 'قلى', d: L('الوقف أولى: الوقف هنا أفضل من الوصل.','Stopping is preferred: stopping here is better than continuing.') },
    { s: 'ۘ', n: 'مـ', d: L('الوقف لازم: يجب الوقف هنا، لأن الوصل يغيّر المعنى.','A necessary stop: you must stop here, because continuing changes the meaning.') },
    { s: 'ۙ', n: 'لا', d: L('لا تقف: الوصل لازم هنا.','Do not stop: continuing is required here.') },
    { s: 'ۚ', n: 'ج', d: L('جائز: الوقف والوصل سواء.','Permissible: stopping and continuing are equal.') },
    { s: 'ۛ', n: 'تعانق', d: L('علامة على كلمتين: تقف على واحدة فقط، لا على الاثنتين.','A mark over two words: stop at one of them only, not both.') },
    { s: 'ۜ', n: 'س', d: L('سكتة: سكوت قصير دون تنفس.','A brief pause: a short silence without breathing.') },
    { s: '۞', n: 'ربع', d: L('علامة ربع الحزب، وليست وقفًا.','The quarter-hizb mark, not a stop sign.') },
    { s: '۩', n: 'سجدة', d: L('موضع سجدة تلاوة.','A place of prostration during recitation.') }
  ];

  function gradeLine(h) {
    if (h.g && h.g.length) return h.g.map(function (x) { return (x.n ? x.n + ': ' : '') + x.r; }).join(' · ');
    return L('صحيح — من الصحيحين','Sahih — from the two Sahihs');
  }

  /* ---------- أحاديث ---------- */
  function paintHadith() {
    if (isSunan(book) && !SUN) {
      out.innerHTML = '<p class="hznone">' + L('جارٍ تحميل أحاديث ' + (SUNAN.filter(function(x){return x[0]===book;})[0]||['',''])[1] + '…', 'Loading…') + '</p>';
      load('hadith-sunan').then(function (d) { SUN = d; paintHadith(); }).catch(function () {
        out.innerHTML = '<p class="hznone">' + L('يلزم اتصال بالإنترنت في أول مرة لهذه الكتب.', 'Needs a connection the first time.') + '</p>';
      });
      return;
    }
    if (!HAD) {
      out.innerHTML = '<p class="hznone">' + L('جارٍ تحميل الأحاديث…', 'Loading hadiths…') + '</p>';
      load('hadith').then(function (d) { HAD = d; if (tab === 'hadith') paintHadith(); }).catch(function () {
        out.innerHTML = '<p class="hznone">' + L('لا يوجد اتصال عند أول فتح للمكتبة — افتحها مرة واحدة بالاتصال وستبقى محفوظة.',
          'Needs a connection the first time; after that it stays cached.') + '</p>';
      });
      return;
    }
    var qn = q.trim();
    var pool = isSunan(book) ? (SUN || []) : HAD;
    var list = pool.filter(function (h) {
      if (book !== 'all' && h.k !== book) return false;
      if (!qn) return true;
      return h.t.indexOf(qn) >= 0 || (h.ch || '').indexOf(qn) >= 0;
    });
    var html = '<div class="libsearch"><input id="libQ" type="search" placeholder="' + L('ابحث في نص الحديث أو اسم الكتاب…', 'Search text or chapter…') + '" value="' + esc(q) + '"></div>' +
      '<div class="seg libseg">' + [['all', L('الكل','All')], ['bukhari', 'البخاري'], ['muslim', 'مسلم']].concat(SUNAN).map(function (b) {
        return '<button data-b="' + b[0] + '" class="' + (book === b[0] ? 'on' : '') + '">' + b[1] + '</button>';
      }).join('') + '</div>' +
      '<p class="libcount">' + L(ar(list.length) + L(' حديث',' hadith'), list.length + ' hadiths') + '</p>';
    if (openIdx >= 0 && list[openIdx]) {
      var h = list[openIdx];
      html += '<div class="hdetail"><div class="hdtxt">' + esc(h.t) + '</div>' +
        '<div class="hdref"><b>' + h.b + '</b>' + (h.ch ? ' · ' + esc(h.ch) : '') + ' · ' + L('حديث ' + ar(h.n), 'no. ' + h.n) + '</div>' +
        '<div class="hdgrade">' + L('الحكم', 'Grade') + ': ' + esc(gradeLine(h)) + '</div>' +
        '<a class="hdlink" href="' + h.u + '" target="_blank" rel="noopener">' + L('الحديث على sunnah.com', 'On sunnah.com') + '</a>' +
        '<button type="button" class="qbtn" id="hdBack">' + L('رجوع إلى القائمة', 'Back to list') + '</button></div>';
    } else {
      html += '<div class="hlist">' + list.slice(0, shown).map(function (h, i) {
        return '<button type="button" class="hitem" data-i="' + i + '"><b>' + esc(h.ch) + '</b><span>' +
          esc(h.t.slice(0, 150)) + (h.t.length > 150 ? '…' : '') + '</span><i>' + h.b + ' · ' + L('حديث ', 'no. ') + ar(h.n) + '</i>' +
          '<em class="hgrade">' + esc(gradeLine(h)) + '</em></button>';
      }).join('') + '</div>';
      if (list.length > shown) html += '<button type="button" class="qbtn" id="hdMore">' + L('المزيد', 'More') + '</button>';
      if (!list.length) html += '<p class="hznone">' + L('لا توجد نتيجة.', 'Nothing found.') + '</p>';
    }
    html += '<p class="note">' + L('كل حديث معه حكمه: البخاري ومسلم «صحيح — من الصحيحين»، وباقي الكتب بأحكام العلماء (الألباني، أحمد شاكر، زبير علي زاي…). والحديث الذي لا حكم له غير معروض. والرابط إلى sunnah.com بجانب كل حديث.',
      'Every hadith carries its grade: Bukhari and Muslim are sahih by the collection, the rest carry named scholars grades. Ungraded hadiths are not shown.') + '</p>';
    out.innerHTML = html;

    var inp = out.querySelector('#libQ');
    if (inp) inp.addEventListener('input', function () { q = inp.value; openIdx = -1; shown = 25; paintHadith(); });
    out.querySelectorAll('.libseg button').forEach(function (b) {
      b.addEventListener('click', function () { book = b.getAttribute('data-b'); openIdx = -1; shown = 25; paintHadith(); });
    });
    out.querySelectorAll('.hitem').forEach(function (b) {
      b.addEventListener('click', function () { openIdx = +b.getAttribute('data-i'); paintHadith(); });
    });
    var back = out.querySelector('#hdBack');
    if (back) back.addEventListener('click', function () { openIdx = -1; paintHadith(); });
    var more = out.querySelector('#hdMore');
    if (more) more.addEventListener('click', function () { shown += 25; paintHadith(); });
  }

  /* ---------- أدعية ---------- */
  function paintDua() {
    if (!DUA) {
      out.innerHTML = '<p class="hznone">' + L('جارٍ تحميل الأدعية…', 'Loading…') + '</p>';
      load('duas').then(function (d) { DUA = d; if (tab === 'dua') paintDua(); });
      return;
    }
    var qn = q.trim();
    var list = DUA.filter(function (d) { return !qn || d.t.indexOf(qn) >= 0; });
    out.innerHTML = '<div class="libsearch"><input id="libQ" type="search" placeholder="' + L('ابحث في الأدعية…', 'Search…') + '" value="' + esc(q) + '"></div>' +
      '<p class="libcount">' + L(ar(list.length) + L(' دعاء من القرآن',' Qur’anic supplication'), list.length + ' Quranic duas') + '</p>' +
      '<div class="dlist">' + list.slice(0, shown).map(function (d) {
        return '<button type="button" class="ditem" data-s="' + d.s + '" data-a="' + d.a + '"><div class="dtxt">' + esc(d.t) + '</div>' +
          '<i>' + suraName(d.s) + ' · ' + ar(d.a) + '</i></button>';
      }).join('') + '</div>' +
      (list.length > shown ? '<button type="button" class="qbtn" id="dMore">' + L('المزيد', 'More') + '</button>' : '') +
      '<p class="note">' + L('كل هذه الأدعية آيات من القرآن نفسه، والضغط عليها يفتحها في المصحف.',
        'Every dua here is a Quran verse; tap to open it in the mushaf.') + '</p>';
    var inp = out.querySelector('#libQ');
    if (inp) inp.addEventListener('input', function () { q = inp.value; shown = 40; paintDua(); });
    out.querySelectorAll('.ditem').forEach(function (b) {
      b.addEventListener('click', function () {
        if (window.QAPP) { QAPP.closeAll(); QAPP.goAyah(+b.getAttribute('data-s'), +b.getAttribute('data-a')); }
      });
    });
    var more = out.querySelector('#dMore');
    if (more) more.addEventListener('click', function () { shown += 40; paintDua(); });
  }

  /* ---------- أنبياء ---------- */
  function paintPro() {
    if (!PRO) {
      out.innerHTML = '<p class="hznone">' + L('جارٍ تحميل القصص…', 'Loading…') + '</p>';
      load('prophets').then(function (d) { PRO = d; if (tab === 'pro') paintPro(); });
      return;
    }
    out.innerHTML = '<p class="libcount">' + L('مواضع ذكر الأنبياء في المصحف', 'Where each prophet is named') + '</p>' +
      '<div class="plist2">' + PRO.map(function (p, i) {
        return '<div class="prow"><button type="button" class="pname" data-i="' + i + '"><b>' + esc(p.name) + '</b><i>' +
          L(ar(p.count) + L(' موضع',' place'), p.count + ' mentions') + '</i></button>' +
          '<div class="pranges" id="pr' + i + '" hidden>' + p.ranges.map(function (r) {
            return '<button type="button" class="prange" data-s="' + r.s + '" data-a="' + r.a1 + '">' + suraName(r.s) + ' ' +
              ar(r.a1) + (r.a2 !== r.a1 ? '–' + ar(r.a2) : '') + '</button>';
          }).join('') + '</div></div>';
      }).join('') + '</div>' +
      '<p class="note">' + L('هذه المواضع متجمَّعة من نص المصحف نفسه: كل آية فيها اسم النبي. وبعض المواضع قد تكون ذكرًا للاسم لا قصة كاملة.',
        'Ranges are built from the Quran text itself. Some mentions are just the name, not a full story.') + '</p>';
    out.querySelectorAll('.pname').forEach(function (b) {
      b.addEventListener('click', function () {
        var el = out.querySelector('#pr' + b.getAttribute('data-i'));
        if (el) el.hidden = !el.hidden;
      });
    });
    out.querySelectorAll('.prange').forEach(function (b) {
      b.addEventListener('click', function () {
        if (window.QAPP) { QAPP.closeAll(); QAPP.goAyah(+b.getAttribute('data-s'), +b.getAttribute('data-a')); }
      });
    });
  }

  /* ---------- الموسوعة ---------- */
  function paintMawsu() {
    if (!MAW) {
      out.innerHTML = '<p class="hznone">' + L('جارٍ تحميل الموسوعة…', 'Loading…') + '</p>';
      load('mawsu').then(function (d) { MAW = d; if (tab === 'mawsu') paintMawsu(); });
      return;
    }
    var cur = MAW._sec || MAW.sections[0].id;
    var sec = MAW.sections.filter(function (s) { return s.id === cur; })[0] || MAW.sections[0];
    out.innerHTML = '<div class="mwsects">' + MAW.sections.map(function (s) {
        return '<button class="mws' + (s.id === sec.id ? ' on' : '') + '" data-ms="' + s.id + '">' + esc(s.t) + '</button>';
      }).join('') + '</div>' +
      '<div class="mwlist">' + sec.items.map(function (it) {
        return '<details class="mwrow"><summary>' + esc(it.t) + '</summary><p>' + esc(it.x) + '</p></details>';
      }).join('') + '</div>' +
      '<a class="hdlink" href="' + sec.u + '" target="_blank" rel="noopener">' + L('المصدر: ' + sec.src, 'Source: ' + sec.src) + '</a>' +
      '<p class="note">' + esc(MAW.note) + '</p>';
    out.querySelectorAll('[data-ms]').forEach(function (b) {
      b.onclick = function () { MAW._sec = b.getAttribute('data-ms'); paintMawsu(); };
    });
  }

  /* ---------- السيرة ---------- */
  function paintSira() {
    if (!SIR) {
      out.innerHTML = '<p class="hznone">' + L('جارٍ تحميل السيرة…', 'Loading…') + '</p>';
      load('seerah').then(function (d) { SIR = d; if (tab === 'sira') paintSira(); });
      return;
    }
    out.innerHTML = '<p class="libcount">' + L('محطات في سيرة النبي صلى الله عليه وسلم', 'Milestones of the Prophet\u2019s life') + '</p>' +
      '<div class="srlist">' + SIR.events.map(function (e) {
        return '<div class="srrow"><div class="srd">' + esc(e.d) + '</div><b>' + esc(e.t) + '</b><p>' + esc(e.x) + '</p></div>';
      }).join('') + '</div>' +
      '<a class="hdlink" href="' + SIR.url + '" target="_blank" rel="noopener">' + L('المصدر: سيرة ابن هشام على ويكي مصدر', 'Source: Ibn Hisham on Wikisource') + '</a>' +
      '<p class="note">' + L('المحطات والتواريخ المتعارف عليها في كتب السيرة، والمصدر الكامل مفتوح على ويكي مصدر (سيرة ابن هشام، ت ٢١٨هـ). ولا حكم شرعي هنا — والأحكام لأهل العلم.',
        'Standard milestones from the sira literature; the full text is the open Ibn Hisham edition. No rulings here.') + '</p>';
  }

  /* ---------- وقوف ---------- */
  function paintWaqf() {
    out.innerHTML = '<div class="wqlist">' + WAQF.map(function (w) {
      var sym = (w.s.charCodeAt(0) >= 0x06D6 && w.s.charCodeAt(0) <= 0x06DC) ? '\u25CC' + w.s : w.s;
      return '<div class="wqrow"><span class="wqsym" aria-hidden="true">' + sym + '</span><div><b>' + w.n + '</b><p>' + w.d + '</p></div></div>';
    }).join('') + '</div>' +
      '<p class="note">' + L('هذه العلامات المتعارف عليها في مصحف المدينة. ويعرض التطبيق نص تنزيل العثماني دون رموز الوقف داخل النص، فهذا الدليل للتعرّف عليها عند رؤيتها في مصحف ورقي أو تطبيق آخر.',
        'Standard Madinah-mushaf marks. The app shows the Tanzil Uthmani text without pause marks, so this is a reading guide.') + '</p>';
  }

  function paint() {
    if (!out) return;
    if (tab === 'hadith') paintHadith(); else if (tab === 'dua') paintDua(); else if (tab === 'pro') paintPro(); else if (tab === 'sira') paintSira(); else if (tab === 'mawsu') paintMawsu(); else paintWaqf();
  }

  function render() {
    if (!body) return;
    body.innerHTML = '<div class="seg libtabs">' +
      [['mawsu', L('الموسوعة','Encyclopedia')], ['hadith', L('أحاديث','Hadith')], ['dua', L('أدعية','Duas')], ['pro', L('أنبياء','Prophets')], ['sira', L('السيرة','Seerah')], ['waqf', L('علامات الوقوف','Waqf marks')]].map(function (t) {
        return '<button data-t="' + t[0] + '" class="' + (tab === t[0] ? 'on' : '') + '">' + t[1] + '</button>';
      }).join('') + '</div><div id="libInner"></div>';
    out = body.querySelector('#libInner');
    body.querySelectorAll('.libtabs button').forEach(function (b) {
      b.addEventListener('click', function () { tab = b.getAttribute('data-t'); q = ''; shown = 25; openIdx = -1; render(); });
    });
    paint();
  }

  function open() {
    document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; });
    sheet.hidden = false;
    render();
  }
  function init() {
    sheet = document.getElementById('libSheet');
    if (!sheet) return;
    body = document.getElementById('libBodyOuter');
    var b = document.querySelector('[data-more="lib"]');
    if (b) b.addEventListener('click', open);
  }
  window.QLIB = { open: open };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
