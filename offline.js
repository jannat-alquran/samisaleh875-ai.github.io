/* جنة القرءان — وضع بدون نت
   المقاسات مقاسة من المصدر لكل سورة (sizes.json)، والتحميل بيتم على جهاز المستخدم نفسه. */
(function () {
  'use strict';
  var CACHE = 'jq-audio-v1';
  var NAME = {
    'ar.alafasy': 'مشاري العفاسي', 'ar.husary': 'محمود خليل الحصري',
    'ar.minshawi': 'محمد صديق المنشاوي', 'ar.shaatree': 'أبو بكر الشاطري',
    'ar.hudhaify': 'علي الحذيفي', 'ar.basit': 'عبدالباسط عبدالصمد (مرتل)',
    'ar.basit_mj': 'عبدالباسط عبدالصمد (مجود)', 'ar.banna_mj': 'محمود علي البنا (مجود)'
  };
  var sizes = null, busy = false, stopFlag = false, total = 0;

  function el(id) { return document.getElementById(id); }
  function pad(n) { return ('00' + n).slice(-3); }
  function mb(b) { return (b / 1048576).toFixed(1); }
  function sk(k) { return String(k).replace(/^ar\./, ''); }
  function sz(k) { return sizes && sizes[sk(k)] ? sizes[sk(k)] : null; }
  function urlOf(k, s) { var m = window.MQ && window.MQ[k]; return m ? m.u + pad(s) + '.mp3' : ''; }
  function surName(n) {
    try { var L = (typeof S !== 'undefined' && S && S.length) ? S : (window.S || null); if (L && L[n - 1] && L[n - 1].name) return L[n - 1].name; } catch (e) {}
    return 'سورة ' + n;
  }

  function say(t) { var p = el('off_p'); if (p) p.textContent = t; }

  function fillSizes() {
    var sel = el('off_rec');
    if (!sel || !sizes) return;
    var keep = sel.value, h = '';
    for (var k in NAME) {
      if (!window.MQ || !window.MQ[k] || !sz(k)) continue;
      h += '<option value="' + k + '">' + NAME[k] + '</option>';
    }
    sel.innerHTML = h;
    if (keep) sel.value = keep;
    syncAll();
    syncOne();
  }

  function syncAll() {
    var k = el('off_rec') ? el('off_rec').value : '';
    var b = el('off_all');
    if (b && sz(k)) b.textContent = 'نزّل القارئ كله (' + mb(sz(k).bytes) + ' ميجا)';
    var s2 = el('off_rsz');
    if (s2 && sz(k)) s2.textContent = 'حجم المصحف كاملًا لهذا القارئ: ' + mb(sz(k).bytes) + ' ميجا.';
  }

  function syncOne() {
    var k = el('off_rec') ? el('off_rec').value : '';
    var s = el('off_sur') ? +el('off_sur').value : 1;
    var b = el('off_one');
    if (b && sz(k) && sz(k).sizes[s]) b.textContent = 'نزّل السورة (' + mb(sz(k).sizes[s]) + ' ميجا)';
  }

  var surTries = 0;
  function haveNames() {
    try { var L = (typeof S !== 'undefined' && S && S.length) ? S : (window.S || null); return !!(L && L.length >= 114 && L[0] && L[0].name); } catch (e) { return false; }
  }
  function fillSur() {
    var sel = el('off_sur');
    if (!sel) return;
    if (!haveNames() && surTries++ < 40) { setTimeout(fillSur, 500); return; }
    var keep = sel.value, h = '';
    for (var i = 1; i <= 114; i++) h += '<option value="' + i + '">' + surName(i) + '</option>';
    sel.innerHTML = h;
    if (keep) sel.value = keep;
    syncOne();
  }

  function space() {
    var box = el('off_space');
    if (!box) return;
    if (!navigator.storage || !navigator.storage.estimate) { box.style.display = 'none'; return; }
    navigator.storage.estimate().then(function (e) {
      var q = e.quota || 0, u = e.usage || 0;
      if (!q || q < 52428800) { box.style.display = 'none'; return; }
      var free = Math.max(0, Math.round((q - u) / 1048576));
      box.textContent = 'المساحة المتاحة للتنزيل في المتصفح: ' + free + ' ميجا. (هذا حد المتصفح، وقد يزيد إذا مسحت بيانات مواقع أخرى.)';
    }, function () { box.style.display = 'none'; });
  }

  function countDone(k, list) {
    if (!window.caches) return Promise.resolve(0);
    return caches.open(CACHE).then(function (c) {
      var n = 0;
      return list.reduce(function (p, s) {
        return p.then(function () {
          return c.match(urlOf(k, s)).then(function (m) { if (m) n++; });
        });
      }, Promise.resolve()).then(function () { return n; });
    });
  }

  function failedNames(list) {
    var names = list.map(function (s) { return surName(s).replace(/^سُورَةُ\s*/, '').replace(/^سورة\s*/, ''); });
    if (names.length <= 8) return names.join('، ');
    return names.slice(0, 8).join('، ') + ' وكمان ' + (names.length - 8) + ' سورة';
  }

  var retryList = null, retryKey = '', retryLabel = '';

  function clearRetry() { retryList = null; retryKey = ''; var b = el('off_retry'); if (b) b.style.display = 'none'; }

  function offerRetry(k, list, label) {
    retryList = list.slice(); retryKey = k; retryLabel = label;
    var b = el('off_retry');
    if (b) { b.textContent = 'إعادة محاولة ما لم يكتمل (' + list.length + ' سورة)'; b.style.display = 'block'; }
  }

  function run(k, list, label) {
    if (busy) { say('هناك تنزيل جارٍ الآن. انتظر أو اضغط «إيقاف التنزيل».'); return; }
    if (!sz(k)) { say('لا توجد مقاسات لهذا القارئ.'); return; }
    if (!list.length) { say('لا توجد سور ناقصة.'); clearRetry(); return; }
    var bytes = 0;
    list.forEach(function (s) { bytes += (sz(k).sizes[s] || 0); });
    busy = true; stopFlag = false; total = list.length;
    clearRetry();
    var btnStop = el('off_stop'); if (btnStop) btnStop.style.display = 'inline-block';
    say('بيبدأ التنزيل: ' + label + ' — ' + mb(bytes) + ' ميجا، ' + list.length + ' سورة.');
    caches.open(CACHE).then(function (c) {
      var i = 0, done = 0, doneBytes = 0, failed = [];
      function finish(kind) {
        busy = false; if (btnStop) btnStop.style.display = 'none';
        var okCount = Object.keys(doneSet).length;
        var missing = list.filter(function (s) { return !doneSet[s]; });
        if (kind === 'done' && !failed.length) {
          say('خلص التنزيل: كل السور الـ' + list.length + ' نزلت (' + mb(doneBytes) + ' ميجا). تشتغل بدون نت من نفس الجهاز.');
          clearRetry();
          return;
        }
        if (kind === 'done') {
          say('التنزيل خلص ناقص: نزل ' + okCount + ' من ' + list.length + ' سورة (' + mb(doneBytes) + ' ميجا). ' +
              'ما لم يُنزَّل (' + failed.length + '): ' + failedNames(failed) + '. دوس «إعادة محاولة ما لم يكتمل».');
          offerRetry(k, failed, label);
          return;
        }
        say('اتوقف التنزيل بطلبك: نزل ' + okCount + ' من ' + list.length + ' سورة (' + mb(doneBytes) + ' ميجا). ' +
            (missing.length ? 'الباقي ' + missing.length + ' سورة، وتقدر تكمّلها بـ«إعادة محاولة ما لم يكتمل».' : ''));
        if (missing.length) offerRetry(k, missing, label); else clearRetry();
      }
      var doneSet = {};
      function step() {
        if (stopFlag) { finish('stop'); return; }
        if (i >= list.length) { finish('done'); return; }
        var s = list[i++], u = urlOf(k, s);
        c.match(u).then(function (m) {
          if (m) { doneSet[s] = 1; doneBytes += (sz(k).sizes[s] || 0); done++; return; }
          return fetch(u, { mode: 'cors', cache: 'no-store' }).then(function (r) {
            if (!r.ok) throw 0;
            return c.put(u, r.clone()).then(function () {
              doneSet[s] = 1; done++; doneBytes += (sz(k).sizes[s] || 0);
            });
          });
        }).catch(function () { failed.push(s); }).then(function () {
          say('اتنزّل ' + done + ' من ' + list.length + ' سورة — ' + mb(doneBytes) + ' ميجا من ' + mb(bytes) + ' ميجا.' +
              (failed.length ? ' (فشل ' + failed.length + ')' : '') + ' (' + surName(s) + ')');
          setTimeout(step, 60);
        });
      }
      step();
    });
  }

  var card = function () {
    var sec = document.getElementById('radio');
    if (!sec || document.getElementById('off_card')) return;
    var w = document.createElement('div');
    w.className = 'card'; w.id = 'off_card';
    w.innerHTML =
      '<style>' +
      '#off_card,#off_card *{box-sizing:border-box!important;max-width:100%!important}' +
      '#off_card select{width:100%!important;min-width:0!important;font-size:18px!important;min-height:50px!important;padding:6px 8px!important}' +
      '#off_card .b{width:100%!important;min-width:0!important;font-size:18px!important;min-height:54px!important;white-space:normal!important}' +
      '#off_rows{display:grid!important;grid-template-columns:1fr!important;gap:12px!important;margin:10px 0!important;width:100%!important}' +
      '#off_card .row2{display:grid!important;grid-template-columns:1fr!important;gap:8px!important;min-width:0!important}' +
      '</style>' +
      '<h2><svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7zm0 4v5l3.5 2 .9-1.6-2.6-1.5V7z"/></svg> وضع بدون نت</h2>' +
      '<p class="src" style="text-align:right;font-size:16px;line-height:1.7">نزّل التلاوات على جهازك لتشتغل بدون إنترنت. الحجم اللي قدام كل زر هو الحجم الحقيقي المقاس من المصدر، ومفيش أي تنزيل بيبدأ قبل ما الرقم يبان.</p>' +
      '<div id="off_rows">' +
      '<div class="row2"><label class="src" style="font-size:16px">القارئ</label><select id="off_rec"></select>' +
      '<p class="src" id="off_rsz" style="font-size:15px;line-height:1.6;margin:0"></p>' +
      '<button type="button" class="b" id="off_all">نزّل القارئ كله</button></div>' +
      '<div class="row2"><label class="src" style="font-size:16px">سورة واحدة</label><select id="off_sur"></select>' +
      '<button type="button" class="b" id="off_one">نزّل السورة</button></div>' +
      '</div>' +
      '<button type="button" class="b" id="off_stop" style="display:none;background:#9a3412!important">إيقاف التنزيل</button><button type="button" class="b" id="off_retry" style="display:none">إعادة محاولة ما لم يكتمل</button>' +
      '<p class="src" id="off_p" style="text-align:right;font-size:16px;line-height:1.7;min-height:24px"></p>' +
      '<p class="src" id="off_space" style="text-align:right;font-size:15px;line-height:1.7"></p>' +
      '<div class="src" style="font-size:15px;line-height:1.8">الملفات بتتحفظ في متصفح جهازك أنت، ومش بتترفع لأي مكان. المصدر: mp3quran.net.</div>';
    sec.appendChild(w);

    fillSur();
    el('off_rec').addEventListener('change', function () { syncAll(); syncOne(); });
    el('off_sur').addEventListener('change', syncOne);
    el('off_all').addEventListener('click', function () {
      var k = el('off_rec').value, list = [];
      for (var i = 1; i <= 114; i++) list.push(i);
      run(k, list, NAME[k] || k);
    });
    el('off_one').addEventListener('click', function () {
      var k = el('off_rec').value, s = +el('off_sur').value;
      run(k, [s], surName(s) + ' — ' + (NAME[k] || ''));
    });
    el('off_stop').addEventListener('click', function () { stopFlag = true; });
    el('off_retry').addEventListener('click', function () { if (retryList && retryList.length) run(retryKey, retryList, retryLabel); });
    space();
    fetch('sizes.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
      sizes = d; fillSizes();
    }).catch(function () { say('لم أتمكن من قراءة ملف المقاسات، حدّث الصفحة وحاول مرة أخرى.'); });
  };

  var tries = 0;
  function boot() {
    card();
    if (!document.getElementById('off_card') && tries++ < 30) setTimeout(boot, 500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(boot, 1200);
})();
