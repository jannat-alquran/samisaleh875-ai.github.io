/* جنة القرءان — حفظ الآية بالتكرار، اختبار الحفظ، ويوميات تدبر
   كل البيانات تتحفظ في جهاز المستخدم وحده. أرقام لاتينية في كل شيء. */
(function () {
  'use strict';
  if (window.__jqHifz) return;
  window.__jqHifz = 1;
  var D = document;

  var CSS = [
    '.hifz{margin:14px 0 6px;padding:12px 12px 14px;border:1px solid #9cc7dc;border-radius:16px;background:#fff;color:#17303a;text-align:right;direction:rtl}',
    'body.dark .hifz{background:#0e2a38;color:#e6f1f5;border-color:#4a7d94}',
    '.hifz .ttl{margin:0 0 8px;font-size:23px;font-weight:800;color:#0a5a66;display:flex;align-items:center;gap:8px}',
    'body.dark .hifz .ttl{color:#7fdfe0}',
    '.hifz .hint{font-size:17px;line-height:1.9;margin:0 0 10px;color:#33505c}',
    'body.dark .hifz .hint{color:#bcd7e2}',
    '.hifz .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0}',
    '.hifz .lbl{font-size:18px;font-weight:700}',
    '.hifz button{font-family:inherit;font-size:19px;font-weight:700;min-height:48px;padding:8px 16px;border-radius:12px;border:2px solid #0d9488;background:#fff;color:#0d6b62;cursor:pointer}',
    'body.dark .hifz button{background:#123344;color:#a7e8e8;border-color:#4a7d94}',
    '.hifz button.on{background:#0d9488;color:#fff}',
    '.hifz button.big{background:#0f5c4a;color:#fff;border-color:#0a4335}',
    '.hifz button.alt{background:#8a99a3;color:#fff;border-color:#74838d}',
    '.hifz .ayah{font-size:27px;line-height:2.15;font-weight:700;margin:10px 0;padding:10px 12px;border-radius:12px;background:#f2f9fb;color:#0d3f4a}',
    'body.dark .hifz .ayah{background:#0b2230;color:#e6f1f5}',
    '.hifz .ayah .w{display:inline-block;margin:0 2px}',
    '.hifz .ayah .w.hid{color:transparent;background:#dbe7ec;border-radius:8px;min-width:26px}',
    'body.dark .hifz .ayah .w.hid{background:#1d3d4e}',
    '.hifz textarea{width:100%;box-sizing:border-box;font-family:inherit;font-size:20px;line-height:1.9;padding:10px;border:2px solid #9cc7dc;border-radius:12px;background:#fff;color:#17303a;min-height:110px}',
    'body.dark .hifz textarea{background:#0b2230;color:#e6f1f5;border-color:#4a7d94}',
    '.hifz .res{margin:10px 0 0;font-size:19px;line-height:1.95;font-weight:700}',
    '.hifz .ok{color:#0f7a3d}body.dark .hifz .ok{color:#5ddc9a}',
    '.hifz .mid{color:#9a6a12}body.dark .hifz .mid{color:#f0c069}',
    '.hifz .bad{color:#a52a2a}body.dark .hifz .bad{color:#ff9b9b}',
    '.hifz .miss{color:#a52a2a;font-weight:800}',
    '.hifz .item{border:1px solid #cfe1ea;border-radius:14px;padding:10px 12px;margin:10px 0;background:#fbfeff}',
    'body.dark .hifz .item{background:#0b2230;border-color:#2f5668}',
    '.hifz .item .meta{font-size:17px;font-weight:800;color:#0a5a66;margin:0 0 2px}',
    '.hifz .item .dt{font-size:15px;font-weight:600;color:#5a7683;margin:0 0 8px}',
    'body.dark .hifz .item .dt{color:#9fc0cd}',
    'body.dark .hifz .item .meta{color:#7fdfe0}',
    '.hifz .item .txt{font-size:19px;line-height:1.95;margin:0 0 8px;white-space:pre-wrap}',
    '.hifz select,.hifz input[type=number]{font-family:inherit;font-size:19px;min-height:46px;padding:6px 10px;border:2px solid #9cc7dc;border-radius:10px;background:#fff;color:#17303a}',
    'body.dark .hifz select,body.dark .hifz input[type=number]{background:#0b2230;color:#e6f1f5;border-color:#4a7d94}',
    '.hifz .pill{display:inline-block;font-size:16px;font-weight:700;padding:4px 10px;border-radius:999px;background:#e6f4f7;color:#0a5a66}',
    'body.dark .hifz .pill{background:#123344;color:#a7e8e8}',
    '.hifz .st{font-size:17px;font-weight:700;color:#0a5a66;margin:6px 0 0}',
    'body.dark .hifz .st{color:#a7e8e8}'
  ].join('\n');

  function addCSS() {
    if (D.getElementById('jq_hifz_css')) return;
    var st = D.createElement('style');
    st.id = 'jq_hifz_css';
    st.textContent = CSS;
    (D.head || D.documentElement).appendChild(st);
  }

  function el(id) { return D.getElementById(id); }
  function mk(tag, cls, html) {
    var e = D.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* ---------- تطبيع النص: تجاهل التشكيل وعلامات الوقف ---------- */
  function norm(s) {
    s = String(s || '');
    s = s.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '');
    s = s.replace(/[أإآٱ]/g, 'ا').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
    s = s.replace(/[^\u0621-\u064A\s]/g, ' ');
    return s.replace(/\s+/g, ' ').trim();
  }
  function words(s) { var t = norm(s); return t ? t.split(' ') : []; }

  function checkAnswer(ans, target) {
    var A = words(ans), B = words(target);
    if (!B.length) return { pct: 0, ok: false, matched: 0, total: 0, missing: [] };
    if (!A.length) return { pct: 0, ok: false, matched: 0, total: B.length, missing: B.slice(0, 10) };
    var matched = 0, missing = [];
    for (var i = 0; i < B.length; i++) {
      if (A[i] === B[i]) matched++;
      else if (missing.length < 10) missing.push(B[i]);
    }
    var pct = Math.round((matched / B.length) * 100);
    return { pct: pct, ok: pct >= 90, matched: matched, total: B.length, missing: missing };
  }

  /* ================= ١) حفظ الآية بالتكرار + اختبار الحفظ ================= */
  var sel = null;              // {s:سورة, a:آية, t:نص}
  var reps = 3, hideOn = true;
  var playing = false, repN = 0, au = null, picking = false;

  function quranPanel() {
    var pgs = el('pgs');
    if (!pgs || el('hifz_q')) return;
    var p = mk('div', 'hifz');
    p.id = 'hifz_q';
    p.innerHTML =
      '<div class="ttl">📖 حفظ الآية</div>' +
      '<p class="hint" id="hifz_hint">اضغط «اختر آية للحفظ» ثم اضغط على أي آية في الصفحة فوق.</p>' +
      '<div class="row"><button type="button" class="big" id="hifz_pick">اختر آية للحفظ</button></div>' +
      '<div id="hifz_body" hidden>' +
        '<div class="ayah" id="hifz_txt"></div>' +
        '<div class="row"><span class="lbl">التكرار:</span>' +
          '<button type="button" data-rep="1">1</button>' +
          '<button type="button" data-rep="3" class="on">3</button>' +
          '<button type="button" data-rep="5">5</button>' +
          '<button type="button" data-rep="10">10</button>' +
        '</div>' +
        '<div class="row"><button type="button" id="hifz_hb" class="on">إخفاء تدريجي: مفعّل</button></div>' +
        '<div class="row">' +
          '<button type="button" class="big" id="hifz_play"><svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.4v13.2L19 12z" fill="currentColor"/></svg> تشغيل بالتكرار</button>' +
          '<button type="button" class="alt" id="hifz_stop"><svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="1.6" fill="currentColor"/></svg> إيقاف</button>' +
          '<button type="button" id="hifz_show">إظهار الآية</button>' +
        '</div>' +
        '<p class="st" id="hifz_st"></p>' +
        '<div class="row"><button type="button" class="big" id="hifz_test">اختبار الحفظ</button></div>' +
        '<div id="hifz_tbox" hidden>' +
          '<p class="hint">الآية اتخفت. اكتبها من ذاكرتك، والتصحيح بيتسامح مع التشكيل وعلامات الوقف.</p>' +
          '<textarea id="hifz_in" placeholder="اكتب الآية هنا..."></textarea>' +
          '<div class="row"><button type="button" class="big" id="hifz_chk">صحّح لي</button>' +
          '<button type="button" class="alt" id="hifz_again">حاول تاني</button></div>' +
          '<div class="res" id="hifz_res"></div>' +
        '</div>' +
      '</div>';
    pgs.parentNode.insertBefore(p, pgs.nextSibling);

    el('hifz_pick').onclick = function () {
      picking = true;
      el('hifz_pick').classList.add('on');
      el('hifz_hint').textContent = 'اضغط على الآية التي تريد حفظها في الصفحة أعلاه.';
      try { el('pgt').scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) {}
    };

    Array.prototype.forEach.call(p.querySelectorAll('[data-rep]'), function (b) {
      b.onclick = function () {
        reps = +b.getAttribute('data-rep');
        Array.prototype.forEach.call(p.querySelectorAll('[data-rep]'), function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        if (playing) { stopPlay(); el('hifz_st').textContent = 'غيّرت عدد التكرار، اضغط «تشغيل بالتكرار» من جديد.'; }
      };
    });

    el('hifz_hb').onclick = function () {
      hideOn = !hideOn;
      el('hifz_hb').classList.toggle('on', hideOn);
      el('hifz_hb').textContent = 'إخفاء تدريجي: ' + (hideOn ? 'مفعّل' : 'متوقف');
      if (!hideOn) applyHide(0);
    };

    el('hifz_play').onclick = startPlay;
    el('hifz_stop').onclick = function () { stopPlay(); el('hifz_st').textContent = 'تم الإيقاف.'; };
    el('hifz_show').onclick = function () {
      el('hifz_txt').style.visibility = 'visible';
      el('hifz_tbox').hidden = true;
      applyHide(0);
      el('hifz_st').textContent = '';
    };
    el('hifz_test').onclick = function () {
      stopPlay();
      el('hifz_txt').classList.add('hidall');
      el('hifz_txt').style.visibility = 'hidden';
      el('hifz_tbox').hidden = false;
      el('hifz_res').textContent = '';
      el('hifz_res').className = 'res';
      var t = el('hifz_in'); t.value = ''; t.focus();
      try { el('hifz_tbox').scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
    };
    el('hifz_again').onclick = function () { el('hifz_in').value = ''; el('hifz_res').textContent = ''; el('hifz_in').focus(); };
    el('hifz_chk').onclick = doCheck;
    el('hifz_in').addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); doCheck(); }
    });
  }

  function doCheck() {
    if (!sel) return;
    var ans = el('hifz_in').value;
    var r = checkAnswer(ans, sel.t);
    var box = el('hifz_res');
    box.className = 'res';
    if (!norm(ans)) { box.textContent = 'اكتب حاجة الأول، وبعدها اضغط «صحّح لي».'; return; }
    if (r.ok) {
      box.className = 'res ok';
      box.innerHTML = 'صحيح <svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.4" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg> — طابقت ' + r.matched + ' من ' + r.total + ' كلمة. (التصحيح بيتسامح مع التشكيل وعلامات الوقف)';
      return;
    }
    if (r.pct >= 50) {
      box.className = 'res mid';
      box.innerHTML = 'قريب جدًا — طابقت ' + r.matched + ' من ' + r.total + ' كلمة (' + r.pct + '%).<br>الكلمات اللي محتاجة مراجعة: <span class="miss">' + r.missing.join(' · ') + '</span>';
      return;
    }
    box.className = 'res bad';
    box.innerHTML = 'ما زال يحتاج مراجعة — طابقت ' + r.matched + ' من ' + r.total + ' كلمة (' + r.pct + '%).<br>راجع الكلمات دي: <span class="miss">' + r.missing.join(' · ') + '</span><br>اضغط «إظهار الآية» تقراها تاني.';
  }

  function paintAyah() {
    var box = el('hifz_txt');
    if (!sel) { box.textContent = ''; return; }
    var ws = sel.t.split(/\s+/).filter(Boolean), h = '';
    for (var i = 0; i < ws.length; i++) h += '<span class="w" data-i="' + i + '">' + ws[i] + '</span> ';
    box.innerHTML = h;
    box.style.visibility = 'visible';
  }

  function applyHide(frac) {
    if (!sel) return;
    var ws = el('hifz_txt').querySelectorAll('.w');
    var n = ws.length;
    if (!n) return;
    if (frac <= 0) { for (var i = 0; i < n; i++) ws[i].classList.remove('hid'); return; }
    var hideCount = Math.floor(n * frac);
    if (frac >= 1) hideCount = Math.max(1, n - 1);   /* يفضل أول كلمة ظاهرة */
    for (var j = 0; j < n; j++) {
      if (j >= n - hideCount) ws[j].classList.add('hid');
      else ws[j].classList.remove('hid');
    }
  }

  function startPlay() {
    if (!sel) return;
    if (playing) return;
    if (!window.mqSeg || !window.MQ) { el('hifz_st').textContent = 'الصوت غير جاهز الآن، حاول بعد لحظة.'; return; }
    if (!au) au = new Audio();
    playing = true; repN = 0;
    el('hifz_txt').style.visibility = 'visible';
    el('hifz_tbox').hidden = true;
    var total = reps;
    var rec = (el('arec') && el('arec').value) || 'ar.alafasy';
    var m = window.MQ[rec] || window.MQ['ar.alafasy'];
    function round() {
      if (!playing) return;
      if (repN >= total) {
        playing = false;
        el('hifz_st').textContent = 'انتهى التكرار (' + total + '). اضغط «اختبار الحفظ» تختبر نفسك.';
        return;
      }
      if (hideOn) applyHide(total > 1 ? repN / (total - 1) : 0); else applyHide(0);
      el('hifz_st').textContent = 'المرة ' + (repN + 1) + ' من ' + total;
      repN++;
      window.mqSeg(au, m, sel.s, sel.a, sel.a, function () { setTimeout(round, 400); })
        .catch(function () { playing = false; el('hifz_st').textContent = 'تعذر تشغيل الصوت، تأكد من الإنترنت.'; });
    }
    round();
  }

  function stopPlay() {
    playing = false;
    try { if (au && window.mqStop) window.mqStop(au); if (au) au.pause(); } catch (e) {}
  }

  function pickAyah(sp) {
    var c = sp.cloneNode(true), num = c.querySelector('.num');
    if (num) num.parentNode.removeChild(num);
    var t = (c.textContent || '').replace(/\s+/g, ' ').trim();
    var m = /openTaf\((\d+),(\d+)\)/.exec(sp.getAttribute('onclick') || '');
    if (!t) return;
    sel = { t: t, s: m ? +m[1] : 0, a: m ? +m[2] : 0 };
    picking = false;
    stopPlay();
    el('hifz_pick').classList.remove('on');
    el('hifz_hint').textContent = 'الآية المختارة جاهزة تحت. اختار عدد التكرار واضغط «تشغيل بالتكرار».';
    el('hifz_body').hidden = false;
    el('hifz_tbox').hidden = true;
    el('hifz_res').textContent = '';
    el('hifz_st').textContent = '';
    paintAyah();
    try { el('hifz_body').scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
  }

  function hookPgt() {
    var pgt = el('pgt');
    if (!pgt || pgt.__hifzHook) return;
    pgt.__hifzHook = 1;
    pgt.addEventListener('click', function (e) {
      if (!picking) return;                       /* السلوك الأصلي (تفسير) يفضل زي ما هو */
      var sp = e.target && e.target.closest ? e.target.closest('.v') : null;
      if (!sp) return;
      e.preventDefault();
      e.stopPropagation();
      pickAyah(sp);
    }, true);
  }

  /* ================= ٢) يوميات تدبر ================= */
  var TK = 'jq_tdb';

  function loadT() {
    try { var a = JSON.parse(localStorage.getItem(TK) || '[]'); return Array.isArray(a) ? a : []; }
    catch (e) { return []; }
  }
  function saveT(a) { try { localStorage.setItem(TK, JSON.stringify(a)); } catch (e) {} }
  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  function fmtDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
    if (!m) return String(iso || '');
    var d = +m[3], mo = +m[2];
    return d + ' ' + (MONTHS[mo - 1] || '') + ' ' + m[1];
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function tdbCard() {
    var sec = el('tadabbur');
    if (!sec || el('hifz_tdb')) return;
    var card = mk('div', 'card');
    card.id = 'hifz_tdb';
    var opts = '<option value="1">الفاتحة</option>';
    card.innerHTML =
      '<div class="hifz">' +
      '<div class="ttl">🖊️ يوميات تدبر</div>' +
      '<p class="hint">اكتب تدبرك في آية، يتحفظ في جهازك وحده ولا يُرسل لأي مكان، وترجع له وقت ما تحب.</p>' +
      '<div class="row"><span class="lbl">السورة:</span><select id="tdb_s">' + opts + '</select>' +
      '<span class="lbl">الآية:</span><input id="tdb_a" type="number" min="1" value="1" style="width:92px">' +
      '<button type="button" id="tdb_cur">استخدم آية اليوم</button></div>' +
      '<textarea id="tdb_t" placeholder="اكتب تدبرك هنا..."></textarea>' +
      '<div class="row"><button type="button" class="big" id="tdb_save">احفظ التدبر</button>' +
      '<button type="button" class="alt" id="tdb_exp">صدّر تدبراتي</button>' +
      '<button type="button" class="alt" id="tdb_imp">استورد من ملف</button>' +
      '<input type="file" id="tdb_file" accept=".json,application/json" style="display:none"></div>' +
      '<p class="st" id="tdb_st"></p>' +
      '<p class="hint" style="margin-top:12px">تدبراتك: <span class="pill" id="tdb_n">0</span></p>' +
      '<div id="tdb_list"></div>' +
      '</div>';
    sec.appendChild(card);

    el('tdb_save').onclick = function () {
      var txt = (el('tdb_t').value || '').trim();
      var st = el('tdb_st');
      if (txt.length < 3) { st.textContent = 'اكتب تدبرك الأول، وبعدها اضغط «احفظ التدبر».'; return; }
      var s = +el('tdb_s').value || 1;
      var a = Math.max(1, +el('tdb_a').value || 1);
      var nm = '';
      try { var L = surahList(); nm = (L && L[s - 1] && L[s - 1].name) || ''; } catch (e) {}
      var list = loadT();
      list.push({ s: s, sn: nm, a: a, t: txt, d: today(), ts: Date.now() });
      saveT(list);
      el('tdb_t').value = '';
      st.textContent = 'تم حفظ التدبر في جهازك.';
      renderT();
    };

    el('tdb_cur').onclick = function () {
      /* آية اليوم من قسم «تدبر آية» لو ظاهرة، وإلا يفضل الاختيار اليدوي */
      try {
        var first = el('td_b') && el('td_b').querySelector('[data-s]');
        if (first) {
          el('tdb_s').value = first.getAttribute('data-s');
          el('tdb_a').value = first.getAttribute('data-a');
          el('tdb_st').textContent = 'تم اختيار آية اليوم.';
          return;
        }
      } catch (e) {}
      el('tdb_st').textContent = 'اختار السورة ورقم الآية يدويًا.';
    };

    el('tdb_exp').onclick = function () {
      var list = loadT();
      if (!list.length) { el('tdb_st').textContent = 'لا توجد تدبرات محفوظة بعد.'; return; }
      try {
        var blob = new Blob([JSON.stringify({ app: 'jannat', kind: 'tadabbur', v: 1, items: list }, null, 1)], { type: 'application/json' });
        var u = URL.createObjectURL(blob);
        var a2 = D.createElement('a');
        a2.href = u; a2.download = 'tadabbur-' + today() + '.json';
        D.body.appendChild(a2); a2.click();
        setTimeout(function () { URL.revokeObjectURL(u); if (a2.parentNode) a2.parentNode.removeChild(a2); }, 2000);
        el('tdb_st').textContent = 'تم تنزيل ملف فيه ' + list.length + ' تدبر.';
      } catch (e) { el('tdb_st').textContent = 'تعذر تنزيل الملف على هذا الجهاز.'; }
    };

    el('tdb_imp').onclick = function () { el('tdb_file').click(); };
    el('tdb_file').onchange = function () {
      var f = this.files && this.files[0];
      if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        try {
          var d = JSON.parse(String(fr.result || '{}'));
          var items = Array.isArray(d) ? d : (d.items || []);
          if (!items.length) { el('tdb_st').textContent = 'الملف مفيهوش تدبرات.'; return; }
          var list = loadT(), seen = {}, added = 0;
          list.forEach(function (x) { seen[x.ts] = 1; });
          items.forEach(function (x) {
            if (!x || !x.t || !x.ts || seen[x.ts]) return;
            list.push({ s: +x.s || 1, sn: x.sn || '', a: +x.a || 1, t: String(x.t), d: x.d || today(), ts: +x.ts });
            seen[x.ts] = 1; added++;
          });
          saveT(list);
          renderT();
          el('tdb_st').textContent = 'تم استيراد ' + added + ' تدبر جديد.';
        } catch (e) { el('tdb_st').textContent = 'الملف غير صالح.'; }
      };
      fr.readAsText(f);
    };

    renderT();
    fillSurahs();
  }

  /* قائمة السور: S معرّفة في سكربت الموقع، وبنقراها بحذر */
  function surahList() {
    try { if (typeof S !== 'undefined' && S && S.length) return S; } catch (e) {}
    try { if (window.S && window.S.length) return window.S; } catch (e) {}
    return null;
  }

  /* قائمة السور بتتحمّل من بيانات الموقع بعد ما يجهز، فبنعيد بناءها لحد ما تيجي */
  var fillTries = 0;
  function fillSurahs() {
    var sel = el('tdb_s');
    if (!sel) return;
    try {
      var L = surahList();
      if (L && sel.options.length !== L.length) {
        var keep = sel.value, h = '';
        for (var i = 0; i < L.length; i++) {
          h += '<option value="' + (i + 1) + '">' + esc(L[i].name || ('سورة ' + (i + 1))) + '</option>';
        }
        sel.innerHTML = h;
        if (keep) sel.value = keep;
      }
    } catch (e) {}
    if (fillTries++ < 25) setTimeout(fillSurahs, 600);
  }

  function renderT() {
    var box = el('tdb_list');
    if (!box) return;
    var list = loadT().slice().sort(function (a, b) { return b.ts - a.ts; });
    if (el('tdb_n')) el('tdb_n').textContent = String(list.length);
    if (!list.length) { box.innerHTML = '<p class="hint">لسه مفيش تدبرات. أول تدبر تكتبه هيظهر هنا.</p>'; return; }
    var h = '';
    list.slice(0, 200).forEach(function (x) {
      var ref = (x.sn ? x.sn : 'سورة ' + x.s) + ' — الآية ' + x.a;
      h += '<div class="item"><p class="meta">' + esc(ref) + '</p><p class="dt">' + esc(fmtDate(x.d)) + '</p>' +
           '<p class="txt">' + esc(x.t) + '</p>' +
           '<button type="button" data-del="' + x.ts + '">حذف</button></div>';
    });
    box.innerHTML = h;
    Array.prototype.forEach.call(box.querySelectorAll('[data-del]'), function (b) {
      b.onclick = function () {
        var ts = +b.getAttribute('data-del');
        var list2 = loadT().filter(function (x) { return x.ts !== ts; });
        saveT(list2); renderT();
        if (el('tdb_st')) el('tdb_st').textContent = 'تم حذف التدبر.';
      };
    });
  }

  /* ---------- التركيب ---------- */
  function mount() {
    addCSS();
    quranPanel();
    hookPgt();
    tdbCard();
    fillSurahs();
    window.addEventListener('load', fillSurahs);
    try {
      var _sh = window.show;
      if (typeof _sh === 'function' && !_sh.__hifz) {
        var w = function () {
          var r = _sh.apply(this, arguments);
          try { if (arguments[0] === 'tadabbur') setTimeout(fillSurahs, 60); } catch (e) {}
          return r;
        };
        w.__hifz = 1;
        window.show = w;
      }
    } catch (e) {}
  }

  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', mount);
  else mount();

  /* الصفحة تُعاد بناؤها عند كل تنقل، والهوك على #pgt مرة واحدة */
  try {
    var mo = new MutationObserver(function () { hookPgt(); });
    var t = el('pgt');
    if (t) mo.observe(t.parentNode, { childList: true, subtree: false });
  } catch (e) {}
})();
