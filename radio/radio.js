/* الإذاعة الإسلامية — مشغّل موحد لمصدر صوتي واحد، بحالة اتصال حقيقية وإعادة محاولة محدودة. */
(function () {
  'use strict';
  var LS_FAV = 'jannat.radio.fav.v1', LS_LAST = 'jannat.radio.last.v1', LS_VOL = 'jannat.radio.vol.v1';
  var S = window.RD_STRINGS || {};
  var EN = (document.documentElement.lang || 'ar').toLowerCase().indexOf('en') === 0;
  function TT(k, d) { return (S[k] !== undefined && S[k] !== null) ? S[k] : d; }
  function recName(r) { return (EN && r.e) ? r.e : r.n; }
  function recMoshaf(r) { return (EN && r.me) ? r.me : (r.m || ''); }
  var audio = document.getElementById('rdAudio');
  if (!audio) { return; }
  var playBtn = document.getElementById('rdPlay'), stopBtn = document.getElementById('rdStop'),
      muteBtn = document.getElementById('rdMute'), volEl = document.getElementById('rdVol'),
      nowName = document.getElementById('rdNowName'), nowSub = document.getElementById('rdNowSub'),
      stateEl = document.getElementById('rdState'), msgEl = document.getElementById('rdMsg'),
      altsEl = document.getElementById('rdAlts'), srcLink = document.getElementById('rdSrc');

  var cur = null;            /* {kind:'live'|'reciter', id, name, sub, src, official} */
  var tries = 0, retryTimer = null, watchdog = null, lastTime = 0, stalledFor = 0, userStopped = false;
  var MAX_TRIES = 2, BACKOFF = [1600, 4200];

  function setState(key, text) { stateEl.setAttribute('data-s', key); stateEl.textContent = text; }
  function setMsg(text, type) {
    msgEl.textContent = text || '';
    if (type) { msgEl.setAttribute('data-t', type); } else { msgEl.removeAttribute('data-t'); }
  }
  function setPlaying(on) {
    playBtn.textContent = on ? '❚❚' : '▶';
    playBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    playBtn.setAttribute('aria-label', on ? 'إيقاف مؤقت' : 'تشغيل');
  }
  function clearRetry() { if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; } }
  function hideAlts() { altsEl.hidden = true; while (altsEl.children.length > 1) { altsEl.removeChild(altsEl.lastChild); } }

  function showAlts() {
    hideAlts();
    var list = document.querySelectorAll('.rd-station[data-kind="live"]');
    var shownAlts = 0;
    for (var i = 0; i < list.length; i++) {
      if (shownAlts >= 6) { break; }
      if (cur && list[i].getAttribute('data-id') === cur.id) { continue; }
      (function (el) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'rd-btn';
        b.textContent = el.getAttribute('data-name');
        b.addEventListener('click', function () {
          choose({ kind: 'live', id: el.getAttribute('data-id'), name: el.getAttribute('data-name'),
                   sub: el.getAttribute('data-entity') || '', src: el.getAttribute('data-src'),
                   official: el.getAttribute('data-official') || '' });
        });
        altsEl.appendChild(b); shownAlts++;
      })(list[i]);
    }
    if (cur && cur.official) {
      var a = document.createElement('a');
      a.className = 'rd-btn'; a.href = cur.official; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = TT('official','المصدر الرسمي ↗');
      altsEl.appendChild(a);
    }
    altsEl.hidden = false;
  }

  function remember() {
    if (!cur) { return; }
    try { localStorage.setItem(LS_LAST, JSON.stringify(cur)); } catch (e) {}
  }

  function paintNow() {
    if (!cur) { return; }
    nowName.textContent = cur.name;
    nowSub.textContent = cur.sub || '';
    if (cur.official) { srcLink.href = cur.official; srcLink.hidden = false; } else { srcLink.hidden = true; }
    var cards = document.querySelectorAll('.rd-station, .rd-ritem');
    for (var i = 0; i < cards.length; i++) {
      var on = cards[i].getAttribute('data-id') === cur.id && cards[i].getAttribute('data-kind') === cur.kind;
      if (on) { cards[i].classList.add('is-on'); } else { cards[i].classList.remove('is-on'); }
    }
  }

  function fail(reason) {
    if (userStopped) { return; }
    if (tries < MAX_TRIES) {
      var n = tries + 1;
      setState('connecting', TT('retrying','إعادة المحاولة') + ' (' + n + ' / ' + MAX_TRIES + ')');
      setMsg(reason === 'stalled' ? TT('stalledRetry','انقطع البث فجأة، وجارٍ إعادة الاتصال بالمصدر نفسه.') : TT('connRetry','تعذّر الاتصال بالمصدر، وجارٍ إعادة المحاولة.'), 'warn');
      clearRetry();
      retryTimer = setTimeout(function () { tries = n; attempt(); }, BACKOFF[tries] || 4000);
      return;
    }
    setState('error', TT('failed','تعذّر تشغيل المصدر'));
    setMsg(TT('failedMsg','لم يستجب هذا المصدر. جرّب مصدرًا بديلًا من الأزرار التالية، أو افتح المشغّل الرسمي.'), 'err');
    setPlaying(false);
    showAlts();
  }

  function attempt() {
    if (!cur) { return; }
    clearRetry();
    setState('connecting', TT('connecting','جارٍ الاتصال…'));
    var p;
    try { p = audio.play(); } catch (e) { fail('error'); return; }
    if (p && typeof p.then === 'function') {
      p.then(function () {
        setState('playing', TT('playing','يعمل الآن'));
        setMsg('');
        hideAlts();
      })['catch'](function (err) {
        var name = (err && err.name) || '';
        if (name === 'NotAllowedError') {
          setState('blocked', TT('blocked','بانتظار ضغطة التشغيل'));
          setMsg(TT('blockedMsg','منع المتصفح بدء الصوت تلقائيًا. اضغط زر التشغيل ▶ للسماح به.'), 'warn');
          setPlaying(false);
          return;
        }
        fail('error');
      });
    }
  }

  function stopAll() {
    clearRetry();
    userStopped = true;
    try { audio.pause(); } catch (e) {}
    try { audio.removeAttribute('src'); audio.load(); } catch (e) {}
    setPlaying(false);
    setState('idle', TT('stopped','متوقف'));
  }

  function choose(item) {
    userStopped = false;
    tries = 0;
    stopAll();
    userStopped = false;
    cur = item;
    hideAlts();
    paintNow();
    remember();
    setState('connecting', TT('connecting','جارٍ الاتصال…'));
    setMsg(TT('connectingMsg','جارٍ الاتصال بالمصدر…'));
    audio.src = item.src;
    audio.load();
    attempt();
  }

  /* ---- أحداث عنصر الصوت ---- */
  audio.addEventListener('playing', function () {
    setPlaying(true); setState('playing', TT('playing','يعمل الآن')); setMsg(''); hideAlts();
    lastTime = audio.currentTime; stalledFor = 0;
  });
  audio.addEventListener('pause', function () {
    if (userStopped) { return; }
    setPlaying(false);
    if (audio.currentTime > 0 && !audio.ended) { setState('idle', TT('paused','متوقف مؤقتًا')); }
  });
  audio.addEventListener('ended', function () { setPlaying(false); setState('idle', TT('ended','انتهت التلاوة')); });
  audio.addEventListener('error', function () { if (!userStopped) { fail('error'); } });
  audio.addEventListener('timeupdate', function () { lastTime = audio.currentTime; stalledFor = 0; });

  watchdog = setInterval(function () {
    if (!cur || audio.paused || userStopped) { return; }
    if (audio.currentTime === lastTime) {
      stalledFor += 2;
      if (stalledFor >= 16) { stalledFor = 0; fail('stalled'); }
    } else { stalledFor = 0; }
  }, 2000);

  playBtn.addEventListener('click', function () {
    if (!cur) { setMsg(TT('pickFirst','اختر محطة أو قارئًا أولًا.'), 'warn'); return; }
    userStopped = false;
    if (audio.paused) {
      if (!audio.getAttribute('src')) { audio.src = cur.src; audio.load(); }
      tries = 0; attempt();
    } else {
      audio.pause();
    }
  });
  stopBtn.addEventListener('click', function () { stopAll(); setMsg(TT('stoppedMsg','أوقف التشغيل.')); });

  function setVol(v) {
    v = Math.max(0, Math.min(100, parseInt(v, 10) || 0));
    audio.volume = v / 100;
    if (v === 0) { audio.muted = true; muteBtn.setAttribute('aria-pressed', 'true'); }
    else { audio.muted = false; muteBtn.setAttribute('aria-pressed', 'false'); }
    try { localStorage.setItem(LS_VOL, String(v)); } catch (e) {}
  }
  volEl.addEventListener('input', function () { setVol(volEl.value); });
  muteBtn.addEventListener('click', function () {
    var on = muteBtn.getAttribute('aria-pressed') === 'true';
    audio.muted = !on;
    muteBtn.setAttribute('aria-pressed', on ? 'false' : 'true');
    muteBtn.textContent = on ? TT('mute','كتم الصوت') : TT('unmute','إلغاء الكتم');
  });

  /* ---- المحطات ---- */
  var liveCards = document.querySelectorAll('.rd-station[data-kind="live"]');
  for (var s = 0; s < liveCards.length; s++) {
    (function (card) {
      card.querySelector('.rd-station-main').addEventListener('click', function () {
        choose({ kind: 'live', id: card.getAttribute('data-id'), name: card.getAttribute('data-name'),
                 sub: card.getAttribute('data-entity') || '', src: card.getAttribute('data-src'),
                 official: card.getAttribute('data-official') || '' });
      });
    })(liveCards[s]);
  }

  /* ---- التبويبات ---- */
  var tabs = [document.getElementById('tabStations'), document.getElementById('tabReciters'), document.getElementById('tabFav')];
  var panels = [document.getElementById('panelStations'), document.getElementById('panelReciters'), document.getElementById('panelFav')];
  function showTab(i) {
    for (var k = 0; k < tabs.length; k++) {
      var on = k === i;
      tabs[k].classList[on ? 'add' : 'remove']('is-on');
      tabs[k].setAttribute('aria-selected', on ? 'true' : 'false');
      tabs[k].tabIndex = on ? 0 : -1;
      panels[k].hidden = !on;
    }
    if (i === 1) { loadReciters(); }
    if (i === 2) { renderFav(); }
  }
  for (var t = 0; t < tabs.length; t++) {
    (function (i) {
      tabs[i].addEventListener('click', function () { showTab(i); });
      tabs[i].addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          var n = (i + (e.key === 'ArrowLeft' ? 1 : tabs.length - 1)) % tabs.length;
          showTab(n); tabs[n].focus();
        }
      });
    })(t);
  }

  /* ---- المفضلة (محلية فقط) ---- */
  var favs = [];
  try { favs = JSON.parse(localStorage.getItem(LS_FAV) || '[]') || []; } catch (e) { favs = []; }
  function favKey(t, id) { return t + ':' + id; }
  function isFav(t, id) { for (var i = 0; i < favs.length; i++) { if (favs[i].t === t && favs[i].id === id) { return true; } } return false; }
  function saveFav() { try { localStorage.setItem(LS_FAV, JSON.stringify(favs)); } catch (e) {} }
  function toggleFav(t, id, n, extra) {
    if (isFav(t, id)) {
      favs = favs.filter(function (f) { return !(f.t === t && f.id === id); });
    } else {
      var o = { t: t, id: id, n: n };
      if (extra) { for (var k in extra) { if (extra.hasOwnProperty(k)) { o[k] = extra[k]; } } }
      favs.push(o);
    }
    saveFav(); syncStars(); renderFav();
  }
  function syncStars() {
    var btns = document.querySelectorAll('.rd-fav');
    for (var i = 0; i < btns.length; i++) {
      var key = btns[i].getAttribute('data-fav') || '';
      var parts = key.split(':');
      var on = isFav(parts[0], parts.slice(1).join(':'));
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      btns[i].textContent = on ? '★' : '☆';
    }
  }
  var stationFavBtns = document.querySelectorAll('.rd-fav');
  for (var f = 0; f < stationFavBtns.length; f++) {
    (function (btn) {
      btn.addEventListener('click', function () {
        var card = btn.parentNode;
        toggleFav('station', card.getAttribute('data-id'), card.getAttribute('data-name'),
                  { sub: card.getAttribute('data-entity') || '', src: card.getAttribute('data-src') || '',
                    official: card.getAttribute('data-official') || '' });
      });
    })(stationFavBtns[f]);
  }
  function renderFav() {
    var box = document.getElementById('rdFavBody');
    if (!box) { return; }
    box.innerHTML = '';
    if (!favs.length) {
      var p = document.createElement('p');
      p.className = 'rd-empty';
      p.textContent = TT('noFav','لا توجد عناصر في المفضلة بعد. اضغط النجمة ☆ بجانب أي محطة أو قارئ لإضافته.');
      box.appendChild(p);
      return;
    }
    var h3s = document.createElement('h3'); h3s.textContent = TT('stationsH','المحطات'); box.appendChild(h3s);
    var madeS = false;
    for (var i = 0; i < favs.length; i++) {
      if (favs[i].t !== 'station') { continue; }
      madeS = true;
      box.appendChild(favRow(favs[i], function (it) {
        choose({ kind: 'live', id: it.id, name: it.n, sub: it.sub || '', src: it.src, official: it.official || '' });
      }));
    }
    if (!madeS) { var e1 = document.createElement('p'); e1.className = 'rd-hint'; e1.textContent = TT('noFavStations','لا محطات في المفضلة.'); box.appendChild(e1); }
    var h3r = document.createElement('h3'); h3r.textContent = TT('recitersH','القراء'); box.appendChild(h3r);
    var madeR = false;
    for (var j = 0; j < favs.length; j++) {
      if (favs[j].t !== 'reciter') { continue; }
      madeR = true;
      box.appendChild(favRow(favs[j], function (it) {
        var rec = findReciter(it.id);
        if (rec) { selectReciter(rec); showTab(1); }
        else { setMsg(TT('recMissing','هذا القارئ غير موجود في القائمة الحالية.'), 'warn'); }
      }));
    }
    if (!madeR) { var e2 = document.createElement('p'); e2.className = 'rd-hint'; e2.textContent = TT('noFavReciters','لا قراء في المفضلة.'); box.appendChild(e2); }
  }
  function favRow(item, onOpen) {
    var row = document.createElement('div'); row.className = 'rd-ritem';
    var b = document.createElement('button'); b.type = 'button'; b.className = 'rd-ritem-main';
    var n = document.createElement('span'); n.className = 'rd-rn'; n.textContent = item.n;
    var s = document.createElement('span'); s.className = 'rd-rm'; s.textContent = item.t === 'station' ? TT('stationWord','محطة') : TT('reciterWord','قارئ');
    b.appendChild(n); b.appendChild(s);
    b.addEventListener('click', function () { onOpen(item); });
    var x = document.createElement('button'); x.type = 'button'; x.className = 'rd-fav';
    x.setAttribute('aria-pressed', 'true'); x.setAttribute('aria-label', TT('removeFav','إزالة من المفضلة')); x.textContent = '★';
    x.addEventListener('click', function () { toggleFav(item.t, item.id, item.n); });
    row.appendChild(b); row.appendChild(x);
    return row;
  }

  /* ---- القراء ---- */
  var reciters = null, recLoading = false, filtered = [], shown = 0, PAGE = 40, cat = 'all', selectedRec = null;
  function norm(s) {
    return String(s || '')
      .replace(/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ة/g, 'ه')
      .replace(/\s+/g, ' ').trim();
  }
  function categoryOf(r) {
    var m = r.m || '';
    if (m.indexOf('مجود') >= 0) { return 'mujawwad'; }
    if (m.indexOf('مرتل') >= 0) { return 'murattal'; }
    return 'other';
  }
  function loadReciters() {
    if (reciters || recLoading) { return; }
    recLoading = true;
    var xhr = new XMLHttpRequest();
    xhr.open('GET', '/radio/reciters.json', true);
    xhr.onload = function () {
      recLoading = false;
      if (xhr.status < 200 || xhr.status >= 300) { setMsg(TT('loadFail','تعذّر تحميل قائمة القراء. أعد تحميل الصفحة.'), 'err'); return; }
      try {
        var data = JSON.parse(xhr.responseText);
        reciters = data.reciters || [];
        if (EN && data.surahs_en) { surahNames = data.surahs_en; } else if (data.surahs) { surahNames = data.surahs; }
      } catch (e) { setMsg(TT('parseFail','تعذّر قراءة قائمة القراء.'), 'err'); return; }
      var tot = document.getElementById('rdRecTotal'), cnt = document.getElementById('rdRecCount');
      var ar = EN ? String(reciters.length) : toArabicDigits(reciters.length);
      if (tot) { tot.textContent = ar; }
      if (cnt) { cnt.textContent = '(' + ar + ')'; }
      applyFilter();
      restoreIfReciter();
    };
    xhr.onerror = function () { recLoading = false; setMsg(TT('netFail','تعذّر تحميل قائمة القراء. تحقّق من الاتصال.'), 'err'); };
    xhr.send();
  }
  function toArabicDigits(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }
  function findReciter(id) {
    if (!reciters) { return null; }
    for (var i = 0; i < reciters.length; i++) { if (String(reciters[i].id) === String(id)) { return reciters[i]; } }
    return null;
  }

  function applyFilter() {
    if (!reciters) { return; }
    var q = norm(document.getElementById('rdSearch').value);
    filtered = reciters.filter(function (r) {
      if (cat !== 'all' && categoryOf(r) !== cat) { return false; }
      if (!q) { return true; }
      return norm(r.n).indexOf(q) >= 0 || norm(r.m).indexOf(q) >= 0 || norm(r.e || '').indexOf(q) >= 0;
    });
    shown = 0;
    document.getElementById('rdRecList').innerHTML = '';
    renderMore();
  }
  function renderMore() {
    var list = document.getElementById('rdRecList');
    var end = Math.min(filtered.length, shown + PAGE);
    for (var i = shown; i < end; i++) { list.appendChild(recRow(filtered[i])); }
    shown = end;
    document.getElementById('rdMore').hidden = shown >= filtered.length;
    document.getElementById('rdEmpty').hidden = filtered.length !== 0;
  }
  function recRow(r) {
    var row = document.createElement('div');
    row.className = 'rd-ritem';
    row.setAttribute('data-kind', 'reciter');
    row.setAttribute('data-id', String(r.id));
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'rd-ritem-main';
    var n = document.createElement('span'); n.className = 'rd-rn'; n.textContent = recName(r);
    var m = document.createElement('span'); m.className = 'rd-rm'; m.textContent = recMoshaf(r);
    b.appendChild(n); b.appendChild(m);
    b.addEventListener('click', function () { selectReciter(r); });
    var x = document.createElement('button');
    x.type = 'button'; x.className = 'rd-fav'; x.setAttribute('data-fav', 'reciter:' + r.id);
    var on = isFav('reciter', String(r.id));
    x.setAttribute('aria-pressed', on ? 'true' : 'false');
    x.setAttribute('aria-label', on ? TT('removeFav','إزالة من المفضلة') : TT('addFav','إضافة إلى المفضلة'));
    x.textContent = on ? '★' : '☆';
    x.addEventListener('click', function () { toggleFav('reciter', String(r.id), recName(r), { m: r.m }); });
    row.appendChild(b); row.appendChild(x);
    return row;
  }
  document.getElementById('rdSearch').addEventListener('input', applyFilter);
  var chips = document.querySelectorAll('.rd-chip');
  for (var c = 0; c < chips.length; c++) {
    (function (chip) {
      chip.addEventListener('click', function () {
        for (var i = 0; i < chips.length; i++) { chips[i].classList.remove('is-on'); }
        chip.classList.add('is-on');
        cat = chip.getAttribute('data-cat');
        applyFilter();
      });
    })(chips[c]);
  }
  document.getElementById('rdMore').addEventListener('click', renderMore);

  var surahNames = [];
  function available(r, n) {
    var l = String(r.l || '');
    if (l === '1-114') { return true; }
    var parts = l.split(',');
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].indexOf('-') > 0) {
        var ab = parts[i].split('-');
        if (n >= parseInt(ab[0], 10) && n <= parseInt(ab[1], 10)) { return true; }
      } else if (parseInt(parts[i], 10) === n) { return true; }
    }
    return false;
  }
  function pad3(n) { return ('00' + n).slice(-3); }
  function selectReciter(r) {
    selectedRec = r;
    var box = document.getElementById('rdSurahBox');
    box.hidden = false;
    document.getElementById('rdSurahTitle').textContent = recName(r);
    document.getElementById('rdSurahSub').textContent = recMoshaf(r) + TT('surahPick',' — اختر سورة للاستماع. التلاوة المسجَّلة تختلف عن البث الإذاعي.');
    var grid = document.getElementById('rdSurahGrid');
    grid.innerHTML = '';
    for (var i = 1; i <= 114; i++) {
      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'rd-sbtn';
      btn.setAttribute('data-surah', String(i));
      var nm = surahNames[i - 1] || ((EN ? 'Surah ' : 'سورة ') + i);
      btn.textContent = (EN ? String(i) : toArabicDigits(i)) + '. ' + nm;
      if (!available(r, i)) { btn.disabled = true; btn.title = TT('unavailable','غير متاحة لهذا القارئ'); }
      (function (num, el) {
        el.addEventListener('click', function () { playSurah(r, num, el); });
      })(i, btn);
      grid.appendChild(btn);
    }
    var rows = document.querySelectorAll('.rd-ritem[data-kind="reciter"]');
    for (var k = 0; k < rows.length; k++) {
      if (rows[k].getAttribute('data-id') === String(r.id)) { rows[k].classList.add('is-on'); } else { rows[k].classList.remove('is-on'); }
    }
    if (window.innerWidth < 900) { box.scrollIntoView({ block: 'nearest' }); }
  }
  function playSurah(r, num, el) {
    var url = r.s + pad3(num) + '.mp3';
    var nm = surahNames[num - 1] || ((EN ? 'Surah ' : 'سورة ') + num);
    var btns = document.querySelectorAll('.rd-sbtn');
    for (var i = 0; i < btns.length; i++) { btns[i].classList.remove('is-on'); }
    if (el) { el.classList.add('is-on'); }
    choose({ kind: 'reciter', id: 'reciter:' + r.id, name: (EN ? 'Surah ' : 'سورة ') + nm + ' — ' + recName(r),
             sub: r.m || 'تلاوة مسجَّلة', src: url, official: 'https://www.mp3quran.net/ar/reciters' });
  }

  /* ---- استعادة آخر اختيار ---- */
  var pendingLast = null;
  function restoreIfReciter() {
    if (!pendingLast || pendingLast.kind !== 'reciter' || !reciters) { return; }
    var r = findReciter(String(pendingLast.id).replace('reciter:', ''));
    if (r) { selectReciter(r); }
    pendingLast = null;
  }
  function restoreLast() {
    var raw = null;
    try { raw = localStorage.getItem(LS_LAST); } catch (e) {}
    if (!raw) { return; }
    var it;
    try { it = JSON.parse(raw); } catch (e) { return; }
    if (!it || !it.src) { return; }
    cur = it;
    paintNow();
    setState('idle', 'جاهز');
    setMsg(TT('lastPrefix','آخر ما اخترته: ') + it.name + TT('lastSuffix','. اضغط ▶ للاستماع.'), '');
    if (it.kind === 'reciter') { pendingLast = it; }
  }

  /* ---- مشغّل مصغّر للهاتف ---- */
  var mini = document.createElement('div');
  mini.className = 'rd-mini';
  mini.innerHTML = '<button type="button" class="rd-mplay" aria-label="تشغيل أو إيقاف">▶</button>' +
                   '<span class="rd-mname"></span>' +
                   '<button type="button" class="rd-mclose" aria-label="إغلاق الشريط">✕</button>';
  document.body.appendChild(mini);
  var mPlay = mini.querySelector('.rd-mplay'), mName = mini.querySelector('.rd-mname'), mClose = mini.querySelector('.rd-mclose');
  var miniClosed = false;
  mPlay.addEventListener('click', function () { playBtn.click(); });
  mClose.addEventListener('click', function () { miniClosed = true; mini.classList.remove('is-on'); document.body.classList.remove('rd-hasmini'); });
  function syncMini() {
    var card = document.getElementById('rdPlayerCard');
    var past = card ? (card.getBoundingClientRect().bottom < 0) : false;
    var want = !!cur && !miniClosed && (past || !audio.paused);
    if (want) { mini.classList.add('is-on'); document.body.classList.add('rd-hasmini'); }
    else { mini.classList.remove('is-on'); document.body.classList.remove('rd-hasmini'); }
    if (cur) { mName.textContent = cur.name; }
    mPlay.textContent = audio.paused ? '▶' : '❚❚';
  }
  window.addEventListener('scroll', function () { if (window.innerWidth <= 760) { syncMini(); } else { mini.classList.remove('is-on'); document.body.classList.remove('rd-hasmini'); } });
  audio.addEventListener('play', syncMini);
  audio.addEventListener('pause', syncMini);

  /* ---- إقلاع ---- */
  try {
    var v = localStorage.getItem(LS_VOL);
    if (v !== null) { volEl.value = v; }
    setVol(volEl.value);
  } catch (e) { setVol(100); }
  if (window.innerWidth <= 760) {
    document.addEventListener('visibilitychange', function () { if (document.hidden) { mini.classList.remove('is-on'); } });
  }
  restoreLast();
  syncStars();
  renderFav();
  /* تحميل أسماء السور من الملف نفسه عند الحاجة */
  window.rdSetSurahNames = function (arr) { surahNames = arr || []; };
  /* ---- تصفية المحطات ---- */
  var sChips = document.querySelectorAll('.rd-chip[data-scat]');
  if (sChips.length) {
    var applyStationCat = function (cat) {
      var cards = document.querySelectorAll('.rd-station[data-kind="live"]');
      for (var i = 0; i < cards.length; i++) {
        cards[i].style.display = (cat === 'all' || cards[i].getAttribute('data-cat') === cat) ? '' : 'none';
      }
    };
    for (var sc = 0; sc < sChips.length; sc++) {
      (function (chip) {
        chip.addEventListener('click', function () {
          for (var k = 0; k < sChips.length; k++) { sChips[k].classList.remove('is-on'); }
          chip.classList.add('is-on');
          applyStationCat(chip.getAttribute('data-scat'));
        });
      })(sChips[sc]);
    }
  }
  /* ---- زر الاستماع بجانب بوابة الحرمين ---- */
  var gatePlay = document.querySelector('.rd-gate-play');
  if (gatePlay) {
    gatePlay.addEventListener('click', function () {
      var el = document.querySelector('.rd-station[data-id="station-saudi"]');
      if (!el) { return; }
      choose({ kind: 'live', id: 'station-saudi', name: el.getAttribute('data-name'),
               sub: el.getAttribute('data-entity') || '', src: el.getAttribute('data-src'),
               official: el.getAttribute('data-official') || '' });
    });
  }
})();
