/* ركن الأطفال: السور القصيرة بالتكرار واللعب.
   - صوت آية بآية من everyayah (المنشاوي المعلّم افتراضيًا: يقرأ ويترك وقفة للتكرار).
   - نجوم لكل سورة، وتقدّم محفوظ على الجهاز.
   - ٣ ألعاب: الآية التي تليها، رتّب الآيات، الكلمة الناقصة. */
(function () {
  'use strict';
  var KEY = 'qapp2.kids';
  var ED_KID = 'Minshawy_Teacher_128kbps', ED_BIG = 'Alafasy_128kbps';
  var ORDER = [1, 114, 113, 112, 110, 109, 111, 108, 107, 106, 105, 104, 103, 102, 101, 100, 99, 98, 97, 96, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86, 85, 84, 83, 82, 81, 80, 79, 78];
  var COLORS = ['#e8b83a', '#63b79a', '#7fa8e0', '#e08a6a', '#a98fd6', '#d987a6', '#6fbdd6', '#b8a05c'];
  var DB = 'qapp2-audio', STORE = 'files', dbp = null;

  var st = {}, view = 'home', s = 1, a = 1, rep = 3, ed = ED_KID;
  var audio = null, playId = 0, repLeft = 0, repTimer = null, objectUrl = null;
  var g = null; /* حالة اللعبة */
  var body = null, starsEl = null, subEl = null;

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(ar, en) { return isAr() ? ar : en; }
  function digits() {
    try { var x = JSON.parse(localStorage.getItem('qapp2.set') || '{}'); if (window.QI && window.QI.lang && window.QI.lang !== 'ar') return 'lat'; return x.digits === 'lat' ? 'lat' : 'ar'; } catch (e) { return 'ar'; }
  }
  function arn(n) {
    var t = String(n);
    return digits() === 'ar' ? t.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : t;
  }
  function suras() { return (window.QSURAS || []); }
  function ayText() { return (window.AYTEXT || []); }
  function info(n) { return suras()[n - 1] || null; }
  function gidx(n, ay) { var i = info(n); return i ? i.start + ay - 1 : 0; }
  function textOf(n, ay) { return ayText()[gidx(n, ay)] || ''; }

  /* ---------- التخزين ---------- */
  function load() {
    try { st = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { st = {}; }
    if (!st.s) st.s = {};
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function rec(n) { st.s[n] = st.s[n] || { stars: 0, done: [], fin: false }; return st.s[n]; }
  function starsOf(n) { return (st.s[n] && st.s[n].stars) || 0; }
  function totalStars() { var t = 0; for (var k in st.s) t += starsOf(k); return t; }
  function addStars(n, v) {
    var r = rec(n); r.stars = (r.stars || 0) + v; save(); paintStars();
    if (starsEl) { starsEl.classList.remove('pop'); void starsEl.offsetWidth; starsEl.classList.add('pop'); }
  }
  function markDone(n, ay) {
    var r = rec(n); if (r.done.indexOf(ay) < 0) { r.done.push(ay); save(); }
  }
  function paintStars() {
    if (!starsEl) return;
    var total = totalStars();
    starsEl.textContent = total ? L('النجوم: ', 'Stars: ') + arn(total) : '★';
    if (total) { starsEl.removeAttribute('aria-hidden'); starsEl.setAttribute('aria-label', arn(total) + L(' من النجوم', ' stars')); }
    else { starsEl.setAttribute('aria-hidden', 'true'); starsEl.removeAttribute('aria-label'); }
  }

  /* ---------- الصوت ---------- */
  function db() {
    if (dbp) return dbp;
    dbp = new Promise(function (res, rej) {
      var r = indexedDB.open(DB, 1);
      r.onupgradeneeded = function () { if (!r.result.objectStoreNames.contains(STORE)) r.result.createObjectStore(STORE); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
    return dbp;
  }
  function idbGet(k) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction(STORE, 'readonly').objectStore(STORE).get(k);
        t.onsuccess = function () { res(t.result || null); };
        t.onerror = function () { rej(t.error); };
      });
    });
  }
  function idbPut(k, v) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction(STORE, 'readwrite').objectStore(STORE).put(v, k);
        t.onsuccess = function () { res(true); };
        t.onerror = function () { rej(t.error); };
      });
    });
  }
  function pad3(n) { var t = String(n); return t.length === 1 ? '00' + t : (t.length === 2 ? '0' + t : t); }
  function aurl(n, ay) { return 'https://everyayah.com/data/' + ed + '/' + pad3(n) + pad3(ay) + '.mp3'; }
  function setSrc(n, ay, id) {
    if (!audio) audio = new Audio();
    var key = 'ay:' + ed + ':' + pad3(n) + pad3(ay);
    var u = aurl(n, ay);
    return idbGet(key).then(function (r) {
      if (id !== playId) return;
      if (r && r.blob) { objectUrl = URL.createObjectURL(r.blob); audio.src = objectUrl; return; }
      audio.src = u;
      fetch(u).then(function (x) { if (!x.ok) throw new Error('http ' + x.status); return x.blob(); })
        .then(function (b) { if (b && b.size) idbPut(key, { blob: b, size: b.size, ts: Date.now() }); }).catch(function () {});
    }).catch(function () { if (id === playId) audio.src = u; });
  }
  function setStatus(ar, en, error) {
    var status = document.getElementById('kAudioStatus');
    if (status) { status.textContent = L(ar, en); status.classList.toggle('err', !!error); }
  }
  function stopAudio() {
    playId++; repLeft = 0;
    if (repTimer) { clearTimeout(repTimer); repTimer = null; }
    if (audio) { audio.onended = audio.onerror = null; audio.pause(); audio.removeAttribute('src'); audio.load(); }
    if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; }
    setStatus('', '');
  }
  function playOnce(id) {
    var n = s, ay = a;
    function fail() {
      if (id !== playId) return;
      stopAudio();
      setStatus('تعذّر تشغيل التلاوة. تحقّق من اتصالك بالإنترنت، أو تابع قراءة الآيات.', 'Audio could not play. Check your connection, or keep reading.', true);
    }
    setStatus('جارٍ تحميل التلاوة…', 'Loading recitation…');
    setSrc(n, ay, id).then(function () {
      if (id !== playId) return;
      audio.onerror = fail;
      audio.onended = function () {
        if (id !== playId) return;
        audio.onerror = null;
        if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; }
        markDone(n, ay);
        if (repLeft > 0) {
          repLeft--;
          setStatus('دورك الآن: كرّر الآية.', 'Your turn: repeat the ayah.');
          repTimer = setTimeout(function () { if (id === playId) playOnce(id); }, 1400);
        } else setStatus('', '');
      };
      var pr = audio.play();
      if (pr && pr.then) pr.then(function () {
        if (id === playId) setStatus('التلاوة قيد التشغيل.', 'Recitation is playing.');
      }).catch(fail);
    }).catch(fail);
  }
  function playTimes(times) {
    stopAudio();
    repLeft = Math.max(0, times - 1);
    playOnce(playId);
  }
  /* تشغيل آية واحدة دون تكرار، مع نداء عند الانتهاء (لسماع السورة كاملة) */
  function playRaw(id, n, ay, onEnd) {
    function fail() {
      if (id !== playId) return;
      stopAudio();
      setStatus('تعذّر تشغيل التلاوة. تحقّق من اتصالك بالإنترنت، أو تابع قراءة الآيات.', 'Audio could not play. Check your connection, or keep reading.', true);
    }
    return setSrc(n, ay, id).then(function () {
      if (id !== playId) return;
      audio.onerror = fail;
      audio.onended = function () {
        if (id !== playId) return;
        audio.onerror = null;
        if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; }
        if (onEnd) onEnd();
      };
      var pr = audio.play();
      if (pr && pr.then) pr.then(function () {}).catch(fail);
    }).catch(fail);
  }
  /* اسمع السورة كلها: يشغّل الآيات بالترتيب ويعرض كل آية مع صوتها */
  function playWholeSura() {
    var inf = info(s); if (!inf) return;
    stopAudio();
    var id = playId, ay = 1;
    setStatus(L('جارٍ تشغيل السورة كاملة…', 'Playing the whole surah…'));
    (function step() {
      if (id !== playId) return;
      a = ay; renderSura();
      setStatus(L('السورة قيد التشغيل: الآية ' + arn(ay) + ' من ' + arn(inf.ayas), 'Playing: ayah ' + ay + ' of ' + inf.ayas));
      playRaw(id, s, ay, function () {
        if (id !== playId) return;
        markDone(s, ay);
        ay++;
        if (ay > inf.ayas) { finishSura(); return; }
        step();
      });
    })();
  }

  /* ---------- الرسم ---------- */
  function head(html) { body.innerHTML = html; }
  function renderHome() {
    view = 'home';
    if (subEl) subEl.textContent = L('اختر سورة', 'Pick a surah');
    var cards = ORDER.map(function (n, i) {
      var inf = info(n); if (!inf) return '';
      var sc = starsOf(n), fin = st.s[n] && st.s[n].fin;
      return '<button class="kcard" data-act="sura" data-s="' + n + '" style="--kc:' + COLORS[i % COLORS.length] + '">' +
        '<span class="knum">' + L('السورة ', 'Surah ') + arn(n) + '</span>' +
        '<span class="kname">' + inf.name + '</span>' +
        '<span class="kmeta">' + L('الآيات: ' + arn(inf.ayas), inf.ayas + ' verses') + (fin ? ' · ✅' : '') + '</span>' +
        '<span class="kst">' + (sc ? L('النجوم: ', 'Stars: ') + arn(sc) : '') + '</span>' +
        '</button>';
    }).join('');
    head('<p class="kguide">' + L('استمع إلى الآية وكرّرها، ثم اختر «تمارين» لمراجعة ما قرأت.', 'Listen to the ayah and repeat it, then choose Exercises to practise.') + '</p>' +
      '<div class="kgrid">' + cards + '</div>');
  }

  function renderSura() {
    view = 'sura';
    var inf = info(s); if (!inf) return renderHome();
    if (a > inf.ayas) a = inf.ayas;
    if (a < 1) a = 1;
    var earned = starsOf(s);
    if (subEl) subEl.textContent = earned ? L('نجوم السورة: ', 'Stars: ') + arn(earned) : L('استمع وكرّر', 'Listen and repeat');
    var dots = '';
    for (var i = 1; i <= inf.ayas; i++) dots += '<i class="ldot' + (i === a ? ' cur' : '') + '"></i>';
    var txt = textOf(s, a);
    head(
      '<div class="khead"><button class="kback" data-act="back">‹ ' + L('السور', 'Surahs') + '</button>' +
      '<b>' + L('سورة ','Surah ') + inf.name + '</b><span class="kpos">' + L('الآية ' + arn(a) + ' من ' + (inf.ayas === 5 ? 'خمس آيات' : arn(inf.ayas)), 'Ayah ' + a + ' of ' + inf.ayas) + '</span></div>' +
      '<div class="kay">' + txt + ' <span class="kaynum">' + L('الآية ', 'Ayah ') + arn(a) + '</span></div>' +
      '<div class="ldots">' + dots + '</div>' +
      '<div class="kbtns"><button class="kbig" data-act="play">▶ ' + L('استمع', 'Listen') + '</button>' +
      '<button class="kbig alt" data-act="rep">↻ ' + L('كرّر التلاوة', 'Repeat audio') + '</button>' +
      '<button class="kbig stop" data-act="stop" aria-label="' + L('إيقاف التلاوة', 'Stop recitation') + '">■</button></div>' +
      '<p id="kAudioStatus" class="kstatus" role="status"></p>' +
      '<div class="krow">' +
      '<button data-act="prev"' + (a <= 1 ? ' disabled' : '') + '>‹ ' + L('السابقة', 'Prev') + '</button>' +
      '<label class="ksel">' + L('تكرار', 'Repeat') + '<select id="kRepN">' +
      [1, 3, 5, 10].map(function (v) { return '<option value="' + v + '"' + (v === rep ? ' selected' : '') + '>' + arn(v) + '</option>'; }).join('') +
      '</select></label>' +
      '<label class="ksel">' + L('الصوت', 'Voice') + '<select id="kEd">' +
      '<option value="' + ED_KID + '"' + (ed === ED_KID ? ' selected' : '') + '>' + L('المعلّم', 'Teacher') + '</option>' +
      '<option value="' + ED_BIG + '"' + (ed === ED_BIG ? ' selected' : '') + '>العفاسي</option>' +
      '</select></label>' +
      '<button data-act="next">' + (a >= inf.ayas ? L('انتهت', 'Finish') : L('التالية', 'Next')) + ' ›</button></div>' +
      '<div class="krow2"><button class="kbig alt wide" data-act="playall">▶ ' + L('اسمع السورة كلها', 'Listen to the whole surah') + '</button></div>' +
      '<div class="krow2"><button class="kbig play" data-act="game">▶ ' + L('تمارين', 'Exercises') + '</button>' +
      '<button class="kbig star" data-act="done">★ ' + L('أتممت السورة', 'Finished') + '</button></div>' +
      '<p class="knote">' + L('تحتاج التلاوة إلى اتصال بالإنترنت إذا لم تُحفَظ من قبل. يمكنك قراءة الآيات وحلّ التمارين دون صوت.', 'Uncached audio needs an internet connection. You can read and practise without audio.') + '</p>'
    );
    var rn = document.getElementById('kRepN'); if (rn) rn.addEventListener('change', function () { rep = +rn.value || 3; });
    var es = document.getElementById('kEd'); if (es) es.addEventListener('change', function () { ed = es.value || ED_KID; });
  }
  function goAyah(ay) {
    var inf = info(s); if (!inf) return;
    if (ay > inf.ayas) { finishSura(); return; }
    a = Math.max(1, ay);
    renderSura();
  }
  function finishSura() {
    stopAudio();
    var r = rec(s);
    if (!r.fin) { r.fin = true; save(); addStars(s, 3); }
    if (subEl) subEl.textContent = L('نجوم السورة: ', 'Surah stars: ') + arn(starsOf(s));
    head('<div class="kwin"><div class="kwinbig">★</div><div class="kwintxt">' + L('أحسنت! أتممت سورة ' + info(s).name, 'Well done!') + '</div>' +
      '<div class="kwinmark">' + L('تمّت السورة وحُفظت في تقدّمك على هذا الجهاز ✓', 'Surah completed and saved in your progress on this device ✓') + '</div>' +
      '<div class="kwinstars">★★★</div>' +
      '<div class="kbtns"><button class="kbig" data-act="back">' + L('سورة أخرى', 'Another surah') + '</button>' +
      '<button class="kbig play" data-act="game">▶ ' + L('العب', 'Play') + '</button></div></div>');
  }

  /* ---------- الألعاب ---------- */
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pick(arr) { return arr[rnd(arr.length)]; }
  function shuffle(arr) {
    var c = arr.slice();
    for (var i = c.length - 1; i > 0; i--) { var j = rnd(i + 1); var t = c[i]; c[i] = c[j]; c[j] = t; }
    return c;
  }
  function startGame() {
    stopAudio();
    var inf = info(s); if (!inf) return;
    var kinds = [], eligible = [];
    for (var i = 1; i <= inf.ayas; i++) if (textOf(s, i).split(/\s+/).filter(Boolean).length >= 4) eligible.push(i);
    if (inf.ayas >= 2) kinds.push('next');
    if (inf.ayas >= 3) kinds.push('order');
    if (eligible.length) kinds.push('missing');
    if (!kinds.length) return;
    g = { kind: pick(kinds), q: 0, total: 5, right: 0, s: s, eligible: eligible };
    nextQuestion();
  }
  function nextQuestion() {
    view = 'game';
    if (g.q >= g.total) return endGame();
    g.q++;
    var inf = info(g.s);
    if (subEl) subEl.textContent = L('لعبة · سؤال ' + arn(g.q) + ' من ' + arn(g.total), 'Game · question ' + g.q + ' of ' + g.total);
    var h = '<div class="khead"><button class="kback" data-act="gamequit">‹ ' + L('خروج', 'Exit') + '</button><b>' + L('العب', 'Play') + '</b><span class="kpos">' + L('الإجابات الصحيحة: ', 'Correct answers: ') + arn(g.right) + '</span></div>';

    if (g.kind === 'next') {
      var i = 1 + rnd(Math.max(1, inf.ayas - 1));
      var right = textOf(g.s, i + 1);
      var opts = [i + 1];
      var guard = 0;
      while (opts.length < 3 && guard++ < 40) { var c = 1 + rnd(inf.ayas); if (opts.indexOf(c) < 0) opts.push(c); }
      g.answer = i + 1; g.opts = opts;
      h += '<div class="kq">' + L('ما الآية التي تليها؟', 'Which ayah comes next?') + '</div>' +
        '<div class="kay small">' + textOf(g.s, i) + ' <span class="kaynum">' + L('الآية ', 'Ayah ') + arn(i) + '</span></div>' +
        '<div class="kopts">' + shuffle(opts).map(function (o) {
          return '<button class="kopt" data-act="ans" data-v="' + o + '">' + textOf(g.s, o) + '</button>';
        }).join('') + '</div>';
      void right;
    } else if (g.kind === 'order') {
      var st0 = 1 + rnd(Math.max(1, inf.ayas - 2));
      var three = [st0, st0 + 1, st0 + 2].filter(function (x) { return x <= inf.ayas; });
      g.order = three; g.picked = [];
      h += '<div class="kq">' + L('اضغط على الآيات بالترتيب', 'Tap the ayahs in order') + '</div>' +
        '<div class="kopts col">' + shuffle(three).map(function (o) {
          return '<button class="kopt" data-act="ord" data-v="' + o + '">' + textOf(g.s, o) + '</button>';
        }).join('') + '</div>' +
        '<div class="kpicked" id="kPicked"></div>';
    } else {
      var ay = pick(g.eligible);
      var words = textOf(g.s, ay).split(/\s+/).filter(Boolean);
      var wi = 1 + rnd(words.length - 2);
      g.answer = words[wi]; g.ay = ay;
      var others = [];
      for (var k = 0; k < 30 && others.length < 2; k++) {
        var w = pick(words);
        if (w !== g.answer && others.indexOf(w) < 0) others.push(w);
      }
      while (others.length < 2) others.push('الله');
      var blank = words.slice(); blank[wi] = '____';
      h += '<div class="kq">' + L('ما الكلمة الناقصة؟', 'Which word is missing?') + '</div>' +
        '<div class="kay small">' + blank.join(' ') + ' <span class="kaynum">' + L('الآية ', 'Ayah ') + arn(ay) + '</span></div>' +
        '<div class="kopts">' + shuffle([g.answer].concat(others)).map(function (o) {
          return '<button class="kopt" data-act="ans" data-v="' + encodeURIComponent(o) + '">' + o + '</button>';
        }).join('') + '</div>';
    }
    head(h);
  }
  function answer(v) {
    if (!g || g.busy) return;
    var ok = g.kind === 'missing' ? decodeURIComponent(v) === g.answer : +v === g.answer;
    g.busy = true;
    if (ok) { g.right++; addStars(g.s, 1); }
    var btns = body.querySelectorAll('.kopt');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i], bv = b.getAttribute('data-v');
      var isRight = g.kind === 'missing' ? decodeURIComponent(bv) === g.answer : +bv === g.answer;
      b.disabled = true;
      if (isRight) b.classList.add('okpick');
      else if (bv === v) b.classList.add('badpick');
    }
    feedback(ok, function () { g.busy = false; nextQuestion(); });
  }
  function orderTap(v) {
    if (!g || g.busy) return;
    var n = +v;
    if (g.picked.indexOf(n) >= 0) return;
    var want = g.order[g.picked.length];
    if (n === want) {
      g.picked.push(n);
      var p = document.getElementById('kPicked');
      if (p) p.textContent = L('اخترت: ', 'Picked: ') + g.picked.map(function (x) { return arn(x); }).join(' ← ');
      var b = body.querySelector('[data-act="ord"][data-v="' + n + '"]');
      if (b) { b.classList.add('okpick'); b.disabled = true; }
      if (g.picked.length === g.order.length) {
        g.right++; addStars(g.s, 1); g.busy = true;
        feedback(true, function () { g.busy = false; nextQuestion(); });
      }
    } else {
      g.busy = true;
      feedback(false, function () { g.busy = false; nextQuestion(); });
    }
  }
  function feedback(ok, next) {
    var bar = document.createElement('div');
    bar.className = 'kfb ' + (ok ? 'good' : 'bad');
    bar.textContent = ok ? '✅ ' + L('إجابة صحيحة', 'Correct!') : '❌ ' + L('غير صحيح، انظر الإجابة الصحيحة', 'Not quite');
    body.appendChild(bar);
    var session = g;
    setTimeout(function () {
      if (session !== g || view !== 'game') return;
      if (bar.parentNode) bar.parentNode.removeChild(bar);
      next();
    }, ok ? 750 : 1500);
  }
  function endGame() {
    if (subEl) subEl.textContent = L('انتهت اللعبة', 'Done');
    head('<div class="kwin"><div class="kwinbig">★</div><div class="kwintxt">' +
      L('حصلت على ' + arn(g.right) + ' من ' + arn(g.total), 'You got ' + g.right + ' of ' + g.total) + '</div>' +
      '<div class="kwinstars">' + L('النجوم: ', 'Stars: ') + arn(g.right) + '</div>' +
      '<div class="kbtns"><button class="kbig play" data-act="game">↻ ' + L('العب مرة أخرى', 'Play again') + '</button>' +
      '<button class="kbig" data-act="back">' + L('السور', 'Surahs') + '</button></div></div>');
  }

  /* ---------- الأحداث ---------- */
  function onClick(e) {
    var t = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!t) return;
    var act = t.getAttribute('data-act');
    if (act === 'sura') { s = +t.getAttribute('data-s') || 1; a = 1; stopAudio(); renderSura(); }
    else if (act === 'back') { stopAudio(); renderHome(); }
    else if (act === 'play') { playTimes(1); }
    else if (act === 'rep') { playTimes(rep); }
    else if (act === 'stop') { stopAudio(); }
    else if (act === 'playall') { playWholeSura(); }
    else if (act === 'prev') { stopAudio(); goAyah(a - 1); }
    else if (act === 'next') { stopAudio(); goAyah(a + 1); }
    else if (act === 'done') { finishSura(); }
    else if (act === 'game') { startGame(); }
    else if (act === 'gamequit') { g = null; stopAudio(); renderSura(); }
    else if (act === 'ans') { answer(t.getAttribute('data-v')); }
    else if (act === 'ord') { orderTap(t.getAttribute('data-v')); }
  }

  function boot() {
    body = document.getElementById('kidsBody');
    starsEl = document.getElementById('kStars');
    subEl = document.getElementById('kSub');
    if (body && !body.getAttribute('data-ready')) {
      body.setAttribute('data-ready', '1');
      body.addEventListener('click', onClick);
    }
  }

  window.QKIDS = {
    open: function () { boot(); load(); paintStars(); renderHome(); },
    close: function () { g = null; stopAudio(); },
    home: renderHome
  };
  document.addEventListener('DOMContentLoaded', boot);
})();
