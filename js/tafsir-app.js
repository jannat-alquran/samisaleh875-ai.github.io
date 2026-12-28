/* tafsir-app.js — قسم التفسير · جَنَّة القُرءَان
   بيانات محلية فقط: لا يستدعي أي خدمة خارجية وقت التصفح.
   - صفحة السورة: تصفية داخل السورة، اختيار تفسير أو الاثنين، تكبير النص، نسخ رابط الآية.
   - الفهرس: بحث في التفسير (الميسر والسعدي)، انتقال سريع لسورة وآية.
   - المقارنة: تعمل تلقائيًا عند وجود تفسيرين موثّقين في manifest.
*/
(function () {
  'use strict';
  var D = '٠١٢٣٤٥٦٧٨٩';
  function ar(x) { return String(x).replace(/[0-9]/g, function (c) { return D[+c]; }); }
  function norm(s) {
    return String(s)
      .replace(/[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g, '')
      .replace(/[إأآٱ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
      .replace(/[^\u0621-\u064a0-9 ]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  function abs(p) { return String(p).charAt(0) === '/' ? p : '/' + p; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function ls(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
  function ss(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var EDN = { muyassar: 'الميسر', saadi: 'السعدي' };

  /* ---------- ١) صفحة السورة ---------- */
  var main = document.getElementById('main');
  if (main && document.getElementById('fq')) {
    var blocks = [].slice.call(main.querySelectorAll('.t'));
    var fq = document.getElementById('fq');
    var nores = document.getElementById('nores');
    var mode = ls('jn-tafsir-ed', 'all') || 'all';

    blocks.forEach(function (b) {
      [].slice.call(b.querySelectorAll('.tfbox')).forEach(function (x) {
        x.setAttribute('data-n', norm(x.querySelector('.tf').textContent));
      });
    });

    function applyMode() {
      blocks.forEach(function (b) {
        [].slice.call(b.querySelectorAll('.tfbox')).forEach(function (x) {
          x.hidden = !(mode === 'all' || x.getAttribute('data-ed') === mode);
        });
      });
      ['edAll', 'edMuy', 'edSad'].forEach(function (id) {
        var btn = document.getElementById(id);
        if (!btn) return;
        var on = btn.getAttribute('data-ed') === mode;
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      ss('jn-tafsir-ed', mode);
      filter();
    }

    function filter() {
      var q = norm(fq.value);
      var shown = 0;
      blocks.forEach(function (b) {
        var ok = !q;
        if (q) {
          ok = [].slice.call(b.querySelectorAll('.tfbox')).some(function (x) {
            return !x.hidden && x.getAttribute('data-n').indexOf(q) >= 0;
          });
        }
        b.hidden = !ok;
        if (ok) shown++;
      });
      if (nores) nores.hidden = shown > 0;
    }

    ['edAll', 'edMuy', 'edSad'].forEach(function (id) {
      var btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', function () { mode = btn.getAttribute('data-ed'); applyMode(); });
    });

    var tmr;
    fq.addEventListener('input', function () { clearTimeout(tmr); tmr = setTimeout(filter, 120); });

    var step = parseInt(ls('jn-tafsir-fs', '0'), 10) || 0;
    function applyFs() {
      step = Math.max(-2, Math.min(4, step));
      main.style.setProperty('--ay-fs', (23 + step * 2) + 'px');
      main.style.setProperty('--tf-fs', (19 + step * 1.5) + 'px');
      ss('jn-tafsir-fs', String(step));
    }
    applyFs();
    var fp = document.getElementById('fplus'), fm = document.getElementById('fminus');
    if (fp) fp.addEventListener('click', function () { step++; applyFs(); });
    if (fm) fm.addEventListener('click', function () { step--; applyFs(); });

    main.addEventListener('click', function (ev) {
      var a = ev.target.closest ? ev.target.closest('a.lnk') : null;
      if (!a) return;
      ev.preventDefault();
      var n = a.getAttribute('data-ayah');
      var url = location.origin + location.pathname.replace(/\.html$/, '').replace(/\/?$/, '') + '#a' + n;
      try { history.replaceState(null, '', '#a' + n); } catch (e) {}
      var done = function () {
        a.textContent = 'تم نسخ الرابط';
        setTimeout(function () { a.textContent = 'رابط الآية'; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () { window.prompt('رابط الآية', url); });
      } else { window.prompt('رابط الآية', url); }
    });

    applyMode();
    var target = location.hash && document.getElementById(location.hash.slice(1));
    if (target && target.scrollIntoView) target.scrollIntoView({ block: 'start' });
    return;
  }

  /* ---------- ٢) الفهرس ---------- */
  var sq = document.getElementById('sq');
  if (sq && document.getElementById('hits')) {
    var suraSel = document.getElementById('jsura');
    var edSel = document.getElementById('sed');
    var NAMES = {}, MAN = null;
    fetch('/tafsir-data/v2/manifest.json', { cache: 'force-cache' })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (m) {
        MAN = m;
        (m.suras || []).forEach(function (x) { NAMES[x.sura] = x.name; });
        if (suraSel) {
          suraSel.innerHTML = ['<option value="">اختر</option>'].concat((m.suras || []).map(function (x) {
            return '<option value="' + x.sura + '">' + ar(x.sura) + '. ' + x.name + '</option>';
          })).join('');
        }
      })
      .catch(function () { if (suraSel) suraSel.innerHTML = '<option value="">اختر</option>'; });

    var go = document.getElementById('jgo');
    if (go) go.addEventListener('click', function () {
      var s = suraSel && suraSel.value, a = (document.getElementById('jaya') || {}).value || '1';
      if (!s) { if (suraSel) suraSel.focus(); return; }
      location.href = '/tafsir/' + s + '#a' + (parseInt(a, 10) || 1);
    });

    var hits = document.getElementById('hits'), box = document.getElementById('results'), stat = document.getElementById('rstat');
    var data = { muyassar: {}, saadi: {} };
    var runToken = 0;

    function mergeShard(ed, d) {
      var ks = Object.keys(d.ayat);
      for (var i = 0; i < ks.length; i++) data[ed][ks[i]] = d.ayat[ks[i]];
    }
    var PER_ED = 30;
    function collect(eds, q) {
      var out = [];
      for (var e = 0; e < eds.length; e++) {
        var ed = eds[e], ks = Object.keys(data[ed]), got = 0;
        for (var i = 0; i < ks.length && got < PER_ED; i++) {
          var t = data[ed][ks[i]], p = t.indexOf(q);
          if (p >= 0) { out.push({ ed: ed, ref: ks[i], t: t, p: p }); got++; }
        }
      }
      out.sort(function (x, y) {
        var a = x.ref.split(':'), b = y.ref.split(':');
        return (+a[0] - +b[0]) || (+a[1] - +b[1]) || (x.ed < y.ed ? -1 : 1);
      });
      return out;
    }
    function full(eds, q) {
      var n = 0;
      for (var e = 0; e < eds.length; e++) {
        var ks = Object.keys(data[eds[e]]), got = 0;
        for (var i = 0; i < ks.length && got < PER_ED; i++) {
          if (data[eds[e]][ks[i]].indexOf(q) >= 0) got++;
        }
        if (got >= PER_ED) n++;
      }
      return n === eds.length;
    }
    function draw(eds, q, pending) {
      var out = collect(eds, q);
      box.hidden = false;
      if (!out.length) {
        stat.textContent = pending ? 'جارٍ البحث…' : 'لا نتائج مطابقة.';
        hits.innerHTML = '';
        return;
      }
      stat.textContent = 'نتائج مطابقة: ' + ar(out.length) +
        (eds.length > 1 ? ' (حتى ' + ar(PER_ED) + ' من كل تفسير)' : '') +
        (pending ? ' — وجارٍ البحث في بقية النص…' : '');
      hits.innerHTML = out.map(function (o) {
        var r = o.ref.split(':'), s = +r[0], a = +r[1];
        var from = Math.max(0, o.p - 60), to = Math.min(o.t.length, o.p + 90);
        var before = (from > 0 ? '… ' : '') + o.t.slice(from, o.p);
        var word = o.t.slice(o.p, o.p + q.length);
        var after = o.t.slice(o.p + q.length, to) + (to < o.t.length ? ' …' : '');
        return '<li><p class="where">' + EDN[o.ed] + ' · سورة ' + (NAMES[s] || '') + ' — الآية ' + ar(a) +
          ' <a href="/tafsir/' + s + '#a' + a + '">افتح</a></p>' +
          '<p class="snip">' + esc(before) + '<b>' + esc(word) + '</b>' + esc(after) + '</p></li>';
      }).join('');
    }
    function run() {
      var q = norm(sq.value);
      if (q.length < 2) { box.hidden = true; hits.innerHTML = ''; return; }
      var eds = (edSel && edSel.value !== 'all') ? [edSel.value] : ['muyassar', 'saadi'];
      var token = ++runToken;
      var list = [];
      eds.forEach(function (ed) {
        var meta = ((MAN && MAN.editions) || []).filter(function (x) { return x.id === ed; })[0];
        var shards = (meta && meta.search) || [];
        shards.forEach(function (path) { list.push({ ed: ed, path: path }); });
      });
      if (!list.length) { stat.textContent = 'جارٍ تحضير البحث…'; return; }
      stat.textContent = 'جارٍ البحث…';
      var i = 0;
      function step() {
        if (token !== runToken) return;
        if (i >= list.length) { draw(eds, q, false); return; }
        var item = list[i++];
        fetch(abs(item.path), { cache: 'force-cache' })
          .then(function (r) { if (!r.ok) throw 0; return r.json(); })
          .then(function (d) {
            if (token !== runToken) return;
            mergeShard(item.ed, d);
            draw(eds, q, i < list.length);
            if (full(eds, q)) { draw(eds, q, false); return; }
            step();
          })
          .catch(function () {
            if (token !== runToken) return;
            stat.innerHTML = 'تعذّر تحميل فهرس البحث. ' +
              '<button type="button" id="sretry" style="font:inherit;color:#0b5f7a;background:#fff;border:1px solid #cfe3ea;border-radius:8px;padding:4px 10px;cursor:pointer">إعادة المحاولة</button>';
            var b = document.getElementById('sretry');
            if (b) b.addEventListener('click', run);
          });
      }
      step();
    }
    var t2;
    sq.addEventListener('input', function () {
      clearTimeout(t2);
      t2 = setTimeout(run, 250);
    });
    sq.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); run(); } });
    if (edSel) edSel.addEventListener('change', run);
    return;
  }

  /* ---------- ٣) المقارنة ---------- */
  var cs = document.getElementById('cs');
  if (cs && document.getElementById('cmpout')) {
    var outEl = document.getElementById('cmpout'), MAN2 = null;
    function pad(n) { return ('00' + n).slice(-3); }
    function render() {
      var s = parseInt(cs.value, 10), a = parseInt((document.getElementById('ca') || {}).value || '1', 10);
      if (!s || !MAN2) { cs.focus(); return; }
      var eds = MAN2.editions || [];
      outEl.innerHTML = '<p class="state">جارٍ التحميل…</p>';
      Promise.all(eds.slice(0, 3).map(function (e) {
        return fetch(abs(e.data.replace(/\/$/, '') + '/' + pad(s) + '.json'), { cache: 'force-cache' })
          .then(function (r) { if (!r.ok) throw 0; return r.json(); })
          .then(function (d) { return { e: e, txt: (d.ayat && d.ayat[String(a)]) || '' }; });
      })).then(function (cols) {
        outEl.innerHTML = '<div class="cmp ' + (cols.length === 3 ? 'three' : 'two') + '">' + cols.map(function (c) {
          return '<div class="col"><h4>' + esc(c.e.name) + '</h4>' +
            '<p style="font-size:13.5px;color:#4a6572;margin:0 0 6px">' + esc(c.e.edition || '') + '</p>' +
            '<p>' + esc(c.txt || 'لا نص لهذه الآية في هذا التفسير.') + '</p></div>';
        }).join('') + '</div>';
      }).catch(function () {
        outEl.innerHTML = '<p class="state">تعذّر تحميل نصوص المقارنة. ' +
          '<button type="button" id="cretry" style="font:inherit;color:#0b5f7a;background:#fff;border:1px solid #cfe3ea;border-radius:8px;padding:4px 10px;cursor:pointer">إعادة المحاولة</button></p>';
        var b = document.getElementById('cretry');
        if (b) b.addEventListener('click', render);
      });
    }
    fetch('/tafsir-data/v2/manifest.json', { cache: 'force-cache' })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (m) {
        MAN2 = m;
        cs.innerHTML = ['<option value="">اختر</option>'].concat((m.suras || []).map(function (x) {
          return '<option value="' + x.sura + '">' + ar(x.sura) + '. ' + x.name + '</option>';
        })).join('');
        var g = document.getElementById('cgo');
        if (g) g.addEventListener('click', render);
        var mm = location.hash.match(/s=(\d+)/);
        if (mm) {
          cs.value = mm[1];
          var aa = location.hash.match(/a=(\d+)/);
          if (aa) document.getElementById('ca').value = aa[1];
          render();
        } else {
          outEl.innerHTML = '<p class="state">اختر السورة والآية، ثم اضغط «اعرض».</p>';
        }
      })
      .catch(function () { outEl.innerHTML = '<p class="state">تعذّر تحميل بيانات القسم.</p>'; });
    return;
  }
})();
