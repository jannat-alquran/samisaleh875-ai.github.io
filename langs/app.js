/* جَنَّة القرءان — القرءان بلغات العالم. ES5 فقط: مفيش let/const/=>/template literals. */
(function () {
  'use strict';

  var DATA = '/langs/data/';
  var QTEXT = '/qtext/';

  var LANGS = [
    { c: 'en', n: 'الإنجليزية', d: 'ltr' },
    { c: 'fr', n: 'الفرنسية', d: 'ltr' },
    { c: 'es', n: 'الإسبانية', d: 'ltr' },
    { c: 'de', n: 'الألمانية', d: 'ltr' },
    { c: 'ru', n: 'الروسية', d: 'ltr' },
    { c: 'tr', n: 'التركية', d: 'ltr' },
    { c: 'ur', n: 'الأردية', d: 'rtl' },
    { c: 'id', n: 'الإندونيسية', d: 'ltr' },
    { c: 'fa', n: 'الفارسية', d: 'rtl' },
    { c: 'zh', n: 'الصينية', d: 'ltr' },
    { c: 'pt', n: 'البرتغالية', d: 'ltr' },
    { c: 'bn', n: 'البنغالية', d: 'ltr' },
    { c: 'hi', n: 'الهندية', d: 'ltr' },
    { c: 'ms', n: 'الملايوية', d: 'ltr' }
  ];

  var state = { lang: '', surah: 1 };
  var surahMeta = null;
  var langCache = {};
  var arabicCache = {};
  var busy = 0;

  function $(id) { return document.getElementById(id); }

  function arNum(n) {
    var map = '٠١٢٣٤٥٦٧٨٩';
    return String(n).replace(/[0-9]/g, function (d) { return map.charAt(+d); });
  }

  function getJSON(url, cb) {
    var x = new XMLHttpRequest();
    x.open('GET', url, true);
    x.onreadystatechange = function () {
      if (x.readyState !== 4) { return; }
      if (x.status >= 200 && x.status < 300) {
        try { cb(null, JSON.parse(x.responseText)); }
        catch (e) { cb(e); }
      } else { cb(new Error('HTTP ' + x.status)); }
    };
    x.onerror = function () { cb(new Error('network')); };
    x.send(null);
  }

  function getText(url, cb) {
    var x = new XMLHttpRequest();
    x.open('GET', url, true);
    x.onreadystatechange = function () {
      if (x.readyState !== 4) { return; }
      if (x.status >= 200 && x.status < 300) { cb(null, x.responseText); }
      else { cb(new Error('HTTP ' + x.status)); }
    };
    x.onerror = function () { cb(new Error('network')); };
    x.send(null);
  }

  function langInfo(code) {
    for (var i = 0; i < LANGS.length; i++) {
      if (LANGS[i].c === code) { return LANGS[i]; }
    }
    return null;
  }

  function drawChips() {
    var box = $('chips');
    box.innerHTML = '';
    var all = [{ c: '', n: 'العربية فقط', d: 'rtl' }].concat(LANGS);
    for (var i = 0; i < all.length; i++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (all[i].c === state.lang ? ' on' : '');
      b.setAttribute('aria-pressed', all[i].c === state.lang ? 'true' : 'false');
      b.setAttribute('data-c', all[i].c);
      b.appendChild(document.createTextNode(all[i].n));
      if (all[i].c) {
        var s = document.createElement('span');
        s.className = 'c';
        s.appendChild(document.createTextNode(all[i].c));
        b.appendChild(s);
      }
      b.onclick = (function (code) {
        return function () { setLang(code); };
      }(all[i].c));
      box.appendChild(b);
    }
  }

  function drawSelect() {
    var sel = $('surah');
    sel.innerHTML = '';
    for (var i = 0; i < surahMeta.length; i++) {
      var o = document.createElement('option');
      o.value = String(surahMeta[i].n);
      o.appendChild(document.createTextNode('سورة ' + surahMeta[i].name + ' · ' + arNum(surahMeta[i].n)));
      sel.appendChild(o);
    }
    sel.value = String(state.surah);
    sel.onchange = function () {
      state.surah = parseInt(sel.value, 10) || 1;
      render();
    };
  }

  function setLang(code) {
    if (state.lang === code) { return; }
    state.lang = code;
    var chips = document.getElementsByClassName('chip');
    for (var i = 0; i < chips.length; i++) {
      var on = chips[i].getAttribute('data-c') === code;
      chips[i].className = on ? 'chip on' : 'chip';
      chips[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    render();
  }

  function setSurah(n) {
    if (n < 1 || n > 114) { return; }
    state.surah = n;
    $('surah').value = String(n);
    render();
  }

  function syncHash() {
    var h = '#' + state.surah + (state.lang ? '-' + state.lang : '');
    try { if (window.history && history.replaceState) { history.replaceState(null, '', h); } }
    catch (e) { }
  }

  function updateNav() {
    var p = $('prev'), n = $('next');
    if (state.surah <= 1) { p.setAttribute('aria-disabled', 'true'); } else { p.removeAttribute('aria-disabled'); }
    if (state.surah >= 114) { n.setAttribute('aria-disabled', 'true'); } else { n.removeAttribute('aria-disabled'); }
  }

  function updateMeta(info) {
    var box = $('langmeta');
    box.innerHTML = '';
    if (!info) {
      box.appendChild(document.createTextNode('النص العربي وحده بالرسم العثماني، كما في المصحف. اختر لغة لعرض ترجمتها مع كل آية.'));
      return;
    }
    var parts = [];
    parts.push(['المترجم', info.translator]);
    if (info.publisher) { parts.push(['الناشر', info.publisher]); }
    parts.push(['المصدر', info.source]);
    for (var i = 0; i < parts.length; i++) {
      if (i) { box.appendChild(document.createTextNode(' · ')); }
      var b = document.createElement('b');
      b.appendChild(document.createTextNode(parts[i][0] + ': '));
      box.appendChild(b);
      box.appendChild(document.createTextNode(parts[i][1]));
    }
  }

  function render() {
    var body = $('body');
    var status = $('status');
    updateNav();
    syncHash();

    var info = state.lang ? langInfo(state.lang) : null;
    body.innerHTML = '';
    var st = document.createElement('p');
    st.className = 'status';
    st.appendChild(document.createTextNode('جارٍ التحميل…'));
    body.appendChild(st);

    var need = 1;
    busy++;
    var myToken = busy;

    function done() {
      need--;
      if (need > 0) { return; }
      if (myToken !== busy) { return; }
      paint();
    }

    if (!arabicCache[state.surah]) {
      need++;
      getText(QTEXT + 's' + state.surah + '.txt', function (err, txt) {
        if (!err) { arabicCache[state.surah] = parseQtext(txt); }
        done();
      });
    }
    if (state.lang && !langCache[state.lang]) {
      need++;
      getJSON(DATA + state.lang + '.json', function (err, obj) {
        if (!err && obj && obj.surahs) { langCache[state.lang] = obj; }
        done();
      });
    }
    done();

    function paint() {
      var ar = arabicCache[state.surah];
      var lang = state.lang ? langCache[state.lang] : null;
      body.innerHTML = '';
      if (!ar) {
        var e1 = document.createElement('p');
        e1.className = 'status';
        e1.appendChild(document.createTextNode('تعذّر تحميل السورة. تأكّد من الاتصال ثم أعد المحاولة.'));
        body.appendChild(e1);
        return;
      }
      if (state.lang && !lang) {
        var e2 = document.createElement('p');
        e2.className = 'status';
        e2.appendChild(document.createTextNode('تعذّر تحميل الترجمة. تأكّد من الاتصال ثم أعد المحاولة.'));
        body.appendChild(e2);
        return;
      }
      updateMeta(lang);
      var tr = lang ? lang.surahs[state.surah - 1] : null;
      for (var i = 1; i < ar.length; i++) {
        if (typeof ar[i] === 'undefined' || ar[i] === null) { continue; }
        var row = document.createElement('div');
        row.className = 'ayah';
        var num = document.createElement('span');
        num.className = 'an';
        num.appendChild(document.createTextNode(arNum(i)));
        var at = document.createElement('span');
        at.className = 'at';
        at.setAttribute('dir', 'rtl');
        at.appendChild(document.createTextNode(ar[i]));
        row.appendChild(num);
        row.appendChild(at);
        if (tr && tr[i - 1]) {
          var tt = document.createElement('div');
          tt.className = 'tt';
          tt.setAttribute('dir', info ? info.d : 'ltr');
          tt.setAttribute('lang', state.lang);
          tt.appendChild(document.createTextNode(tr[i - 1]));
          row.appendChild(tt);
        }
        body.appendChild(row);
      }
    }
  }

  function parseQtext(txt) {
    var out = [];
    var lines = String(txt).split(/\r?\n/);
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i];
      if (!ln || ln.charAt(0) === '#') { continue; }
      var p1 = ln.indexOf('|');
      if (p1 < 0) { continue; }
      var p2 = ln.indexOf('|', p1 + 1);
      if (p2 < 0) { continue; }
      var a = parseInt(ln.substring(p1 + 1, p2), 10);
      if (!a) { continue; }
      out[a] = ln.substring(p2 + 1);
    }
    return out;
  }

  function readHash() {
    var h = String(window.location.hash || '').replace(/^#/, '');
    if (!h) { return; }
    var bits = h.split('-');
    var n = parseInt(bits[0], 10);
    if (n >= 1 && n <= 114) { state.surah = n; }
    if (bits[1] && langInfo(bits[1])) { state.lang = bits[1]; }
  }

  function start() {
    readHash();
    $('prev').onclick = function () { setSurah(state.surah - 1); };
    $('next').onclick = function () { setSurah(state.surah + 1); };
    getJSON(DATA + 'surahs.json', function (err, list) {
      if (err || !list) {
        var s = $('status');
        if (s) { s.appendChild(document.createTextNode(' ')); }
        surahMeta = [];
        for (var i = 1; i <= 114; i++) { surahMeta.push({ n: i, name: String(i), ayas: 0 }); }
      } else {
        surahMeta = list;
      }
      drawSelect();
      drawChips();
      render();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, false);
  } else {
    start();
  }
}());
