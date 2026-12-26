/* © سامي صالح — حماية من التحميل المعلق:
   1) أي fetch بياخد مهلة ٩ ثواني وبعدها بيفشل بدل ما يفضل معلّق.
   2) أي مكان لسه مكتوب فيه «جارٍ التحميل» بعد ١٢ ثانية بيظهر تحته زرار «إعادة المحاولة».
   3) «رسالة اليوم» بتترسم أول ما بيانات الحديث (NWD) توصل، بدل ما تفضل على «جارٍ التحميل».
   مفيش أي طلبات شبكة من الملف ده. */
(function () {
  if (window.__jqGuard) return;
  window.__jqGuard = 1;
  var TIMEOUT = 9000;
  var origFetch = window.fetch ? window.fetch.bind(window) : null;

  window.jqFail = function (el, msg, retry) {
    if (!el) return;
    var wrap = document.createElement('div');
    wrap.style.cssText = 'background:#fff8e6;border:1px solid #e6cf94;border-radius:12px;padding:10px 12px;margin-top:8px;text-align:right;font-size:17px;color:#6b5312';
    wrap.textContent = msg || 'تعذّر التحميل. تحقّق من اتصالك بالإنترنت، ثم حاول مرة أخرى.';
    if (typeof retry === 'function') {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = 'إعادة المحاولة';
      b.style.cssText = 'display:block;margin-top:8px;font:inherit;font-size:17px;font-weight:800;padding:8px 16px;border-radius:12px;border:2px solid #0e7490;background:#fff;color:#0a5b73;cursor:pointer';
      b.addEventListener('click', function () { wrap.remove(); retry(); });
      wrap.appendChild(b);
    }
    el.innerHTML = '';
    el.appendChild(wrap);
  };

  /* نسخة محلية لنص الآية: لو API.alquran.cloud وقع، بنجيب النص من ملف المصحف الموجود في الموقع */
  var AYMAP = null, AYP = null;
  function loadAyat() {
    if (AYP) return AYP;
    AYP = fetch('/quran-uthmani.txt').then(function (r) { return r.text(); }).then(function (t) {
      var m = {};
      t.split('\n').forEach(function (line) {
        var p = line.split('|');
        if (p.length === 3) m[p[0] + ':' + p[1]] = p[2];
      });
      AYMAP = m;
      return m;
    }).catch(function () { AYMAP = {}; return AYMAP; });
    return AYP;
  }
  var AYRE = /api\.alquran\.cloud\/v1\/ayah\/(\d+):(\d+)\/quran-uthmani/;
  function localAyahResponse(sura, aya) {
    return loadAyat().then(function (m) {
      var txt = m[sura + ':' + aya];
      if (!txt) throw new Error('no local ayah');
      var body = JSON.stringify({ code: 200, status: 'OK', data: {
        number: 0, text: txt, numberInSurah: +aya, juz: 0, page: 0,
        surah: { number: +sura, name: '', englishName: '', ayahs: [] },
        edition: { identifier: 'quran-uthmani', language: 'ar', name: 'المصحف العثماني (نسخة الموقع)' }
      } });
      return new Response(body, { status: 200, headers: { 'Content-Type': 'application/json' } });
    });
  }

  if (origFetch) {
    window.fetch = function (input, init) {
      init = init || {};
      if (init.signal) return origFetch(input, init);
      var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
      if (!ctrl) return origFetch(input, init);
      init.signal = ctrl.signal;
      var t = setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, TIMEOUT);
      var url = (typeof input === 'string') ? input : (input && input.url) || '';
      var mm = url.match(AYRE);
      return origFetch(input, init).then(function (r) {
        clearTimeout(t);
        if (mm && (!r || !r.ok)) return localAyahResponse(mm[1], mm[2]);
        return r;
      }, function (e) {
        clearTimeout(t);
        if (mm) return localAyahResponse(mm[1], mm[2]);
        throw e;
      });
    };
  }

  function scan() {
    var nodes = document.querySelectorAll('div,p,span,section');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.__jqRetry) continue;
      var txt = (el.textContent || '').trim();
      if (txt.length > 40) continue;
      if (txt.indexOf('جارٍ التحميل') !== 0 && txt.indexOf('جاري التحميل') !== 0) continue;
      if (el.querySelector && el.querySelector('button')) continue;
      el.__jqRetry = 1;
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = 'إعادة المحاولة';
      b.style.cssText = 'display:block;margin-top:8px;font:inherit;font-size:17px;font-weight:800;padding:8px 16px;border-radius:12px;border:2px solid #0e7490;background:#fff;color:#0a5b73;cursor:pointer';
      b.addEventListener('click', function () { location.reload(); });
      var note = document.createElement('div');
      note.className = 'jq-note';
      note.style.cssText = 'background:#fff8e6;border:1px solid #e6cf94;border-radius:12px;padding:10px 12px;margin-top:8px;font-size:17px;color:#6b5312;text-align:right';
      note.textContent = 'توقف التحميل. تحقّق من اتصالك بالإنترنت، ثم حاول مرة أخرى.';
      note.appendChild(b);
      el.parentNode && el.parentNode.insertBefore(note, el.nextSibling);
    }
  }

  /* رسالة اليوم: الرسم الأول بيحصل قبل ما بيانات الحديث (NWD) توصل، فالكارت كان بيفضل على «جارٍ التحميل».
     أول ما البيانات توصل بنستدعي dmRender مرة واحدة، وبعدها بنشيل تنبيه «التحميل واقف» لو ظهر. */
  var dmKicked = 0;
  function dmStuck() {
    var el = document.getElementById('dm_c');
    return !!el && (el.textContent || '').indexOf('جارٍ التحميل') === 0;
  }
  function dmClean() {
    var el = document.getElementById('dm_c');
    if (!el || !el.parentNode) return;
    var notes = el.parentNode.querySelectorAll('.jq-note');
    for (var i = 0; i < notes.length; i++) notes[i].remove();
  }
  function dmFix() {
    if (dmKicked || !dmStuck()) return;
    dmKicked = 1;
    try { if (typeof window.dmRender === 'function') window.dmRender(); } catch (e) {}
    setTimeout(function () { if (!dmStuck()) dmClean(); }, 3000);
  }
  document.addEventListener('nwdready', dmFix);
  try { if (typeof window.nwEnsure === 'function') window.nwEnsure(dmFix); } catch (e) {}
  var dmT = 0, dmI = setInterval(function () {
    dmT++;
    if (dmKicked || dmT > 80) { clearInterval(dmI); return; }
    if (window.NWD) dmFix();
  }, 1500);

  function start() {
    setTimeout(scan, 12000);
    setInterval(scan, 15000);
  }
  if (document.readyState === 'complete' || document.readyState === 'interactive') start();
  else document.addEventListener('DOMContentLoaded', start);
})();
