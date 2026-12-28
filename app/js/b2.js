/* ==== js/pwa.js ==== */
/* تثبيت التطبيق + مشاركته (مثل النسخة الحالية) */
(function () {
  'use strict';
  var T = function (k) { return window.QI ? QI.t(k) : k; };
  var deferred = null;
  function toast(msg) {
    var d = document.createElement('div');
    d.className = 'toast'; d.textContent = msg;
    document.body.appendChild(d);
    setTimeout(function () { d.classList.add('on'); }, 20);
    setTimeout(function () { d.classList.remove('on'); setTimeout(function () { d.remove(); }, 300); }, 2200);
  }
  function init() {
    var ib = document.getElementById('installBtn'), sb = document.getElementById('shareBtn');
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; });
    if (ib) ib.addEventListener('click', function () {
      if (deferred) { deferred.prompt(); deferred = null; return; }
      toast(T('installHint'));
    });
    if (sb) sb.addEventListener('click', function () {
      var url = location.origin + location.pathname;
      var data = { title: document.title, url: url };
      if (navigator.share) { navigator.share(data).catch(function () {}); return; }
      if (navigator.clipboard) { navigator.clipboard.writeText(url).then(function () { toast(T('shareCopied')); }).catch(function () { toast(url); }); return; }
      toast(url);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
/* ===== كارت أول تشغيل: إذن الإشعارات + الموقع + استثناء البطارية ===== */
(function () {
  'use strict';
  var L = function (a, e) { return (window.QI && QI.lang && QI.lang !== 'ar') ? e : a; };
  var SVG = {
    bell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v3.2L4.4 16h15.2L18 12.2V9a6 6 0 0 0-6-6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.6 19a2.4 2.4 0 0 0 4.8 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    bat: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="15" height="10" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M20 10.5v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M6.5 12h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
  };
  var inApp = /;\s*wv\)/i.test(navigator.userAgent);
  function ask() {
    try { if (typeof Notification !== 'undefined' && Notification.permission === 'default' && Notification.requestPermission) Notification.requestPermission().catch(function () {}); } catch (e) {}
    try { if (navigator.geolocation) navigator.geolocation.getCurrentPosition(function () {}, function () {}, { timeout: 8000 }); } catch (e) {}
  }
  function build() {
    if (localStorage.getItem('fr_v1')) return;
    var w = document.createElement('div');
    w.className = 'frwrap'; w.id = 'frCard';
    w.innerHTML =
      '<div class="frcard" role="dialog" aria-modal="true" aria-labelledby="frTitle">' +
        '<h2 class="frt" id="frTitle">' + L('قبل ما تبدأ', 'Before you start') + '</h2>' +
        '<div class="frrow"><span class="fric">' + SVG.bell + '</span><p>' +
          L('الإشعارات: اسمح بها حتى يصل إليك تنبيه الصلاة في وقته.', 'Notifications: allow them so prayer alerts reach you on time.') + '</p></div>' +
        '<div class="frrow"><span class="fric">' + SVG.pin + '</span><p>' +
          L('الموقع: اسمح به حتى تُحسب المواقيت والقبلة لمكانك.', 'Location: allow it so times and qibla are calculated for where you are.') + '</p></div>' +
        (inApp ? '<div class="frrow frbat"><span class="fric">' + SVG.bat + '</span><p>' +
          L('البطارية: من إعدادات أندرويد اعمل استثناء للتطبيق من تحسين البطارية، وإلا التنبيه بيتأخر.', 'Battery: in Android settings, exempt the app from battery optimisation, or alerts arrive late.') + '</p></div>' : '') +
        '<button class="frb" id="frOk" type="button">' + L('تمام', 'Got it') + '</button>' +
        '<button class="frmore" id="frMore" type="button">' + L('ما الغرض من هذا؟', 'What is this for?') + '</button>' +
      '</div>';
    document.body.appendChild(w);
    function close() {
      w.classList.remove('on');
      setTimeout(function () { w.remove(); }, 220);
      try { window.__frDone = true; } catch (e) {}
    }
    var ok = w.querySelector('#frOk');
    ok.addEventListener('click', function () {
      try { localStorage.setItem('fr_v1', '1'); localStorage.setItem('qapp2.guide.v1', '1'); } catch (e) {}
      close();
      ask();
    });
    var more = w.querySelector('#frMore');
    if (more) more.addEventListener('click', function () {
      try { localStorage.setItem('fr_v1', '1'); localStorage.setItem('qapp2.guide.v1', 'pending'); } catch (e) {}
      close();
      ask();
      setTimeout(function () { try { if (window.qGuideShow) window.qGuideShow(); } catch (e) {} }, 260);
    });
    setTimeout(function () { w.classList.add('on'); }, 60);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(build, 900); });
  else setTimeout(build, 900);

  /* ===== التفسير: تنبيه واضح إن النص عربي في الوضع الإنجليزي ===== */
  function tafBanner() {
    var box = document.getElementById('tafSheet');
    if (!box) return;
    var ar = !(window.QI && QI.lang && QI.lang !== 'ar');
    var old = box.querySelector('.tafLang');
    if (ar) { if (old) old.remove(); return; }
    if (old) return;
    var d = document.createElement('p');
    d.className = 'tafLang';
    d.textContent = 'The commentary below is available in Arabic only.';
    var anchor = box.querySelector('#tafText');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(d, anchor);
  }
  document.addEventListener('qi18n', function () { setTimeout(tafBanner, 30); });
  document.addEventListener('qi18n-late', function () { setTimeout(tafBanner, 30); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tafBanner); else tafBanner();
})();

/* ==== js/recite.js ==== */
/* تلاوات: بث مباشر من mp3quran.net + تحميل السورة على الجهاز للسماع بدون نت */
(function () {
  'use strict';
  var box, sel, sura, audio, data = null;
  var dlBtn, dlBar, dlFill, stat, clearBtn;
  var DB = 'qapp2-audio', STORE = 'files', dbp = null;
  var curBlobUrl = null;

  function pad3(n) { var s = String(n); return s.length === 1 ? '00' + s : (s.length === 2 ? '0' + s : s); }
  function T(k, v) { return window.QI ? QI.t(k, v) : k; }
  function digits() {
    try { var s = JSON.parse(localStorage.getItem('qapp2.set') || '{}'); if (window.QI && window.QI.lang && window.QI.lang !== 'ar') return 'lat'; return s.digits === 'lat' ? 'lat' : 'ar'; } catch (e) { return 'ar'; }
  }
  function arn(n) {
    var s = String(n);
    return digits() === 'ar' ? s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : s;
  }
  function mb(bytes) { return arn((bytes / 1048576).toFixed(1)); }
  function reciter() { return data ? data.reciters[+sel.value || 0] : null; }
  function url() { var r = reciter(); return r ? r.s + pad3(+sura.value || 1) + '.mp3' : ''; }

  /* ---------- IndexedDB ---------- */
  function db() {
    if (dbp) return dbp;
    dbp = new Promise(function (res, rej) {
      var r = indexedDB.open(DB, 1);
      r.onupgradeneeded = function () { r.result.createObjectStore(STORE); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
    return dbp;
  }
  function idbGet(key) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction(STORE, 'readonly').objectStore(STORE).get(key);
        t.onsuccess = function () { res(t.result || null); };
        t.onerror = function () { rej(t.error); };
      });
    });
  }
  function idbPut(key, val) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction(STORE, 'readwrite').objectStore(STORE).put(val, key);
        t.onsuccess = function () { res(true); };
        t.onerror = function () { rej(t.error); };
      });
    });
  }
  function idbAll() {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var out = [], t = d.transaction(STORE, 'readonly').objectStore(STORE).openCursor();
        t.onsuccess = function (e) {
          var c = e.target.result;
          if (c) { out.push({ key: c.key, size: (c.value && c.value.size) || 0 }); c.continue(); } else res(out);
        };
        t.onerror = function () { rej(t.error); };
      });
    });
  }
  function idbClear() {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction(STORE, 'readwrite').objectStore(STORE).clear();
        t.onsuccess = function () { res(true); };
        t.onerror = function () { rej(t.error); };
      });
    });
  }

  /* ---------- التشغيل ---------- */
  function revoke() { if (curBlobUrl) { try { URL.revokeObjectURL(curBlobUrl); } catch (e) {} curBlobUrl = null; } }
  function load() {
    var u = url();
    if (!u) return;
    revoke();
    idbGet(u).then(function (rec) {
      if (rec && rec.blob) {
        curBlobUrl = URL.createObjectURL(rec.blob);
        audio.src = curBlobUrl;
      } else {
        audio.src = u;
      }
      audio.load();
      paint();
    }).catch(function () { audio.src = u; audio.load(); paint(); });
  }

  /* ---------- الحالة والواجهة ---------- */
  function paint() {
    var u = url();
    if (!u) return;
    idbGet(u).then(function (rec) {
      var saved = !!(rec && rec.blob);
      if (dlBtn) {
        dlBtn.textContent = saved ? T('recDlDone') : T('recDlBtn');
        dlBtn.disabled = saved;
        dlBtn.classList.toggle('saved', saved);
      }
      idbAll().then(function (all) {
        var total = all.reduce(function (a, x) { return a + (x.size || 0); }, 0);
        if (stat) {
          stat.textContent = all.length
            ? T('recDlStat', { n: arn(all.length), s: mb(total) })
            : T('recDlNone');
        }
        if (clearBtn) clearBtn.hidden = !all.length;
      }).catch(function () {});
    }).catch(function () {});
  }
  function progress(p) {
    if (!dlBar) return;
    if (p == null) { dlBar.hidden = true; return; }
    dlBar.hidden = false;
    dlFill.style.width = Math.max(2, Math.min(100, p)) + '%';
  }
  function download() {
    var r0 = reciter(); if (!r0) return;
    var u = url(), rec = r0.n, sn = +sura.value || 1;
    if (dlBtn) { dlBtn.disabled = true; dlBtn.textContent = T('recDlWait'); }
    progress(0);
    if (navigator.storage && navigator.storage.persist) { try { navigator.storage.persist(); } catch (e) {} }
    fetch(u).then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      var total = +r.headers.get('Content-Length') || 0;
      if (!r.body || !r.body.getReader) return r.blob();
      var reader = r.body.getReader(), chunks = [], got = 0;
      return (function pump() {
        return reader.read().then(function (res) {
          if (res.done) return new Blob(chunks, { type: 'audio/mpeg' });
          chunks.push(res.value); got += res.value.length;
          progress(total ? Math.round(got / total * 100) : null);
          return pump();
        });
      })();
    }).then(function (blob) {
      if (!blob || !blob.size) throw new Error('empty');
      return idbPut(u, { blob: blob, size: blob.size, ts: Date.now(), reciter: rec, sura: sn });
    }).then(function () {
      progress(100);
      setTimeout(function () { progress(null); }, 900);
      if (dlBtn) { dlBtn.disabled = false; dlBtn.classList.add('saved'); }
      if (audio && !audio.src) load();
      else if (audio) { var wasPlaying = !audio.paused; load(); if (wasPlaying) audio.play().catch(function () {}); }
      paint();
    }).catch(function (e) {
      progress(null);
      if (dlBtn) { dlBtn.disabled = false; dlBtn.textContent = T('recDlBtn'); }
      if (stat) stat.textContent = T('recDlFail');
    });
  }

  /* ---------- التهيئة ---------- */
  function renderSuras(names) {
    sura.innerHTML = names.map(function (n, i) { return '<option value="' + (i + 1) + '">' + arn(i + 1) + '. ' + n + '</option>'; }).join('');
    var cur = window.qSuraNow || 1;
    sura.selectedIndex = Math.max(0, Math.min(names.length - 1, cur - 1));
    load();
  }
  function fillSuras() {
    var names = window.qSuras || [];
    if (names.length) { renderSuras(names); return; }
    fetch('data/meta.json').then(function (r) { return r.json(); }).then(function (m) {
      renderSuras(m.suras.map(function (x) { return x.name; }));
    }).catch(function () {});
  }
  function open() {
    document.querySelectorAll('.sheet').forEach(function (s) { s.hidden = true; });
    box.hidden = false;
    if (!data) {
      fetch('data/reciters.json').then(function (r) { return r.json(); }).then(function (d) {
        data = d;
        sel.innerHTML = d.reciters.map(function (r, i) { return '<option value="' + i + '">' + r.n + '</option>'; }).join('');
        fillSuras();
      }).catch(function () {});
    } else { fillSuras(); }
  }
  function init() {
    box = document.getElementById('recSheet'); sel = document.getElementById('recSel');
    sura = document.getElementById('recSura'); audio = document.getElementById('recAudio');
    dlBtn = document.getElementById('recDl'); dlBar = document.getElementById('recDlBar');
    dlFill = document.getElementById('recDlFill'); stat = document.getElementById('recStat');
    clearBtn = document.getElementById('recClear');
    var btn = document.getElementById('btnRecite');
    if (!box || !btn) return;
    btn.addEventListener('click', open);
    sel.addEventListener('change', load);
    sura.addEventListener('change', load);
    if (dlBtn) dlBtn.addEventListener('click', download);
    if (clearBtn) clearBtn.addEventListener('click', function () {
      idbClear().then(function () { revoke(); load(); paint(); });
    });
    box.addEventListener('click', function (e) {
      if (e.target === box || (e.target.hasAttribute && e.target.hasAttribute('data-close'))) {
        box.hidden = true; try { audio.pause(); } catch (x) {}
      }
    });
    document.addEventListener('qi18n', function () { paint(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ==== js/links.js ==== */
/* كبسولة «إذاعة القرآن الكريم» + كبسولة «كل روابطي»
   قائمة إذاعات وقرّاء — كل بث هنا فُحص وشُغِّل فعليًا قبل إدراجه:
   200 · audio/mpeg · frame sync FF FB · https · شغّال في المتصفح.
   إذاعة القرآن الكريم من القاهرة أول واحدة دايمًا، فوق البحث. */
(function () {
  'use strict';
  /* أسماء المحطات والقرّاء بالحروف اللاتينية — تظهر في وضع الإنجليزي فقط */
  var EN = {"إذاعة القرآن الكريم من القاهرة": "Quran Radio from Cairo","تفسير القرآن الكريم": "Quran Tafsir Radio","المختصر في تفسير القرآن الكريم": "Al-Mukhtasar Tafsir Radio","أذكار الصباح": "Morning Adhkar","أذكار المساء": "Evening Adhkar","الرقية الشرعية": "Ruqyah","آيات السكينة": "Verses of Tranquility","إبراهيم الأخضر": "Ibrahim Al-Akhdar","ابراهيم الدوسري": "Ibrahim Al-Dosari","أبو بكر الشاطري": "Abu Bakr Al-Shatri","أحمد الحواشي": "Ahmad Al-Hawashi","أحمد العجمي": "Ahmad Al-Ajmi","أحمد خضر الطرابلسي": "Ahmad Khader Al-Tarabulsi","أحمد خليل شاهين": "Ahmad Khalil Shaheen","أحمد ديبان": "Ahmad Deban","أحمد صابر": "Ahmad Saber","أحمد طالب بن حميد": "Ahmad Talib bin Hameed","أحمد عامر": "Ahmad Amer","أحمد نعينع": "Ahmad Nuaina","إدريس أبكر": "Idrees Abkar","أكرم العلاقمي": "Akram Al-Alaqmi","الدوكالي محمد العالم": "Al-Dokali Muhammad Al-Alim","الزين محمد أحمد": "Al-Zain Muhammad Ahmad","العيون الكوشي": "Al-Ayoun Al-Koshi","الفاتح محمد الزبير": "Al-Fateh Muhammad Al-Zubair","القارئ ياسين": "Al-Qari Yassin","بدر التركي": "Bader Al-Turki","بندر بليلة": "Bandar Balilah","توفيق الصايغ": "Tawfiq Al-Sayegh","جمال شاكر عبد الله": "Jamal Shaker Abdullah","جمعان العصيمي": "Jumaan Al-Osaimi","حاتم فريد الواعر": "Hatem Fareed Al-Waer","خالد الجليل": "Khalid Al-Jaleel","خالد القحطاني": "Khalid Al-Qahtani","خالد المهنا": "Khalid Al-Muhanna","خالد عبدالكافي": "Khalid Abdul-Kafi","خليفة الطنيجي": "Khalifa Al-Tunaiji","زكي داغستاني": "Zaki Daghistani","سعد الغامدي": "Saad Al-Ghamdi","سعود الشريم": "Saud Al-Shuraim","سهل ياسين": "Sahl Yassin","سيد رمضان": "Sayed Ramadan","شيرزاد عبد الرحمن طاهر": "Sherzad Abdulrahman Taher","صابر عبدالحكم": "Saber Abdulhakam","صالح الهبدان": "Saleh Al-Habdan","صلاح البدير": "Salah Al-Budair","صلاح الهاشم": "Salah Al-Hashim","صلاح بو خاطر": "Salah Bu Khatir","طارق عبد الغني دعوب": "Tareq Abdulghani Daawoub","عادل الكلباني": "Adel Al-Khalbany","عادل ريان": "Adel Rayyan","عبد البارئ الثبيتي": "Abdulbari Al-Thubaiti","عبد البارئ محمد": "Abdulbari Muhammad","عبد الباسط عبدالصمد": "Abdulbasit Abdulsamad","عبد الرحمن السديس": "Abdulrahman Al-Sudais","عبد الرحمن الشحات": "Abdulrahman Al-Shahhat","عبد الرحمن الماجد": "Abdulrahman Al-Majed","عبد الرشيد صوفي": "Abdulrashid Sufi","عبد العزيز الأحمد": "Abdulaziz Al-Ahmad","عبد العزيز سحيم": "Abdulaziz Suhaim","عبد الله البعيجان": "Abdullah Al-Buijan","عبد الله الخلف": "Abdullah Al-Khalaf","عبد الله الكندري": "Abdullah Al-Kandari","عبد الله المطرود": "Abdullah Al-Matroud","عبد الله الموسى": "Abdullah Al-Mousa","عبد الله بصفر": "Abdullah Basfar","عبد الله خياط": "Abdullah Khayyat","عبد الله عواد الجهني": "Abdullah Awad Al-Juhani","عبد المحسن الحارثي": "Abdulmohsin Al-Harthi","عبد المحسن العبيكان": "Abdulmohsin Al-Obaikan","عبد المحسن القاسم": "Abdulmohsin Al-Qasim","عبد الهادي أحمد كناكري": "Abdulhadi Ahmad Kanakri","عبد الودود حنيف": "Abdulwadood Haneef","علي بن عبد الرحمن الحذيفي": "Ali bin Abdulrahman Al-Huthaifi","علي جابر": "Ali Jaber","علي حجاج السويسي": "Ali Hajjaj Al-Suwaisi","عماد زهير حافظ": "Emad Zuhair Hafez","عمر القزابري": "Omar Al-Qazabri","فارس عباد": "Fares Abbad","ماجد الزامل": "Majed Al-Zamil","ماهر المعيقلي": "Maher Al-Muaiqly","ماهر شخاشيرو": "Maher Shakhashiro","محمد الأمين قنيوة": "Muhammad Al-Amin Qaniwa","محمد الطبلاوي": "Muhammad Al-Tablawi","محمد اللحيدان": "Muhammad Al-Luhaidan","محمد أيوب": "Muhammad Ayyub","محمد جبريل": "Muhammad Jibreel","محمد رشاد الشريف": "Muhammad Rashad Al-Sharif","محمد صالح عالم شاه": "Muhammad Saleh Alam Shah","محمد صديق المنشاوي": "Muhammad Siddiq Al-Minshawi","محمد عبدالحكيم سعيد العبد الله": "Muhammad Abdulhakim Saeed Al-Abdullah","محمد عبدالكريم": "Muhammad Abdulkarim","محمد عثمان خان": "Muhammad Uthman Khan","محمود الرفاعي": "Mahmoud Al-Rifai","محمود الشيمي": "Mahmoud Al-Shaimy","محمود خليل الحصري": "Mahmoud Khalil Al-Husary","محمود علي البنا": "Mahmoud Ali Al-Banna","مشاري العفاسي": "Mishary Al-Afasy","مصطفى إسماعيل": "Mustafa Ismail","مصطفى اللاهوني": "Mustafa Al-Lahoni","مصطفى رعد العزاوي": "Mustafa Raad Al-Azzawi","معيض الحارثي": "Moeedh Al-Harthi","موسى بلال": "Musa Bilal","ناصر العصفور": "Nasser Al-Asfour","ناصر القطامي": "Nasser Al-Qatami","ناصر الماجد": "Nasser Al-Majed","نبيل الرفاعي": "Nabil Al-Rifai","نعمة الحسان": "Nimah Al-Hassan","هاني الرفاعي": "Hani Al-Rifai","هزاع البلوشي": "Hazza Al-Balushi","هيثم الجدعاني": "Haitham Al-Jadani","وليد النائحي": "Waleed Al-Naehi","ياسر الدوسري": "Yasser Al-Dosari","ياسر القرشي": "Yasser Al-Qurashi","ياسر المزروعي": "Yasser Al-Mazrouei","يحيى حوا": "Yahya Hawwa","يوسف الشويعي": "Yousef Al-Shuwaie","يوسف بن نوح أحمد": "Yousef bin Noah Ahmad"};
  var enName = function (n) { return EN[n] || n; };
  var CAIRO = { n: 'إذاعة القرآن الكريم من القاهرة', u: 'https://stream.zeno.fm/tv0x28xvyc9uv' };
  var RADIOS = [
    {
        "n": "تفسير القرآن الكريم",
        "u": "https://backup.qurango.net/radio/tafseer"
    },
    {
        "n": "المختصر في تفسير القرآن الكريم",
        "u": "https://backup.qurango.net/radio/mukhtasartafsir"
    },
    {
        "n": "أذكار الصباح",
        "u": "https://backup.qurango.net/radio/athkar_sabah"
    },
    {
        "n": "أذكار المساء",
        "u": "https://backup.qurango.net/radio/athkar_masa"
    },
    {
        "n": "الرقية الشرعية",
        "u": "https://backup.qurango.net/radio/roqiah"
    },
    {
        "n": "آيات السكينة",
        "u": "https://backup.qurango.net/radio/sakeenah"
    }
];
  var QURRA = [
    {
        "n": "إبراهيم الأخضر",
        "u": "https://backup.qurango.net/radio/ibrahim_alakdar"
    },
    {
        "n": "ابراهيم الدوسري",
        "u": "https://backup.qurango.net/radio/ibrahim_aldosari"
    },
    {
        "n": "أبو بكر الشاطري",
        "u": "https://backup.qurango.net/radio/shaik_abu_bakr_al_shatri"
    },
    {
        "n": "أحمد الحواشي",
        "u": "https://backup.qurango.net/radio/ahmad_alhawashi"
    },
    {
        "n": "أحمد العجمي",
        "u": "https://backup.qurango.net/radio/ahmad_alajmy"
    },
    {
        "n": "أحمد خضر الطرابلسي",
        "u": "https://backup.qurango.net/radio/ahmad_khader_altarabulsi"
    },
    {
        "n": "أحمد خليل شاهين",
        "u": "https://backup.qurango.net/radio/ahmad_shaheen"
    },
    {
        "n": "أحمد ديبان",
        "u": "https://backup.qurango.net/radio/ahmad_deban"
    },
    {
        "n": "أحمد صابر",
        "u": "https://backup.qurango.net/radio/ahmad_saber"
    },
    {
        "n": "أحمد طالب بن حميد",
        "u": "https://backup.qurango.net/radio/a_binhameed"
    },
    {
        "n": "أحمد عامر",
        "u": "https://backup.qurango.net/radio/ahmed_amer"
    },
    {
        "n": "أحمد نعينع",
        "u": "https://backup.qurango.net/radio/ahmad_nauina"
    },
    {
        "n": "إدريس أبكر",
        "u": "https://backup.qurango.net/radio/idrees_abkr"
    },
    {
        "n": "أكرم العلاقمي",
        "u": "https://backup.qurango.net/radio/akram_alalaqmi"
    },
    {
        "n": "الدوكالي محمد العالم",
        "u": "https://backup.qurango.net/radio/addokali_mohammad_alalim"
    },
    {
        "n": "الزين محمد أحمد",
        "u": "https://backup.qurango.net/radio/alzain_mohammad_ahmad"
    },
    {
        "n": "العيون الكوشي",
        "u": "https://backup.qurango.net/radio/aloyoon_alkoshi"
    },
    {
        "n": "الفاتح محمد الزبير",
        "u": "https://backup.qurango.net/radio/alfateh_alzubair"
    },
    {
        "n": "القارئ ياسين",
        "u": "https://backup.qurango.net/radio/alqaria_yassen"
    },
    {
        "n": "بدر التركي",
        "u": "https://backup.qurango.net/radio/bader"
    },
    {
        "n": "بندر بليلة",
        "u": "https://backup.qurango.net/radio/bandar_balilah"
    },
    {
        "n": "توفيق الصايغ",
        "u": "https://backup.qurango.net/radio/tawfeeq_assayegh"
    },
    {
        "n": "جمال شاكر عبد الله",
        "u": "https://backup.qurango.net/radio/jamal_shaker_abdullah"
    },
    {
        "n": "جمعان العصيمي",
        "u": "https://backup.qurango.net/radio/jamaan_alosaimi"
    },
    {
        "n": "حاتم فريد الواعر",
        "u": "https://backup.qurango.net/radio/hatem_fareed_alwaer"
    },
    {
        "n": "خالد الجليل",
        "u": "https://backup.qurango.net/radio/khalid_aljileel"
    },
    {
        "n": "خالد القحطاني",
        "u": "https://backup.qurango.net/radio/khaled_alqahtani"
    },
    {
        "n": "خالد المهنا",
        "u": "https://backup.qurango.net/radio/khalid_almohana"
    },
    {
        "n": "خالد عبدالكافي",
        "u": "https://backup.qurango.net/radio/khalid_abdulkafi"
    },
    {
        "n": "خليفة الطنيجي",
        "u": "https://backup.qurango.net/radio/khalifa_altunaiji"
    },
    {
        "n": "زكي داغستاني",
        "u": "https://backup.qurango.net/radio/zaki_daghistani"
    },
    {
        "n": "سعد الغامدي",
        "u": "https://backup.qurango.net/radio/saad_alghamdi"
    },
    {
        "n": "سعود الشريم",
        "u": "https://backup.qurango.net/radio/saud_alshuraim"
    },
    {
        "n": "سهل ياسين",
        "u": "https://backup.qurango.net/radio/sahl_yassin"
    },
    {
        "n": "سيد رمضان",
        "u": "https://backup.qurango.net/radio/sayeed_ramadan"
    },
    {
        "n": "شيرزاد عبد الرحمن طاهر",
        "u": "https://backup.qurango.net/radio/shirazad_taher"
    },
    {
        "n": "صابر عبدالحكم",
        "u": "https://backup.qurango.net/radio/saber_abdulhakm"
    },
    {
        "n": "صالح الهبدان",
        "u": "https://backup.qurango.net/radio/saleh_alhabdan"
    },
    {
        "n": "صلاح البدير",
        "u": "https://backup.qurango.net/radio/salah_albudair"
    },
    {
        "n": "صلاح الهاشم",
        "u": "https://backup.qurango.net/radio/salah_alhashim"
    },
    {
        "n": "صلاح بو خاطر",
        "u": "https://backup.qurango.net/radio/slaah_bukhatir"
    },
    {
        "n": "طارق عبد الغني دعوب",
        "u": "https://backup.qurango.net/radio/tareq_abdulgani_daawob"
    },
    {
        "n": "عادل الكلباني",
        "u": "https://backup.qurango.net/radio/adel_alkhalbany"
    },
    {
        "n": "عادل ريان",
        "u": "https://backup.qurango.net/radio/adel_ryyan"
    },
    {
        "n": "عبد البارئ الثبيتي",
        "u": "https://backup.qurango.net/radio/abdelbari_altoubayti"
    },
    {
        "n": "عبد البارئ محمد",
        "u": "https://backup.qurango.net/radio/abdulbari_mohammad"
    },
    {
        "n": "عبد الباسط عبدالصمد",
        "u": "https://backup.qurango.net/radio/abdulbasit_abdulsamad"
    },
    {
        "n": "عبد الرحمن السديس",
        "u": "https://backup.qurango.net/radio/abdulrahman_alsudaes"
    },
    {
        "n": "عبد الرحمن الشحات",
        "u": "https://backup.qurango.net/radio/a_alshahhat"
    },
    {
        "n": "عبد الرحمن الماجد",
        "u": "https://backup.qurango.net/radio/abdulrahman_almajed"
    },
    {
        "n": "عبد الرشيد صوفي",
        "u": "https://backup.qurango.net/radio/abdulrasheed_soufi_khalaf"
    },
    {
        "n": "عبد العزيز الأحمد",
        "u": "https://backup.qurango.net/radio/abdul_aziz_alahmad"
    },
    {
        "n": "عبد العزيز سحيم",
        "u": "https://backup.qurango.net/radio/a_sheim"
    },
    {
        "n": "عبد الله البعيجان",
        "u": "https://backup.qurango.net/radio/buajan"
    },
    {
        "n": "عبد الله الخلف",
        "u": "https://backup.qurango.net/radio/abdullah_alkhalaf"
    },
    {
        "n": "عبد الله الكندري",
        "u": "https://backup.qurango.net/radio/abdullah_alkandari"
    },
    {
        "n": "عبد الله المطرود",
        "u": "https://backup.qurango.net/radio/abdullah_almattrod"
    },
    {
        "n": "عبد الله الموسى",
        "u": "https://backup.qurango.net/radio/abdullah_almousa"
    },
    {
        "n": "عبد الله بصفر",
        "u": "https://backup.qurango.net/radio/abdullah_basfer"
    },
    {
        "n": "عبد الله خياط",
        "u": "https://backup.qurango.net/radio/abdullah_khayyat"
    },
    {
        "n": "عبد الله عواد الجهني",
        "u": "https://backup.qurango.net/radio/abdullah_aljohany"
    },
    {
        "n": "عبد المحسن الحارثي",
        "u": "https://backup.qurango.net/radio/abdulmohsin_alharthy"
    },
    {
        "n": "عبد المحسن العبيكان",
        "u": "https://backup.qurango.net/radio/abdulmohsin_alobaikan"
    },
    {
        "n": "عبد المحسن القاسم",
        "u": "https://backup.qurango.net/radio/abdulmohsen_alqasim"
    },
    {
        "n": "عبد الهادي أحمد كناكري",
        "u": "https://backup.qurango.net/radio/abdulhadi_kanakeri"
    },
    {
        "n": "عبد الودود حنيف",
        "u": "https://backup.qurango.net/radio/abdulwadood_haneef"
    },
    {
        "n": "علي بن عبد الرحمن الحذيفي",
        "u": "https://backup.qurango.net/radio/ali_alhuthaifi"
    },
    {
        "n": "علي جابر",
        "u": "https://backup.qurango.net/radio/ali_jaber"
    },
    {
        "n": "علي حجاج السويسي",
        "u": "https://backup.qurango.net/radio/ali_hajjaj_alsouasi"
    },
    {
        "n": "عماد زهير حافظ",
        "u": "https://backup.qurango.net/radio/emad_hafez"
    },
    {
        "n": "عمر القزابري",
        "u": "https://backup.qurango.net/radio/omar_alqazabri"
    },
    {
        "n": "فارس عباد",
        "u": "https://backup.qurango.net/radio/fares_abbad"
    },
    {
        "n": "ماجد الزامل",
        "u": "https://backup.qurango.net/radio/majed_alzamel"
    },
    {
        "n": "ماهر المعيقلي",
        "u": "https://backup.qurango.net/radio/maher"
    },
    {
        "n": "ماهر شخاشيرو",
        "u": "https://backup.qurango.net/radio/maher_shakhashero"
    },
    {
        "n": "محمد الأمين قنيوة",
        "u": "https://backup.qurango.net/radio/qeniwa"
    },
    {
        "n": "محمد الطبلاوي",
        "u": "https://backup.qurango.net/radio/mohammad_altablaway"
    },
    {
        "n": "محمد اللحيدان",
        "u": "https://backup.qurango.net/radio/mohammed_allohaidan"
    },
    {
        "n": "محمد أيوب",
        "u": "https://backup.qurango.net/radio/mohammed_ayyub"
    },
    {
        "n": "محمد جبريل",
        "u": "https://backup.qurango.net/radio/mohammed_jibreel"
    },
    {
        "n": "محمد رشاد الشريف",
        "u": "https://backup.qurango.net/radio/mohammad_rashad_alshareef"
    },
    {
        "n": "محمد صالح عالم شاه",
        "u": "https://backup.qurango.net/radio/mohammad_saleh_alim_shah"
    },
    {
        "n": "محمد صديق المنشاوي",
        "u": "https://backup.qurango.net/radio/mohammed_siddiq_alminshawi"
    },
    {
        "n": "محمد عبدالحكيم سعيد العبد الله",
        "u": "https://backup.qurango.net/radio/mohammad_alabdullah_albizi"
    },
    {
        "n": "محمد عبدالكريم",
        "u": "https://backup.qurango.net/radio/mohammad_abdullkarem"
    },
    {
        "n": "محمد عثمان خان",
        "u": "https://backup.qurango.net/radio/mohammed_osman_khan"
    },
    {
        "n": "محمود الرفاعي",
        "u": "https://backup.qurango.net/radio/mahmood_al_rifai"
    },
    {
        "n": "محمود الشيمي",
        "u": "https://backup.qurango.net/radio/mahmood_alsheimy"
    },
    {
        "n": "محمود خليل الحصري",
        "u": "https://backup.qurango.net/radio/mahmoud_khalil_alhussary"
    },
    {
        "n": "محمود علي البنا",
        "u": "https://backup.qurango.net/radio/mahmoud_ali__albanna"
    },
    {
        "n": "مشاري العفاسي",
        "u": "https://backup.qurango.net/radio/mishary_alafasi"
    },
    {
        "n": "مصطفى إسماعيل",
        "u": "https://backup.qurango.net/radio/mustafa_ismail"
    },
    {
        "n": "مصطفى اللاهوني",
        "u": "https://backup.qurango.net/radio/mustafa_allahoni"
    },
    {
        "n": "مصطفى رعد العزاوي",
        "u": "https://backup.qurango.net/radio/mustafa_raad_alazawy"
    },
    {
        "n": "معيض الحارثي",
        "u": "https://backup.qurango.net/radio/moeedh_alharthi"
    },
    {
        "n": "موسى بلال",
        "u": "https://backup.qurango.net/radio/mousa_bilal"
    },
    {
        "n": "ناصر العصفور",
        "u": "https://backup.qurango.net/radio/nasser_alosfor"
    },
    {
        "n": "ناصر القطامي",
        "u": "https://backup.qurango.net/radio/nasser_alqatami"
    },
    {
        "n": "ناصر الماجد",
        "u": "https://backup.qurango.net/radio/nasser_almajed"
    },
    {
        "n": "نبيل الرفاعي",
        "u": "https://backup.qurango.net/radio/nabil_al_rifay"
    },
    {
        "n": "نعمة الحسان",
        "u": "https://backup.qurango.net/radio/neamah_alhassan"
    },
    {
        "n": "هاني الرفاعي",
        "u": "https://backup.qurango.net/radio/hani_arrifai"
    },
    {
        "n": "هزاع البلوشي",
        "u": "https://backup.qurango.net/radio/hazza"
    },
    {
        "n": "هيثم الجدعاني",
        "u": "https://backup.qurango.net/radio/hitham_aljadani"
    },
    {
        "n": "وليد النائحي",
        "u": "https://backup.qurango.net/radio/waleed_alnaehi"
    },
    {
        "n": "ياسر الدوسري",
        "u": "https://backup.qurango.net/radio/yasser_aldosari"
    },
    {
        "n": "ياسر القرشي",
        "u": "https://backup.qurango.net/radio/yasser_alqurashi"
    },
    {
        "n": "ياسر المزروعي",
        "u": "https://backup.qurango.net/radio/yasser_almazroyee"
    },
    {
        "n": "يحيى حوا",
        "u": "https://backup.qurango.net/radio/yahya_hawwa"
    },
    {
        "n": "يوسف الشويعي",
        "u": "https://backup.qurango.net/radio/yousef_alshoaey"
    },
    {
        "n": "يوسف بن نوح أحمد",
        "u": "https://backup.qurango.net/radio/yousef_bin_noah_ahmad"
    }
];
  var SRC = 'https://mp3quran.net/api/v3/radios';
  var T = function (k, v) { return window.QI ? QI.t(k, v) : k; };
  var L = function (a, e) { return (window.QI && QI.lang && QI.lang !== 'ar') ? e : a; };
  var CHUNK = 24;
  var box = document.createElement('div');
  /* ===== أيقونات SVG مضمّنة — صفر إيموجي وصفر خط أيقونات ===== */
  var IC = {
    play: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.4v13.2L19 12z" fill="currentColor"/></svg>',
    pause: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="5" width="3.6" height="14" rx="1.2" fill="currentColor"/><rect x="13.4" y="5" width="3.6" height="14" rx="1.2" fill="currentColor"/></svg>',
    close: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>',
    minus: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 12h11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    plus: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5v11M6.5 12h11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    arrow: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 16L16 8M9.4 8H16v6.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    radio: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5a10 10 0 010 5M7.2 7a14 14 0 010 10M20 9.5a10 10 0 000 5M16.8 7a14 14 0 000 10" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="12" r="2.4" fill="currentColor"/></svg>',
    vol: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.2h3.6L12 5.6v12.8L7.6 14.8H4z" fill="currentColor"/><path d="M15.4 8.6a5 5 0 010 6.8M18 6.2a8.6 8.6 0 010 11.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    volLow: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.2h3.6L12 5.6v12.8L7.6 14.8H4z" fill="currentColor"/><path d="M15.4 8.6a5 5 0 010 6.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    volMute: '<svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.2h3.6L12 5.6v12.8L7.6 14.8H4z" fill="currentColor"/><path d="M15.6 9.4l4.8 5.2M20.4 9.4l-4.8 5.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };

  box.className = 'pills';
  box.innerHTML =
    '<button class="radio-pill" type="button" id="radioBtn"><span class="play" aria-hidden="true">' + IC.play + '</span><span>' + T('radio') + '</span></button>' +
    '<div class="rsheet" id="rSheet" hidden><div class="rpanel">' +
      '<div class="rhead">' +
        '<span class="rTitles"><b>' + L('الإذاعة', 'Radio') + '</b></span>' +
        '<span class="rIcon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 9.5a10 10 0 010 5"/><path d="M7.2 7a14 14 0 010 10"/><circle cx="13.5" cy="12" r="2.6"/><path d="M16.8 7a14 14 0 010 10"/><path d="M20 9.5a10 10 0 010 5"/></svg></span>' +
        '<button class="rx" id="rClose" aria-label="إغلاق">' + IC.close + '</button>' +
      '</div>' +
      '<div class="rbody" id="rBody">' +
      '<audio id="rAudio" preload="none"></audio>' +
      '<h2 class="rh2"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.6" y="8.2" width="18.8" height="12.2" rx="2.2"/><circle cx="8.2" cy="14.3" r="2.9"/><path d="M14.4 12.4h4.2M14.4 16.2h4.2"/><path d="M15.9 8.2 19.4 3.6"/></svg><span>' + L('البث الصوتي المباشر', 'Live audio') + '</span></h2>' +
      '<p class="rstat" id="rStat"></p>' +
      '<div class="rpin" id="rPin"></div>' +
      '<input class="rsearch" id="rSearch" type="search" inputmode="search" autocomplete="off" placeholder="' + L('اكتب أول حروف اسم الشيخ…', 'Type the first letters of the name…') + '">' +
      '<div class="rlist" id="rList"></div>' +
      '<button class="rmore" type="button" id="rMore" hidden>' + L('عرض المزيد', 'Show more') + '</button>' +
      '<p class="rnote">' + L('بث مباشر من mp3quran.net — جميع الإذاعات والقرّاء هنا متحقَّقون ويعملون.', 'Live streams from mp3quran.net, every one checked and working.') +
        ' <a href="' + SRC + '" target="_blank" rel="noopener">mp3quran.net</a></p>' +
      '</div>' +
      '<div class="rbar" id="rBar">' +
        '<input class="rbVol" id="rbVol" type="range" min="0" max="100" step="5" value="100" aria-label="' + L('مستوى الصوت', 'Volume') + '">' +
        '<div class="rbMeta"><b id="rbName">' + L('اختر محطة', 'Pick a station') + '</b><span id="rbStat">' + L('متوقف', 'Stopped') + '</span></div>' +
        '<button class="rbMute" id="rbMute" type="button" aria-label="' + L('كتم الصوت', 'Mute') + '">' + IC.vol + '</button>' +
        '<button class="rbPlay" id="rbPlay" type="button" aria-label="' + L('تشغيل/إيقاف', 'Play/Stop') + '"><span id="rbI">' + IC.play + '</span></button>' +
        '<button class="rbClose" id="rbClose" type="button" aria-label="' + L('إغلاق', 'Close') + '">' + IC.close + '</button>' +
      '</div>' +
    '</div></div>';
  var RIGHTS = { ar: '\u00A9 \u0662\u0660\u0662\u0666 \u0633\u0627\u0645\u064A \u0635\u0627\u0644\u062D \u2014 \u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629',
    en: '\u00A9 2026 Sami Saleh \u2014 All rights reserved.' };
  var lg = (window.QI && QI.lang) || 'ar';
  var own = document.getElementById('ownerLine');
  if (own) { own.textContent = RIGHTS[lg] || RIGHTS.en; own.setAttribute('dir', lg === 'ar' || lg === 'ur' ? 'rtl' : 'ltr'); }
  var anchor = document.getElementById('installSec') || document.querySelector('footer.foot');
  if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor);
  else document.body.appendChild(box);

  function norm(s) {
    return (s || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[\u0623\u0625\u0622]/g, '\u0627').replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647').replace(/\s+/g, ' ').trim();
  }
  var ITEMS = [{ n: CAIRO.n, u: CAIRO.u, k: 1 }]
    .concat(RADIOS.map(function (r) { return { n: r.n, u: r.u, k: 1 }; }))
    .concat(QURRA.map(function (r) { return { n: r.n, u: r.u, k: 0 }; }));
  ITEMS.forEach(function (it) { it.s = norm(it.n); it.e = enName(it.n); it.se = norm(it.e).toLowerCase(); });

  var sh = box.querySelector('#rSheet');
  var au = box.querySelector('#rAudio');
  var stat = box.querySelector('#rStat');
  var pin = box.querySelector('#rPin');
  var list = box.querySelector('#rList');
  var more = box.querySelector('#rMore');
  var search = box.querySelector('#rSearch');
  var cur = -1, view = [], shown = 0, timer = 0;
  var rbPlay = box.querySelector('#rbPlay'), rbI = box.querySelector('#rbI');
  var rbName = box.querySelector('#rbName'), rbStat = box.querySelector('#rbStat');
  var rbMute = box.querySelector('#rbMute'), rbVol = box.querySelector('#rbVol'), rbClose = box.querySelector('#rbClose');
  function paintMute() {
    if (!rbMute) return;
    var lvl = au.muted ? 0 : au.volume;
    rbMute.innerHTML = lvl <= 0 ? IC.volMute : (lvl < 0.5 ? IC.volLow : IC.vol);
  }
  function setPlay(playing) {
    if (rbI) rbI.innerHTML = playing ? IC.pause : IC.play;
    if (rbPlay) rbPlay.classList.toggle('on', !!playing);
    if (rbStat) rbStat.textContent = playing ? L('يُبثّ الآن', 'Playing') : L('متوقف', 'Stopped');
    var hb2 = document.getElementById('btnRadio');
    if (hb2) hb2.classList.toggle('on', !!playing);
    /* علامة المحطة الشغالة في الصفوف: ▶ تصبح ⏸ */
    [].forEach.call(box.querySelectorAll('.rrow'), function (r) {
      var on = cur >= 0 && r.getAttribute('data-u') === ITEMS[cur].u;
      r.classList.toggle('on', on);
      var g = r.querySelector('.rgo');
      if (g) g.innerHTML = (on && playing) ? IC.pause : IC.play;
    });
  }

  function say(msg) { stat.textContent = msg; }
  function rowHTML(it, isPin) {
    var on = (cur >= 0 && ITEMS[cur].u === it.u) ? ' on' : '';
    return '<button class="rrow' + (isPin ? ' pin' : '') + on + '" type="button" data-u="' + it.u + '">' +
      '<span class="rnm">' + L(it.n, it.e) + '</span><span class="rb">' + L('بث مباشر', 'Live') + '</span><span class="rgo">' + (on ? IC.pause : IC.play) + '</span></button>';
  }
  var paintedLang = (window.QI && QI.lang) || 'ar';
  function paint() {
    paintedLang = (window.QI && QI.lang) || 'ar';
    shown = Math.min(CHUNK, view.length);
    list.innerHTML = view.slice(0, shown).map(function (it) { return rowHTML(it, 0); }).join('');
    more.hidden = shown >= view.length;
  }
  var REST = ITEMS.slice(1);
  function filter() {
    var q = norm(search.value);
    var ql = (search.value || '').toLowerCase().trim();
    view = q ? REST.filter(function (it) { return it.s.indexOf(q) >= 0 || (ql && it.se.indexOf(ql) >= 0); })
             : REST.filter(function (it) { return it.k === 1; }).concat(REST.filter(function (it) { return it.k === 0; }));
    paint();
    if (!q) list.scrollTop = 0;
  }
  function pick(u) {
    var i = -1;
    for (var k = 0; k < ITEMS.length; k++) { if (ITEMS[k].u === u) { i = k; break; } }
    if (i < 0) return;
    /* الضغط على نفس المحطة الشغّالة = إيقاف */
    if (i === cur && !au.paused) { try { au.pause(); } catch (e) {} say(L('تم الإيقاف.', 'Stopped.')); return; }
    cur = i;
    [].forEach.call(list.querySelectorAll('.rrow'), function (r) {
      r.classList.toggle('on', r.getAttribute('data-u') === u);
    });
    [].forEach.call(pin.querySelectorAll('.rrow'), function (r) {
      r.classList.toggle('on', r.getAttribute('data-u') === u);
    });
    if (rbName) rbName.textContent = L(ITEMS[i].n, ITEMS[i].e);
    say(L('جارٍ التحميل: ', 'Loading: ') + L(ITEMS[i].n, ITEMS[i].e));
    au.src = u; au.load();
    var pr = au.play();
    if (pr && pr.catch) pr.catch(function () { say(L('اضغط زر التشغيل في المشغّل.', 'Press play in the player.')); });
  }

  pin.innerHTML = rowHTML(ITEMS[0], 1);
  view = REST.filter(function (it) { return it.k === 1; }).concat(REST.filter(function (it) { return it.k === 0; }));
  paint();

  pin.addEventListener('click', function (e) {
    var b = e.target.closest('.rrow'); if (b) pick(b.getAttribute('data-u'));
  });
  list.addEventListener('click', function (e) {
    var b = e.target.closest('.rrow'); if (b) pick(b.getAttribute('data-u'));
  });
  more.addEventListener('click', function () {
    var prev = shown;
    shown = Math.min(shown + CHUNK, view.length);
    list.insertAdjacentHTML('beforeend', view.slice(prev, shown).map(function (it) { return rowHTML(it, 0); }).join(''));
    more.hidden = shown >= view.length;
  });
  search.addEventListener('input', function () {
    clearTimeout(timer); timer = setTimeout(filter, 120);
  });

  if (rbPlay) rbPlay.addEventListener('click', function () {
    if (au.paused) {
      if (cur < 0) { pick(ITEMS[0].u); return; }
      var pr = au.play();
      if (pr && pr.catch) pr.catch(function () { say(L('تعذّر التشغيل — جرّب محطة تانية.', 'Could not play — try another station.')); });
    } else {
      try { au.pause(); } catch (e) {}
      say(L('تم الإيقاف.', 'Stopped.'));
    }
  });
  if (rbVol) rbVol.addEventListener('input', function () {
    var v = Math.max(0, Math.min(100, +rbVol.value)) / 100;
    try { au.volume = v; au.muted = v === 0; } catch (e) {}
    paintMute();
  });
  if (rbMute) rbMute.addEventListener('click', function () {
    try { au.muted = !au.muted; } catch (e) {}
    if (!au.muted && au.volume === 0) { try { au.volume = 0.6; } catch (e) {} if (rbVol) rbVol.value = 60; }
    paintMute();
  });
  if (rbClose) rbClose.addEventListener('click', function () { closeRadio(); });
  au.addEventListener('pause', function () { setPlay(false); });
  au.addEventListener('ended', function () { setPlay(false); });
  au.addEventListener('playing', function () { setPlay(true); if (cur >= 0) say(L('يُبثّ الآن: ', 'Playing: ') + ITEMS[cur].n); });
  au.addEventListener('waiting', function () { say(L('جارٍ التحميل…', 'Buffering…')); });
  au.addEventListener('error', function () {
    if (cur >= 0) say(L('تعذّر تشغيل هذا البث الآن — جرّب غيره.', 'This stream is not responding — try another.'));
  });

  /* صف الإذاعة في أول الرئيسية — الإذاعة أهم قسم بعد المصحف، مكانها مش آخر الصفحة */
  function buildQuick() {
    var home = document.getElementById('home');
    if (!home || document.getElementById('rQuick')) return;
    var q = document.createElement('button');
    q.type = 'button'; q.className = 'rquick'; q.id = 'rQuick';
    q.innerHTML = '<span class="rqI" aria-hidden="true">' + IC.radio + '</span>' +
      '<span class="rqT"><b>' + L('الإذاعة', 'Radio') + '</b><i>' + L('بث مباشر للقرآن الكريم', 'Live Quran radio') + '</i></span>' +
      '<span class="rqP" aria-hidden="true">' + IC.play + '</span>';
    q.addEventListener('click', openRadio);
    var hero = document.getElementById('aHero');
    if (hero && hero.parentNode === home) home.insertBefore(q, hero.nextSibling);
    else home.insertBefore(q, home.firstChild);
  }

  function closeRadio() {
    sh.hidden = true;
    document.body.classList.remove('rsheetOpen');
    document.documentElement.classList.remove('rsheetOpen');
    try { au.pause(); } catch (e) {}
  }
  function openRadio() {
    sh.hidden = false;
    document.body.classList.add('rsheetOpen');
    document.documentElement.classList.add('rsheetOpen');
    /* اللغة اتغيّرت بعد الرسم؟ أعِد رسم الأسماء قبل الفتح */
    var nowLang = (window.QI && QI.lang) || 'ar';
    if (nowLang !== paintedLang) { pin.innerHTML = rowHTML(ITEMS[0], 1); paint(); }
    var rb = document.getElementById('rBody');
    var bar = document.getElementById('rBar');
    if (rb) { rb.scrollTop = 0; if (bar) rb.style.paddingBottom = (bar.offsetHeight + 16) + 'px'; }
    if (cur < 0) pick(ITEMS[0].u);
    else if (au.paused) { var pr = au.play(); if (pr && pr.catch) pr.catch(function () {}); }
    setPlay(!au.paused);
  }
  document.addEventListener('qi18n', function () {
    var nowLang = (window.QI && QI.lang) || 'ar';
    if (nowLang !== paintedLang) { pin.innerHTML = rowHTML(ITEMS[0], 1); paint(); }
  });
  window.addEventListener('resize', function () {
    if (sh.hidden) return;
    var rb = document.getElementById('rBody'), bar = document.getElementById('rBar');
    if (rb && bar) rb.style.paddingBottom = (bar.offsetHeight + 16) + 'px';
  });
  box.querySelector('#radioBtn').addEventListener('click', openRadio);
  /* زرار «الإذاعة» في الشريط العلوي */
  var hbtn = document.getElementById('btnRadio');
  if (hbtn) hbtn.addEventListener('click', openRadio);
  try { buildQuick(); } catch (e) {}
  box.querySelector('#rClose').addEventListener('click', function () { closeRadio(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sh.hidden) closeRadio(); });
})();

/* ==== js/player.js ==== */
/* مشغّل التلاوة الثابت: شريط صغير تحت الشاشة بيكمّل مع التنقل بين الصفحات،
   ويقرأ من نفس التلاوات المحمّلة على الجهاز (mp3quran.net) لو موجودة. */
(function () {
  'use strict';
  /* نص الواجهة بلغة المستخدم */
  function L(a, e) { return (window.QI && window.QI.lang !== 'ar' && e) ? e : a; }
  var KEY_REC = 'qapp2.recSel', KEY_SURA = 'qapp2.plSura';
  var DB = 'qapp2-audio', STORE = 'files', dbp = null;
  var audio = null, bar = null, tEl, sEl, pBtn, fill, nextBtn, closeBtn, curBlob = null;
  var reciters = null, ri = 0, sura = 1, ready = false;

  function T(k, v) { return window.QI ? QI.t(k, v) : k; }
  function pad3(n) { var s = String(n); return s.length === 1 ? '00' + s : (s.length === 2 ? '0' + s : s); }
  function digits() {
    try { var s = JSON.parse(localStorage.getItem('qapp2.set') || '{}'); if (window.QI && window.QI.lang && window.QI.lang !== 'ar') return 'lat'; return s.digits === 'lat' ? 'lat' : 'ar'; } catch (e) { return 'ar'; }
  }
  function arn(n) {
    var s = String(n);
    return digits() === 'ar' ? s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : s;
  }
  function suraName(n) {
    var a = window.QSURAS || [];
    if (a.length && a[n - 1] && a[n - 1].name) return L('سورة ','Surah ') + a[n - 1].name;
    var b = window.qSuras || [];
    if (b.length && b[n - 1]) return L('سورة ','Surah ') + b[n - 1];
    return L('سورة ','Surah ') + arn(n);
  }
  function reciter() { return reciters ? reciters[ri] : null; }
  function url() { var r = reciter(); return r ? r.s + pad3(sura) + '.mp3' : ''; }

  /* ---------- كاش التلاوات (نفس مخزن شاشة التلاوة) ---------- */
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
  function idbGet(key) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction(STORE, 'readonly').objectStore(STORE).get(key);
        t.onsuccess = function () { res(t.result || null); };
        t.onerror = function () { rej(t.error); };
      });
    });
  }
  function revoke() { if (curBlob) { try { URL.revokeObjectURL(curBlob); } catch (e) {} curBlob = null; } }

  /* ---------- الواجهة ---------- */
  function paint() {
    if (!bar) return;
    var r = reciter();
    if (tEl) tEl.textContent = suraName(sura);
    if (sEl) sEl.textContent = r ? r.n : '';
    if (pBtn) pBtn.textContent = (audio && !audio.paused) ? '❚❚' : '▶';
    if (pBtn) pBtn.setAttribute('aria-label', (audio && !audio.paused) ? T('pause', L('إيقاف مؤقت','Pause')) : T('play', L('تشغيل','Play')));
    if (nextBtn) nextBtn.disabled = sura >= 114;
  }
  function progress() {
    if (!fill || !audio || !audio.duration) return;
    fill.style.width = Math.min(100, (audio.currentTime / audio.duration) * 100) + '%';
  }
  function show() { if (bar) { bar.hidden = false; document.documentElement.classList.add('mpOn'); } }
  function hide() { if (bar) { bar.hidden = true; document.documentElement.classList.remove('mpOn'); } }

  function setSrc(autoplay) {
    var u = url();
    if (!u) return;
    revoke();
    idbGet(u).then(function (rec) {
      if (rec && rec.blob) { curBlob = URL.createObjectURL(rec.blob); audio.src = curBlob; }
      else audio.src = u;
      if (autoplay) play();
      else paint();
    }).catch(function () { audio.src = u; if (autoplay) play(); else paint(); });
  }
  function play() {
    var p = audio.play();
    if (p && p.catch) p.catch(function () { paint(); });
    /* إيقاف أي صوت مرة أخرى شغال (شاشة التلاوة أو التحفيظ) */
    var ra = document.getElementById('recAudio');
    if (ra && !ra.paused) { try { ra.pause(); } catch (e) {} }
    if (window.QH && QH.stop) { try { QH.stop(); } catch (e) {} }
  }

  function open(n, autoplay) {
    if (n) sura = Math.min(114, Math.max(1, +n || 1));
    try { localStorage.setItem(KEY_SURA, String(sura)); } catch (e) {}
    show();
    if (!ready) { load(); return; }
    setSrc(autoplay !== false);
  }
  function toggle() {
    if (!audio) return;
    if (audio.paused) play(); else audio.pause();
  }
  function next() { if (sura < 114) open(sura + 1, true); }
  function prev() { if (sura > 1) open(sura - 1, true); }
  function stop() { if (audio) { try { audio.pause(); } catch (e) {} } hide(); }

  function load() {
    fetch('data/reciters.json').then(function (r) { return r.json(); }).then(function (d) {
      reciters = d.reciters || [];
      try { ri = Math.min(reciters.length - 1, Math.max(0, +localStorage.getItem(KEY_REC) || 0)); } catch (e) { ri = 0; }
      try { sura = Math.min(114, Math.max(1, +localStorage.getItem(KEY_SURA) || (window.qSuraNow || 1))); } catch (e) {}
      ready = true;
      setSrc(true);
    }).catch(function () {});
  }

  function init() {
    bar = document.getElementById('miniPl');
    if (!bar) return;
    tEl = document.getElementById('mpTitle');
    sEl = document.getElementById('mpSub');
    pBtn = document.getElementById('mpToggle');
    fill = document.getElementById('mpFill');
    nextBtn = document.getElementById('mpNext');
    closeBtn = document.getElementById('mpClose');
    audio = document.getElementById('mpAudio') || new Audio();
    audio.preload = 'none';
    audio.addEventListener('play', function () { show(); paint(); });
    audio.addEventListener('pause', paint);
    audio.addEventListener('ended', function () { if (sura < 114) open(sura + 1, true); else { paint(); hide(); } });
    audio.addEventListener('timeupdate', progress);
    pBtn.addEventListener('click', toggle);
    if (nextBtn) nextBtn.addEventListener('click', next);
    if (closeBtn) closeBtn.addEventListener('click', function () { audio.pause(); hide(); });
    var listen = document.getElementById('btnListen');
    if (listen) listen.addEventListener('click', function () { open(window.qSuraNow || sura, true); });
    var rs = document.getElementById('recSel');
    if (rs) rs.addEventListener('change', function () {
      ri = +rs.value || 0;
      try { localStorage.setItem(KEY_REC, String(ri)); } catch (e) {}
      if (bar && !bar.hidden) setSrc(false);
    });
    var ra = document.getElementById('recAudio');
    if (ra) ra.addEventListener('play', function () { if (audio && !audio.paused) audio.pause(); });
    document.addEventListener('qi18n', paint);
    paint();
  }
  window.QP = { open: open, toggle: toggle, next: next, prev: prev, stop: stop, sura: function () { return sura; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ==== js/hifz.js ==== */
/* شاشة التحفيظ: تحدد المدى (من آية / إلى آية) وتسمع كل آية بالتكرار الذي تختاره،
   مع خيار إخفاء النص للحفظ من غير نظر.
   الصوت: تلاوة آية بآية من cdn.islamic.network (مشروع Al Quran Cloud المفتوح)،
   وتُنزَّل مرة واحدة وتُخزَّن على الجهاز فتعمل بعد ذلك دون اتصال. */
(function () {
  'use strict';
  var DB = 'qapp2-audio', STORE = 'files', dbp = null;
  var audio = null, curBlob = null;
  var suraSel, fromIn, toIn, repBox, hideBtn, txtEl, playBtn, stopBtn, progEl, doneBtn, edSel;
  var rep = 3, round = 1, pos = 0, seq = [], playing = false, hide = false;
  var EDITIONS = [
    { id: 'Alafasy_128kbps', ar: 'مشاري العفاسي', en: 'Alafasy' },
    { id: 'Husary_128kbps', ar: 'محمود الحصري', en: 'Husary' },
    { id: 'Abdul_Basit_Murattal_192kbps', ar: 'عبدالباسط عبدالصمد', en: 'Abdul Basit' },
    { id: 'Hudhaify_128kbps', ar: 'علي الحذيفي', en: 'Hudhaify' },
    { id: 'Minshawy_Murattal_128kbps', ar: 'محمد صديق المنشاوي', en: 'Minshawy' }
  ];
  var KEY_MEM = 'qapp2.mem';

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(ar, en) { return isAr() ? ar : en; }
  function digits() {
    try { var s = JSON.parse(localStorage.getItem('qapp2.set') || '{}'); if (window.QI && window.QI.lang && window.QI.lang !== 'ar') return 'lat'; return s.digits === 'lat' ? 'lat' : 'ar'; } catch (e) { return 'ar'; }
  }
  function arn(n) {
    var s = String(n);
    return digits() === 'ar' ? s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : s;
  }
  function gidx(s, a) { return window.qSuraStart ? 0 : 0; }
  function suras() { return (window.QSURAS || []); }

  /* ---------- كاش الصوت ---------- */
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
  function idbGet(key) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction(STORE, 'readonly').objectStore(STORE).get(key);
        t.onsuccess = function () { res(t.result || null); };
        t.onerror = function () { rej(t.error); };
      });
    });
  }
  function idbPut(key, val) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction(STORE, 'readwrite').objectStore(STORE).put(val, key);
        t.onsuccess = function () { res(true); };
        t.onerror = function () { rej(t.error); };
      });
    });
  }
  function edition() { return (edSel && edSel.value) || EDITIONS[0].id; }
  function pad3(n) { var s = String(n); return s.length === 1 ? '00' + s : (s.length === 2 ? '0' + s : s); }
  function ayahUrl(sura, aya) { return 'https://everyayah.com/data/' + edition() + '/' + pad3(sura) + pad3(aya) + '.mp3'; }

  /* ---------- المدى ---------- */
  function suraInfo(n) { return suras()[n - 1] || { ayas: 7, start: 0 }; }
  function clampRange() {
    var s = +suraSel.value || 1;
    var max = suraInfo(s).ayas;
    var f = Math.min(max, Math.max(1, +fromIn.value || 1));
    var t = Math.min(max, Math.max(f, +toIn.value || f));
    fromIn.max = max; toIn.max = max;
    if (+fromIn.value !== f) fromIn.value = f;
    if (+toIn.value !== t) toIn.value = t;
    return { s: s, f: f, t: t, start: suraInfo(s).start };
  }
  function buildSeq() {
    var r = clampRange();
    seq = [];
    for (var i = r.f; i <= r.t; i++) seq.push({ s: r.s, a: i, g: r.start + i - 1 });
    return r;
  }

  /* ---------- رسم النص ---------- */
  function renderText() {
    var r = buildSeq();
    var html = '';
    for (var i = 0; i < seq.length; i++) {
      var it = seq[i];
      var txt = (window.AYTEXT && window.AYTEXT[it.g]) || '';
      html += '<p class="hzay' + (hide ? ' hid' : '') + '" data-g="' + it.g + '">' + txt +
        ' <span class="num">' + L('الآية ', 'Ayah ') + arn(it.a) + '</span></p>';
    }
    txtEl.innerHTML = html;
    if (!seq.length) txtEl.innerHTML = '<p class="hznone">' + L('اختر مدى صحيحًا', 'Pick a valid range') + '</p>';
    paintProg();
  }
  function paintProg() {
    if (!progEl) return;
    if (!seq.length) { progEl.textContent = ''; return; }
    progEl.textContent = L('الدورة ' + arn(Math.min(round, rep)) + ' من ' + arn(rep) + ' · الآية ' + arn(Math.min(pos + 1, seq.length)) + ' من ' + arn(seq.length),
      'Round ' + Math.min(round, rep) + ' of ' + rep + ' · ayah ' + Math.min(pos + 1, seq.length) + ' of ' + seq.length);
  }
  function markCur(g) {
    if (!txtEl) return;
    var prev = txtEl.querySelector('.hzay.cur');
    if (prev) prev.classList.remove('cur');
    var el = txtEl.querySelector('.hzay[data-g="' + g + '"]');
    if (el) { el.classList.add('cur'); if (el.scrollIntoView) el.scrollIntoView({ block: 'nearest' }); }
  }

  /* ---------- التشغيل ----------
     الآيات مقاطع منفصلة، فلو حمّلنا كل آية في لحظة انتهاء الآية السابقة يحدث فاصل مسموع.
     الحل: عنصران صوتيان بالتبادل — أحدهما يعمل والآخر يُحمَّل عليه الآية التالية قبل الشيء إليها،
     فلحظة ما الأولى تخلص بنشغّل المرة أخرىة فورًا من غير ما نستنى تحميل. */
  var elA = null, elB = null, curEl = null, preMap = {}, objUrls = [];
  function keyOf(it) { return 'ay:' + edition() + ':' + pad3(it.s) + pad3(it.a); }
  function otherEl(el) { return el === elA ? elB : elA; }
  function mkEl() { var a = document.createElement('audio'); a.preload = 'auto'; a.setAttribute('playsinline', ''); return a; }
  function srcFor(it) {
    var k = keyOf(it);
    if (preMap[k]) return preMap[k];
    var net = ayahUrl(it.s, it.a);
    preMap[k] = new Promise(function (res) {
      idbGet(k).then(function (rec) {
        if (rec && rec.blob) { var u = URL.createObjectURL(rec.blob); objUrls.push(u); res(u); return; }
        return fetch(net).then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.blob(); })
          .then(function (b) {
            if (!b || !b.size) { res(net); return; }
            try { idbPut(k, { blob: b, size: b.size, ts: Date.now() }); } catch (e) {}
            var u2 = URL.createObjectURL(b); objUrls.push(u2); res(u2);
          });
      }).catch(function () { res(net); });
    });
    return preMap[k];
  }
  function loadInto(el, it) {
    var k = keyOf(it);
    return srcFor(it).then(function (u) {
      if (el.getAttribute('data-k') === k) return el;
      el.setAttribute('data-k', k);
      el.src = u;
      try { el.load(); } catch (e) {}
      return el;
    });
  }
  function peekNext() {
    var k = pos + 1;
    if (k >= seq.length) { if (round < rep) k = 0; else return null; }
    return seq[k] || null;
  }
  function wire(el) {
    el.addEventListener('ended', function () {
      if (!playing || el !== curEl) return;
      trace('ended');
      pos++;
      step();
    });
    el.addEventListener('playing', function () {
      if (el === curEl) trace('playing');
    });
    el.addEventListener('error', function () {
      if (!playing || el !== curEl) return;
      progEl.textContent = L('لا يوجد اتصال وهذا المقطع غير محمَّل — اتصل بالإنترنت مرة واحدة ليُحمَّل', 'No connection and this clip is not downloaded yet');
      playing = false; paintBtns();
    });
  }
  /* قياس الفاصل بين الآيات (للفحص فقط) */
  var gaps = [];
  function trace(ev) {
    if (ev === 'ended') gaps.push({ t: (window.performance || Date).now(), ev: 'ended' });
    else if (ev === 'playing' && gaps.length && gaps[gaps.length - 1].ev === 'ended') {
      gaps[gaps.length - 1].gap = Math.round((window.performance || Date).now() - gaps[gaps.length - 1].t);
    }
    window.__hzGaps = gaps;
  }
  function step() {
    if (!playing) return;
    if (round > rep) { finish(); return; }
    if (pos >= seq.length) { pos = 0; round++; if (round > rep) { finish(); return; } }
    var it = seq[pos];
    paintProg(); markCur(it.g);
    var el = curEl ? otherEl(curEl) : elA;
    curEl = el;
    loadInto(el, it).then(function () {
      if (!playing) return;
      var p = el.play();
      if (p && p.catch) p.catch(function () { playing = false; paintBtns(); });
      /* يُحمَّل المقطع التالي في العنصر الفارغ أثناء التشغيل */
      var nx = peekNext();
      if (nx) loadInto(otherEl(curEl), nx).catch(function () {});
    });
  }
  function start() {
    if (!window.AYTEXT) { txtEl.innerHTML = '<p class="hznone">' + L('بيانات الآيات قيد التحميل…', 'Ayah data is still loading…') + '</p>'; return; }
    buildSeq();
    if (!seq.length) return;
    round = 1; pos = 0; playing = true; paintBtns(); step();
  }
  function stop() {
    playing = false; paintBtns();
    [elA, elB].forEach(function (el) { if (el) { try { el.pause(); } catch (e) {} } });
  }
  function finish() { playing = false; paintBtns(); progEl.textContent = L('أتممت ' + arn(rep) + ' دورات على هذا المدى', 'Done: ' + rep + ' rounds'); }
  function paintBtns() {
    if (playBtn) playBtn.textContent = playing ? L('⏸ وقف مؤقت', '⏸ Pause') : L('▶ اسمع وكرّر', '▶ Listen & repeat');
    if (stopBtn) stopBtn.disabled = !playing;
  }

  /* ---------- سجل المحفوظ ---------- */
  function loadMem() { try { return JSON.parse(localStorage.getItem(KEY_MEM) || '[]'); } catch (e) { return []; } }
  function saveMem(r) {
    var all = loadMem();
    all = all.filter(function (x) { return !(x.s === r.s && x.f === r.f && x.t === r.t); });
    all.push({ s: r.s, f: r.f, t: r.t, at: Date.now(), rounds: rep });
    try { localStorage.setItem(KEY_MEM, JSON.stringify(all.slice(-300))); } catch (e) {}
  }

  /* ---------- التهيئة ---------- */
  function fillSuras() {
    var list = suras();
    if (!list.length) { setTimeout(fillSuras, 400); return; }
    suraSel.innerHTML = list.map(function (s, i) { return '<option value="' + (i + 1) + '">' + arn(i + 1) + '. ' + s.name + '</option>'; }).join('');
    var cur = window.qSuraNow || 1;
    suraSel.value = String(cur);
    fromIn.value = 1;
    toIn.value = Math.min(5, suraInfo(cur).ayas);
    renderText();
  }
  function init() {
    suraSel = document.getElementById('hzSura');
    if (!suraSel) return;
    fromIn = document.getElementById('hzFrom');
    toIn = document.getElementById('hzTo');
    repBox = document.getElementById('hzRep');
    hideBtn = document.getElementById('hzHide');
    txtEl = document.getElementById('hzText');
    playBtn = document.getElementById('hzPlay');
    stopBtn = document.getElementById('hzStop');
    progEl = document.getElementById('hzProg');
    doneBtn = document.getElementById('hzDone');
    edSel = document.getElementById('hzEd');
    elA = mkEl(); elB = mkEl(); wire(elA); wire(elB); curEl = null;

    if (edSel) {
      edSel.innerHTML = EDITIONS.map(function (e) { return '<option value="' + e.id + '">' + (isAr() ? e.ar : e.en) + '</option>'; }).join('');
    }
    fillSuras();
    suraSel.addEventListener('change', function () {
      var max = suraInfo(+suraSel.value).ayas;
      fromIn.value = 1; toIn.value = Math.min(5, max);
      stop(); renderText();
    });
    fromIn.addEventListener('change', function () { stop(); renderText(); });
    toIn.addEventListener('change', function () { stop(); renderText(); });
    repBox.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      rep = +b.getAttribute('data-rep') || 3;
      Array.prototype.forEach.call(repBox.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); });
      paintProg();
    });
    hideBtn.addEventListener('click', function () {
      hide = !hide;
      hideBtn.setAttribute('aria-pressed', hide ? 'true' : 'false');
      hideBtn.classList.toggle('on', hide);
      hideBtn.textContent = hide ? L('مخفية — اضغط على الآية لإظهارها', 'Hidden — tap an ayah to peek') : L('مقفول', 'Off');
      Array.prototype.forEach.call(txtEl.querySelectorAll('.hzay'), function (p) { p.classList.toggle('hid', hide); p.classList.remove('peek'); });
    });
    txtEl.addEventListener('click', function (e) {
      var p = e.target.closest('.hzay'); if (!p || !hide) return;
      p.classList.add('peek');
    });
    playBtn.addEventListener('click', function () { if (playing) stop(); else start(); });
    stopBtn.addEventListener('click', stop);
    doneBtn.addEventListener('click', function () {
      var r = clampRange();
      saveMem(r);
      doneBtn.textContent = L('تم الحفظ ✓', 'Saved ✓');
      setTimeout(function () { doneBtn.textContent = L('حفظت المدى', 'Mark as memorized'); }, 1800);
    });
    document.addEventListener('qi18n', function () { if (txtEl) renderText(); });
    paintBtns();
  }
  window.QH = { stop: stop, isPlaying: function () { return playing; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ==== js/quiz.js ==== */
/* اختبار الحفظ — أسئلة من النص نفسه، أوفلاين بالكامل وبلا أي خدمة خارجية.
   الأنواع: أكمل الآية · الآية التالية · في أي سورة · الكلمة الناقصة · رتّب الآيات */
(function () {
  'use strict';
  var srcSel, startBtn, body, progEl;
  var pool = [], qs = [], qi = 0, score = 0, wrongs = [];
  var KEY_MEM = 'qapp2.mem', KEY_ERR = 'qapp2.err';

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(ar, en) { return isAr() ? ar : en; }
  function digits() {
    try { var s = JSON.parse(localStorage.getItem('qapp2.set') || '{}'); if (window.QI && window.QI.lang && window.QI.lang !== 'ar') return 'lat'; return s.digits === 'lat' ? 'lat' : 'ar'; } catch (e) { return 'ar'; }
  }
  function arn(n) {
    var s = String(n);
    return digits() === 'ar' ? s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : s;
  }
  function AY() { return window.AYTEXT || []; }
  function SURAS() { return window.QSURAS || []; }
  function gidx(s, a) { return SURAS()[s - 1].start + (a - 1); }
  function suraOf(g) { var S = SURAS(), i = 0; for (i = S.length - 1; i >= 0; i--) if (S[i].start <= g) return i + 1; return 1; }
  function ayaOf(g) { return g - SURAS()[suraOf(g) - 1].start + 1; }
  function norm(s) {
    return String(s).replace(/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640\u06DF-\u06E8]/g, '')
      .replace(/[ٱأإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[^\u0621-\u064A0-9 ]/g, '').replace(/\s+/g, ' ').trim();
  }
  function words(s) { return String(s).split(/\s+/).filter(Boolean); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function rnd(n) { return Math.floor(Math.random() * n); }

  /* ---------- المصادر ---------- */
  function memRanges() { try { return JSON.parse(localStorage.getItem(KEY_MEM) || '[]'); } catch (e) { return []; } }
  function buildPool(kind) {
    var out = [], i;
    if (kind === 'mem') {
      memRanges().forEach(function (r) {
        for (i = r.f; i <= r.t; i++) out.push(gidx(r.s, i));
      });
      if (!out.length) return [];
      if (out.length > 400) out = shuffle(out).slice(0, 400);
      return out;
    }
    if (kind === 'sura') {
      var s = window.qSuraNow || 1, su = SURAS()[s - 1];
      for (i = 0; i < su.ayas; i++) out.push(su.start + i);
      return out;
    }
    for (i = 0; i < AY().length; i++) out.push(i);
    return out;
  }

  /* ---------- بناء الأسئلة ---------- */
  function opts(correct, others, key) {
    var set = [correct], seen = {}; seen[key(correct)] = 1;
    shuffle(others).forEach(function (o) {
      if (set.length >= 4) return;
      var k = key(o);
      if (seen[k]) return;
      seen[k] = 1; set.push(o);
    });
    return shuffle(set);
  }
  function qComplete(g) {
    var w = words(AY()[g]);
    if (w.length < 4) return null;
    var cut = Math.max(2, Math.floor(w.length / 2));
    var head = w.slice(0, cut).join(' '), tail = w.slice(cut).join(' ');
    var others = [];
    for (var i = 0; i < 24; i++) {
      var g2 = rnd(AY().length), w2 = words(AY()[g2]);
      if (g2 === g || w2.length < 4) continue;
      var c2 = Math.max(2, Math.floor(w2.length / 2));
      others.push(w2.slice(c2).join(' '));
    }
    return { type: 'complete', g: g, prompt: L('كمّل الآية', 'Complete the ayah'), text: head + ' …', correct: tail,
      options: opts(tail, others, function (x) { return norm(x).slice(0, 40); }) };
  }
  function qNext(g) {
    if (g + 1 >= AY().length) return null;
    var nxt = words(AY()[g + 1]).slice(0, 5).join(' ');
    var others = [];
    for (var i = 0; i < 24; i++) { var g2 = rnd(AY().length - 1); others.push(words(AY()[g2]).slice(0, 5).join(' ')); }
    var head = words(AY()[g]).slice(0, 8).join(' ');
    return { type: 'next', g: g, prompt: L('ما الآية التي تليها؟', 'What comes next?'), text: head + ' …', correct: nxt,
      options: opts(nxt, others, function (x) { return norm(x).slice(0, 30); }) };
  }
  function qSura(g) {
    var s = suraOf(g);
    var others = [];
    for (var i = 0; i < 24; i++) others.push(SURAS()[rnd(SURAS().length)].name);
    var head = words(AY()[g]).slice(0, 7).join(' ');
    return { type: 'sura', g: g, prompt: L('هذه الآية في أي سورة؟', 'Which surah?'), text: head + ' …',
      correct: SURAS()[s - 1].name, options: opts(SURAS()[s - 1].name, others, function (x) { return x; }) };
  }
  function qMissing(g) {
    var w = words(AY()[g]);
    if (w.length < 5) return null;
    var at = 1 + rnd(w.length - 2);
    var correct = w[at], masked = w.slice(); masked[at] = '…';
    var others = [];
    for (var i = 0; i < 30; i++) {
      var w2 = words(AY()[rnd(AY().length)]);
      if (w2.length > 3) others.push(w2[rnd(w2.length)]);
    }
    return { type: 'missing', g: g, prompt: L('الكلمة الناقصة', 'Missing word'), text: masked.join(' '),
      correct: correct, options: opts(correct, others, function (x) { return norm(x); }) };
  }
  function qOrder(poolArr) {
    var g = pick(poolArr), s = suraOf(g), a = ayaOf(g);
    var su = SURAS()[s - 1], items = [];
    for (var i = 0; i < 4; i++) {
      var gi = su.start + a - 1 + i;
      if (gi >= su.start + su.ayas) break;
      items.push({ g: gi, t: words(AY()[gi]).slice(0, 6).join(' ') });
    }
    if (items.length < 3) return null;
    var shuffled = shuffle(items.slice());
    return { type: 'order', g: g, prompt: L('رتّب الآيات', 'Put the ayahs in order'), text: L('اضغط الآيات بالترتيب', 'Tap the ayahs in order'),
      items: shuffled, answer: items.map(function (x) { return x.g; }), picked: [] };
  }
  function makeQ(poolArr) {
    var makers = [qComplete, qNext, qSura, qMissing];
    for (var t = 0; t < 12; t++) {
      var g = pick(poolArr), q = null;
      var kind = rnd(5);
      if (kind === 4) q = qOrder(poolArr);
      else q = makers[kind](g);
      if (q) return q;
    }
    return null;
  }

  /* ---------- سجل الأخطاء ---------- */
  function logErr(g) {
    var all = [];
    try { all = JSON.parse(localStorage.getItem(KEY_ERR) || '[]'); } catch (e) { all = []; }
    var key = suraOf(g) + ':' + ayaOf(g), found = null;
    for (var i = 0; i < all.length; i++) if (all[i].k === key) { found = all[i]; break; }
    if (found) { found.n = (found.n || 1) + 1; found.at = Date.now(); }
    else all.push({ k: key, s: suraOf(g), a: ayaOf(g), n: 1, at: Date.now() });
    try { localStorage.setItem(KEY_ERR, JSON.stringify(all.slice(-200))); } catch (e) {}
  }

  /* ---------- العرض ---------- */
  function paint() {
    if (qi >= qs.length) { finish(); return; }
    var q = qs[qi];
    var html = '<div class="qzq"><span class="qzk">' + q.prompt + '</span>';
    html += '<p class="qzt">' + q.text + '</p></div>';
    if (q.type === 'order') {
      html += '<div class="qzopts qzorder">' + q.items.map(function (it, i) {
        return '<button data-i="' + i + '" data-g="' + it.g + '">' + it.t + '</button>';
      }).join('') + '</div>';
    } else {
      html += '<div class="qzopts">' + q.options.map(function (o, i) {
        return '<button data-i="' + i + '">' + o + '</button>';
      }).join('') + '</div>';
    }
    body.innerHTML = html;
    progEl.textContent = L('سؤال ' + arn(qi + 1) + ' من ' + arn(qs.length) + ' · صح ' + arn(score), 'Q ' + (qi + 1) + '/' + qs.length + ' · score ' + score);
    body.querySelectorAll('.qzopts button').forEach(function (b) { b.addEventListener('click', onClick); });
  }
  function onClick(e) {
    var q = qs[qi], btn = e.currentTarget, ok = false;
    if (q.type === 'order') {
      var g = +btn.getAttribute('data-g');
      var want = q.answer[q.picked.length];
      if (g === want) { btn.classList.add('ok'); btn.disabled = true; q.picked.push(g); }
      else { btn.classList.add('bad'); logErr(g); }
      if (q.picked.length === q.answer.length) {
        ok = true; score++;
        body.querySelectorAll('.qzopts button').forEach(function (x) { x.disabled = true; });
      } else return;
    } else {
      var val = btn.textContent;
      ok = norm(val) === norm(q.correct);
      body.querySelectorAll('.qzopts button').forEach(function (x) {
        x.disabled = true;
        if (norm(x.textContent) === norm(q.correct)) x.classList.add('ok');
      });
      if (!ok) { btn.classList.add('bad'); logErr(q.g); }
      else score++;
    }
    progEl.textContent = L('سؤال ' + arn(qi + 1) + ' من ' + arn(qs.length) + ' · صح ' + arn(score), 'Q ' + (qi + 1) + '/' + qs.length + ' · score ' + score);
    setTimeout(function () { qi++; paint(); }, ok ? 550 : 1100);
  }
  function finish() {
    var pct = Math.round(score / qs.length * 100);
    body.innerHTML = '<div class="qzend"><b>' + L('نتيجتك: ' + arn(score) + ' من ' + arn(qs.length) + ' (' + arn(pct) + '%)', 'Score ' + score + '/' + qs.length) + '</b>' +
      '<p>' + (pct >= 80 ? L('ما شاء الله، ثابت. كرّر غدًا على المدى نفسه.', 'Solid. Repeat tomorrow.') : L('راجع هذا المدى في شاشة التحفيظ ثم اختبر نفسك مرة أخرى.', 'Review this range in the memorization screen, then retest.')) + '</p>' +
      '<button id="qzAgain" class="primary">' + L('اختبار جديد', 'New test') + '</button></div>';
    progEl.textContent = '';
    var ag = document.getElementById('qzAgain');
    if (ag) ag.addEventListener('click', start);
  }
  function start() {
    var kind = srcSel.value;
    pool = buildPool(kind);
    if (pool.length < 3) {
      body.innerHTML = '<p class="hznone">' + L('لا يوجد مدى محفوظ بعد — سجّل مدى من شاشة التحفيظ، أو اختر «السورة الحالية».', 'No memorized range yet — save one from the memorization screen, or pick the current surah.') + '</p>';
      return;
    }
    qs = []; qi = 0; score = 0; wrongs = [];
    for (var i = 0; i < 6; i++) { var q = makeQ(pool); if (q) qs.push(q); }
    if (!qs.length) { body.innerHTML = '<p class="hznone">' + L('تعذّر بناء أسئلة من هذا المدى.', 'Cannot build questions from this range.') + '</p>'; return; }
    paint();
  }

  function init() {
    srcSel = document.getElementById('qzSrc');
    if (!srcSel) return;
    startBtn = document.getElementById('qzStart');
    body = document.getElementById('qzBody');
    progEl = document.getElementById('qzProg');
    startBtn.addEventListener('click', start);
    document.addEventListener('qi18n', function () { if (progEl) progEl.textContent = ''; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ==== js/mutash.js ==== */
/* متشابهات الآيات — تتولّد من نص المصحف نفسه على الجهاز، بلا أي خدمة خارجية.
   الفكرة: تُقسَّم كل آية مقاطع من ٣ كلمات، والآيات التي تشترك في مقاطع تظهر كمتشابهات. */
(function () {
  'use strict';
  var suraSel, ayaSel, listEl, noteEl;
  var index = null, building = false;

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(ar, en) { return isAr() ? ar : en; }
  function digits() {
    try { var s = JSON.parse(localStorage.getItem('qapp2.set') || '{}'); if (window.QI && window.QI.lang && window.QI.lang !== 'ar') return 'lat'; return s.digits === 'lat' ? 'lat' : 'ar'; } catch (e) { return 'ar'; }
  }
  function arn(n) {
    var s = String(n);
    return digits() === 'ar' ? s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : s;
  }
  function AY() { return window.AYTEXT || []; }
  function SURAS() { return window.QSURAS || []; }
  function suraOf(g) { var S = SURAS(), i = 0; for (i = S.length - 1; i >= 0; i--) if (S[i].start <= g) return i + 1; return 1; }
  function ayaOf(g) { return g - SURAS()[suraOf(g) - 1].start + 1; }
  function norm(s) {
    return String(s).replace(/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640\u06DF-\u06E8]/g, '')
      .replace(/[ٱأإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[^\u0621-\u064A0-9 ]/g, '').replace(/\s+/g, ' ').trim();
  }

  function build() {
    if (index || building) return index;
    building = true;
    index = {};
    var t = AY();
    for (var g = 0; g < t.length; g++) {
      var w = norm(t[g]).split(' ').filter(Boolean);
      if (w.length < 3) continue;
      var seen = {};
      for (var i = 0; i + 2 < w.length; i++) {
        var k = w[i] + ' ' + w[i + 1] + ' ' + w[i + 2];
        if (seen[k]) continue;
        seen[k] = 1;
        (index[k] || (index[k] = [])).push(g);
      }
    }
    building = false;
    return index;
  }
  function similar(g, limit) {
    var idx = build(); if (!idx) return [];
    var w = norm(AY()[g]).split(' ').filter(Boolean);
    var score = {}, seen = {};
    for (var i = 0; i + 2 < w.length; i++) {
      var k = w[i] + ' ' + w[i + 1] + ' ' + w[i + 2];
      if (seen[k]) continue;
      seen[k] = 1;
      var arr = idx[k] || [];
      if (arr.length > 40) continue;
      for (var j = 0; j < arr.length; j++) {
        var g2 = arr[j];
        if (g2 === g) continue;
        score[g2] = (score[g2] || 0) + 1;
      }
    }
    var out = Object.keys(score).map(function (k2) { return { g: +k2, n: score[k2] }; });
    out.sort(function (a, b) { return b.n - a.n; });
    out = out.filter(function (x) { return x.n >= 2; });
    return out.slice(0, limit || 10);
  }

  /* الفرق الآلي: الكلمات اللي في الآية المتشابهة ومش في الآية المختارة */
  function diffHTML(txt, baseWords) {
    var w = String(txt).split(/\s+/);
    var set = {};
    for (var i = 0; i < baseWords.length; i++) set[baseWords[i]] = 1;
    return w.map(function (x) {
      var n = norm(x);
      return (n && !set[n]) ? '<mark class="mtdiff">' + x + '</mark>' : x;
    }).join(' ');
  }
  var backG = null, cameFrom = false;

  function render() {
    if (!SURAS().length || !suraSel || !suraSel.value) return;
    var s = +suraSel.value || 1, a = +ayaSel.value || 1;
    var su = SURAS()[s - 1];
    var g = su.start + a - 1;
    listEl.innerHTML = '<p class="hznone">' + L('جارٍ البحث عن المتشابهات…', 'Looking for similar ayahs…') + '</p>';
    setTimeout(function () {
      if (!AY().length) {
        var w0 = window.__mtWait || (window.__mtWait = Date.now());
        if (Date.now() - w0 < 12000) { setTimeout(render, 350); return; }
        window.__mtWait = 0;
        listEl.innerHTML = '<p class="hznone">' + L('بيانات الآيات قيد التحميل…', 'Ayah data is still loading…') + '</p>';
        return;
      }
      window.__mtWait = 0;
      var res = similar(g, 12);
      var baseW = norm(AY()[g]).split(' ').filter(Boolean);
      var html = (cameFrom && backG !== null ? '<button class="mtback" id="mtBack">↩ ' + L('ارجع لمكاني', 'Back to my place') + '</button>' : '');
      html += '<div class="mtq"><b>' + L('الآية المختارة', 'Selected ayah') + '</b><p>' + (AY()[g] || '') + ' <span class="num">' + L('الآية ', 'Ayah ') + arn(a) + '</span></p></div>';
      if (!res.length) {
        html += '<p class="hznone">' + L('لا توجد آيات متشابهة معها في اللفظ.', 'No similar ayahs found.') + '</p>';
      } else {
        html += '<p class="mtnote">' + L('آيات يُشتبه في تشابهها أثناء الحفظ:', 'Ayahs easily confused with it:') + '</p>';
        html += res.map(function (x) {
          var s2 = suraOf(x.g), a2 = ayaOf(x.g);
          return '<button class="mtitem" data-g="' + x.g + '"><span class="mts">' + SURAS()[s2 - 1].name + ' · ' + arn(a2) + '</span><span class="mtt">' + diffHTML(AY()[x.g], baseW) + '</span></button>';
        }).join('');
      }
      listEl.innerHTML = html;
      var bk = document.getElementById('mtBack');
      if (bk) bk.addEventListener('click', function () {
        var gg = backG; backG = null; cameFrom = false;
        document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; });
        if (window.qGoAyah) window.qGoAyah(suraOf(gg), ayaOf(gg));
      });
      listEl.querySelectorAll('.mtitem').forEach(function (b) {
        b.addEventListener('click', function () {
          var gg = +b.getAttribute('data-g');
          document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; });
          if (window.qGoAyah) window.qGoAyah(suraOf(gg), ayaOf(gg));
        });
      });
    }, 30);
  }

  function fillSuras() {
    var S = SURAS();
    if (!S.length) { setTimeout(fillSuras, 400); return; }
    suraSel.innerHTML = S.map(function (s, i) { return '<option value="' + (i + 1) + '">' + arn(i + 1) + '. ' + s.name + '</option>'; }).join('');
    var cur = window.qSuraNow || 1;
    suraSel.value = String(cur);
    fillAyas();
  }
  function fillAyas() {
    var s = +suraSel.value || 1, n = SURAS()[s - 1].ayas;
    ayaSel.innerHTML = '';
    for (var i = 1; i <= n; i++) ayaSel.innerHTML += '<option value="' + i + '">' + arn(i) + '</option>';
    render();
  }
  function init() {
    suraSel = document.getElementById('mutSura');
    if (!suraSel) return;
    ayaSel = document.getElementById('mutAya');
    listEl = document.getElementById('mutList');
    noteEl = document.getElementById('mutNote');
    fillSuras();
    suraSel.addEventListener('change', fillAyas);
    ayaSel.addEventListener('change', render);
    document.addEventListener('qi18n', render);
  }
  window.QMUT = {
    open: function () { fillSuras(); },
    openAt: function (g, fromG) {
      if (!SURAS().length) { setTimeout(function () { window.QMUT.openAt(g, fromG); }, 400); return; }
      cameFrom = (fromG !== undefined);
      backG = cameFrom ? fromG : g;
      var s2 = suraOf(g), a2 = ayaOf(g);
      fillSuras();
      suraSel.value = String(s2);
      fillAyas();
      ayaSel.value = String(a2);
      render();
      if (window.openOnly) openOnly('#mutSheet'); else { var m = document.getElementById('mutSheet'); if (m) { m.hidden = false; m.classList.add('open'); } }
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ==== js/mem.js ==== */
/* خريطة المحفوظ + سجل الأخطاء: تقرأ مما سُجِّل في شاشة التحفيظ والاختبار،
   وكل شيء على الجهاز فقط. */
(function () {
  'use strict';
  var gridEl, statEl, rangesEl, errEl;
  var KEY_MEM = 'qapp2.mem', KEY_ERR = 'qapp2.err', WEEK = 7 * 86400000;

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(ar, en) { return isAr() ? ar : en; }
  function digits() {
    try { var s = JSON.parse(localStorage.getItem('qapp2.set') || '{}'); return s.digits === 'lat' ? 'lat' : 'ar'; } catch (e) { return 'ar'; }
  }
  function arn(n) {
    var s = String(n);
    return digits() === 'ar' ? s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : s;
  }
  function SURAS() { return window.QSURAS || []; }
  function gidx(s, a) { return SURAS()[s - 1].start + (a - 1); }
  function mem() { try { return JSON.parse(localStorage.getItem(KEY_MEM) || '[]'); } catch (e) { return []; } }
  function errs() { try { return JSON.parse(localStorage.getItem(KEY_ERR) || '[]'); } catch (e) { return []; } }

  function pageStart(p) {
    var P = window.QPAGES || [];
    if (!P.length || !P[p - 1]) return null;
    return gidx(P[p - 1].s, P[p - 1].a);
  }
  function statusOf(g) {
    if (g == null) return 'new';
    var best = null;
    mem().forEach(function (r) {
      var a = gidx(r.s, r.f), b = gidx(r.s, r.t);
      if (g >= a && g <= b) { if (!best || (r.at || 0) > (best.at || 0)) best = r; }
    });
    if (!best) return 'new';
    return (Date.now() - (best.at || 0) > WEEK) ? 'due' : 'fresh';
  }

  function render() {
    if (!gridEl) return;
    var P = window.QPAGES || [];
    if (!P.length) { setTimeout(render, 500); return; }
    var counts = { new: 0, due: 0, fresh: 0 }, html = '';
    for (var p = 1; p <= 604; p++) {
      var st = statusOf(pageStart(p));
      counts[st]++;
      html += '<button class="mpg ' + st + '" data-p="' + p + '" title="' + L(L('صفحة ','Page ') + arn(p), 'Page ' + p) + '">' + arn(p) + '</button>';
    }
    gridEl.innerHTML = html;
    statEl.innerHTML = '<span class="lg fresh"></span> ' + L(L('محفوظ ','Memorised ') + arn(counts.fresh), 'Fresh ' + counts.fresh) +
      ' · <span class="lg due"></span> ' + L('بحاجة إلى مراجعة ' + arn(counts.due), 'Due ' + counts.due) +
      ' · <span class="lg new"></span> ' + L(L('جديد ','New ') + arn(counts.new), 'New ' + counts.new);
    gridEl.querySelectorAll('.mpg').forEach(function (b) {
      b.addEventListener('click', function () {
        var pg = +b.getAttribute('data-p');
        document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; });
        if (window.qGoPage) window.qGoPage(pg);
      });
    });

    var R = mem().slice().sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
    rangesEl.innerHTML = R.length ? R.map(function (r, i) {
      var days = Math.floor((Date.now() - (r.at || 0)) / 86400000);
      var label = SURAS()[r.s - 1] ? SURAS()[r.s - 1].name : ('سورة ' + r.s);
      return '<button class="memrow" data-i="' + i + '"><b>' + label + ' · ' + L('من ' + arn(r.f) + L(' إلى ',' to ') + arn(r.t), r.f + '–' + r.t) + '</b>' +
        '<i>' + L(days === 0 ? L('اليوم','Today') : (L('قبل ','before ') + arn(days) + L(' يوم',' days')), days + 'd ago') + '</i></button>';
    }).join('') : '<p class="hznone">' + L('لم يُسجَّل أي مدى محفوظ بعد.', 'No memorized range saved yet.') + '</p>';
    rangesEl.querySelectorAll('.memrow').forEach(function (b) {
      b.addEventListener('click', function () {
        var r = R[+b.getAttribute('data-i')];
        document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; });
        if (window.qGoAyah) window.qGoAyah(r.s, r.f);
      });
    });

    var E = errs().slice().sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
    errEl.innerHTML = E.length ? E.slice(0, 40).map(function (e, i) {
      var label = SURAS()[e.s - 1] ? SURAS()[e.s - 1].name : ('سورة ' + e.s);
      return '<button class="memrow err" data-i="' + i + '"><b>' + label + ' · ' + L(L('آية ','Verse ') + arn(e.a), 'Ayah ' + e.a) + '</b>' +
        '<i>' + L('أخطأت ' + arn(e.n || 1) + ' مرة', (e.n || 1) + '× wrong') + '</i></button>';
    }).join('') : '<p class="hznone">' + L('لا توجد أخطاء مسجَّلة — لم تختبر نفسك بعد.', 'No mistakes logged yet.') + '</p>';
    errEl.querySelectorAll('.memrow').forEach(function (b) {
      b.addEventListener('click', function () {
        var e = E[+b.getAttribute('data-i')];
        document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; });
        if (window.qGoAyah) window.qGoAyah(e.s, e.a);
      });
    });
  }

  function init() {
    gridEl = document.getElementById('memGrid');
    if (!gridEl) return;
    statEl = document.getElementById('memStat');
    rangesEl = document.getElementById('memRanges');
    errEl = document.getElementById('memErrs');
    render();
    document.addEventListener('qi18n', render);
  }
  window.QMEM = { refresh: render };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ==== js/tasme.js ==== */
/* التسميع: نموذج اختياري يُنزَّل عند الطلب لتحليل التلاوة على الجهاز. */
(function () {
  'use strict';
  var LIB = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2';
  var MODELS = {
    light: { id: 'Sharjeelbaig/whisper-tiny-ar-quran-onnx', revision: 'cd93bdec117adc2f84d6c4ab91c10164a2e9bee9', bytes: 63059777 },
    full: { id: 'nael239/tasme3-whisper-base-ar-quran-web', revision: 'de82316c38fe2a9f03217aad7eb5865877cc0899', bytes: 103452849 }
  };
  var libP = null, pipeP = null, asr = null, activeModel = null, analysing = false;

  function lib() {
    if (libP) return libP;
    libP = import(LIB).then(function (m) {
      var env = m.env;
      env.allowLocalModels = false;
      env.useBrowserCache = true;
      try { env.backends.onnx.wasm.numThreads = 1; } catch (e) {}
      try { env.backends.onnx.wasm.proxy = false; } catch (e) {}
      return m;
    }).catch(function (err) { libP = null; throw err; });
    return libP;
  }
  function model(kind, onProgress) {
    if (!Object.prototype.hasOwnProperty.call(MODELS, kind)) return Promise.reject(new Error('Unknown model'));
    if (asr && activeModel === kind) return Promise.resolve(asr);
    if (pipeP || analysing) return Promise.reject(new Error('Model in use'));
    var asset = MODELS[kind], old = asr;
    asr = null; activeModel = null;
    pipeP = Promise.resolve().then(function () { if (old) return old.dispose(); }).then(lib).then(function (m) {
      return m.pipeline('automatic-speech-recognition', asset.id, {
        revision: asset.revision,
        dtype: { encoder_model: kind === 'light' ? 'fp32' : 'q8', decoder_model_merged: 'q8' },
        device: 'wasm',
        progress_callback: function (p) { if (onProgress) onProgress(p); }
      });
    }).then(function (p) { asr = p; activeModel = kind; return p; })
      .finally(function () { pipeP = null; });
    return pipeP;
  }

  /* ---------- تحويل الصوت ---------- */
  function resample(buf, from, to) {
    if (from === to) return buf;
    var ratio = to / from, n = Math.round(buf.length * ratio), out = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      var x = i / ratio, i0 = Math.floor(x), i1 = Math.min(buf.length - 1, i0 + 1), f = x - i0;
      out[i] = buf[i0] * (1 - f) + buf[i1] * f;
    }
    return out;
  }
  function decodeTo16k(arrayBuffer) {
    var AC = window.AudioContext || window.webkitAudioContext;
    var ctx = new AC();
    return ctx.decodeAudioData(arrayBuffer.slice(0)).then(function (audio) {
      var ch = audio.numberOfChannels > 1 ? 2 : 1;
      var data;
      if (ch === 1) data = audio.getChannelData(0).slice(0);
      else {
        var a = audio.getChannelData(0), b = audio.getChannelData(1);
        data = new Float32Array(a.length);
        for (var i = 0; i < a.length; i++) data[i] = (a[i] + b[i]) / 2;
      }
      var out = resample(data, audio.sampleRate, 16000);
      try { ctx.close(); } catch (e) {}
      return out;
    });
  }

  /* ---------- المقارنة ---------- */
  function normWords(t) {
    return String(t || '')
      .replace(/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640\u06DF-\u06E8\u0653-\u0655]/g, '')
      .replace(/[ٱأإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
      .replace(/[^\u0621-\u064A\s]/g, ' ')
      .replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  }
  function align(exp, got) {
    var n = exp.length, m = got.length;
    var d = [], i, j;
    for (i = 0; i <= n; i++) { d[i] = []; for (j = 0; j <= m; j++) d[i][j] = i === 0 ? j : (j === 0 ? i : 0); }
    for (i = 1; i <= n; i++) for (j = 1; j <= m; j++) {
      var cost = exp[i - 1] === got[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
    }
    var ops = [];
    i = n; j = m;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + (exp[i - 1] === got[j - 1] ? 0 : 1)) {
        ops.push({ t: exp[i - 1] === got[j - 1] ? 'ok' : 'sub', e: exp[i - 1], g: got[j - 1], i: i - 1 });
        i--; j--;
      } else if (i > 0 && d[i][j] === d[i - 1][j] + 1) { ops.push({ t: 'miss', e: exp[i - 1], i: i - 1 }); i--; }
      else { ops.push({ t: 'extra', g: got[j - 1] }); j--; }
    }
    return ops.reverse();
  }

  function compare(expectedText, heardText) {
    var exp = normWords(expectedText), got = normWords(heardText);
    var ops = align(exp, got);
    var ok = 0, sub = 0, miss = 0, extra = 0;
    ops.forEach(function (o) { if (o.t === 'ok') ok++; else if (o.t === 'sub') sub++; else if (o.t === 'miss') miss++; else extra++; });
    var pct = exp.length ? Math.round(ok / exp.length * 100) : 0;
    return { ops: ops, ok: ok, sub: sub, miss: miss, extra: extra, pct: pct, words: exp.length };
  }

  function transcribe(f32) {
    if (!asr || analysing) return Promise.reject(new Error('Model not ready'));
    analysing = true;
    return Promise.resolve().then(function () {
      return asr(f32, { language: 'ar', task: 'transcribe', chunk_length_s: 30, stride_length_s: 4, return_timestamps: false });
    }).then(function (out) { return (out && out.text) || ''; }).finally(function () { analysing = false; });
  }

  window.QTS = {
    ready: function () { return activeModel; },
    bytes: function (kind) { return MODELS[kind].bytes; },
    transcribe: transcribe,
    decode: decodeTo16k,
    compare: compare,
    load: model,
    norm: normWords
  };
})();

/* ==== js/tasmeui.js ==== */
/* واجهة التسميع: تسجيل صوتك، تفريغ على الجهاز، ومقارنة بنص الآية. */
(function () {
  'use strict';
  var intro, rec, bar, fill, prog, suraSel, fromIn, toIn, txtEl, recBtn, stateEl, resEl, choices, skip, useLabel, switchBtn;
  var mediaRec = null, recording = false, pendingMic = false, analysing = false, loading = false, t0 = 0, timer = null, runId = 0, discard = false;

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(ar, en) { return isAr() ? ar : en; }
  function digits() {
    try { var s = JSON.parse(localStorage.getItem('qapp2.set') || '{}'); return isAr() && s.digits !== 'lat' ? 'ar' : 'lat'; } catch (e) { return isAr() ? 'ar' : 'lat'; }
  }
  function arn(n) {
    var s = String(n);
    return digits() === 'ar' ? s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : s;
  }
  function SURAS() { return window.QSURAS || []; }
  function AY() { return window.AYTEXT || []; }
  function gidx(s, a) { return SURAS()[s - 1].start + (a - 1); }
  function range() {
    var s = +suraSel.value || 1, su = SURAS()[s - 1];
    if (!su) return null;
    var f = Math.max(1, Math.min(su.ayas, Math.floor(+fromIn.value || 1)));
    var t = Math.max(f, Math.min(su.ayas, Math.floor(+toIn.value || f)));
    return {s:s, f:f, t:t, su:su};
  }
  function expectedText() {
    var r = range(); if (!r) return '';
    var out = [];
    for (var a = r.f; a <= r.t; a++) out.push(AY()[gidx(r.s, a)]);
    return out.join(' ');
  }
  function paintText() {
    var r = range(); if (!r) return;
    fromIn.max = r.su.ayas; toIn.max = r.su.ayas;
    fromIn.value = r.f; toIn.value = r.t;
    var html = '';
    for (var a = r.f; a <= r.t; a++) {
      html += '<p class="hzay">' + AY()[gidx(r.s, a)] + ' <span class="num">' + L('الآية ', 'Ayah ') + arn(a) + '</span></p>';
    }
    txtEl.innerHTML = html;
  }

  function showProgress(p) {
    if (!bar) return;
    if (p == null) { bar.hidden = true; return; }
    bar.hidden = false; fill.style.width = Math.max(2, Math.min(100, p)) + '%';
  }
  function choice() {
    intro.hidden = false;
    rec.hidden = true;
  }
  function open() { if (window.QTS.ready()) enter(); else choice(); }
  function download(kind) {
    if (loading || analysing) return;
    loading = true;
    choices.forEach(function (b) { b.disabled = true; });
    var files = {}, prev = -1;
    prog.textContent = L('جارٍ تجهيز ملفات التشغيل…', 'Preparing the runtime…');
    window.QTS.load(kind, function (p) {
      if (!p || !/\.onnx$/.test(p.file || '')) return;
      if (p.status === 'progress' && p.loaded >= 0) files[p.file] = p.loaded;
      var loaded = Object.keys(files).reduce(function (sum, name) { return sum + files[name]; }, 0);
      var pct = Math.max(0, Math.min(99, Math.round(loaded / window.QTS.bytes(kind) * 100)));
      if (pct <= prev || !pct) return;
      prev = pct;
      showProgress(pct);
      prog.textContent = L('تنزيل النموذج: ' + arn(pct) + '٪', 'Model download: ' + pct + '%');
    }).then(function () {
      prog.textContent = '';
      if (!document.getElementById('tsmSheet').hidden) enter();
    }).catch(function (e) {
      console.warn('Recitation model unavailable', e);
      prog.textContent = L('تعذّر تجهيز النموذج. تحقّق من الاتصال والمساحة المتاحة، أو تابع دون تنزيل.', 'Could not prepare the model. Check your connection and available storage, or continue without downloading.');
    }).finally(function () {
      showProgress(null);
      choices.forEach(function (b) { b.disabled = false; });
      loading = false;
    });
  }

  function enter() {
    if (!SURAS().length) return;
    intro.hidden = true;
    rec.hidden = false;
    var kind = window.QTS.ready();
    useLabel.textContent = kind === 'light' ? L('النموذج المستخدم: الخفيف', 'Current model: light') : L('النموذج المستخدم: الأكبر', 'Current model: larger');
    if (!suraSel.options.length) {
      suraSel.innerHTML = SURAS().map(function (s, i) { return '<option value="' + (i + 1) + '">' + arn(i + 1) + '. ' + s.name + '</option>'; }).join('');
      suraSel.value = String(window.qSuraNow || 1);
      fromIn.value = 1; toIn.value = 1;
      paintText();
    }
  }

  function startRec() {
    if (recording || pendingMic || analysing || !window.QTS.ready()) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      stateEl.textContent = L('هذا المتصفح لا يدعم الميكروفون.', 'Microphone not supported here.');
      return;
    }
    var id = ++runId, exp = expectedText(), chunks = [];
    var stream;
    pendingMic = true; discard = false;
    switchBtn.disabled = true;
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then(function (st) {
      stream = st;
      if (id !== runId || document.getElementById('tsmSheet').hidden) {
        stream.getTracks().forEach(function (t) { t.stop(); });
        return;
      }
      try { mediaRec = new MediaRecorder(stream, { mimeType: 'audio/webm' }); } catch (e) { mediaRec = new MediaRecorder(stream); }
      mediaRec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
      mediaRec.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        if (id === runId && !discard && chunks.length) run(new Blob(chunks, { type: mediaRec.mimeType }), exp, id);
        else if (!analysing && !recording && !pendingMic) { switchBtn.disabled = false; recBtn.disabled = false; }
      };
      mediaRec.start();
      recording = true; t0 = Date.now();
      recBtn.textContent = L('أوقف التسجيل وحلّل التلاوة', 'Stop and check');
      recBtn.classList.add('rec');
      timer = setInterval(function () {
        var s = Math.floor((Date.now() - t0) / 1000);
        stateEl.textContent = L('مدة التسجيل: ' + arn(s) + ' ثانية', 'Recording time: ' + s + 's');
        if (s >= 120) stopRec();
      }, 300);
    }).catch(function () {
      if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
      if (id === runId) stateEl.textContent = L('يلزم إذن الميكروفون لتسجيل التلاوة.', 'Microphone permission is needed to record.');
    }).finally(function () {
      pendingMic = false;
      if (!recording && !analysing) switchBtn.disabled = false;
    });
  }
  function stopRec() {
    if (!recording) return;
    recording = false;
    clearInterval(timer);
    recBtn.textContent = L('ابدأ التسميع', 'Start reciting');
    recBtn.classList.remove('rec');
    recBtn.disabled = true;
    try { mediaRec.stop(); } catch (e) { recBtn.disabled = false; switchBtn.disabled = false; }
  }
  function close() {
    runId++; discard = true;
    stopRec();
    stateEl.textContent = '';
  }
  function run(blob, exp, id) {
    if (analysing || !window.QTS.ready()) return;
    analysing = true; recBtn.disabled = true; switchBtn.disabled = true;
    stateEl.textContent = L('جارٍ تحليل التلاوة على جهازك…', 'Checking the recitation on your device…');
    resEl.innerHTML = '';
    blob.arrayBuffer().then(window.QTS.decode).then(window.QTS.transcribe).then(function (text) {
      if (id !== runId) return;
      render(window.QTS.compare(exp, text), text);
      stateEl.textContent = '';
    }).catch(function (e) {
      console.warn('Could not analyse recording', e);
      if (id === runId) stateEl.textContent = L('تعذّر تحليل التسجيل. حاول مرة أخرى.', 'Could not check the recording. Try again.');
    }).finally(function () { analysing = false; recBtn.disabled = false; switchBtn.disabled = false; });
  }
  function escapeText(text) {
    return String(text).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; });
  }
  function render(cmp, heard) {
    var html = '<div class="tsmscore"><b>' + arn(cmp.pct) + '%</b><span>' + L('مطابقة الكلمات آليًا', 'Automated word match') + '</span></div>';
    html += '<p class="tsmwords">' + cmp.ops.map(function (o) {
      if (o.t === 'ok') return '<span class="w ok">' + o.e + '</span>';
      if (o.t === 'sub') return '<span class="w sub" title="' + L('سمعت: ', 'heard: ') + o.g + '">' + o.e + '</span>';
      if (o.t === 'miss') return '<span class="w miss">' + o.e + '</span>';
      return '';
    }).join(' ') + '</p>';
    html += '<p class="tsmlegend">' + L('الأحمر: كلمة اختلفت عما تعرّف عليه التطبيق. البرتقالي: كلمة لم يتعرّف عليها. الكلمات التي التقطها: «', 'Red: a word differs from what the app recognized. Orange: a word was not recognized. The app heard: «') + escapeText(heard || '…') + '»</p>';
    resEl.innerHTML = html;
  }

  function init() {
    intro = document.getElementById('tsmIntro');
    if (!intro) return;
    rec = document.getElementById('tsmRec');
    bar = document.getElementById('tsmBar'); fill = document.getElementById('tsmFill');
    prog = document.getElementById('tsmProg');
    choices = Array.from(intro.querySelectorAll('[data-tsm-model]')); skip = document.getElementById('tsmSkip');
    switchBtn = document.getElementById('tsmSwitch'); useLabel = document.getElementById('tsmUsing');
    suraSel = document.getElementById('tsmSura'); fromIn = document.getElementById('tsmFrom'); toIn = document.getElementById('tsmTo');
    txtEl = document.getElementById('tsmText'); recBtn = document.getElementById('tsmRecBtn');
    stateEl = document.getElementById('tsmState'); resEl = document.getElementById('tsmResult');
    choices.forEach(function (b) { b.addEventListener('click', function () { download(b.dataset.tsmModel); }); });
    skip.addEventListener('click', function () { if (window.QAPP) QAPP.closeAll(); });
    switchBtn.addEventListener('click', choice);
    recBtn.addEventListener('click', function () { if (recording) stopRec(); else startRec(); });
    suraSel.addEventListener('change', function () { fromIn.value = 1; toIn.value = 1; paintText(); });
    fromIn.addEventListener('change', paintText);
    toIn.addEventListener('change', paintText);
  }
  window.QTSIM = {
    open: open, close: close,
    runWithAudio: function (blob) { enter(); run(blob, expectedText(), ++runId); },
    runWithText: function (heard) { enter(); render(window.QTS.compare(expectedText(), heard), heard); }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ==== js/kids.js ==== */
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

/* ==== js/dl.js ==== */
/* تنزيل الصوت: المستخدم يختار سورة، يشوف الحجم قبل التنزيل، ينزّل مرة واحدة،
   والتطبيق يشتغل بعدها أوفلاين. ويُحسب الحجم دون تنزيل (HEAD). */
(function () {
  'use strict';
  var DB = 'qapp2-audio', STORE = 'files', dbp = null;
  var AYAH_EDS = [
    { id: 'Alafasy_128kbps', ar: 'مشاري العفاسي' },
    { id: 'Minshawy_Teacher_128kbps', ar: 'المنشاوي المعلّم' },
    { id: 'Husary_128kbps', ar: 'محمود الحصري' },
    { id: 'Abdul_Basit_Murattal_192kbps', ar: 'عبدالباسط عبدالصمد' }
  ];
  var fulls = null, sura = 1, mode = 'surah', ed = AYAH_EDS[0].id, ri = 0;
  var busy = false, cancel = false, totals = {};
  var el = {};

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(a, e) { return isAr() ? a : e; }
  function digits() {
    try { var x = JSON.parse(localStorage.getItem('qapp2.set') || '{}'); if (window.QI && window.QI.lang && window.QI.lang !== 'ar') return 'lat'; return x.digits === 'lat' ? 'lat' : 'ar'; } catch (e) { return 'ar'; }
  }
  function arn(n) {
    var t = String(n);
    return digits() === 'ar' ? t.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : t;
  }
  function mb(b) { return (b / 1048576).toFixed(b > 10485760 ? 0 : 1).replace('.', isAr() ? '٫' : '.'); }
  function pad3(n) { var t = String(n); return t.length === 1 ? '00' + t : (t.length === 2 ? '0' + t : t); }
  function suras() { return window.QSURAS || []; }
  function info(n) { return suras()[n - 1] || null; }

  /* ---------- التخزين ---------- */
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

  /* ---------- الروابط ---------- */
  function fullReciter() { return fulls && fulls[ri] ? fulls[ri] : null; }
  function fullUrl(n) { var r = fullReciter(); return r ? r.s + pad3(n) + '.mp3' : ''; }
  function ayahUrl(n, a) { return 'https://everyayah.com/data/' + ed + '/' + pad3(n) + pad3(a) + '.mp3'; }
  function fullKey(n) { return fullUrl(n); }
  function ayahKey(n, a) { return 'ay:' + ed + ':' + pad3(n) + pad3(a); }

  function targets() {
    var inf = info(sura); if (!inf) return [];
    var out = [];
    if (mode === 'surah') { out.push({ key: fullKey(sura), url: fullUrl(sura) }); }
    else for (var a = 1; a <= inf.ayas; a++) out.push({ key: ayahKey(sura, a), url: ayahUrl(sura, a) });
    return out;
  }

  function headSize(url) {
    return fetch(url, { method: 'HEAD' }).then(function (r) {
      var n = +r.headers.get('content-length');
      return isFinite(n) ? n : 0;
    }).catch(function () { return 0; });
  }
  function pool(items, n, fn) {
    var i = 0, out = new Array(items.length);
    function worker() {
      if (cancel) return Promise.resolve();
      var k = i++;
      if (k >= items.length) return Promise.resolve();
      return fn(items[k], k).then(function (v) { out[k] = v; return worker(); });
    }
    var ps = [];
    for (var w = 0; w < Math.min(n, items.length); w++) ps.push(worker());
    return Promise.all(ps).then(function () { return out; });
  }

  function paintInfo(txt) { if (el.info) el.info.textContent = txt; }
  function paintProg(pct, txt) {
    if (!el.bar) return;
    if (pct == null) { el.bar.hidden = true; if (el.prog) el.prog.textContent = ''; return; }
    el.bar.hidden = false;
    if (el.fill) el.fill.style.width = Math.max(2, Math.min(100, pct)) + '%';
    if (el.prog) el.prog.textContent = txt || '';
  }

  function calcSize() {
    var list = targets();
    if (!list.length) return;
    cancel = false;
    paintProg(0, L('جارٍ حساب الحجم…', 'Checking size…'));
    var done = 0, sum = 0;
    return pool(list, 6, function (t) {
      return headSize(t.url).then(function (n) {
        sum += n; done++;
        paintProg((done / list.length) * 100, L('جارٍ حساب الحجم… ' + arn(done) + ' من ' + arn(list.length), 'Checking…'));
        return n;
      });
    }).then(function () {
      totals[key()] = sum;
      paintProg(null);
      paintInfo(L('الحجم: حوالي ' + mb(sum) + ' ميجا (بيانات تُنزَّل عندك). وبعد التنزيل يعمل دون اتصال.', 'About ' + mb(sum) + ' MB'));
    });
  }
  function key() { return mode + '|' + (mode === 'surah' ? (fullReciter() ? fullReciter().s : '') : ed) + '|' + sura; }

  function download() {
    if (busy) return;
    var list = targets();
    if (!list.length) return;
    busy = true; cancel = false;
    if (el.dl) el.dl.disabled = true;
    var done = 0, got = 0, failed = 0;
    paintProg(0, L('جارٍ التنزيل…', 'Downloading…'));
    pool(list, 3, function (t) {
      if (cancel) return Promise.resolve();
      return idbGet(t.key).then(function (rec) {
        if (rec && rec.blob && rec.blob.size) { got += rec.blob.size; done++; return; }
        return fetch(t.url).then(function (r) {
          if (!r.ok) throw new Error('http ' + r.status);
          return r.blob();
        }).then(function (b) {
          got += b.size; done++;
          return idbPut(t.key, { blob: b, size: b.size, ts: Date.now() });
        }).then(function () {
          paintProg((done / list.length) * 100, L('جارٍ التنزيل… ' + arn(done) + ' من ' + arn(list.length) + ' · ' + mb(got) + ' ميجا', 'Downloading…'));
        }).catch(function () { failed++; done++; });
      });
    }).then(function () {
      busy = false;
      if (el.dl) el.dl.disabled = false;
      paintProg(null);
      if (cancel) paintInfo(L('أُوقف التنزيل. وما نُزِّل بقي على الجهاز.', 'Stopped.'));
      else if (failed) paintInfo(L('انتهى التنزيل، لكن ' + arn(failed) + ' ملفًا لم تُنزَّل. أعد المحاولة.', 'Done with ' + failed + ' failed.'));
      else paintInfo(L('تم ✓ السورة محفوظة على الجهاز (' + mb(got) + ' ميجا) وتعمل دون اتصال.', 'Saved (' + mb(got) + ' MB)'));
      showCached();
    });
  }

  function showCached() {
    var list = targets();
    var hit = 0;
    return pool(list, 6, function (t) {
      return idbGet(t.key).then(function (r) { if (r && r.blob) hit++; });
    }).then(function () {
      if (!hit) return;
      paintInfo(L('محفوظ عندك بالفعل: ' + arn(hit) + ' من ' + arn(list.length) + ' ملف.', 'Already saved: ' + hit + '/' + list.length));
    });
  }

  function storageLine() {
    if (!navigator.storage || !navigator.storage.estimate) return;
    navigator.storage.estimate().then(function (e) {
      if (el.used) el.used.textContent = L('المساحة التي يستخدمها التطبيق: ' + mb(e.usage || 0) + ' ميجا', 'App storage: ' + mb(e.usage || 0) + ' MB');
    }).catch(function () {});
  }

  function paintSelectors() {
    if (el.sura && !el.sura.options.length) {
      el.sura.innerHTML = suras().map(function (s, i) { return '<option value="' + (i + 1) + '">' + arn(i + 1) + '. ' + s.name + '</option>'; }).join('');
      el.sura.value = String(sura);
    }
    if (el.rec && !el.rec.options.length && fulls) {
      el.rec.innerHTML = fulls.map(function (r, i) { return '<option value="' + i + '">' + r.n + '</option>'; }).join('');
      el.rec.value = String(ri);
    }
    if (el.ed && !el.ed.options.length) {
      el.ed.innerHTML = AYAH_EDS.map(function (x) { return '<option value="' + x.id + '">' + x.ar + '</option>'; }).join('');
      el.ed.value = ed;
    }
    if (el.recRow) el.recRow.hidden = mode !== 'surah';
    if (el.edRow) el.edRow.hidden = mode !== 'ayah';
  }

  function loadFulls() {
    if (fulls) return Promise.resolve(fulls);
    return fetch('data/reciters.json').then(function (r) { return r.json(); }).then(function (d) {
      fulls = d.reciters || []; return fulls;
    }).catch(function () { fulls = []; return fulls; });
  }

  function refresh() {
    paintSelectors();
    paintInfo(L('اختر السورة واضغط «احسب الحجم» لتعرف حجم التنزيل بالميجابايت.', 'Pick a surah then check the size.'));
    paintProg(null);
    storageLine();
  }

  function wire() {
    if (el.wired) return;
    el.wired = true;
    el.mode.addEventListener('change', function () { mode = el.mode.value; refresh(); });
    el.sura.addEventListener('change', function () { sura = +el.sura.value || 1; refresh(); });
    if (el.rec) el.rec.addEventListener('change', function () { ri = +el.rec.value || 0; refresh(); });
    if (el.ed) el.ed.addEventListener('change', function () { ed = el.ed.value; refresh(); });
    el.calc.addEventListener('click', function () { calcSize(); });
    el.dl.addEventListener('click', function () { download(); });
    el.stop.addEventListener('click', function () { cancel = true; paintInfo(L('جارٍ الإيقاف…', 'Stopping…')); });
  }

  window.QDL = {
    open: function (s) {
      el.mode = document.getElementById('dlMode');
      el.sura = document.getElementById('dlSura');
      el.rec = document.getElementById('dlRec');
      el.recRow = document.getElementById('dlRecRow');
      el.ed = document.getElementById('dlEd');
      el.edRow = document.getElementById('dlEdRow');
      el.calc = document.getElementById('dlCalc');
      el.dl = document.getElementById('dlGo');
      el.stop = document.getElementById('dlStop');
      el.info = document.getElementById('dlInfo');
      el.used = document.getElementById('dlUsed');
      el.bar = document.getElementById('dlBar');
      el.fill = document.getElementById('dlFill');
      el.prog = document.getElementById('dlProg');
      if (!el.mode) return;
      if (s) sura = s;
      else if (window.qSuraNow) sura = window.qSuraNow;
      loadFulls().then(function () { paintSelectors(); });
      wire();
      refresh();
    }
  };
})();

/* ==== js/qibla-live.js ==== */
/* بوصلة القبلة الحية — بتقرأ مستشعر الجهاز، بتلف القرص مع حركتك،
   وفيها معايرة يدوية وتحذير عند عدم استقرار المستشعر.
   كل الحساب على الجهاز، دون أي إرسال إلى أي جهة. */
(function () {
  'use strict';
  var K_CAL = 'qapp2.qcal';
  var sheet = null, live = null, ring = null, arrow = null;
  var heading = null, cal = 0, abs = false, samples = [], listening = false;
  var denied = false, supported = null, stalled = false, stallT = null;

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(a, e) { return isAr() ? a : e; }
  function ar(n) { return (window.QAPP && QAPP.ar) ? QAPP.ar(n) : String(n); }
  function toast(m) { if (window.QAPP && QAPP.toast) QAPP.toast(m); }
  function loadCal() { try { cal = +JSON.parse(localStorage.getItem(K_CAL) || '0') || 0; } catch (e) { cal = 0; } }
  function saveCal() { try { localStorage.setItem(K_CAL, JSON.stringify(cal)); } catch (e) {} }
  function qdeg() {
    try { var q = window.QAPP && QAPP.qibla ? QAPP.qibla() : null; return q ? q.deg : null; }
    catch (e) { return null; }
  }
  function norm(a) { a = a % 360; return a < 0 ? a + 360 : a; }

  /* ---------- قراءة المستشعر ---------- */
  function onOrient(e) {
    var h = null;
    if (typeof e.webkitCompassHeading === 'number' && !isNaN(e.webkitCompassHeading)) h = e.webkitCompassHeading;
    else if (e.absolute === true && typeof e.alpha === 'number') h = norm(360 - e.alpha);
    else if (typeof e.alpha === 'number' && abs !== true && h === null) h = norm(360 - e.alpha);
    if (h === null || isNaN(h)) return;
    abs = (e.absolute === true) || (typeof e.webkitCompassHeading === 'number');
    /* قفزة كبيرة في القراءة (الموبايل اتلف) = نبدأ عيّنات جديدة بدل ما نحسبها اضطراب */
    if (heading != null) { var jump = Math.abs(norm(h - heading)); if (jump > 60 && jump < 300) samples = []; }
    heading = h; stalled = false; if (stallT) { clearTimeout(stallT); stallT = null; }
    samples.push(h);
    if (samples.length > 14) samples.shift();
    paint();
  }

  function spread() {
    if (samples.length < 4) return 0;
    /* فرق الزوايا مع مراعاة الالتفاف حوالين ٠/٣٦٠ */
    var ref = samples[0], out = [];
    samples.forEach(function (s) { var d = norm(s - ref); if (d > 180) d -= 360; out.push(d); });
    var mn = Math.min.apply(null, out), mx = Math.max.apply(null, out);
    return mx - mn;
  }

  function start() {
    if (listening) return;
    if (!('DeviceOrientationEvent' in window)) { supported = false; paint(); return; }
    supported = true;
    window.addEventListener('deviceorientationabsolute', onOrient, true);
    window.addEventListener('deviceorientation', onOrient, true);
    listening = true;
    paint();
    /* لو الجهاز مش بيبعت أي قراءة خلال ٤ ثوانٍ، نقول للمستخدم بصراحة بدل زرار ميعلّمش */
    if (stallT) clearTimeout(stallT);
    stallT = setTimeout(function () {
      if (listening && heading == null) { stalled = true; paint(); }
    }, 4000);
  }
  function stop() {
    if (!listening) return;
    window.removeEventListener('deviceorientationabsolute', onOrient, true);
    window.removeEventListener('deviceorientation', onOrient, true);
    listening = false; samples = []; heading = null; stalled = false;
    if (stallT) { clearTimeout(stallT); stallT = null; }
  }

  function askIos() {
    var D = window.DeviceOrientationEvent;
    if (!D || typeof D.requestPermission !== 'function') { start(); return; }
    D.requestPermission().then(function (r) {
      if (r === 'granted') { denied = false; start(); }
      else { denied = true; paint(); }
    }).catch(function () { denied = true; paint(); });
  }

  /* ---------- الرسم ---------- */
  function paint() {
    if (!live) return;
    var q = qdeg();
    if (q == null) {
      live.innerHTML = '<p class="qmsg">' + L('اختر مدينتك أولًا من «مواقيت الصلاة» لنحسب اتجاه القبلة.',
        'Pick your city first so we can work out the qibla.') + '</p>';
      return;
    }
    var needPerm = (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === 'function' && !listening && !denied);
    var body = '';

    if (heading == null) {
      if (denied) body = '<p class="qwarn">' + L('الجهاز رفض إذن المستشعر. من إعدادات المتصفح اسمح بالحركة والاتجاه، وبعدها اضغط «تشغيل البوصلة».',
        'Motion access was refused. Allow motion & orientation in browser settings, then tap start.') + '</p>';
      else if (stalled) body = '<p class="qwarn">' + L('لم يرسل الجهاز قراءة من المستشعر. إذا كانت البوصلة لا تعمل لديك، فاستخدم الزاوية المكتوبة أعلاه مع أي بوصلة، أو حاول مرة أخرى.',
        'The device sent no sensor reading. Use the angle above with any compass, or try again.') + '</p>' +
        '<button type="button" class="qbtn primary" id="qStart">' + L('إعادة المحاولة', 'Try again') + '</button>';
      else if (supported === false) body = '<p class="qwarn">' + L('لا يوجد في هذا الجهاز مستشعر اتجاه، فلن تعمل البوصلة الحية. والزاوية أعلاه كافية: خذ الشمال من بوصلة أخرى وأدر الهاتف بالزاوية نفسها.',
        'No orientation sensor on this device. Use the angle above with any compass.') + '</p>';
      else if (needPerm) body = '<button type="button" class="qbtn primary" id="qStart">' + L('تشغيل البوصلة', 'Start compass') + '</button>';
      else body = '<button type="button" class="qbtn primary" id="qStart">' + L('تشغيل البوصلة', 'Start compass') + '</button>' +
        '<p class="qmsg">' + L('افتح البوصلة وأدر الهاتف، ويلتف السهم معك حتى يواجه القبلة.',
          'Start the compass and turn the phone; the arrow follows you to the qibla.') + '</p>';
    } else {
      var h = norm(heading - cal);
      var diff = norm(q - h);
      var side = diff <= 180 ? L('يمين', 'right') : L('شمال', 'left');
      var dshow = diff <= 180 ? diff : 360 - diff;
      var sp = spread();
      var shaky = sp > 22;
      body = '<div class="qrow"><span>' + L('اتجاه الجهاز', 'Heading') + '</span><b dir="ltr">' + ar(Math.round(h)) + '°</b></div>' +
        '<div class="qrow"><span>' + L('القبلة', 'Qibla') + '</span><b dir="ltr">' + ar(Math.round(q)) + '°</b></div>' +
        '<div class="qrow"><span>' + L('فرق عن القبلة', 'Off by') + '</span><b>' +
          (dshow < 2 ? L('على القبلة ✓', 'On target ✓') : (ar(Math.round(dshow)) + '° ' + side)) + '</b></div>' +
        (shaky ? '<p class="qwarn">' + L('المستشعر غير مستقر — حرّك الهاتف على شكل رقم ٨ عدة مرات، وابعد عن المعادن والآلات، ثم أعد المعايرة.',
          'Sensor is jumpy — wave the phone in a figure 8, away from metal, then calibrate.') + '</p>'
          : (abs ? '' : '<p class="qwarn">' + L('البوصلة نسبية لا مطلقة — اعتمد على المعايرة أدناه.',
            'Relative compass only — use the calibration below.') + '</p>')) +
        '<div class="qbtns">' +
          '<button type="button" class="qbtn" id="qCal">' + L('معايرة: الهاتف على الشمال', 'Calibrate: phone facing north') + '</button>' +
          '<button type="button" class="qbtn sm" id="qMinus">−٥°</button>' +
          '<button type="button" class="qbtn sm" id="qPlus">+٥°</button>' +
          '<button type="button" class="qbtn sm" id="qReset">' + L('تصفير', 'Reset') + '</button>' +
        '</div>' +
        '<p class="qmsg">' + L('إذا لم يكن السهم مضبوطًا: وجّه الهاتف نحو الشمال الحقيقي (بوصلة أخرى أو الشمس) واضغط «معايرة».',
          'If it reads wrong: point the phone at true north, then tap calibrate.') + '</p>';
    }
    live.innerHTML = body;

    if (ring) ring.style.transform = 'rotate(' + (-(heading == null ? 0 : norm(heading - cal))) + 'deg)';
    if (arrow) arrow.style.transform = 'rotate(' + (q - (heading == null ? 0 : norm(heading - cal))) + 'deg)';
    var dg = document.getElementById('qdeg'); if (dg) dg.hidden = (heading != null);
    var nt = sheet ? sheet.querySelector('.note') : null; if (nt) nt.hidden = (heading != null);

    var b;
    if ((b = live.querySelector('#qStart'))) b.addEventListener('click', function () { if (needPerm) askIos(); else start(); });
    if ((b = live.querySelector('#qCal'))) b.addEventListener('click', function () {
      if (heading == null) { toast(L('شغّل البوصلة أولًا', 'Start the compass first')); return; }
      cal = heading; saveCal(); paint(); toast(L('تمت المعايرة', 'Calibrated'));
    });
    if ((b = live.querySelector('#qMinus'))) b.addEventListener('click', function () { cal = norm(cal + 5); saveCal(); paint(); });
    if ((b = live.querySelector('#qPlus'))) b.addEventListener('click', function () { cal = norm(cal - 5); saveCal(); paint(); });
    if ((b = live.querySelector('#qReset'))) b.addEventListener('click', function () { cal = 0; saveCal(); paint(); toast(L('تم التصفير', 'Reset')); });
  }

  function init() {
    sheet = document.getElementById('qiblaSheet');
    if (!sheet) return;
    live = document.getElementById('qlive');
    ring = document.getElementById('qring');
    arrow = sheet.querySelector('.qarrow');
    loadCal();
    /* يُشغَّل المستشعر فقط والبوصلة مفتوحة، ويُوقَف عند إغلاقها (توفيرًا للبطارية) */
    new MutationObserver(function () {
      if (!sheet.hidden) { if (!listening && !denied) start(); paint(); }
      else stop();
    }).observe(sheet, { attributes: true, attributeFilter: ['hidden'] });
    document.addEventListener('qi18n', paint);
  }
  window.QQIBLA = { paint: paint };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ==== js/hcal.js ==== */
/* التقويم الهجري + المناسبات — حساب أم القرى على الجهاز.
   التواريخ حسابية، وقد تفرق يوم عن رؤية الهلال في بلدك.
   المناسبات هنا تواريخ في التقويم، لا فتاوى ولا أحكام. */
(function () {
  'use strict';
  var MONTHS = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة',
    'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
  var WD = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var WDS = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
  var OCC = [
    { m: 1, d: 1, t: 'رأس السنة الهجرية' },
    { m: 1, d: 9, t: 'يوم تاسوعاء' },
    { m: 1, d: 10, t: 'يوم عاشوراء' },
    { m: 3, d: 12, t: 'المولد النبوي' },
    { m: 7, d: 27, t: 'الإسراء والمعراج' },
    { m: 8, d: 15, t: 'ليلة النصف من شعبان' },
    { m: 9, d: 1, t: 'أول رمضان' },
    { m: 9, d: 27, t: 'ليلة القدر (يُرجّى)' },
    { m: 10, d: 1, t: 'عيد الفطر' },
    { m: 12, d: 8, t: 'يوم التروية' },
    { m: 12, d: 9, t: 'يوم عرفة' },
    { m: 12, d: 10, t: 'عيد الأضحى' },
    { m: 12, d: 11, t: 'أيام التشريق' },
    { m: 12, d: 12, t: 'أيام التشريق' },
    { m: 12, d: 13, t: 'أيام التشريق' }
  ];
  var sheet, body, anchor, todayH;

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(a, e) { return isAr() ? a : e; }
  function ar(n) { return (window.QAPP && QAPP.ar) ? QAPP.ar(n) : String(n); }
  function D(y, m, d) { var x = new Date(y, m, d, 12, 0, 0, 0); return x; }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12, 0, 0, 0); }
  function sameDay(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }

  function hpart(d) {
    try {
      var f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { year: 'numeric', month: 'numeric', day: 'numeric' });
      var p = {}; f.formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
      var y = parseInt(p.year, 10), m = parseInt(p.month, 10), dd = parseInt(p.day, 10);
      if (!y || !m || !dd) return null;
      return { y: y, m: m, d: dd };
    } catch (e) { return null; }
  }
  function monthFirst(h) {
    var t = new Date();
    var guess = addDays(D(t.getFullYear(), t.getMonth(), t.getDate()), -(h.d - 1));
    /* تصحيح لو الحدس طلع في شهر مرة أخرى (فروق الحساب) */
    for (var i = 0; i < 4; i++) {
      var g = hpart(guess);
      if (!g) return guess;
      if (g.m === h.m && g.y === h.y) return guess;
      guess = addDays(guess, (g.m === h.m ? (g.d > h.d ? -1 : 1) : (g.m > h.m ? -1 : 1)));
    }
    return guess;
  }
  function occOf(m, d) {
    for (var i = 0; i < OCC.length; i++) if (OCC[i].m === m && OCC[i].d === d) return OCC[i].t;
    if (d === 13 || d === 14 || d === 15) return 'الأيام البيض';
    return '';
  }
  function gregStr(d) {
    try {
      return new Intl.DateTimeFormat('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d);
    } catch (e) { return d.toDateString(); }
  }

  function render() {
    if (!body) return;
    if (!anchor) { todayH = hpart(new Date()) || { y: 1448, m: 7, d: 1 }; anchor = monthFirst(todayH); }
    var hy = hpart(anchor) || { y: 1448, m: 1, d: 1 };
    var today = new Date();
    var startWd = anchor.getDay();
    var cells = [];
    for (var i = 0; i < startWd; i++) cells.push(null);
    var d = anchor, guard = 0;
    while (guard++ < 40) {
      var h = hpart(d);
      if (!h || h.m !== hy.m || h.y !== hy.y) break;
      cells.push({ g: d, h: h });
      d = addDays(d, 1);
    }
    var dayCount = cells.filter(Boolean).length;
    var rows = '';
    for (var r = 0; r < cells.length; r += 7) {
      var week = cells.slice(r, r + 7);
      while (week.length < 7) week.push(null);
      rows += '<div class="hcw">' + week.map(function (c) {
        if (!c) return '<span class="hcd off"></span>';
        var isT = todayH && c.h.y === todayH.y && c.h.m === todayH.m && c.h.d === todayH.d && sameDay(c.g, today);
        var oc = occOf(c.h.m, c.h.d);
        return '<button type="button" class="hcd' + (isT ? ' today' : '') + (oc ? ' occ' : '') + '" data-g="' + c.g.toISOString() + '" aria-label="' + L('اليوم ', 'Day ') + ar(c.h.d) + '">' +
          '<b>' + ar(c.h.d) + '</b>' + (oc ? '<i></i>' : '') + '</button>';
      }).join('') + '</div>';
    }
    /* المناسبات القادمة */
    var up = [], dd = D(today.getFullYear(), today.getMonth(), today.getDate());
    for (var k = 0; k < 400 && up.length < 5; k++) {
      var hh = hpart(dd);
      if (hh) {
        var t = occOf(hh.m, hh.d);
        if (t && OCC.some(function (o) { return o.m === hh.m && o.d === hh.d; })) {
          up.push({ t: t, h: hh, g: dd });
        }
      }
      dd = addDays(dd, 1);
    }
    body.innerHTML =
      '<div class="hchead">' +
        '<button type="button" class="hcnav" id="hcPrev">›</button>' +
        '<div class="hctitle"><b>' + MONTHS[hy.m - 1] + ' ' + ar(hy.y) + ' هـ</b><i id="hcGreg">' +
          L('يبدأ ' + gregStr(anchor), 'Starts ' + gregStr(anchor)) + ' · ' + L(ar(dayCount) + ' يوم', dayCount + ' days') + '</i></div>' +
        '<button type="button" class="hcnav" id="hcNext">‹</button>' +
      '</div>' +
      '<div class="hcw hcwd">' + WD.map(function (w) { return '<span class="hcd hcwdn">' + WDS[WD.indexOf(w)] + '</span>'; }).join('') + '</div>' +
      rows +
      '<div class="hcday" id="hcDay">' +
        (todayH ? '<b>' + L('اليوم', 'Today') + ': ' + ar(todayH.d) + ' ' + MONTHS[todayH.m - 1] + ' ' + ar(todayH.y) + ' هـ</b>' +
          '<i>' + gregStr(today) + '</i>' : '') +
      '</div>' +
      '<button type="button" class="qbtn" id="hcToday">' + L('العودة إلى اليوم', 'Back to today') + '</button>' +
      '<div class="hcsec">' + L('المناسبات القادمة', 'Coming up') + '</div>' +
      '<div class="hcuplist">' + up.map(function (u) {
        return '<div class="hcup"><b>' + u.t + '</b><i>' + ar(u.h.d) + ' ' + MONTHS[u.h.m - 1] + ' ' + ar(u.h.y) + ' هـ · ' + gregStr(u.g) + '</i></div>';
      }).join('') + '</div>' +
      '<p class="note">' + L('التواريخ بحساب أم القرى وقد تفرق يوم عن رؤية الهلال عندك. والمناسبات هذه تواريخ في التقويم — أي عبادة أو حكم ترجع فيه لأهل العلم.',
        'Dates use the Umm al-Qura calendar and may differ by a day from local sighting. Occasions are calendar dates, not rulings.') + '</p>';

    body.querySelector('#hcPrev').addEventListener('click', function () { anchor = addDays(anchor, -1); anchor = monthFirst(hpart(anchor)); render(); });
    body.querySelector('#hcNext').addEventListener('click', function () {
      var d2 = anchor, g = 0;
      var mm = hpart(anchor);
      while (g++ < 40) { d2 = addDays(d2, 1); var h2 = hpart(d2); if (h2 && (h2.m !== mm.m || h2.y !== mm.y)) break; }
      anchor = monthFirst(hpart(d2)); render();
    });
    body.querySelector('#hcToday').addEventListener('click', function () { anchor = null; render(); });
    body.querySelectorAll('.hcd[data-g]').forEach(function (b) {
      b.addEventListener('click', function () {
        var gd = new Date(b.getAttribute('data-g'));
        var h = hpart(gd), oc = h ? occOf(h.m, h.d) : '';
        body.querySelectorAll('.hcd.sel').forEach(function (x) { x.classList.remove('sel'); });
        b.classList.add('sel');
        var out = body.querySelector('#hcDay');
        out.innerHTML = '<b>' + (h ? ar(h.d) + ' ' + MONTHS[h.m - 1] + ' ' + ar(h.y) + ' هـ' : '') + '</b>' +
          '<i>' + gregStr(gd) + '</i>' + (oc ? '<span class="hctag">' + oc + '</span>' : '');
      });
    });
  }

  function open() {
    document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; });
    sheet.hidden = false;
    render();
  }
  function init() {
    sheet = document.getElementById('hcalSheet');
    if (!sheet) return;
    body = document.getElementById('hcBody');
    var btn = document.querySelector('[data-more="hcal"]');
    if (btn) btn.addEventListener('click', open);
    var hh = document.getElementById('hHijri');
    if (hh) { hh.style.cursor = 'pointer'; hh.title = 'التقويم الهجري'; hh.addEventListener('click', open); }
    document.addEventListener('qi18n', render);
  }
  window.QHCAL = { open: open };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ==== js/badges.js ==== */
/* شارات الحفظ — كلها من بيانات الجهاز فقط: لا سيرفر، ولا مقارنة مع أحد، ولا لوحة صدارة.
   - الخاتمة الأولى: إتمام ختمة كاملة في «ختمة القرآن».
   - ٧ أيام متتالية: أفضل سلسلة أيام عمل (ختمة أو مراجعة).
   - حافظ ٥ أجزاء: خمسة أجزاء كاملة محفوظة (كل آية في الجزء داخل مدى محفوظ). */
(function () {
  'use strict';
  var K_MEM = 'qapp2.mem', K_KH = 'qapp2.khatma', K_LOG = 'qapp2.revlog';
  var DAY = 86400000;

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(a, e) { return isAr() ? a : e; }
  function ar(n) { return (window.QAPP && QAPP.ar) ? QAPP.ar(n) : String(n); }
  function read(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function suras() { return window.QSURAS || []; }

  /* فهرس الآية الأول في المصحف */
  function gstart(s) { var S = suras(); return S[s - 1] ? S[s - 1].start : 0; }
  function suraLen(s) {
    var S = suras();
    if (!S.length || !S[s - 1]) return 0;
    if (S[s]) return S[s].start - S[s - 1].start;
    return 6236 - S[s - 1].start;
  }

  /* مدى الآيات المحفوظة كأرقام عامة [من، إلى] */
  function memRanges() {
    var out = [];
    (read(K_MEM, []) || []).forEach(function (r) {
      if (!r || !r.s || !r.f || !r.t) return;
      var f = Math.max(1, r.f), t = Math.min(suraLen(r.s), r.t);
      if (!t || t < f) return;
      out.push([gstart(r.s) + f - 1, gstart(r.s) + t - 1]);
    });
    return out;
  }
  function memAyahs() {
    var seen = {}, n = 0;
    memRanges().forEach(function (p) { for (var i = p[0]; i <= p[1]; i++) if (!seen[i]) { seen[i] = 1; n++; } });
    return n;
  }
  /* عدد الأجزاء الكاملة المحفوظة */
  function completeJuz() {
    var J = (window.QJZ || {}).juz || [];
    if (!J.length) return 0;
    var rs = memRanges(), done = 0;
    for (var j = 0; j < J.length; j++) {
      var from = gstart(J[j][0]) + J[j][1] - 1;
      var to = (j + 1 < J.length) ? (gstart(J[j + 1][0]) + J[j + 1][1] - 2) : 6235;
      var full = true;
      for (var g = from; g <= to && full; g++) {
        var inside = false;
        for (var k = 0; k < rs.length; k++) { if (g >= rs[k][0] && g <= rs[k][1]) { inside = true; break; } }
        if (!inside) full = false;
      }
      if (full) done++;
      if (done >= 5) return done;
    }
    return done;
  }

  function khatma() { return read(K_KH, null) || {}; }
  function khatmaDone() { var k = khatma(); return (k.done || 0) >= 604 || (k.cursor || 1) >= 605; }

  function revStreak() {
    var lg = (read(K_LOG, []) || []).slice().sort(), s = 0, d = new Date();
    for (var i = 0; i < 400; i++) {
      var t = d.toISOString().slice(0, 10);
      if (lg.indexOf(t) >= 0) { s++; d = new Date(d.getTime() - DAY); }
      else if (i === 0) { d = new Date(d.getTime() - DAY); }
      else break;
    }
    return s;
  }
  function bestStreak() { return Math.max(khatma().best || 0, khatma().streak || 0, revStreak()); }

  function state() {
    return {
      khatma: { on: khatmaDone(), p: khatmaDone() ? 1 : 0, need: 1 },
      streak: { on: bestStreak() >= 7, p: Math.min(7, bestStreak()), need: 7 },
      juz: { on: completeJuz() >= 5, p: Math.min(5, completeJuz()), need: 5 }
    };
  }

  /* أيقونات SVG داخل الصفحة — لا رموز خطوط ولا إيموجي (الرمز البديل يظهر مربعًا/معينًا على بعض الأجهزة) */
  function starSVG(on) {
    return '<svg viewBox="0 0 24 24" width="30" height="30" focusable="false" aria-hidden="true">' +
      '<path d="M12 2.8l2.85 5.9 6.45.9-4.7 4.55 1.15 6.45L12 17.5l-5.75 3.1 1.15-6.45L2.7 9.6l6.45-.9z" ' +
      (on ? 'fill="#e6a91f" stroke="#a9824c" stroke-width="1.1" stroke-linejoin="round"'
          : 'fill="none" stroke="#8b9a93" stroke-width="1.7" stroke-linejoin="round"') + '/></svg>';
  }
  function checkSVG() {
    return '<svg viewBox="0 0 24 24" width="17" height="17" focusable="false" aria-hidden="true" style="vertical-align:-3px">' +
      '<path d="M4.5 12.5l4.6 4.6L19.5 6.7" fill="none" stroke="currentColor" stroke-width="2.6" ' +
      'stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function chip(key, title, sub, on, p, need, lockedMsg) {
    var prog = on
      ? '<span class="ok">' + checkSVG() + ' ' + L('مفتوحة', 'Earned') + '</span>'
      : L('مقفولة · ', 'Locked · ') + lockedMsg;
    return '<div class="bdg' + (on ? ' on' : ' lock') + '" data-badge="' + key + '">' +
      '<span class="bdgico">' + starSVG(on) + '</span>' +
      '<span class="bdgtxt"><b>' + title + '</b><i>' + sub + '</i><em>' + prog + '</em></span></div>';
  }

  function html() {
    var s = state();
    return '<div class="hcsec">' + L('شاراتي', 'My badges') + '</div>' +
      '<div class="bdgs">' +
      chip('khatma', L('الخاتمة الأولى', 'First completion'), L('ختمة كاملة من الغلاف إلى الغلاف', 'A full read cover to cover'),
        s.khatma.on, s.khatma.p, s.khatma.need,
        L('الختمة لم تكتمل بعد', 'the full read is not finished yet')) +
      chip('streak', L('٧ أيام متتالية', '7 days in a row'), L('سبعة أيام عمل متتابعة', 'Seven days of work in a row'),
        s.streak.on, s.streak.p, s.streak.need,
        L('الأيام المتبقية: ' + ar(7 - s.streak.p), (7 - s.streak.p) + ' days to go')) +
      chip('juz', L('حافظ ٥ أجزاء', 'Five juz memorised'), L('خمسة أجزاء كاملة محفوظة', 'Five complete juz memorised'),
        s.juz.on, s.juz.p, s.juz.need,
        L('الأجزاء المتبقية: ' + ar(5 - s.juz.p), (5 - s.juz.p) + ' juz to go')) +
      '</div>' +
      '<p class="bdgnote">' + L('الشارات تُحسب على جهازك وحده، ولا تُرسل ولا تُقارن بأحد.', 'Badges are computed on your device only. Nothing is sent or compared with anyone.') + '</p>';
  }

  window.QBADGES = { html: html, state: state, memAyahs: memAyahs, completeJuz: completeJuz, bestStreak: bestStreak, khatmaDone: khatmaDone };
})();

/* ==== js/review.js ==== */
/* جهذه المراجعة والتقارير — يبني جهذه مراجعة متباعد من المديات التي سجّلتها في التحفيظ،
   ويعرض تقرير التقدم. كل ذلك على الجهاز. */
(function () {
  'use strict';
  var K_MEM = 'qapp2.mem', K_REV = 'qapp2.rev', K_LOG = 'qapp2.revlog';
  var IV = [1, 3, 7, 14, 30, 60, 120]; /* أيام بين المراجعات */
  var sheet, body;
  var DAY = 86400000;

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(a, e) { return isAr() ? a : e; }
  function ar(n) { return (window.QAPP && QAPP.ar) ? QAPP.ar(n) : String(n); }
  function toast(m) { if (window.QAPP && QAPP.toast) QAPP.toast(m); }
  function read(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function today0() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); }
  function key(r) { return r.s + '-' + r.f + '-' + r.t; }
  function mem() { return read(K_MEM, []).filter(function (r) { return r && r.s && r.f && r.t; }); }
  function rev() { return read(K_REV, {}); }
  function log() { return read(K_LOG, []); }
  function suraName(s) { var S = window.QSURAS || []; return S[s - 1] ? S[s - 1].name : ('سورة ' + s); }

  function sync() {
    var m = mem(), r = rev(), ch = false;
    m.forEach(function (x) {
      var k = key(x);
      if (!r[k]) { r[k] = { st: 0, due: (x.at || Date.now()) + DAY, last: x.at || Date.now(), done: 0 }; ch = true; }
    });
    Object.keys(r).forEach(function (k) {
      if (!m.some(function (x) { return key(x) === k; })) { delete r[k]; ch = true; }
    });
    if (ch) write(K_REV, r);
    return r;
  }

  function markDone(k, good) {
    var r = sync(), e = r[k]; if (!e) return;
    if (good) { e.st = Math.min(IV.length - 1, (e.st || 0) + 1); e.done = (e.done || 0) + 1; }
    else { e.st = 0; }
    e.last = Date.now();
    e.due = today0() + IV[e.st] * DAY;
    write(K_REV, r);
    var lg = log(), t = new Date().toISOString().slice(0, 10);
    if (lg.indexOf(t) < 0) { lg.push(t); write(K_LOG, lg.slice(-400)); }
    render();
    toast(good ? L('سُجِّلت المراجعة', 'Review saved') : L('سنعيده من البداية غدًا', 'Back to the start tomorrow'));
  }

  function streak() {
    var lg = log().slice().sort(), s = 0, d = new Date();
    for (var i = 0; i < 400; i++) {
      var t = d.toISOString().slice(0, 10);
      if (lg.indexOf(t) >= 0) { s++; d = new Date(d.getTime() - DAY); }
      else if (i === 0) { d = new Date(d.getTime() - DAY); }
      else break;
    }
    return s;
  }

  function wireReport() {
    var b = document.getElementById('revImg');
    if (!b || b.__w) return;
    b.__w = 1;
    b.addEventListener('click', function () {
      if (!window.QIMG) { toast('غير جاهز'); return; }
      b.disabled = true;
      window.QIMG.report().then(function (out) {
        b.disabled = false;
        if (out) window.QIMG.deliver(out.blob, out.name);
      }).catch(function () { b.disabled = false; toast('تعذّر إنشاء التقرير'); });
    });
  }

  function render() {
    if (!body) return;
    wireReport();
    var r = sync(), m = mem(), t0 = today0();
    var due = [], soon = [];
    m.forEach(function (x) {
      var e = r[key(x)];
      if (!e) return;
      var item = { x: x, e: e };
      if (e.due <= t0 + DAY - 1) due.push(item);
      else if (e.due <= t0 + 7 * DAY) soon.push(item);
    });
    due.sort(function (a, b) { return a.e.due - b.e.due; });
    soon.sort(function (a, b) { return a.e.due - b.e.due; });

    var totalA = 0;
    function suraLen(s) {
      var S = window.QSURAS || [];
      if (!S.length || !S[s - 1]) return 9999;
      if (S[s]) return S[s].start - S[s - 1].start;
      return 6236 - S[s - 1].start;
    }
    m.forEach(function (x) {
      var f = Math.max(1, x.f || 1), t = Math.min(x.t || 0, suraLen(x.s));
      if (t >= f) totalA += (t - f + 1);
    });
    var pct = Math.round((totalA / 6236) * 1000) / 10;
    var lg = log(), bars = '';
    for (var i = 13; i >= 0; i--) {
      var d = new Date(Date.now() - i * DAY), t = d.toISOString().slice(0, 10);
      bars += '<i class="' + (lg.indexOf(t) >= 0 ? 'on' : '') + '" title="' + t + '"></i>';
    }
    /* تغطية السور */
    var per = {};
    m.forEach(function (x) {
      var f = Math.max(1, x.f || 1), t = Math.min(x.t || 0, suraLen(x.s));
      if (t >= f) per[x.s] = (per[x.s] || 0) + (t - f + 1);
    });
    var top = Object.keys(per).map(function (s) { return { s: +s, n: per[s] }; })
      .sort(function (a, b) { return b.n - a.n; }).slice(0, 12);
    var topMax = top.length ? top[0].n : 1;

    /* خانة إحصاء: «رقم + وحدة» في سطر واحد، ونص عربي واضح بدل صفر وحده (الصفر ٠ يُرسم نقطة صغيرة تُقرأ كرمز) */
    function rvStat(n, unit, zeroTxt) {
      return n > 0 ? '<b>' + ar(n) + '</b> ' + unit : zeroTxt;
    }

    body.innerHTML =
      (window.QBADGES ? QBADGES.html() : '') +
      '<div class="rvsum">' +
        '<div class="rvstat">' + rvStat(totalA, L('آية محفوظة', 'ayahs saved'), L('لا آيات محفوظة', 'no ayahs saved')) + '</div>' +
        '<div class="rvstat">' + rvStat(m.length, L('مدى مسجّل', 'ranges saved'), L('لا مدى مسجّل', 'no ranges saved')) + '</div>' +
        '<div class="rvstat">' + rvStat(due.length, L('مستحق اليوم', 'due today'), L('لا شيء مستحق اليوم', 'nothing due today')) + '</div>' +
        '<div class="rvstat">' + rvStat(streak(), L('يوم متتابع', 'day streak'), L('لا سلسلة أيام', 'no day streak')) + '</div>' +
      '</div>' +
      (totalA > 0 ? '<div class="rvbar"><i style="width:' + Math.max(1, Math.min(100, pct)) + '%"></i></div>' : '') +
      '<p class="rvpct">' + (totalA
        ? L('أي نحو ' + ar(pct) + '٪ من المصحف (' + ar(Math.round(totalA / 6236 * 604)) + ' صفحة تقريبًا).',
            pct + '% of the mushaf, about ' + Math.round(totalA / 6236 * 604) + ' pages.')
        : L('لم يبدأ الحفظ بعد؛ أول مدى تسجّله يظهر هنا.', 'No memorisation saved yet; your first range shows here.')) + '</p>' +
      '<div class="hcsec">' + L('مراجعة اليوم', "Today's review") + '</div>' +
      (due.length ? due.map(function (it, i) {
        return '<div class="rvrow"><b>' + suraName(it.x.s) + ' · ' + ar(it.x.f) + '–' + ar(it.x.t) + '</b>' +
          '<div class="rvbtns"><button type="button" class="qbtn sm" data-open="' + i + '">' + L('افتح', 'Open') + '</button>' +
          '<button type="button" class="qbtn sm primary" data-done="' + i + '">' + L('راجعتها ✓', 'Reviewed ✓') + '</button>' +
          '<button type="button" class="qbtn sm" data-forgot="' + i + '">' + L('نسيتها', 'Forgot') + '</button></div></div>';
      }).join('') : '<p class="hznone">' + L('لا يوجد مستحق اليوم — استرح أو أضف حفظًا جديدًا.', 'Nothing due today.') + '</p>') +
      '<div class="hcsec">' + L('الأيام السبعة القادمة', 'Next 7 days') + '</div>' +
      (soon.length ? soon.slice(0, 8).map(function (it) {
        var days = Math.round((it.e.due - t0) / DAY);
        return '<div class="rvrow small"><b>' + suraName(it.x.s) + ' · ' + ar(it.x.f) + '–' + ar(it.x.t) + '</b><i>' +
          L(days <= 1 ? 'غدًا' : ('بعد ' + ar(days) + ' يوم'), 'in ' + days + 'd') + '</i></div>';
      }).join('') : '<p class="hznone">' + L('لا توجد مراجعات قريبة.', 'Nothing soon.') + '</p>') +
      '<div class="hcsec">' + L('آخر أربعة عشر يومًا', 'Last 14 days') + '</div>' +
      '<div class="rv14">' + bars + '</div>' +
      '<div class="hcsec">' + L('أكثر السور حفظًا', 'Most memorised surahs') + '</div>' +
      (top.length ? top.map(function (o) {
        var p = Math.max(6, Math.min(100, Math.round(o.n / topMax * 100)));
        return '<div class="rvsura"><span>' + suraName(o.s) + '</span><i><b style="width:' + p + '%"></b></i><em>' + L('الآيات: ', 'Ayahs: ') + ar(o.n) + '</em></div>';
      }).join('') : '<p class="hznone">' + L('سجّل مقدارًا من شاشة التحفيظ أولًا.', 'Save a range in the memorisation screen first.') + '</p>') +
      '<p class="note">' + L('يوسّع الجدول الفترة بين المراجعات كل مرة تُنجزها: ١ ثم ٣ ثم ٧ ثم ١٤ ثم ٣٠ يوم. وإذا نسيتها يعود من البداية.',
        'Intervals grow each time you finish: 1, 3, 7, 14, 30 days. Forgetting resets it.') + '</p>';

    body.querySelectorAll('[data-open]').forEach(function (b) {
      b.addEventListener('click', function () {
        var it = due[+b.getAttribute('data-open')];
        if (window.QAPP) { QAPP.closeAll(); QAPP.goAyah(it.x.s, it.x.f); }
      });
    });
    body.querySelectorAll('[data-done]').forEach(function (b) {
      b.addEventListener('click', function () { markDone(key(due[+b.getAttribute('data-done')].x), true); });
    });
    body.querySelectorAll('[data-forgot]').forEach(function (b) {
      b.addEventListener('click', function () { markDone(key(due[+b.getAttribute('data-forgot')].x), false); });
    });
  }

  function open() {
    document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; });
    sheet.hidden = false;
    render();
  }
  function init() {
    sheet = document.getElementById('reviewSheet');
    if (!sheet) return;
    body = document.getElementById('rvBody');
    var b = document.querySelector('[data-more="review"]');
    if (b) b.addEventListener('click', open);
    document.addEventListener('qi18n', render);
  }
  window.QREVIEW = { open: open, render: render };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ==== js/juzindex.js ==== */
/* فهرس الأجزاء والأحزاب والأرباع — تنقّل سريع بالمصحف */
(function () {
  'use strict';
  var sheet, body, mode = 'juz';
  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(a, e) { return isAr() ? a : e; }
  function ar(n) { return (window.QAPP && QAPP.ar) ? QAPP.ar(n) : String(n); }
  function SUR() { return window.QSURAS || []; }
  function PAGES() { return window.QPAGES || []; }
  function gidx(s, a) { return SUR()[s - 1].start + (a - 1); }
  function pageOfG(g) {
    var P = PAGES(), out = 1;
    for (var i = 0; i < P.length; i++) { if (gidx(P[i].s, P[i].a) <= g) out = i + 1; else break; }
    return out;
  }
  function items() {
    var J = window.QJZ || {}; if (!J.juz) return [];
    if (mode === 'juz') return J.juz.map(function (p, i) { return { n: i + 1, s: p[0], a: p[1], label: L('الجزء ','Juz ') + (i + 1) }; });
    if (mode === 'hizb') {
      var out = [];
      for (var h = 0; h < 60; h++) { var p = J.quarter[h * 4]; if (!p) break; out.push({ n: h + 1, s: p[0], a: p[1], label: L('الحزب ','Hizb ') + (h + 1) }); }
      return out;
    }
    return J.quarter.map(function (p, i) { return { n: i + 1, s: p[0], a: p[1], label: L('الربع ','Quarter ') + (i + 1) }; });
  }
  function render() {
    if (!body) return;
    var list = items();
    body.innerHTML =
      '<div class="seg jzseg">' +
        '<button data-m="juz" class="' + (mode === 'juz' ? 'on' : '') + '">' + L('أجزاء', 'Juz') + '</button>' +
        '<button data-m="hizb" class="' + (mode === 'hizb' ? 'on' : '') + '">' + L('أحزاب', 'Hizb') + '</button>' +
        '<button data-m="quarter" class="' + (mode === 'quarter' ? 'on' : '') + '">' + L('أرباع', 'Quarters') + '</button>' +
      '</div>' +
      '<div class="jzgrid">' + list.map(function (it, i) {
        return '<button type="button" class="jzcell" data-i="' + i + '"><b>' + ar(it.n) + '</b><i>' +
          (SUR()[it.s - 1] ? SUR()[it.s - 1].name : '') + ' · ' + L('الآية ', 'Ayah ') + ar(it.a) + '</i></button>';
      }).join('') + '</div>' +
      '<p class="note">' + L('اضغط على الجزء أو الحزب للانتقال إلى أوله في المصحف. الحدود من بيانات تنزيل (CC-BY).',
        'Tap a section to jump to its first page. Boundaries from Tanzil data (CC-BY).') + '</p>';
    body.querySelectorAll('.jzseg button').forEach(function (b) {
      b.addEventListener('click', function () { mode = b.getAttribute('data-m'); render(); });
    });
    body.querySelectorAll('.jzcell').forEach(function (b) {
      b.addEventListener('click', function () {
        var it = list[+b.getAttribute('data-i')];
        var p = pageOfG(gidx(it.s, it.a));
        if (window.QAPP) { QAPP.closeAll(); QAPP.goPage(p); }
      });
    });
  }
  function open() {
    document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; });
    sheet.hidden = false;
    render();
  }
  function init() {
    sheet = document.getElementById('juzSheet');
    if (!sheet) return;
    body = document.getElementById('jzBody');
    var b = document.querySelector('[data-more="juz"]');
    if (b) b.addEventListener('click', open);
    document.addEventListener('qi18n', render);
  }
  window.QJUZ = { open: open };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ==== js/library.js ==== */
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

/* ==== js/extra.js ==== */
// إضافات: محفوظاتي (حفظ/ملاحظة/نسخ/مشاركة/صورة آية/تفسير) + ختمة القرآن + فهرس الأذكار
// كل البيانات على الجهاز فقط (localStorage) — لا رفع لأي سيرفر.
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var K_MARKS = 'qapp2.marks', K_KH = 'qapp2.khatma';
  var AY = [], SURAS = [];

  function Q() { return window.QAPP || null; }
  function api() { var q = Q(); if (!q) throw new Error('app not ready'); return q; }
  function ar(n) { var q = Q(); return q ? q.ar(n) : String(n); }
  /* نص الواجهة بلغة المستخدم: العربية أولًا والإنجليزية عند اختيارها */
  function L(a, e) { return (window.QI && window.QI.lang !== 'ar' && e) ? e : a; }
  function suraName(s) { var q = Q(); return q ? q.suraName(s) : ('سورة ' + s); }
  function ayahs() { var q = Q(); if (!AY.length && q) AY = q.ayahs(); return AY; }
  function toast(m) { var q = Q(); if (q && q.toast) q.toast(m); }

  /* ================= التخزين ================= */
  function read(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function marks() { return read(K_MARKS, []); }
  function saveMarks(a) { write(K_MARKS, a); try { window.dispatchEvent(new CustomEvent('qapp-marks')); } catch (e) {} }
  function findMark(g) { var m = marks(); for (var i = 0; i < m.length; i++) if (m[i].g === g) return i; return -1; }

  /* ================= الختمة ================= */
  function khatma() {
    var k = read(K_KH, null);
    if (!k) k = { days: 30, startPage: 1, cursor: 1, lastDone: '', streak: 0, best: 0, log: {}, done: 0 };
    if (!k.log) k.log = {};
    return k;
  }
  function saveKh(k) { write(K_KH, k); }
  function pagesPerDay(k) { return Math.max(1, Math.ceil(604 / (k.days || 30))); }
  function todayKey() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function khRange(k) {
    var p = Math.min(604, Math.max(1, k.cursor || k.startPage || 1));
    var b = Math.min(604, p + pagesPerDay(k) - 1);
    return { a: p, b: b };
  }
  function khPercent(k) { return Math.min(100, Math.round(((k.cursor - 1) / 604) * 100)); }

  function renderKhatma() {
    var k = khatma(), r = khRange(k), done = k.lastDone === todayKey();
    var pct = khPercent(k);
    var box = $('#khBody');
    if (!box) return;
    var plan = k.days;
    var days14 = [];
    for (var i = 13; i >= 0; i--) {
      var d = new Date(); d.setDate(d.getDate() - i);
      var key = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      days14.push(k.log[key] ? 1 : 0);
    }
    box.innerHTML =
      '<div class="khrow khplans">' +
        [30, 60, 90].map(function (n) { return '<button type="button" class="khplan' + (plan === n ? ' on' : '') + '" data-days="' + n + '">' + ar(n) + L(' يوم', ' days') + '</button>'; }).join('') +
        '<button type="button" class="khplan' + ([30, 60, 90].indexOf(plan) < 0 ? ' on' : '') + '" data-days="0">' + L('مخصص', 'Custom') + '</button>' +
      '</div>' +
      '<div class="khrow khcustom"' + ([30, 60, 90].indexOf(plan) < 0 ? '' : ' hidden') + '>' +
        '<label class="khf"><span>' + L('عدد الأيام', 'Number of days') + '</span><input id="khDays" type="number" inputmode="numeric" min="1" max="604" value="' + (plan || 45) + '"></label>' +
      '</div>' +
      '<div class="khrow">' +
        '<label class="khf"><span>' + L('ابدأ من صفحة', 'Start at page') + '</span><input id="khStart" type="number" inputmode="numeric" min="1" max="604" value="' + (k.startPage || 1) + '"></label>' +
        '<button type="button" id="khApply" class="khapply">' + L('اضبط الخطة', 'Set the plan') + '</button>' +
      '</div>' +
      '<div class="khbar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="khpct"><b>' + ar(pct) + L('٪','%') + '</b> · ' + ar(Math.min(604, k.done)) + L(' من ',' of ') + ar(604) + L(' صفحة · ',' pages · ') + ar(pagesPerDay(k)) + L(' صفحات في اليوم',' pages a day') + '</div>' +
      '<div class="khward">' + (done ? L('ورد اليوم أُنجز ✓','Today’s portion is done ✓') : L('ورد اليوم من صفحة ','Today’s portion: page ') + ar(r.a) + L(' لصفحة ',' to page ') + ar(r.b)) + '</div>' +
      '<div class="khbtns"><button type="button" id="khOpen">' + L('افتح وردي', 'Open my portion') + '</button><button type="button" id="khDone" class="primary"' + (done ? ' disabled' : '') + '>' + L('أنجزت ورد اليوم', 'I finished today’s portion') + '</button></div>' +
      '<div class="khstats"><span>' + L('سلسلة: ','Streak: ') + '<b>' + ar(k.streak || 0) + '</b>' + L(' يوم',' days') + '</span><span>' + L('أفضل سلسلة: ','Best streak: ') + '<b>' + ar(k.best || 0) + '</b>' + L(' يوم',' days') + '</span></div>' +
      '<div class="kh14">' + days14.map(function (v) { return '<i class="' + (v ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
      '<div class="kh14lbl">' + L('آخر ١٤ يوم','Last 14 days') + '</div>';
    wireKhatma(box);
    renderKhHome();
  }

  function wireKhatma(box) {
    box.querySelectorAll('.khplan').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = khatma(), n = Number(b.getAttribute('data-days'));
        if (n) { k.days = n; saveKh(k); renderKhatma(); }
        else { var c = box.querySelector('.khcustom'); if (c) c.hidden = false; }
      });
    });
    var ap = box.querySelector('#khApply');
    if (ap) ap.addEventListener('click', function () {
      var k = khatma();
      var dEl = box.querySelector('#khDays'), sEl = box.querySelector('#khStart');
      var d = dEl ? Number(dEl.value) : k.days;
      if (!(d >= 1 && d <= 604)) d = k.days || 30;
      var sp = sEl ? Number(sEl.value) : k.startPage;
      if (!(sp >= 1 && sp <= 604)) sp = 1;
      k.days = d; k.startPage = sp; k.cursor = sp; k.done = sp - 1;
      saveKh(k); renderKhatma(); toast(L('ضُبطت الخطة: ','Plan set: ') + ar(d) + L(' يوم من صفحة ',' days from page ') + ar(sp));
    });
    var op = box.querySelector('#khOpen');
    if (op) op.addEventListener('click', function () {
      var k = khatma(), r = khRange(k);
      try { api().closeAll(); api().goPage(r.a); } catch (e) {}
    });
    var dn = box.querySelector('#khDone');
    if (dn) dn.addEventListener('click', function () {
      var k = khatma(), t = todayKey();
      if (k.lastDone === t) return;
      var r = khRange(k);
      k.log[t] = 1;
      k.cursor = Math.min(605, r.b + 1);
      k.done = Math.min(604, r.b);
      k.lastDone = t;
      // السلسلة: إذا كان آخر يوم مسجَّل هو أمس أو اليوم
      var y = new Date(); y.setDate(y.getDate() - 1);
      var yk = y.getFullYear() + '-' + (y.getMonth() + 1) + '-' + y.getDate();
      var prev = null;
      Object.keys(k.log).forEach(function (kk) { if (kk !== t && (!prev || kk > prev)) prev = kk; });
      k.streak = (prev === yk || prev === t) ? (k.streak || 0) + 1 : 1;
      k.best = Math.max(k.best || 0, k.streak);
      saveKh(k); renderKhatma(); toast(L('تم ورد اليوم ✓','Today’s portion done ✓'));
    });
  }

  function rerenderAll() {
    try { renderKhatma(); } catch (e) {}
    try { renderKhHome(); } catch (e) {}
    try { renderMarks(); } catch (e) {}
  }
  document.addEventListener('qi18n', rerenderAll);
  document.addEventListener('qi18n-late', rerenderAll);

  function renderKhHome() {
    var k = khatma(), r = khRange(k), done = k.lastDone === todayKey();
    var el = $('#hKhTxt'), bar = $('#hKhBar'), b = $('#hKhDone');
    if (el) el.innerHTML = '<span class="wl">' + (done ? L('ورد اليوم أُنجز ✓','Today’s portion is done ✓') : L('ورد اليوم من صفحة ','Today’s portion: page ') + ar(r.a) + L(' لصفحة ',' to page ') + ar(r.b)) + '</span><span class="wl">' + ar(khPercent(k)) + L('٪ من المصحف · سلسلة ','% of the mushaf · streak ') + ar(k.streak || 0) + L(' يوم',' days') + '</span>';
    if (bar) bar.style.width = khPercent(k) + '%';
    var pc = document.getElementById('hKhPct');
    if (pc) {
      var pct = khPercent(k);
      pc.textContent = pct > 0 ? (ar(pct) + L('٪','%')) : L('لم تبدأ بعد', 'Not started yet');
    }
    if (b) { b.disabled = done; b.textContent = done ? L('تم ✓','Done ✓') : L('تم','Done'); }
  }

  /* ================= محفوظاتي ================= */
  /* ---------- التلاوة آية بآية (everyayah) ---------- */
  var AYAH_REC = [
    { id: 'Alafasy_64kbps', n: 'مشاري العفاسي', e: 'Mishary al-Afasy' },
    { id: 'Husary_64kbps', n: 'محمود خليل الحصري', e: 'Mahmoud al-Husary' },
    { id: 'Abdul_Basit_Murattal_64kbps', n: 'عبدالباسط عبدالصمد', e: 'Abdul Basit' },
    { id: 'ahmed_ibn_ali_al_ajamy_128kbps', n: 'أحمد بن علي العجمي', e: 'Ahmad al-Ajmi' }
  ];
  var AYPL_KEY = 'qapp2.ayrec';
  var ayPl = { s: 0, a: 0, on: false, el: null, rec: 0, want: null };

  function ayRecLoad() {
    try { var v = parseInt(localStorage.getItem(AYPL_KEY), 10); if (v >= 0 && v < AYAH_REC.length) ayPl.rec = v; } catch (e) {}
  }
  function ayAyahUrl(rec, s, a) {
    var pad = function (n) { var x = '00' + n; return x.slice(-3); };
    return 'https://everyayah.com/data/' + AYAH_REC[rec].id + '/' + pad(s) + pad(a) + '.mp3';
  }
  function ayRecName() { return L(AYAH_REC[ayPl.rec].n, AYAH_REC[ayPl.rec].e); }

  function ayPlayerHtml() {
    return '<div class="aMiniPl" id="ayPlBar"><button type="button" id="ayPlBtn" aria-label="' + L('تشغيل', 'Play') + '">▶</button>' +
      '<b id="ayPlTxt">' + ayRecName() + '</b>' +
      '<button type="button" id="ayPlRec" aria-label="' + L('تغيير القارئ', 'Change reciter') + '"><svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h13l-3-3M20 16H7l3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>';
  }

  function ayStop() {
    ayPl.on = false;
    if (ayPl.el) { try { ayPl.el.pause(); } catch (e) {} }
    var b = document.getElementById('ayPlBtn');
    if (b) b.textContent = '▶';
  }

  function ayPlay(s, a) {
    if (!ayPl.el) {
      ayPl.el = new Audio();
      ayPl.el.preload = 'none';
      ayPl.el.addEventListener('ended', function () {
        if (!ayPl.on) return;
        var S = (window.QSURAS || [])[s - 1];
        if (S && ayPl.a < S.ayas) { ayPl.a++; ayPlay(ayPl.s, ayPl.a); }
        else ayStop();
      });
      ayPl.el.addEventListener('error', function () {
        if (!ayPl.on) return;
        ayStop();
        toast(L('تعذّر تشغيل التلاوة — تحتاج اتصالًا بالإنترنت.', 'Could not play — an internet connection is needed.'));
      });
    }
    ayPl.s = s; ayPl.a = a; ayPl.on = true;
    ayPl.el.src = ayAyahUrl(ayPl.rec, s, a);
    var b = document.getElementById('ayPlBtn');
    if (b) b.textContent = '❚❚';
    try { var p = ayPl.el.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
  }

  /* ---------- التفسير: خمسة مصادر ---------- */
  var TAF_EDS = [
    { id: 'jalalayn', n: 'الجلالين', e: 'Al-Jalalayn', local: 'tafsir' },
    { id: 'asbab', n: 'أسباب النزول', e: 'Asbab al-Nuzul', local: 'asbab' }
  ];
  var tafIdx = {}, tafChunk = {}, tafLocal = {}, tafLocalP = {};

  function tafLocalLoad(kind) {
    if (tafLocal[kind]) return Promise.resolve(tafLocal[kind]);
    if (tafLocalP[kind]) return tafLocalP[kind];
    var url = kind === 'asbab' ? 'data/asbab.json' : 'data/tafsir.json';
    var src = (window.QSTORE && window.QSTORE.json) ? window.QSTORE.json(url) : Promise.resolve(null);
    tafLocalP[kind] = src.then(function (v) {
      if (v) return v;
      return fetch(url).then(function (r) { return r.json(); });
    }).then(function (d) {
      tafLocal[kind] = d || []; return tafLocal[kind];
    }).catch(function () { tafLocalP[kind] = null; return []; });
    return tafLocalP[kind];
  }

  function tafGet(ed, s, a) {
    if (ed.local) {
      return tafLocalLoad(ed.local).then(function (d) {
        for (var i = 0; i < d.length; i++) if (d[i][0] === s && d[i][1] === a) return d[i][2];
        return '';
      });
    }
    var getIdx = tafIdx[ed.id] ? Promise.resolve(tafIdx[ed.id]) :
      fetch('data/taf/' + ed.id + '/index.json').then(function (r) { return r.json(); }).then(function (d) { tafIdx[ed.id] = d; return d; });
    return getIdx.then(function (idx) {
      var arr = idx[String(s)] || [], pick = null;
      for (var i = 0; i < arr.length; i++) if (arr[i][0] <= a) pick = arr[i];
      if (!pick) return '';
      var file = pick[1];
      var key = ed.id + '/' + file;
      var got = tafChunk[key] ? Promise.resolve(tafChunk[key]) :
        fetch('data/taf/' + ed.id + '/' + file + '.json').then(function (r) { return r.json(); }).then(function (d) { tafChunk[key] = d; return d; });
      return got.then(function (d) {
        var list = d.a || [];
        for (var j = 0; j < list.length; j++) if (list[j][0] === a) return list[j][1];
        return '';
      });
    });
  }

  function tafTabsHtml(active) {
    return TAF_EDS.map(function (ed, i) {
      return '<button type="button" data-ed="' + ed.id + '" class="' + (i === active ? 'on' : '') + '">' + L(ed.n, ed.e) + '</button>';
    }).join('');
  }

  function tafShow(s, a, edId) {
    var out = document.getElementById('ayTafOut');
    var tabs = document.getElementById('ayTafTabs');
    if (!out || !tabs) return;
    var ix = 0;
    for (var i = 0; i < TAF_EDS.length; i++) if (TAF_EDS[i].id === edId) ix = i;
    var ed = TAF_EDS[ix];
    tabs.innerHTML = tafTabsHtml(ix);
    out.className = 'aTafBody hint';
    out.textContent = L('جارٍ تحميل التفسير…', 'Loading tafsir…');
    tafGet(ed, s, a).then(function (body) {
      out.className = 'aTafBody';
      if (!body) {
        out.className = 'aTafBody hint';
        out.textContent = L('لا يوجد نص لهذه الآية في هذا المصدر.', 'This source has no text for this verse.');
        return;
      }
      out.textContent = body;
    }).catch(function () {
      out.className = 'aTafBody hint';
      out.textContent = L('تعذّر تحميل هذا التفسير — يحتاج اتصالًا في أول مرة ثم يُحفظ على الجهاز.', 'Could not load this tafsir. It needs a connection the first time, then it is saved on the device.');
    });
    tabs.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      tafShow(s, a, b.getAttribute('data-ed'));
    };
  }

  function markSheet(g) {
    var a = ayahs()[g]; if (!a) return;
    var i = findMark(g), has = i >= 0;
    var s = a[0], n = a[1];
    var note = has ? (marks()[i].note || '') : '';
    var host = $('#ayahBody');
    $('#ayahTitle').textContent = suraName(s) + ' · ' + L('الآية ', 'Ayah ') + ar(n);
    var jz = null;
    try { jz = (window.QAPP && QAPP.jz) ? QAPP.jz(g) : null; } catch (e) {}
    var chips = '<div class="aAyahChips">';
    if (jz) chips += '<span>' + L('الجزء ', 'Juz ') + ar(jz.juz) + '</span><span>' + L('الحزب ', 'Hizb ') + ar(jz.hizb) + '</span><span>' + L('الربع ', 'Rub‘ ') + ar(jz.rub) + '</span>';
    try { if (window.QAPP && QAPP.pageOf) chips += '<span>' + L('صفحة ', 'Page ') + ar(QAPP.pageOf(g)) + '</span>'; } catch (e) {}
    chips += '</div>';
    host.innerHTML = chips +
      '<div class="aysnip">' + a[2] + ' <span class="num">' + L('الآية ', 'Ayah ') + ar(n) + '</span></div>' +
      '<div class="aAyahActs">' +
        '<button type="button" id="ayCopy" class="aBtn">' + L('نسخ الآية', 'Copy verse') + '</button>' +
        '<button type="button" id="ayListen" class="aBtn">' + L('استمع من هنا', 'Listen from here') + '</button>' +
        '<button type="button" id="ayPos" class="aBtn">' + L('حفظ موضع القراءة', 'Save position') + '</button>' +
        '<button type="button" id="ayMark" class="aBtn' + (has ? ' on' : '') + '">' + (has ? L('★ محفوظة', '★ Saved') : L('☆ حفظ', '☆ Save')) + '</button>' +
        '<button type="button" id="ayShare" class="aBtn">' + L('مشاركة', 'Share') + '</button>' +
        '<button type="button" id="ayImg" class="aBtn">' + L('صورة الآية', 'Verse image') + '</button>' +
      '</div>' +
      ayPlayerHtml() +
      '<div class="aTafTabs" id="ayTafTabs"></div>' +
      '<div class="aTafBody hint" id="ayTafOut"></div>' +
      '<label class="aynote"><span>' + L('ملاحظة (تُحفظ على الجهاز)', 'Note (saved on the device)') + '</span><textarea id="ayNote" rows="3" placeholder="' + L('اكتب ملاحظتك…', 'Write your note…') + '">' + (note || '').replace(/</g, '&lt;') + '</textarea></label>' +
      '<div class="aybtns2"><button type="button" id="ayNoteSave">' + L('حفظ الملاحظة', 'Save note') + '</button><button type="button" id="ayGo">' + L('اذهب للآية', 'Go to verse') + '</button></div>';
    wireAyahSheet(g, s, n, a[2]);
    var sh = $('#ayahSheet'); if (sh) sh.hidden = false;
    tafShow(s, n, TAF_EDS[0].id);
  }

  function wireAyahSheet(g, s, n, text) {
    var host = $('#ayahBody');
    host.querySelector('#ayMark').addEventListener('click', function () {
      var i = findMark(g), m = marks();
      if (i >= 0) { m.splice(i, 1); saveMarks(m); toast(L('أُزيلت من المحفوظات', 'Removed from saved')); }
      else {
        var noteEl = host.querySelector('#ayNote');
        m.push({ g: g, s: s, a: n, note: (noteEl && noteEl.value || '').trim(), ts: Date.now() });
        saveMarks(m); toast(L('حُفظت في محفوظاتي ★', 'Saved to my bookmarks ★'));
      }
      markSheet(g);
    });
    host.querySelector('#ayCopy').addEventListener('click', function () {
      var txt = text + '\n' + suraName(s) + L('، الآية ', ', ayah ') + ar(n);
      copy(txt);
    });
    host.querySelector('#ayListen').addEventListener('click', function () {
      if (ayPl.on && ayPl.s === s && ayPl.a === n) { ayStop(); return; }
      ayPlay(s, n);
    });
    var plBtn = host.querySelector('#ayPlBtn');
    if (plBtn) plBtn.addEventListener('click', function () {
      if (ayPl.on) ayStop(); else ayPlay(s, n);
    });
    var plRec = host.querySelector('#ayPlRec');
    if (plRec) plRec.addEventListener('click', function () {
      ayPl.rec = (ayPl.rec + 1) % AYAH_REC.length;
      try { localStorage.setItem(AYPL_KEY, String(ayPl.rec)); } catch (e) {}
      var t = document.getElementById('ayPlTxt');
      if (t) t.textContent = ayRecName();
      var wasOn = ayPl.on;
      ayStop();
      if (wasOn) ayPlay(s, n);
    });
    host.querySelector('#ayPos').addEventListener('click', function () {
      if (window.QALIVE && QALIVE.noteAyah) QALIVE.noteAyah(s, n);
      var pin = { s: s, a: n, ts: Date.now() };
      try { localStorage.setItem('qapp2.pos', JSON.stringify({ s: s, a: n, ts: Date.now(), pin: pin })); } catch (e) {}
      if (window.QALIVE && QALIVE.renderResume) QALIVE.renderResume();
      toast(L('حُفظ موضع القراءة ✓', 'Reading position saved ✓'));
    });
    host.querySelector('#ayShare').addEventListener('click', function () {
      var txt = text + '\n' + suraName(s) + L('، الآية ', ', ayah ') + ar(n);
      if (navigator.share) { navigator.share({ text: txt }).catch(function () {}); }
      else copy(txt);
    });
    host.querySelector('#ayImg').addEventListener('click', function () { ayahImage(s, n, text); });
    host.querySelector('#ayNoteSave').addEventListener('click', function () {
      var v = host.querySelector('#ayNote').value.trim(), i = findMark(g), m = marks();
      if (i >= 0) { m[i].note = v; }
      else { m.push({ g: g, s: s, a: n, note: v, ts: Date.now() }); }
      saveMarks(m); toast(L('حُفظت الملاحظة', 'Note saved'));
    });
    host.querySelector('#ayGo').addEventListener('click', function () {
      try { api().closeAll(); api().goAyah(s, n); } catch (e) {}
    });
  }

  function copy(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { toast(L('نُسخت ✓','Copied ✓')); }, function () { fallbackCopy(txt); });
    } else fallbackCopy(txt);
  }
  function fallbackCopy(txt) {
    var t = document.createElement('textarea');
    t.value = txt; t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    try { document.execCommand('copy'); toast(L('نُسخت ✓','Copied ✓')); } catch (e) { toast(L('تعذّر النسخ','Copy failed')); }
    document.body.removeChild(t);
  }

  function renderMarks() {
    var m = marks().slice().sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
    var host = $('#marksBody');
    if (!host) return;
    if (!m.length) { host.innerHTML = '<p class="empty">' + L('لا توجد محفوظات بعد. اضغط مطوّلًا على أي آية في المصحف واختر «حفظ».','No saved items yet. Long-press any verse in the mushaf and choose Save.') + '</p>'; return; }
    host.innerHTML = m.map(function (x, i) {
      var a = ayahs()[x.g];
      var txt = a ? a[2] : '';
      return '<div class="mkitem">' +
        '<div class="mkhead"><b>' + suraName(x.s) + ' — آية ' + ar(x.a) + '</b><button type="button" class="mkdel" data-i="' + i + '">✕</button></div>' +
        '<div class="mktxt">' + txt.slice(0, 140) + (txt.length > 140 ? '…' : '') + '</div>' +
        (x.note ? '<div class="mknote">📝 ' + x.note.replace(/</g, '&lt;') + '</div>' : '') +
        '<button type="button" class="mkgo" data-g="' + x.g + '" data-s="' + x.s + '" data-a="' + x.a + '">' + L('اذهب للآية','Go to verse') + '</button>' +
      '</div>';
    }).join('');
    host.querySelectorAll('.mkgo').forEach(function (b) {
      b.addEventListener('click', function () {
        try { api().closeAll(); api().goAyah(Number(b.getAttribute('data-s')), Number(b.getAttribute('data-a'))); } catch (e) {}
      });
    });
    host.querySelectorAll('.mkdel').forEach(function (b) {
      b.addEventListener('click', function () {
        var m2 = marks(), idx = Number(b.getAttribute('data-i'));
        var sorted = m2.slice().sort(function (a, c) { return (c.ts || 0) - (a.ts || 0); });
        var target = sorted[idx];
        var real = m2.indexOf(target);
        if (real >= 0) m2.splice(real, 1);
        saveMarks(m2); renderMarks(); toast(L('أُزيلت','Removed'));
      });
    });
  }

  /* ================= صورة الآية ١٠٨٠ ================= */
  function ayahImage(s, n, text) {
    var W = 1080, pad = 76;
    var cv = document.createElement('canvas');
    cv.width = W; cv.height = 1350;
    var c = cv.getContext('2d');
    var font = '"Amiri Quran", "Scheherazade New", serif';
    function draw() {
      // حساب الارتفاع
      var size = 58, lh = size * 1.85, maxW = W - pad * 2;
      c.font = size + 'px ' + font;
      var words = text.split(/\s+/).filter(Boolean), lines = [], cur = '';
      for (var i = 0; i < words.length; i++) {
        var t = cur ? cur + ' ' + words[i] : words[i];
        if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = words[i]; }
        else cur = t;
      }
      if (cur) lines.push(cur);
      var H = Math.max(1080, pad * 2 + 150 + lines.length * lh + 190);
      cv.height = H;
      var g = c.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#0b2b26'); g.addColorStop(1, '#061815');
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.strokeStyle = 'rgba(217,180,90,.55)'; c.lineWidth = 4;
      c.strokeRect(28, 28, W - 56, H - 56);
      c.strokeStyle = 'rgba(217,180,90,.28)'; c.lineWidth = 2;
      c.strokeRect(46, 46, W - 92, H - 92);
      // اسم السورة
      c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = '#f0dda6'; c.font = '700 42px system-ui, "Noto Naskh Arabic", sans-serif';
      c.fillText(suraName(s), W / 2, 150);
      // النص
      c.fillStyle = '#ffffff'; c.font = size + 'px ' + font;
      c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 12;
      var y = 150 + 130;
      for (var k = 0; k < lines.length; k++) { c.fillText(lines[k], W / 2, y + k * lh); }
      c.shadowBlur = 0;
      // رقم الآية
      c.fillStyle = '#f0dda6'; c.font = '700 40px system-ui, sans-serif';
      c.fillText(L('الآية ', 'Ayah ') + ar(n), W / 2, y + lines.length * lh + 40);
      // التوقيع
      c.fillStyle = 'rgba(240,221,166,.75)'; c.font = '400 30px system-ui, sans-serif';
      c.fillText('© سامي صالح', W / 2, H - 70);
    }
    // انتظر تحميل الخط لو متاح
    var ready = (document.fonts && document.fonts.load) ? document.fonts.load('58px ' + font).catch(function () {}) : Promise.resolve();
    ready.then(function () {
      draw();
      cv.toBlob(function (blob) {
        if (!blob) { toast(L('تعذّر إنشاء الصورة','Could not create the image')); return; }
        var url = URL.createObjectURL(blob);
        var name = 'ayah-' + s + '-' + n + '-1080.png';
        var file = null;
        try { file = new File([blob], name, { type: 'image/png' }); } catch (e) {}
        if (window.QIMG && window.QIMG.deliver) { window.QIMG.deliver(blob, name); return; }
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], text: suraName(s) + ' — آية ' + ar(n) }).catch(function () { dl(url, name); });
        } else dl(url, name);
      }, 'image/png');
    });
  }
  function dl(url, name) {
    var a = document.createElement('a');
    a.href = url; a.download = name; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 20000);
    toast(L('حُفظت صورة الآية','Verse image saved'));
  }

  /* ================= فهرس الأذكار ================= */
  function renderAzkar(q) {
    var host = $('#azkList'); if (!host) return;
    var list = window.QAZKAR || [];
    var s = (q || '').trim();
    var out = s ? list.filter(function (x) { return x[1].indexOf(s) >= 0; }) : list;
    host.innerHTML = out.length ? out.map(function (x) {
      return '<button type="button" class="azk" data-id="' + (x[0] - 1) + '"><b>' + ar(x[0]) + '</b><span>' + x[1] + '</span><i><svg class="icn" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 16L16 8M9.4 8H16v6.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></i></button>';
    }).join('') : '<p class="empty">' + L('لا يوجد باب بهذا الاسم.','No chapter with that name.') + '</p>';
    host.querySelectorAll('.azk').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-id');
        var url = 'https://www.hisnmuslim.com/i/ar/' + id;
        var w = null; try { w = window.open(url, '_blank', 'noopener'); } catch (e) {}
        if (!w) { try { window.location.href = url; } catch (e2) { toast(L('تعذّر فتح الباب','Could not open the chapter')); } }
      });
    });
  }

  /* ================= الضغط المطوّل ================= */
  /* ------------------------------------------------------------------
     زرار «استمع للآية» ظاهر في شاشة التفسير — الضغط العادي مش ضغطة طويلة
     ------------------------------------------------------------------ */
  var tafG = null;
  function tafListenInit() {
    var reader = document.getElementById('reader');
    if (!reader || reader.__tl) return;
    reader.__tl = 1;
    reader.addEventListener('click', function (e) {
      var p = e.target.closest ? e.target.closest('.ayah') : null;
      if (!p) return;
      tafG = +p.getAttribute('data-i');
      var box = document.getElementById('tafAyah');
      if (!box || document.getElementById('tafListen')) return;
      var b = document.createElement('button');
      b.type = 'button'; b.id = 'tafListen'; b.className = 'aBtn tafListen';
      b.textContent = L('استمع للآية', 'Listen to the verse');
      b.addEventListener('click', function () {
        var a = ayahs()[tafG];
        if (!a) return;
        if (ayPl.on && ayPl.s === a[0] && ayPl.a === a[1]) {
          ayStop(); b.textContent = L('استمع للآية', 'Listen to the verse'); return;
        }
        ayPlay(a[0], a[1]);
        b.textContent = L('إيقاف', 'Stop');
      });
      box.parentNode.insertBefore(b, box.nextSibling);
    }, true);
  }

  function bindLongPress() {
    var reader = document.getElementById('reader');
    if (!reader || reader.__lp) return;
    reader.__lp = 1;
    var timer = null, moved = false, startEl = null;
    var start = function (e) {
      var p = e.target.closest ? e.target.closest('.ayah') : null;
      if (!p) return;
      moved = false; startEl = p;
      var x0 = e.touches ? e.touches[0].clientX : e.clientX;
      var y0 = e.touches ? e.touches[0].clientY : e.clientY;
      var mv = function (ev) {
        var x = ev.touches ? ev.touches[0].clientX : ev.clientX;
        var y = ev.touches ? ev.touches[0].clientY : ev.clientY;
        if (Math.abs(x - x0) > 12 || Math.abs(y - y0) > 12) { moved = true; clearTimeout(timer); }
      };
      /* لمسة واحدة تفتح الآية وحدها، والضغط المطول يعمل كذلك */
      var opened = false;
      var fire = function () {
        if (moved || opened) return;
        opened = true;
        var g = Number(p.getAttribute('data-i'));
        if (!isNaN(g)) { try { api().closeAll(); } catch (e) {} markSheet(g); }
      };
      var up = function () {
        clearTimeout(timer);
        document.removeEventListener('touchmove', mv);
        document.removeEventListener('mousemove', mv);
        fire();
      };
      document.addEventListener('touchmove', mv, { passive: true });
      document.addEventListener('mousemove', mv);
      document.addEventListener('touchend', up, { once: true });
      document.addEventListener('mouseup', up, { once: true });
      timer = setTimeout(fire, 480);
    };
    reader.addEventListener('touchstart', start, { passive: true });
    reader.addEventListener('mousedown', start);
  }

  /* ================= التهيئة ================= */
  function wire() {
    var pairs = [['marks', '#marksSheet'], ['khatma', '#khatmaSheet'], ['azidx', '#azidxSheet']];
    pairs.forEach(function (p) {
      document.querySelectorAll('[data-more="' + p[0] + '"]').forEach(function (b) {
        b.addEventListener('click', function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          try { api().closeAll(); } catch (e) { document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; }); }
          var sh = document.querySelector(p[1]); if (sh) sh.hidden = false;
          if (p[0] === 'marks') renderMarks();
          if (p[0] === 'khatma') renderKhatma();
          if (p[0] === 'azidx') { renderAzkar(''); var si = document.getElementById('azkSearch'); if (si) { si.value = ''; setTimeout(function () { try { si.focus(); } catch (e) {} }, 120); } }
        });
      });
    });
    /* من شيت «الأذكار» إلى فهرس الأذكار — الرابط كان ناقص */
    var adh = document.getElementById('adhSheet');
    if (adh && !document.getElementById('adhToIdx')) {
      var pb = adh.querySelector('.panel');
      if (pb) {
        var bi = document.createElement('button');
        bi.type = 'button'; bi.id = 'adhToIdx'; bi.className = 'qbtn';
        bi.textContent = L('فهرس الأذكار (١٣٣ باب)', 'Adhkar index (133 chapters)');
        bi.style.marginTop = '10px';
        bi.addEventListener('click', function () {
          document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; });
          var sh = document.getElementById('azidxSheet'); if (sh) sh.hidden = false;
          renderAzkar('');
          var si2 = document.getElementById('azkSearch');
          if (si2) { si2.value = ''; setTimeout(function () { try { si2.focus(); } catch (e) {} }, 120); }
        });
        pb.appendChild(bi);
      }
    }
    var si = document.getElementById('azkSearch');
    if (si) si.addEventListener('input', function () { renderAzkar(si.value); });
    var hb = document.getElementById('hKhDone');
    if (hb) hb.addEventListener('click', function () {
      var k = khatma(), t = todayKey();
      if (k.lastDone === t) return;
      var r = khRange(k);
      k.log[t] = 1; k.cursor = Math.min(605, r.b + 1); k.done = Math.min(604, r.b); k.lastDone = t;
      var y = new Date(); y.setDate(y.getDate() - 1);
      var yk = y.getFullYear() + '-' + (y.getMonth() + 1) + '-' + y.getDate();
      var prev = null; Object.keys(k.log).forEach(function (kk) { if (kk !== t && (!prev || kk > prev)) prev = kk; });
      k.streak = (prev === yk || prev === t) ? (k.streak || 0) + 1 : 1;
      k.best = Math.max(k.best || 0, k.streak);
      saveKh(k); renderKhHome(); renderKhatma(); toast(L('تم ورد اليوم ✓','Today’s portion done ✓'));
    });
    var ho = document.getElementById('hKhOpen');
    if (ho) ho.addEventListener('click', function () {
      var k = khatma(), r = khRange(k);
      try { api().goPage(r.a); } catch (e) {}
    });
    renderKhHome();
  }

  function boot() {
    try { ayRecLoad(); } catch (e) {}
    try { ayahs(); } catch (e) {}
    try { bindLongPress(); } catch (e) {}
    try { tafListenInit(); } catch (e) {}
    try { wire(); } catch (e) { if (window.console) console.warn('extra wire', e); }
    document.addEventListener('click', function () { setTimeout(function () { try { bindLongPress(); } catch (e) {} }, 400); }, true);
    window.QEXTRA = { markSheet: markSheet, renderMarks: renderMarks, renderKhatma: renderKhatma, renderAzkar: renderAzkar, ayahImage: ayahImage };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 300); });
  else setTimeout(boot, 300);
})();

/* ==== js/finder.js ==== */
/* فهرس الصفحات (٦٠٤) + بحث شامل في المكتبة — يُحمِّل البيانات عند أول فتح فقط */
(function () {
  'use strict';
  /* نص الواجهة بلغة المستخدم */
  function L(a, e) { return (window.QI && window.QI.lang !== 'ar' && e) ? e : a; }
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function Q() { return window.QAPP || null; }
  function ad(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'[+d]; });
  }
  function ar(n) { var q = Q(); return q ? q.ar(n) : String(n); }
  function toast(m) { var q = Q(); if (q && q.toast) q.toast(m); }
  function closeAll() { try { Q().closeAll(); } catch (e) { $$('.sheet').forEach(function (s) { s.hidden = true; }); } }

  function nz(s) {
    return (s || '')
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
      .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
      .replace(/[\u0649\u0626\u06CC]/g, '\u064A')
      .replace(/\u0624/g, '\u0648').replace(/\u0629/g, '\u0647');
  }
  function esc(s) {
    return String(s).replace(/ﷺ/g, 'صلى الله عليه وسلم').replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  var FAILS = [];
  function getJSON(p) {
    return fetch(p, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(p + ' HTTP ' + r.status);
      return r.json();
    });
  }
  /* إعادة محاولة: ٣ محاولات بفاصل ٤٥٠ms — الشبكة في الموبايل بتقطع أكتر من مرة */
  function getJSONRetry(p, tries) {
    tries = tries || 3;
    return getJSON(p).catch(function (e) {
      if (tries <= 1) { if (FAILS.indexOf(p) < 0) FAILS.push(p); throw e; }
      return new Promise(function (res) { setTimeout(res, 450); }).then(function () { return getJSONRetry(p, tries - 1); });
    });
  }
  function failNote() {
    if (!FAILS.length) return '';
    var names = FAILS.map(function (p) { return p.replace('data/', '').replace('.json', ''); }).join(' · ');
    return '<p class="note lsFail" id="lsFailNote">تعذّر تحميل مصدر بعد ٣ محاولات: <b>' + names +
      '</b> — النتائج ناقصة. <button type="button" class="qbtn" id="lsRetry">إعادة المحاولة</button></p>';
  }
  function paintFails() {
    var box = document.getElementById('lsRes');
    if (!box) return;
    var old = document.getElementById('lsFailNote'); if (old) old.remove();
    if (!FAILS.length) return;
    var d = document.createElement('div'); d.innerHTML = failNote();
    box.insertBefore(d.firstChild, box.firstChild);
    var b = document.getElementById('lsRetry');
    if (b) b.addEventListener('click', function () { FAILS = []; IDX = null; loading = null; hadReady = false; ensureIdx().then(rerun); });
  }

  /* ==================== فهرس الصفحات ==================== */
  var TOTAL = 604, shown = 0, STEP = 96;
  function pagesEl() { return document.getElementById('pagesSheet'); }
  function paintPages(reset) {
    var g = document.getElementById('pgGrid'); if (!g) return;
    var cur = Q() && Q().page ? Q().page() : 1;
    if (reset) { g.innerHTML = ''; shown = 0; }
    var end = Math.min(TOTAL, shown + STEP), h = '';
    for (var p = shown + 1; p <= end; p++) {
      h += '<button class="pgbtn' + (p === cur ? ' on' : '') + '" type="button" data-p="' + p + '" aria-label="' + L('صفحة ', 'Page ') + ar(p) + '">' + ar(p) + '</button>';
    }
    g.insertAdjacentHTML('beforeend', h);
    shown = end;
    var m = document.getElementById('pgMore'); if (m) m.hidden = shown >= TOTAL;
  }
  function openPages() {
    closeAll();
    var sh = pagesEl(); if (!sh) return;
    sh.hidden = false;
    paintPages(true);
    var j = document.getElementById('pgJump');
    if (j) { var cp = (Q() && Q().page) ? Q().page() : ''; j.value = cp ? ad(cp) : ''; }
  }
  function jumpToPage() {
    var j = document.getElementById('pgJump');
    var raw = String(j && j.value || '').replace(/[\u0660-\u0669]/g, function (d) {
      return String(d.charCodeAt(0) - 0x0660);
    }).replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
    var n = parseInt(raw.replace(/[^\d]/g, ''), 10);
    if (!n || n < 1 || n > TOTAL) { toast(L('اكتب رقم صفحة من ١ إلى ٦٠٤','Type a page number from 1 to 604')); return; }
    closeAll();
    if (Q() && Q().goPage) Q().goPage(n);
  }

  /* ==================== بحث شامل ==================== */
  var IDX = null, loading = null, hadReady = false;
  function buildSmall() {
    var q = Q();
    var ay = (q && q.ayahs) ? q.ayahs() : [];
    var idx = { quran: [], dua: [], pro: [], sir: [], maw: [], asma: [], azk: [], had: [] };
    for (var i = 0; i < ay.length; i++) idx.quran.push({ s: ay[i][0], a: ay[i][1], t: nz(ay[i][2]) });
    return Promise.all([
      getJSONRetry('data/duas.json').catch(function () { return []; }),
      getJSONRetry('data/prophets.json').catch(function () { return []; }),
      getJSONRetry('data/seerah.json').catch(function () { return {}; }),
      getJSONRetry('data/mawsu.json').catch(function () { return { sections: [] }; }),
      getJSONRetry('data/asma.json').catch(function () { return { lists: [] }; })
    ]).then(function (r) {
      (r[0] || []).forEach(function (d) { idx.dua.push({ s: d.s, a: d.a, t: nz(d.t) }); });
      (r[1] || []).forEach(function (p) { idx.pro.push({ name: p.name, t: nz(p.name) }); });
      var sir = r[2] || {}; (sir.events || []).forEach(function (e) {
        idx.sir.push({ title: e.t, d: e.d, t: nz(e.t + ' ' + e.d + ' ' + e.x), x: e.x });
      });
      var maw = r[3] || {}; (maw.sections || []).forEach(function (sec) {
        (sec.items || []).forEach(function (it) {
          idx.maw.push({ sec: sec.t, title: it.t, t: nz(it.t + ' ' + it.x), x: it.x });
        });
      });
      var asma = r[4] || {}; (asma.lists || []).forEach(function (l) {
        (l.names || []).forEach(function (nm) { idx.asma.push({ n: nm, ref: l.ref, g: l.grade }); });
      });
      (window.QAZKAR || []).forEach(function (z) { idx.azk.push({ id: z[0], t: nz(z[1]), title: z[1] }); });
      return idx;
    });
  }
  function loadHadith() {
    return getJSONRetry('data/hadith.json').catch(function () { return []; }).then(function (a) {
      return getJSONRetry('data/hadith-sunan.json').catch(function () { return []; }).then(function (b) {
        var out = [];
        (a || []).forEach(function (h) { out.push({ b: h.b, n: h.n, ch: h.ch, g: '', t: nz(h.t), raw: h.t }); });
        (b || []).forEach(function (h) { out.push({ b: h.b, n: h.n, ch: h.ch, g: h.g || '', t: nz(h.t), raw: h.t }); });
        return out;
      });
    });
  }
  function ensureIdx() {
    if (IDX) return Promise.resolve(IDX);
    if (loading) return loading;
    loading = buildSmall().then(function (idx) {
      IDX = idx;
      loadHadith().then(function (had) { idx.had = had; hadReady = true; rerun(); });
      return idx;
    });
    return loading;
  }

  var lastQ = '';
  function rerun() { var el = document.getElementById('lsQ'); if (el && el.value.trim().length >= 2) runSearch(); }

  function hit(kind, title, body, meta, action) {
    return { kind: kind, title: title, body: body, meta: meta || '', action: action || null };
  }
  function firstHits(arr, q, cap) {
    var out = [];
    for (var i = 0; i < arr.length && out.length < cap; i++) {
      if (arr[i].t && arr[i].t.indexOf(q) >= 0) out.push(arr[i]);
    }
    return out;
  }
  function runSearch() {
    var el = document.getElementById('lsQ'), box = document.getElementById('lsRes');
    if (!el || !box || !IDX) return;
    var q = nz(el.value.trim());
    if (q.length < 2) { box.innerHTML = '<p class="note">' + L('اكتب حرفين على الأقل.','Type at least two letters.') + '</p>'; return; }
    var out = [], CAP = 6, q_ = Q();

    firstHits(IDX.quran, q, CAP).forEach(function (h) {
      out.push(hit('quran', L('سورة ','Surah ') + (q_.suraName(h.s) || h.s) + L(' · آية ',' · verse ') + ar(h.a),
        snippet(ayOf(h.s, h.a), q), L('القرآن الكريم','The Holy Qur’an'), { s: h.s, a: h.a }));
    });
    firstHits(IDX.had, q, CAP).forEach(function (h) {
      out.push(hit('had', h.b + (h.ch ? ' · ' + h.ch : '') + ' · ' + ar(h.n), snippet(h.raw, q),
        h.g ? (L('الدرجة: ','Score: ') + h.g) : 'من الصحيحين'));
    });
    firstHits(IDX.dua, q, CAP).forEach(function (d) {
      out.push(hit('dua', 'دعاء · سورة ' + (q_.suraName(d.s) || d.s) + L(' · آية ',' · verse ') + ar(d.a),
        snippet(ayOf(d.s, d.a), q), 'أدعية قرآنية', { s: d.s, a: d.a }));
    });
    firstHits(IDX.pro, q, CAP).forEach(function (p) {
      out.push(hit('pro', 'النبي ' + p.name, '', 'قصص الأنبياء'));
    });
    firstHits(IDX.sir, q, CAP).forEach(function (x) {
      out.push(hit('sir', x.title, snippet(x.x, q), 'السيرة · ' + x.d));
    });
    firstHits(IDX.maw, q, CAP).forEach(function (x) {
      out.push(hit('maw', x.title, snippet(x.x, q), 'الموسوعة · ' + x.sec));
    });
    firstHits(IDX.asma, q, CAP).forEach(function (a) {
      out.push(hit('asma', a.n, '', 'أسماء الله · ' + a.ref + (a.g ? ' · ' + a.g : '')));
    });
    firstHits(IDX.azk, q, CAP).forEach(function (z) {
      out.push(hit('azk', z.title, '', 'فهرس الأذكار'));
    });

    if (!out.length) {
      box.innerHTML = '<p class="note">' + (hadReady ? 'لا توجد نتائج.' : 'جارٍ البحث… (تُحمَّل الأحاديث)') + '</p>';
      return;
    }
    box.innerHTML = out.map(function (h, ix) {
      return '<div class="lsrow' + (h.action ? ' act' : '') + '" data-ix="' + ix + '">' +
        '<div class="lst">' + esc(h.title) + '</div>' +
        (h.body ? '<div class="lsb">' + esc(h.body) + '</div>' : '') +
        '<div class="lsm">' + esc(h.meta) + '</div></div>';
    }).join('');
    box.__hits = out;
    box.onclick = function (ev) {
      var row = ev.target.closest ? ev.target.closest('.lsrow') : null;
      if (!row) return;
      var h = (box.__hits || [])[+row.getAttribute('data-ix')];
      if (h && h.action && q_.goAyah) { closeAll(); q_.goAyah(h.action.s, h.action.a); }
    };
  }
  function ayOf(s, a) {
    var ay = Q().ayahs();
    for (var i = 0; i < ay.length; i++) if (ay[i][0] === s && ay[i][1] === a) return ay[i][2];
    return '';
  }
  function snippet(txt, q) {
    var orig = String(txt || '');
    if (!orig) return '';
    var n = '', map = [], i, c;
    for (i = 0; i < orig.length; i++) {
      c = nz(orig.charAt(i));
      if (c) { n += c; map.push(i); }
    }
    var j = n.indexOf(q);
    if (j < 0) return orig.slice(0, 150) + (orig.length > 150 ? '…' : '');
    var from = map[Math.max(0, j - 45)];
    var to = map[Math.min(n.length - 1, j + q.length + 95)] + 1;
    if (to - from < 60) { from = Math.max(0, from - 40); to = Math.min(orig.length, to + 40); }
    return (from > 0 ? '…' : '') + orig.slice(from, to) + (to < orig.length ? '…' : '');
  }
  function openFinder() {
    closeAll();
    var sh = document.getElementById('lsSheet'); if (!sh) return;
    sh.hidden = false;
    var box = document.getElementById('lsRes');
    if (box && !box.innerHTML.trim()) box.innerHTML = '<p class="note">اكتب كلمة: «صبر»، «مطر»، «الكعبة»، «البخاري»…</p>';
    ensureIdx();
    var el = document.getElementById('lsQ'); if (el) setTimeout(function () { try { el.focus(); } catch (e) {} }, 150);
  }

  /* ==================== التهيئة ==================== */
  function wire() {
    $$('[data-more="pages"]').forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); openPages(); });
    });
    $$('[data-more="libsearch"]').forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); openFinder(); });
    });
    var sh = pagesEl();
    if (sh) {
      sh.addEventListener('click', function (e) {
        if (e.target === sh) { sh.hidden = true; return; }
        var b = e.target.closest('[data-p]');
        if (b) { var p = +b.getAttribute('data-p'); closeAll(); if (Q().goPage) Q().goPage(p); }
      });
      var go = document.getElementById('pgGo'); if (go) go.addEventListener('click', jumpToPage);
      var j = document.getElementById('pgJump');
      if (j) j.addEventListener('keydown', function (e) { if (e.key === 'Enter') jumpToPage(); });
      var more = document.getElementById('pgMore'); if (more) more.addEventListener('click', function () { paintPages(false); });
    }
    var ls = document.getElementById('lsSheet');
    if (ls) {
      ls.addEventListener('click', function (e) { if (e.target === ls) ls.hidden = true; });
      var q = document.getElementById('lsQ'), tm = 0;
      if (q) q.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(runSearch, 200); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
  /* بعد كل بحث: لو مصدر فشل، تظهر ملاحظة واضحة مع زرار إعادة محاولة */
  var _rs = runSearch;
  runSearch = function () { _rs.apply(null, arguments); setTimeout(paintFails, 40); };

})();

/* ==== js/imgcard.js ==== */
/* صور جاهزة للمشاركة: تقرير الحفظ + صورة الآية — كل الرسم على الجهاز (canvas) */
(function () {
  'use strict';
  /* نص الواجهة بلغة المستخدم */
  function L(a, e) { return (window.QI && window.QI.lang !== 'ar' && e) ? e : a; }
  var F_QURAN = '"Amiri Quran", "Scheherazade New", serif';
  var F_UI = '"Segoe UI", "Noto Kufi Arabic", system-ui, sans-serif';
  var F_AR = '"Scheherazade New", "Amiri Quran", serif';
  var W = 1080;

  function ad(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'[+d]; })
      .replace(/\./g, '\u066B');
  }
  function ar(n) { return ad(n); }
  function toast(m) { if (window.QAPP && QAPP.toast) QAPP.toast(m); }

  function fontsReady(specs) {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all(specs.map(function (s) {
      return document.fonts.load(s).catch(function () {});
    })).then(function () { return document.fonts.ready.catch(function () {}); });
  }

  function base(cv, c, H) {
    var g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0b2b26'); g.addColorStop(1, '#061815');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(217,180,90,.55)'; c.lineWidth = 4;
    c.strokeRect(28, 28, W - 56, H - 56);
    c.strokeStyle = 'rgba(217,180,90,.25)'; c.lineWidth = 2;
    c.strokeRect(46, 46, W - 92, H - 92);
    c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  }

  function wrap(c, text, maxW) {
    var words = String(text).split(/\s+/).filter(Boolean), lines = [], cur = '';
    for (var i = 0; i < words.length; i++) {
      var t = cur ? cur + ' ' + words[i] : words[i];
      if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = words[i]; }
      else cur = t;
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function toBlob(cv) {
    return new Promise(function (res) { cv.toBlob(function (b) { res(b); }, 'image/png'); });
  }

  /* ---------- صورة الآية ---------- */
  function ayahImage(s, n, text) {
    var pad = 76, size = 58, lh = size * 1.85, maxW = W - pad * 2;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = 1350;
    var c = cv.getContext('2d');
    return fontsReady(['58px ' + F_QURAN, '700 42px ' + F_UI]).then(function () {
      c.font = size + 'px ' + F_QURAN;
      var lines = wrap(c, text, maxW);
      var H = Math.max(1080, pad * 2 + 150 + lines.length * lh + 190);
      cv.height = H;
      base(cv, c, H);
      c.fillStyle = '#f0dda6'; c.font = '700 42px ' + F_UI;
      var nm = (window.QAPP && QAPP.suraName) ? QAPP.suraName(s) : ('سورة ' + s);
      c.fillText(nm, W / 2, 150);
      c.fillStyle = '#ffffff'; c.font = size + 'px ' + F_QURAN;
      c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 12;
      var y = 150 + 130;
      for (var k = 0; k < lines.length; k++) c.fillText(lines[k], W / 2, y + k * lh);
      c.shadowBlur = 0;
      c.fillStyle = '#f0dda6'; c.font = '700 40px ' + F_UI;
      c.fillText(L('الآية ', 'Ayah ') + ar(n), W / 2, y + lines.length * lh + 40);
      c.fillStyle = 'rgba(240,221,166,.75)'; c.font = '400 30px ' + F_UI;
      c.fillText('تطبيق القرآن والقبلة', W / 2, H - 70);
      return toBlob(cv);
    }).then(function (b) {
      if (!b) { toast('تعذّر إنشاء الصورة'); return null; }
      return { blob: b, name: 'ayah-' + s + '-' + n + '-1080.png' };
    });
  }

  /* ---------- تقرير الحفظ ---------- */
  function read(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function reportData() {
    var mem = read('qapp2.mem', []).filter(function (r) { return r && r.s && r.f && r.t; });
    var rev = read('qapp2.rev', {}) || {};
    var log = read('qapp2.revlog', []) || [];
    var ward = read('qapp2.ward', {}) || {};
    var t0 = new Date(); t0.setHours(0, 0, 0, 0); t0 = t0.getTime();
    var DAY = 86400000;
    var totalA = 0, per = {}, due = 0;
    function suraLen(s) {
      var S = window.QSURAS || [];
      if (!S.length || !S[s - 1]) return 9999;
      if (S[s]) return S[s].start - S[s - 1].start;
      return 6236 - S[s - 1].start;
    }
    mem.forEach(function (x) {
      var f = Math.max(1, x.f || 1), t = Math.min(x.t || 0, suraLen(x.s));
      var n = t - f + 1;
      if (!(n > 0)) return;
      totalA += n;
      per[x.s] = (per[x.s] || 0) + n;
      var e = rev[x.s + '-' + x.f + '-' + x.t];
      if (e && e.due <= t0 + DAY - 1) due++;
    });
    var top = Object.keys(per).map(function (s) { return { s: +s, n: per[s] }; })
      .sort(function (a, b) { return b.n - a.n; }).slice(0, 3);
    var days = 0;
    for (var i = 0; i < 14; i++) {
      var d = new Date(Date.now() - i * DAY).toISOString().slice(0, 10);
      if (log.indexOf(d) >= 0) days++;
    }
    return { totalA: totalA, ranges: mem.length, due: due, top: top, days14: days,
      wardStreak: ward.streak || 0, pct: Math.round(totalA / 6236 * 1000) / 10 };
  }
  function reportImage() {
    var d = reportData();
    var H = 1400;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d');
    return fontsReady(['700 52px ' + F_UI, '400 34px ' + F_AR, '700 44px ' + F_AR]).then(function () {
      base(cv, c, H);
      c.fillStyle = '#f0dda6'; c.font = '700 52px ' + F_UI;
      c.fillText('تقرير الحفظ', W / 2, 120);
      var now = new Date();
      var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
        'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
      c.fillStyle = 'rgba(240,221,166,.8)'; c.font = '400 30px ' + F_UI;
      c.fillText(ad(now.getDate()) + ' ' + MONTHS[now.getMonth()] + ' ' + ad(now.getFullYear()), W / 2, 178);

      var stats = [
        { v: d.totalA, k: 'آية محفوظة' },
        { v: d.ranges, k: 'مدى مسجّل' },
        { v: d.due, k: 'مستحق اليوم' },
        { v: d.wardStreak, k: 'يوم متتابع' }
      ];
      var bx = 90, by = 235, bw = (W - 180 - 3 * 18) / 4, bh = 150;
      stats.forEach(function (st, i) {
        var x = bx + i * (bw + 18);
        c.fillStyle = 'rgba(255,255,255,.06)';
        c.strokeStyle = 'rgba(217,180,90,.35)'; c.lineWidth = 2;
        c.beginPath();
        if (c.roundRect) c.roundRect(x, by, bw, bh, 18); else c.rect(x, by, bw, bh);
        c.fill(); c.stroke();
        c.fillStyle = '#ffffff'; c.font = '700 46px ' + F_AR;
        c.fillText(ad(st.v), x + bw / 2, by + 58);
        c.fillStyle = 'rgba(240,221,166,.85)'; c.font = '400 23px ' + F_UI;
        c.fillText(st.k, x + bw / 2, by + 114);
      });

      var py = 445, pw = W - 180;
      c.fillStyle = 'rgba(0,0,0,.55)';
      c.strokeStyle = 'rgba(217,180,90,.55)'; c.lineWidth = 2;
      c.beginPath();
      if (c.roundRect) c.roundRect(90, py, pw, 24, 12); else c.rect(90, py, pw, 24);
      c.fill(); c.stroke();
      var fill = Math.max(14, Math.min(pw, pw * Math.min(100, d.pct) / 100));
      c.fillStyle = '#d9b45a';
      c.beginPath();
      var rr = Math.min(6, fill / 2);
      if (c.roundRect) c.roundRect(90 + pw - fill, py, fill, 24, rr); else c.rect(90 + pw - fill, py, fill, 24);
      c.fill();
      c.fillStyle = 'rgba(240,221,166,.9)'; c.font = '400 30px ' + F_UI;
      c.fillText('نسبة المحفوظ من المصحف', W / 2, py + 66);
      c.fillStyle = '#ffffff'; c.font = '700 42px ' + F_AR;
      var pctTxt = d.pct < 1 ? 'أقل من واحد بالمئة' : (ad(Math.round(d.pct)) + '٪');
      c.fillText(pctTxt, W / 2, py + 120);

      c.fillStyle = '#f0dda6'; c.font = '700 34px ' + F_UI;
      c.fillText('أيام المراجعة في آخر أسبوعين', W / 2, 690);
      c.fillStyle = '#ffffff'; c.font = '700 42px ' + F_AR;
      c.fillText(ad(d.days14), W / 2, 742);

      var log = read('qapp2.revlog', []) || [];
      var dw = 46, gap = 18, total = 14 * dw + 13 * gap, sx = (W - total) / 2;
      for (var i = 0; i < 14; i++) {
        var dt = new Date(Date.now() - (13 - i) * 86400000).toISOString().slice(0, 10);
        var on = log.indexOf(dt) >= 0;
        c.fillStyle = on ? '#d9b45a' : 'rgba(255,255,255,.14)';
        c.beginPath();
        var cx = sx + i * (dw + gap);
        if (c.roundRect) c.roundRect(cx, 782, dw, dw, 12); else c.rect(cx, 782, dw, dw);
        c.fill();
      }

      c.fillStyle = '#f0dda6'; c.font = '700 34px ' + F_UI;
      c.fillText('أكثر السور حفظًا (بعدد الآيات)', W / 2, 900);

      if (d.top.length) {
        var maxN = d.top[0].n || 1;
        d.top.forEach(function (o, i) {
          var y = 975 + i * 100;
          var nm = (window.QAPP && QAPP.suraName) ? QAPP.suraName(o.s) : ('سورة ' + o.s);
          c.textAlign = 'right'; c.fillStyle = '#ffffff'; c.font = '400 38px ' + F_AR;
          c.fillText(nm, W - 90, y);
          c.textAlign = 'left'; c.fillStyle = 'rgba(240,221,166,.95)'; c.font = '700 34px ' + F_AR;
          c.fillText(ad(o.n), 90, y);
          var bwid = W - 180;
          c.fillStyle = 'rgba(255,255,255,.10)';
          c.fillRect(90, y + 28, bwid, 12);
          c.fillStyle = '#1595a8';
          var fw = Math.max(10, bwid * o.n / maxN);
          c.fillRect(90 + bwid - fw, y + 28, fw, 12);
          c.textAlign = 'center';
        });
      } else {
        c.fillStyle = 'rgba(255,255,255,.6)'; c.font = '400 32px ' + F_AR;
        c.fillText('سجّل مقدارًا من شاشة التحفيظ أولًا.', W / 2, 990);
      }

      c.fillStyle = 'rgba(240,221,166,.75)'; c.font = '400 30px ' + F_UI;
      c.fillText('تطبيق القرآن والقبلة', W / 2, H - 60);
      return toBlob(cv);
    }).then(function (b) {
      if (!b) { toast('تعذّر إنشاء التقرير'); return null; }
      return { blob: b, name: 'hifz-report.png' };
    });
  }

  /* ---------- تسليم الصورة ---------- */
  function deliver(blob, name) {
    var file = null;
    try { file = new File([blob], name, { type: 'image/png' }); } catch (e) {}
    if (file && navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
      navigator.share({ files: [file] }).catch(function () { showSheet(blob, name); });
      return;
    }
    showSheet(blob, name);
  }
  function showSheet(blob, name) {
    var url = URL.createObjectURL(blob);
    var old = document.getElementById('imgSheet');
    if (old) old.parentNode.removeChild(old);
    var d = document.createElement('div');
    d.className = 'sheet'; d.id = 'imgSheet';
    d.innerHTML = '<div class="panel">' +
      '<div class="phead"><h٢>الصورة جاهزة</h٢><button class="x" type="button">✕</button></div>' +
      '<img class="imgout" alt="صورة جاهزة للمشاركة" src="' + url + '">' +
      '<p class="note">اضغط مطوّلاً على الصورة لحفظها أو إرسالها، أو استخدم الزر أدناه.</p>' +
      '<a class="rmore" id="imgDl" href="' + url + '" download="' + name + '">حفظ الصورة</a>' +
      '</div>';
    document.body.appendChild(d);
    d.querySelector('.x').addEventListener('click', function () { d.hidden = true; });
    d.addEventListener('click', function (e) { if (e.target === d) d.hidden = true; });
  }

  window.QIMG = { ayah: ayahImage, report: reportImage, deliver: deliver, data: reportData };
})();

/* ==== js/alive.js ==== */
/* =====================================================================
   طبقة «الحياة» — البطاقات الحيّة: عدّاد الصلاة، متابعة القراءة، رفيق اليوم،
   أقسام، أجراس التنبيه لكل صلاة، والمسبحة بتصميمها وصوتها.
   كل الحالة على الجهاز (localStorage). لا تلمس نص المصحف ولا التفسير.
   ===================================================================== */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var ARD = '٠١٢٣٤٥٦٧٨٩';
  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(a, e) { return isAr() ? a : (e === undefined || e === null ? a : e); }
  function ar(n) {
    var s = String(n);
    if (window.QI && QI.lang !== 'ar') return s;
    return s.replace(/[0-9]/g, function (d) { return ARD[+d]; });
  }
  function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function read(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function toast(m) { if (window.QAPP && QAPP.toast) QAPP.toast(m); }
  function txt(id, s) { var el = document.getElementById(id); if (el && el.textContent !== s) el.textContent = s; }
  function fill(id, pct) { var el = document.getElementById(id); if (el) el.style.width = Math.max(0, Math.min(100, pct)) + '%'; }
  /* نصوص ثابتة بلغتين: data-a="عربي|English" */
  function applyA(root) {
    var list = (root || document).querySelectorAll('[data-a]');
    for (var i = 0; i < list.length; i++) {
      var parts = String(list[i].getAttribute('data-a')).split('|');
      var want = isAr() ? parts[0] : (parts[1] || parts[0]);
      if (list[i].textContent !== want) list[i].textContent = want;
    }
  }

  function daySeed() { var d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); }

  /* ------------------------------------------------------------------
     ١ · بطاقة الصلاة القادمة (الرئيسية + صفحة المواقيت)
     ------------------------------------------------------------------ */
  var ORDER = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];

  function prayCalc() {
    if (!window.QAPP || !QAPP.prayInfo) return null;
    var info;
    try { info = QAPP.prayInfo(); } catch (e) { return null; }
    if (!info || !info.chosen) return { chosen: false };
    var t = info.times, cur = info.cur;
    var next = null, prevH = null, prevKey = null;
    for (var i = 0; i < ORDER.length; i++) {
      if (t[ORDER[i]] > cur) { next = ORDER[i]; break; }
    }
    for (var j = ORDER.length - 1; j >= 0; j--) {
      if (t[ORDER[j]] <= cur) { prevH = t[ORDER[j]]; prevKey = ORDER[j]; break; }
    }
    var nextH = next ? t[next] : t.fajr + 24;
    if (!next) next = 'fajr';
    if (prevH == null) { prevH = t.isha - 24; prevKey = 'isha'; }
    var secs = Math.max(0, Math.round((nextH - cur) * 3600));
    var span = Math.max(1, (nextH - prevH) * 3600);
    var pct = Math.max(0, Math.min(100, ((cur - prevH) * 3600 / span) * 100));
    return { chosen: true, info: info, next: next, prev: prevKey, secs: secs, pct: pct,
      night: (cur >= t.maghrib || cur < t.sunrise) };
  }

  function clock(secs) {
    var p2 = function (n) { return (n < 10 ? '0' : '') + n; };
    var h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60), s = secs % 60;
    return ar(h > 0 ? h + ':' + p2(m) + ':' + p2(s) : p2(m) + ':' + p2(s));
  }

  function prayPaint() {
    var c = prayCalc();
    var hero = document.getElementById('aHero');
    var pName2 = document.getElementById('pName2'), pCount = document.getElementById('pCount');
    if (!c) return;
    if (!c.chosen) {
      txt('aNextName', L('اختر مدينتك أولًا', 'Choose your city first'));
      txt('aNextTime', '');
      txt('hCount', '--:--');
      fill('aHeroFill', 0);
      if (pName2) txt('pName2', L('اختر مدينتك أولًا', 'Choose your city first'));
      if (pCount) txt('pCount', '--:--');
      return;
    }
    var nm = c.info.pname(c.next);
    var tm = c.info.fmt(c.info.times[c.next], c.next !== 'sunrise');
    txt('aNextName', L('صلاة ', '') + nm);
    var nt = document.getElementById('aNextTime');
    if (nt && nt.innerHTML !== tm) nt.innerHTML = tm;
    txt('hCount', clock(c.secs));
    /* الشريط بيعدّ تنازلي مع العدّاد: يبدأ ممتلئ ويفضى، وبيسيب حد أدنى باين */
    fill('aHeroFill', Math.max(3, 100 - c.pct));
    if (hero) { hero.classList.toggle('aNight', !!c.night); hero.classList.toggle('aDay', !c.night); }
    if (pName2) txt('pName2', L('صلاة ', '') + nm);
    if (pCount) txt('pCount', clock(c.secs));
    var pt = document.getElementById('pTime2');
    if (pt && pt.innerHTML !== tm) pt.innerHTML = tm;
    fill('pFill', Math.max(3, 100 - c.pct));
    var ph = document.getElementById('aPrayHero');
    if (ph) { ph.classList.toggle('aNight', !!c.night); ph.classList.toggle('aDay', !c.night); }
  }

  var tickTimer = null;
  function startTick() {
    if (tickTimer) return;
    tickTimer = setInterval(function () {
      if (document.hidden) return;
      var home = document.getElementById('home');
      var ps = document.getElementById('praySheet');
      if ((home && !home.hidden) || (ps && !ps.hidden)) prayPaint();
    }, 1000);
  }

  /* ------------------------------------------------------------------
     ٢ · متابعة القراءة: آخر موضع + حفظ موضع
     ------------------------------------------------------------------ */
  /* مفتاح خاص بطبقة الحياة — التطبيق الأصلي بيكتب {page} على qapp2.pos فبنتعارض لو كتبنا عليه */
  var POS = 'qapp2.alive.pos';
  var APP_POS = 'qapp2.pos';

  function posGet() {
    var p = read(POS, null);
    if (p && p.s) return p;
    /* موضع التطبيق الأصلي محفوظ كرقم صفحة — نحوّله لأول آية في الصفحة */
    var a = read(APP_POS, null);
    if (a && a.page) {
      var f = pageFirstAyah(a.page);
      if (f) return { s: f.s, a: f.a, ts: a.ts || Date.now(), pin: null, page: a.page };
    }
    return null;
  }
  function posSave(o) { store(POS, o); renderResume(); }

  function pageFirstAyah(pg) {
    var P = window.QPAGES || [];
    var p = P[Math.min(P.length, Math.max(1, pg)) - 1];
    return p ? { s: p.s, a: p.a } : null;
  }

  function noteAyah(s, a) {
    if (!(s >= 1 && s <= 114) || !(a >= 1)) return;
    var cur = posGet() || {};
    posSave({ s: s, a: a, ts: Date.now(), pin: cur.pin || null });
  }
  function notePage(pg) {
    var f = pageFirstAyah(pg);
    if (f) noteAyah(f.s, f.a);
  }

  function suraName(s) {
    var S = window.QSURAS || [];
    var o = S[s - 1];
    if (!o) return L('سورة ', 'Surah ') + ar(s);
    return L('سورة ', 'Surah ') + (isAr() ? o.name : (o.en || o.name));
  }

  function renderResume() {
    var p = posGet();
    var posEl = document.getElementById('aResumePos'), subEl = document.getElementById('aResumeSub');
    if (!posEl || !subEl) return;
    var show = (p && p.pin) ? p.pin : p;
    if (!show) {
      posEl.textContent = L('لم تبدأ القراءة بعد', 'You have not started reading yet');
      subEl.textContent = L('افتح المصحف وسيتذكّر التطبيق موضعك', 'Open the mushaf and the app will remember where you stopped');
      return;
    }
    posEl.textContent = suraName(show.s) + ' · ' + L('الآية ', 'Ayah ') + ar(show.a);
    var g = window.QAPP && QAPP.gidx ? QAPP.gidx(show.s, show.a) : null;
    var bits = [];
    if (g != null && QAPP.jz) {
      var j = QAPP.jz(g);
      bits.push(L('الجزء ', 'Juz ') + ar(j.juz));
      bits.push(L('الحزب ', 'Hizb ') + ar(j.hizb));
    }
    if (g != null && QAPP.pageOf) bits.push(L('صفحة ', 'Page ') + ar(QAPP.pageOf(g)));
    if (p && p.pin) bits.push(L('محفوظ ✓', 'Saved ✓'));
    subEl.textContent = bits.join(' · ');
    var btn = document.getElementById('aSavePos');
    if (btn) {
      var pinned = !!(p && p.pin && show && p.pin.s === show.s && p.pin.a === show.a);
      btn.classList.toggle('on', pinned);
      btn.textContent = pinned ? L('محفوظ ✓', 'Saved ✓') : L('حفظ موضع القراءة', 'Save position');
    }
  }

  function wireResume() {
    var open = document.getElementById('aResumeOpen');
    if (open) open.addEventListener('click', function () {
      var p = posGet();
      var show = (p && p.pin) ? p.pin : p;
      if (show && window.QAPP && QAPP.goAyah) { QAPP.goAyah(show.s, show.a); return; }
      if (window.QAPP) QAPP.goPage(window.QAPP.page());
    });
    var save = document.getElementById('aSavePos');
    if (save) save.addEventListener('click', function () {
      var p = posGet() || pageFirstAyah(window.QAPP ? QAPP.page() : 1);
      if (!p) { toast(L('افتح المصحف أولًا', 'Open the mushaf first')); return; }
      var o = { s: p.s, a: p.a, ts: Date.now(), pin: { s: p.s, a: p.a, ts: Date.now() } };
      store(POS, o); renderResume();
      toast(L('حُفظ موضع القراءة ✓', 'Reading position saved ✓'));
    });
    /* التقاط الانتقال بين الصفحات */
    if (window.QAPP && QAPP.goPage) {
      var orig = window.QAPP.goPage;
      window.QAPP.goPage = function (pg) { var r = orig.apply(null, arguments); try { notePage(pg); } catch (e) {} return r; };
    }
    if (window.qGoPage && !window.qGoPage.__alive) {
      var o2 = window.qGoPage;
      window.qGoPage = function (pg) { var r = o2.apply(null, arguments); try { notePage(pg); } catch (e) {} return r; };
      window.qGoPage.__alive = true;
    }
    if (window.qGoAyah && !window.qGoAyah.__alive) {
      var o3 = window.qGoAyah;
      window.qGoAyah = function (s, a) { var r = o3.apply(null, arguments); try { noteAyah(s, a); } catch (e) {} return r; };
      window.qGoAyah.__alive = true;
    }
  }

  /* ------------------------------------------------------------------
     ٣ · رفيق اليوم: آية + حديث + دعاء
     ------------------------------------------------------------------ */
  var comp = { tab: 'ayah', hadith: null, hadithP: null, idx: null };

  function hadithLoad() {
    if (comp.hadith) return Promise.resolve(comp.hadith);
    if (comp.hadithP) return comp.hadithP;
    comp.hadithP = fetch('data/hadith.json').then(function (r) { return r.json(); }).then(function (d) {
      comp.hadith = d || []; return comp.hadith;
    }).catch(function () { comp.hadithP = null; return []; });
    return comp.hadithP;
  }

  function compRender() {
    var body = document.getElementById('aCompBody');
    if (!body) return;
    var seed = daySeed();
    if (comp.tab === 'ayah') {
      /* آيات اليوم من ملف صغير جاهز: الكارت يظهر صح من أول رسم قبل تحميل نص المصحف كله */
      var AY = (window.QDAY && QDAY.length) ? QDAY.map(function (x) { return [x.s, x.a, x.t, x.n]; })
             : ((window.QAPP && QAPP.ayahs) ? QAPP.ayahs() : []);
      if (!AY.length) {
        body.textContent = L('جارٍ التحميل…', 'Loading…');
        clearTimeout(comp.retry);
        comp.retry = setTimeout(function () { if (comp.tab === 'ayah') compRender(); }, 700);
        return;
      }
      var gi = (seed * 37) % AY.length;
      var it = AY[gi];
      body.innerHTML = '<p class="aAyahTxt">' + it[2] + '</p><span class="aSrc">' + (it[3] || suraName(it[0])) + ' · ' + L('الآية ', 'Ayah ') + ar(it[1]) + '</span>';
      comp.idx = { s: it[0], a: it[1] };
    } else if (comp.tab === 'hadith') {
      if (!comp.hadith) {
        body.innerHTML = '<p class="aHad">' + L('جارٍ تحميل الحديث…', 'Loading the hadith…') + '</p>';
        hadithLoad().then(function (d) {
          if (comp.tab === 'hadith') compRender();
        });
        return;
      }
      if (!comp.hadith.length) { body.innerHTML = '<p class="aHad">' + L('تعذّر تحميل الأحاديث.', 'Could not load the hadiths.') + '</p>'; return; }
      var h = comp.hadith[(seed * 53) % comp.hadith.length];
      body.innerHTML = '<p class="aHad">' + h.t + '</p><span class="aSrc">' + h.b + ' · ' + L('حديث رقم ', 'Hadith no. ') + ar(h.n) + (h.ch ? ' · ' + h.ch : '') + '</span>';
      comp.idx = { hadith: h };
    } else {
      var DU = comp.duas || null;
      if (!DU) {
        body.innerHTML = '<p class="aHad">' + L('جارٍ التحميل…', 'Loading…') + '</p>';
        fetch('data/duas.json').then(function (r) { return r.json(); }).then(function (d) { comp.duas = d || []; compRender(); }).catch(function () {
          body.innerHTML = '<p class="aHad">' + L('تعذّر التحميل.', 'Could not load.') + '</p>';
        });
        return;
      }
      if (!DU.length) { body.textContent = '—'; return; }
      var du = DU[(seed * 17) % DU.length];
      body.innerHTML = '<p class="aAyahTxt">' + du.t + '</p><span class="aSrc">' + suraName(du.s) + ' · ' + L('الآية ', 'Ayah ') + ar(du.a) + '</span>';
      comp.idx = { s: du.s, a: du.a };
    }
    var open = document.getElementById('aCompOpen');
    if (open) open.textContent = comp.tab === 'hadith' ? L('المزيد في المكتبة', 'More in the library') : L('افتح الآية', 'Open the verse');
  }

  function wireComp() {
    var seg = document.getElementById('aCompSeg');
    if (seg) seg.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      comp.tab = b.getAttribute('data-c') || 'ayah';
      $$('button', seg).forEach(function (x) { x.classList.toggle('on', x === b); });
      compRender();
    });
    var open = document.getElementById('aCompOpen');
    if (open) open.addEventListener('click', function () {
      if (comp.tab === 'hadith') {
        var lib = document.querySelector('[data-more="lib"]');
        if (lib) lib.click();
        return;
      }
      if (comp.idx && comp.idx.s && window.QAPP) QAPP.goAyah(comp.idx.s, comp.idx.a);
    });
  }

  /* ------------------------------------------------------------------
     ٤ · أجراس التنبيه لكل صلاة
     ------------------------------------------------------------------ */
  function psGet() {
    var st = (window.QAPP && QAPP.alertState) ? QAPP.alertState() : null;
    return (st && st.ps) || {};
  }
  function wireBells() {
    var list = document.getElementById('prayList');
    if (!list) return;
    list.addEventListener('click', function (e) {
      var b = e.target.closest('.pbell'); if (!b) return;
      var k = b.getAttribute('data-p');
      var st = (window.QAPP && QAPP.alertState) ? QAPP.alertState() : null;
      if (!st) return;
      st.ps = st.ps || {};
      var wasOn = !!st.on && st.ps[k] !== 0;
      if (!st.on) {
        /* أول ضغطة تُشغّل التنبيهات لهذه الصلاة */
        st.on = true;
        st.ps[k] = 1;
        if (typeof Notification !== 'undefined' && Notification.permission === 'default' && Notification.requestPermission) {
          Notification.requestPermission().catch(function () {});
        }
      } else {
        st.ps[k] = wasOn ? 0 : 1;
      }
      if (window.QAPP && QAPP.saveAlert) QAPP.saveAlert();
      var nowOn = !!st.on && st.ps[k] !== 0;
      b.classList.toggle('on', nowOn);
      b.setAttribute('aria-pressed', nowOn ? 'true' : 'false');
      var nm = b.getAttribute('aria-label');
      toast(nowOn ? L('تنبيه ' + nm + ' مفعّل ✓', 'Alert for ' + nm + ' is on ✓') : L('تنبيه ' + nm + ' مغلق', 'Alert for ' + nm + ' is off'));
    });
  }

  /* ------------------------------------------------------------------
     ٥ · المسبحة: وضعان، تصميمان، صوت، اهتزاز
     ------------------------------------------------------------------ */
  var TAS = 'qapp2.tas';
  var tas = { mode: 'sunna', design: 'circle', sound: 1, vib: 1, free: { text: 'سبحان الله وبحمده', count: 0, total: 0 } };
  var actx = null;

  function tasLoad() {
    var s = read(TAS, null);
    if (s) {
      if (s.mode === 'free' || s.mode === 'sunna') tas.mode = s.mode;
      if (s.design === 'beads' || s.design === 'circle') tas.design = s.design;
      tas.sound = s.sound === 0 ? 0 : 1;
      tas.vib = s.vib === 0 ? 0 : 1;
      if (s.free) tas.free = { text: s.free.text || tas.free.text, count: s.free.count || 0, total: s.free.total || 0 };
    }
  }
  function tasSave() { store(TAS, tas); }
  function vibOn() { return tas.vib === 1; }
  window.QALIVE = { vibOn: vibOn, noteAyah: noteAyah, notePage: notePage, renderResume: renderResume };

  function blip(up) {
    if (!tas.sound) return;
    try {
      if (!actx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        actx = new AC();
      }
      if (actx.state === 'suspended' && actx.resume) actx.resume();
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = 'triangle';
      o.frequency.value = up ? 880 : 620;
      g.gain.value = 0.0001;
      o.connect(g); g.connect(actx.destination);
      var t0 = actx.currentTime;
      g.gain.exponentialRampToValueAtTime(0.16, t0 + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.12);
      o.start(t0); o.stop(t0 + 0.14);
    } catch (e) {}
  }

  function beadsRender() {
    var host = document.getElementById('aBeads');
    if (!host) return;
    var N = 33, R = tas.design === 'beads' ? 132 : 122;
    var a0 = tas.design === 'beads' ? -200 : -90;
    var spanDeg = tas.design === 'beads' ? 220 : 360;
    var w = 270, cx = 135, cy = 135;
    var html = '<svg viewBox="0 0 270 270" aria-hidden="true">';
    if (tas.design === 'beads') {
      html += '<path d="M' + (cx + R * Math.cos(a0 * Math.PI / 180)) + ' ' + (cy + R * Math.sin(a0 * Math.PI / 180)) +
        ' A' + R + ' ' + R + ' 0 0 1 ' + (cx + R * Math.cos((a0 + spanDeg) * Math.PI / 180)) + ' ' + (cy + R * Math.sin((a0 + spanDeg) * Math.PI / 180)) +
        '" fill="none" stroke="currentColor" stroke-opacity=".28" stroke-width="2"/>';
    }
    for (var i = 0; i < N; i++) {
      var ang = (a0 + (spanDeg * i) / N) * Math.PI / 180;
      var x = cx + R * Math.cos(ang), y = cy + R * Math.sin(ang);
      var r = tas.design === 'beads' ? (i === 0 ? 7 : 5.4) : 4.2;
      html += '<circle class="bd" data-i="' + i + '" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '"/>';
    }
    html += '</svg>';
    host.innerHTML = html;
    beadsUpdate();
  }

  function beadsUpdate() {
    var host = document.getElementById('aBeads');
    if (!host) return;
    var st = (window.QAPP && QAPP.state) ? QAPP.state : null;
    var n = tas.mode === 'free' ? tas.free.count % 33 : (st ? (st.tasbih.count % 33) : 0);
    var total = tas.mode === 'free' ? (tas.free.count % 33 === 0 && tas.free.count > 0 ? 33 : tas.free.count % 33) : (st ? st.tasbih.count : 0);
    $$('.bd', host).forEach(function (c) {
      var i = +c.getAttribute('data-i');
      c.setAttribute('class', 'bd' + (i < total ? ' on' : '') + (i === total && total < 33 ? ' now' : ''));
    });
  }

  /* الصفر وحده يظهر نقطة/معيّنًا في الخطوط العربية، فنكتب كلمة بدلًا منه */
  function numGuard() {
    var num = document.getElementById('tasbihNum');
    if (!num) return;
    var st = (window.QAPP && QAPP.state) ? QAPP.state : null;
    var n = tas.mode === 'free' ? tas.free.count : (st ? st.tasbih.count : 0);
    if (n === 0) {
      var word = L('ابدأ', 'Start');
      if (num.textContent !== word) num.textContent = word;
      num.classList.add('word');
    } else {
      num.classList.remove('word');
    }
    var r = document.getElementById('tasbihRound');
    if (r && st && tas.mode === 'sunna' && (st.tasbih.round || 0) === 0) {
      r.textContent = L('الدورات: لم تبدأ', 'Rounds: none yet');
    }
  }

  function tasRender() {
    var dhikr = document.getElementById('aTasDhikr');
    var st = (window.QAPP && QAPP.state) ? QAPP.state : null;
    var sunna = tas.mode === 'sunna';
    var seg = document.getElementById('tasbihSeg');
    if (seg) seg.hidden = !sunna;
    var freeTxt = document.getElementById('aFreeTxt');
    if (freeTxt) freeTxt.hidden = sunna;
    var of = document.getElementById('aTasOf');
    if (dhikr) {
      if (sunna && st) {
        dhikr.textContent = ['سُبْحَانَ اللهِ', 'الْحَمْدُ لِلَّهِ', 'اللهُ أَكْبَرُ'][st.tasbih.dk] || 'سُبْحَانَ اللهِ';
      } else {
        dhikr.textContent = tas.free.text || 'سبحان الله وبحمده';
      }
    }
    if (of) of.textContent = sunna ? L('من ٣٣', 'of 33') : L('حر', 'free');
    var num = document.getElementById('tasbihNum');
    if (num && !sunna) num.textContent = ar(tas.free.count);
    if (num && sunna && st) num.textContent = ar(st.tasbih.count);
    beadsUpdate();
    var ds = document.getElementById('aDesigns');
    if (ds) $$('button', ds).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-design') === tas.design); });
    var sw = document.getElementById('aTasSound');
    if (sw) { sw.classList.toggle('on', tas.sound === 1); sw.setAttribute('aria-pressed', tas.sound ? 'true' : 'false'); }
    var sv = document.getElementById('aTasVib');
    if (sv) { sv.classList.toggle('on', tas.vib === 1); sv.setAttribute('aria-pressed', tas.vib ? 'true' : 'false'); }
    var mo = document.getElementById('aTasMode');
    if (mo) $$('button', mo).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-mode') === tas.mode); });
    numGuard();
  }

  function wireTasbih() {
    var sheet = document.getElementById('tasbihSheet');
    if (!sheet) return;
    /* في الوضع الحر: نمنع عدّاد التطبيق الأساسي من العمل، ونعدّ نحن */
    sheet.addEventListener('click', function (e) {
      if (tas.mode !== 'free') return;
      var pad = e.target.closest('#tasbihPad');
      if (!pad) return;
      e.stopPropagation();
      tas.free.count++; tas.free.total = (tas.free.total || 0) + 1;
      if (tas.free.count > 33) tas.free.count = 1;
      tasSave();
      var num = document.getElementById('tasbihNum');
      if (num) num.textContent = ar(tas.free.count);
      if (vibOn() && navigator.vibrate) { try { navigator.vibrate(tas.free.count === 33 ? 140 : 12); } catch (er) {} }
      blip(tas.free.count === 33);
      beadsUpdate();
      numGuard();
    }, true);
    /* صوت في الوضع المسنون (عدّاد التطبيق يعمل كما هو) */
    var pad = document.getElementById('tasbihPad');
    if (pad) pad.addEventListener('click', function () {
      if (tas.mode !== 'sunna') return;
      var st = (window.QAPP && QAPP.state) ? QAPP.state : null;
      blip(st && st.tasbih.count === 33);
      /* بعد عدّاد التطبيق (يُسجَّل بعده) */
      setTimeout(function () { beadsUpdate(); numGuard(); }, 0);
    });
    var mo = document.getElementById('aTasMode');
    if (mo) mo.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      tas.mode = b.getAttribute('data-mode') || 'sunna';
      tasSave(); tasRender();
    });
    var ds = document.getElementById('aDesigns');
    if (ds) ds.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      tas.design = b.getAttribute('data-design') || 'circle';
      tasSave(); beadsRender(); tasRender();
    });
    var s1 = document.getElementById('aTasSound');
    if (s1) s1.addEventListener('click', function () { tas.sound = tas.sound ? 0 : 1; tasSave(); tasRender(); if (tas.sound) blip(false); });
    var s2 = document.getElementById('aTasVib');
    if (s2) s2.addEventListener('click', function () { tas.vib = tas.vib ? 0 : 1; tasSave(); tasRender(); if (tas.vib && navigator.vibrate) { try { navigator.vibrate(20); } catch (e) {} } });
    var ft = document.getElementById('aFreeTxt');
    if (ft) {
      ft.value = tas.free.text || '';
      ft.addEventListener('input', function () {
        tas.free.text = ft.value.trim() || 'سبحان الله';
        tasSave();
        var d = document.getElementById('aTasDhikr');
        if (d) d.textContent = tas.free.text;
      });
    }
    /* أي إعادة رسم من التطبيق (فتح الورقة/تصفير) بتمرّ على numGuard */
    var numEl = document.getElementById('tasbihNum');
    if (numEl && window.MutationObserver) {
      new MutationObserver(function () { numGuard(); }).observe(numEl, { childList: true, characterData: true, subtree: true });
    }
    var rs = document.getElementById('tasbihReset');
    if (rs) rs.addEventListener('click', function () { tas.free.count = 0; tasSave(); tasRender(); });
    document.addEventListener('qi18n', function () { try { tasRender(); renderResume(); compRender(); } catch (e) {} });
  }

  /* ------------------------------------------------------------------
     ٦ · الأقسام
     ------------------------------------------------------------------ */
  function wireTiles() {
    $$('[data-tile]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-tile');
        if (k === 'reader' && typeof window.showView !== 'function') return;
        if (k === 'reader') {
          try { window.showView('reader'); } catch (e) {}
          if (window.QAPP) QAPP.goPage(QAPP.page());
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     تشغيل
     ------------------------------------------------------------------ */
  function init() {
    applyA();
    tasLoad();
    beadsRender();
    tasRender();
    wireResume();
    wireComp();
    wireBells();
    wireTasbih();
    wireTiles();
    compRender();
    renderResume();
    prayPaint();
    startTick();
    /* بعد أي إعادة رسم من التطبيق */
    document.addEventListener('qi18n', function () { try { applyA(); prayPaint(); renderResume(); compRender(); tasRender(); } catch (e) {} });
    var home = document.getElementById('home');
    if (home && window.MutationObserver) {
      new MutationObserver(function () { if (!home.hidden) { prayPaint(); renderResume(); } }).observe(home, { attributes: true, attributeFilter: ['hidden'] });
    }
    var ps = document.getElementById('praySheet');
    if (ps && window.MutationObserver) {
      new MutationObserver(function () {
        if (ps.hidden) return;
        try { if (window.QAPP && QAPP.rerenderPray) QAPP.rerenderPray(); } catch (e) {}
        prayPaint();
      }).observe(ps, { attributes: true, attributeFilter: ['hidden'] });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* ==== js/impactful.js ==== */
/* ================= آيات مؤثرة =================
   باب منفصل عن «القرآن كامل»: مقاطع قصيرة (آية أو آيتين) بتتكرر في الريلز،
   بصوت الشيخ أحمد بن علي العجمي، آية بآية من everyayah.
   المقطع بيتنزّل مرة واحدة ويتحفظ على الجهاز (IndexedDB) وبعدها يعمل دون اتصال. */
(function () {
  'use strict';
  var ED = 'ahmed_ibn_ali_al_ajamy_128kbps';
  var BASE = 'https://everyayah.com/data/' + ED + '/';
  var DB = 'qapp2-audio', STORE = 'files';
  var data = null, dbp = null, loaded = false;
  var pl = { on: false, i: -1, el: null, q: [], qi: 0, url: null, busy: false };
  var filt = '';

  function isAr() { return !window.QI || QI.lang === 'ar'; }
  function L(a, e) { return isAr() ? a : e; }
  function toast(m) { try { if (window.QAPP && QAPP.toast) QAPP.toast(m); } catch (e) {} }
  function digitsAr() { try { var x = JSON.parse(localStorage.getItem('qapp2.set') || '{}'); return x.digits !== 'lat'; } catch (e) { return true; } }
  function arn(n) { var t = String(n); return digitsAr() ? t.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : t; }
  function pad3(n) { var s = String(n); return s.length === 1 ? '00' + s : (s.length === 2 ? '0' + s : s); }
  function surName(n) { var S = window.QSURAS || []; return (S[n - 1] && S[n - 1].name) || ('سورة ' + n); }
  function refOf(it) { return it.a1 === it.a2 ? surName(it.s) + ' · ' + arn(it.a1) : surName(it.s) + ' · ' + arn(it.a1) + '–' + arn(it.a2); }
  function zero() { return digitsAr() ? '٠' : '0'; }
  function durOf(s) { var m = Math.floor(s / 60), r = Math.round(s % 60); return m ? arn(m) + ':' + (r < 10 ? zero() : '') + arn(r) : arn(r) + ' ' + L('ث', 's'); }
  function mb(b) { return (b / 1048576).toFixed(b > 10485760 ? 0 : 1).replace('.', isAr() ? '٫' : '.'); }

  /* ---------- التخزين ---------- */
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
      return new Promise(function (res) {
        var t = d.transaction(STORE, 'readonly').objectStore(STORE).get(k);
        t.onsuccess = function () { res(t.result || null); };
        t.onerror = function () { res(null); };
      });
    }).catch(function () { return null; });
  }
  function idbPut(k, v) {
    return db().then(function (d) {
      return new Promise(function (res) {
        var t = d.transaction(STORE, 'readwrite');
        t.objectStore(STORE).put(v, k);
        t.oncomplete = function () { res(v); };
        t.onerror = function () { res(null); };
      });
    }).catch(function () { return null; });
  }
  function keyOf(s, a) { return 'imp|ajmi|' + pad3(s) + '|' + pad3(a); }

  /* ---------- الصوت ---------- */
  function clip(s, a) {
    var k = keyOf(s, a);
    return idbGet(k).then(function (rec) {
      if (rec && rec.blob && rec.blob.size) return rec.blob;
      return fetch(BASE + pad3(s) + pad3(a) + '.mp3').then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
        return r.blob();
      }).then(function (b) {
        return idbPut(k, { blob: b, size: b.size, ts: Date.now() }).then(function () { return b; });
      });
    });
  }
  function stop() {
    pl.on = false; pl.q = []; pl.qi = 0;
    if (pl.el) { try { pl.el.pause(); } catch (e) {} }
    if (pl.url) { try { URL.revokeObjectURL(pl.url); } catch (e) {} pl.url = null; }
    paintRows();
  }
  function step() {
    if (!pl.on) return;
    if (pl.qi >= pl.q.length) { stop(); return; }
    var s = pl.q[pl.qi][0], a = pl.q[pl.qi][1];
    clip(s, a).then(function (b) {
      if (!pl.on) return;
      if (pl.url) { try { URL.revokeObjectURL(pl.url); } catch (e) {} }
      pl.url = URL.createObjectURL(b);
      pl.el.src = pl.url;
      var p = pl.el.play();
      if (p && p.catch) p.catch(function () {});
    }).catch(function () {
      if (!pl.on) return;
      stop();
      toast(L('يحتاج اتصالًا بالإنترنت أول مرة لتنزيل المقطع.', 'A connection is needed the first time.'));
    });
  }
  function playItem(i) {
    if (!data || !data.items[i]) return;
    var it = data.items[i];
    var same = pl.on && pl.i === i;
    stop();
    if (same) return;
    if (!pl.el) {
      pl.el = new Audio();
      pl.el.preload = 'none';
      pl.el.addEventListener('ended', function () { if (!pl.on) return; pl.qi++; step(); });
      pl.el.addEventListener('error', function () {
        if (!pl.on) return;
        stop();
        toast(L('تعذّر تشغيل المقطع.', 'Could not play.'));
      });
    }
    pl.on = true; pl.i = i; pl.q = []; pl.qi = 0;
    for (var a = it.a1; a <= it.a2; a++) pl.q.push([it.s, a]);
    step(); paintRows();
  }

  /* ---------- الواجهة ---------- */
  function paintRows() {
    var host = document.getElementById('impList');
    if (!host || !data) return;
    var items = data.items;
    var rows = host.querySelectorAll('.impRow');
    rows.forEach(function (r) {
      var i = +r.getAttribute('data-i');
      var on = pl.on && pl.i === i;
      r.classList.toggle('on', on);
      var b = r.querySelector('.impPl');
      if (b) b.textContent = on ? '⏸' : '▶';
    });
  }
  function paintCached() {
    if (!data) return;
    var seen = 0;
    data.items.forEach(function (it, i) {
      idbGet(keyOf(it.s, it.a1)).then(function (rec) {
        if (!rec || !rec.blob) return;
        var r = document.querySelector('.impRow[data-i="' + i + '"]');
        if (r) { var c = r.querySelector('.impCk'); if (c) c.textContent = '✓ ' + L('محفوظ', 'saved'); }
      });
    });
  }
  function themes() {
    var out = [], seen = {};
    (data ? data.items : []).forEach(function (it) { if (!seen[it.theme]) { seen[it.theme] = 1; out.push(it.theme); } });
    return out;
  }
  function render() {
    var host = document.getElementById('impList');
    if (!host) return;
    if (!data) { host.innerHTML = '<p class="note">' + L('جارٍ التحميل…', 'Loading…') + '</p>'; return; }
    var items = data.items.filter(function (it) { return !filt || it.theme === filt; });
    host.innerHTML = items.map(function (it) {
      var i = data.items.indexOf(it);
      return '<button type="button" class="impRow" data-i="' + i + '">' +
        '<i class="impPl">▶</i>' +
        '<span class="impT"><b>' + it.name + '</b><span>' + refOf(it) + ' · ' + it.theme + '</span></span>' +
        '<span class="impD">' + durOf(it.dur) + '</span>' +
        '<span class="impCk"></span></button>';
    }).join('') || '<p class="empty">' + L('لا يوجد مقطع في هذا الباب.', 'Nothing here.') + '</p>';
    paintRows();
    paintCached();
  }
  function renderChips() {
    var host = document.getElementById('impChips');
    if (!host || !data) return;
    var all = ['', ].concat(themes());
    host.innerHTML = all.map(function (t) {
      return '<button type="button" data-t="' + t + '"' + (filt === t ? ' class="on"' : '') + '>' + (t || L('الكل', 'All')) + '</button>';
    }).join('');
    host.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        filt = b.getAttribute('data-t') || '';
        renderChips(); render();
      });
    });
  }
  function paintProg(p, txt) {
    var bar = document.getElementById('impBar'), fill = document.getElementById('impFill'), pr = document.getElementById('impProg');
    if (bar) bar.hidden = !(p >= 0);
    if (fill && p >= 0) fill.style.width = Math.max(2, Math.min(100, p)) + '%';
    if (pr && txt !== undefined) pr.textContent = txt;
  }
  function dlAll() {
    if (pl.busy || !data) return;
    pl.busy = true;
    var codes = [];
    data.items.forEach(function (it) { for (var a = it.a1; a <= it.a2; a++) codes.push([it.s, a]); });
    var i = 0, got = 0, fail = 0, done = 0;
    paintProg(0, L('جارٍ التنزيل…', 'Downloading…'));
    (function next() {
      if (i >= codes.length) {
        pl.busy = false; paintProg(null);
        paintProg(-1, fail ? L('انتهى، و' + arn(fail) + ' مقطعًا لم يُنزَّل.', 'Done, ' + fail + ' failed.')
          : L('تم ✓ المجموعة محفوظة على الجهاز (' + mb(got) + ' ميجا) وتعمل دون اتصال.', 'Saved (' + mb(got) + ' MB)'));
        render(); return;
      }
      var c = codes[i++];
      clip(c[0], c[1]).then(function (b) { got += b.size; done++; }).catch(function () { fail++; }).then(function () {
        paintProg((done + fail) / codes.length * 100,
          L('تنزيل ' + arn(done + fail) + ' من ' + arn(codes.length) + ' · ' + mb(got) + ' ميجا',
            'Downloading ' + (done + fail) + '/' + codes.length));
        setTimeout(next, 0);
      });
    })();
  }

  function load() {
    if (loaded) return Promise.resolve(data);
    loaded = true;
    return fetch('data/impactful.json').then(function (r) { return r.json(); }).then(function (d) {
      data = d; return data;
    }).catch(function () { data = { items: [] }; return data; });
  }
  function openSheet() {
    var sh = document.getElementById('impSheet');
    if (!sh) return;
    try { if (window.QAPP && QAPP.closeAll) QAPP.closeAll(); else document.querySelectorAll('.sheet').forEach(function (x) { x.hidden = true; }); } catch (e) {}
    sh.hidden = false;
    load().then(function () { renderChips(); render(); });
  }
  function wire() {
    var b = document.querySelector('[data-more="imp"]');
    if (b && !b.__imp) { b.__imp = 1; b.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); openSheet(); }); }
    var list = document.getElementById('impList');
    if (list && !list.__imp) {
      list.__imp = 1;
      list.addEventListener('click', function (e) {
        var r = e.target.closest ? e.target.closest('.impRow') : null;
        if (!r) return;
        playItem(+r.getAttribute('data-i'));
      });
    }
    var d = document.getElementById('impDlAll');
    if (d && !d.__imp) { d.__imp = 1; d.addEventListener('click', dlAll); }
    // إغلاق الشيت يوقف الصوت
    var sh = document.getElementById('impSheet');
    if (sh && !sh.__imp) {
      sh.__imp = 1;
      sh.addEventListener('click', function (e) {
        if (e.target.closest && (e.target.closest('[data-close]') || e.target === sh)) { try { stop(); } catch (err) {} }
      }, true);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
  window.QIMPACT = { open: openSheet, stop: stop, state: function () { return { on: pl.on, i: pl.i, t: pl.el ? +pl.el.currentTime.toFixed(2) : 0, blob: !!(pl.el && pl.el.src && pl.el.src.indexOf('blob:') === 0), paused: pl.el ? pl.el.paused : null }; } };
})();

/* ==== js/ui-extras.js ==== */
/* أزرار التنقل الثابتة + مبدّل ألوان الموقع — بنفس شكل «جنة القرءان» */
(function () {
  'use strict';
  if (window.__qxExtras) return;
  window.__qxExtras = 1;

  /* ===== ١) أزرار التنقل: أعلى · رجوع · تقدم · أسفل ===== */
  var css = ''
    + '.nav4{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:45;display:flex;flex-direction:column;gap:8px;direction:ltr}'
    + '.nav4 button{width:46px;height:46px;min-width:44px;min-height:44px;border-radius:14px;border:2px solid var(--brand);background:var(--card);color:var(--brand);display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 2px 8px #0002;touch-action:manipulation}'
    + '.nav4 button svg{width:24px;height:24px;display:block;fill:currentColor}'
    + '.nav4 button:active{transform:scale(.96)}'
    + '.nav4 button[disabled]{opacity:.38;cursor:default;box-shadow:none}'
    + '@media(max-width:1239px){.nav4{left:6px;bottom:calc(10px + env(safe-area-inset-bottom));gap:0}'+ '.nav4 button[data-k="back"],.nav4 button[data-k="fwd"],.nav4 button[data-k="down"]{display:none}'+ '.nav4 button{width:38px;height:38px;min-width:38px;min-height:38px;border-radius:12px;opacity:.92}'+ '.nav4 button svg{width:18px;height:18px}}'+ '@media(max-width:430px){.hdr{gap:4px!important;padding:8px 6px!important}.hbtn{font-size:13px!important;padding:6px 8px!important;min-height:36px!important}.hbtn svg{width:18px;height:18px}}'
    + '@media(max-width:400px){.nav4{left:8px;bottom:calc(8px + env(safe-area-inset-bottom));gap:6px}.nav4 button{width:44px;height:44px;border-radius:12px}.nav4 button svg{width:22px;height:22px}}'
    + '@media print{.nav4{display:none}}'
    /* مبدّل الألوان */
    + '#thmBtn{display:flex;align-items:center;justify-content:center}'
    + '#thmBtn svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'
    + '#thmSheet{position:fixed;inset:0;z-index:9995;display:none;align-items:flex-end;justify-content:center;background:#0007}'
    + '#thmSheet.on{display:flex}'
    + '#thmSheet .box{width:100%;max-width:460px;background:var(--bg);color:var(--ink);border-radius:18px 18px 0 0;padding:16px 14px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -8px 30px #0004}'
    + '#thmSheet h3{margin:0 0 12px;font-size:16px;font-weight:800;color:var(--brand);text-align:center}'
    + '#thmSheet .opt{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;min-height:52px;margin:0 0 8px;padding:10px 14px;border:1px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink);font:inherit;font-size:16px;font-weight:700;cursor:pointer;text-align:start}'
    + '#thmSheet .opt .dot{width:26px;height:26px;border-radius:50%;flex:0 0 26px;border:2px solid #0002}'
    + '#thmSheet .opt .nm{flex:1}'
    + '#thmSheet .opt .ck{width:22px;height:22px;flex:0 0 22px;color:var(--brand)}'
    + '#thmSheet .opt .ck svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.3;stroke-linecap:round;stroke-linejoin:round}'
    + '#thmSheet .opt[aria-pressed="true"]{border-color:var(--brand);background:var(--soft)}'
    + '#thmSheet .cls{width:100%;min-height:48px;margin-top:4px;border:1px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink);font:inherit;font-weight:800;font-size:15px;cursor:pointer}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var SVG = {
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 4.5 16 12l-7.5 7.5-1.7-1.7L12.6 12 6.8 6.2z"/></svg>',
    fwd: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 4.5 8 12l7.5 7.5 1.7-1.7L11.4 12l5.8-5.8z"/></svg>',
    up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5.5 4.5 13l1.7 1.7L11 9.9V19h2V9.9l4.8 4.8L19.5 13z"/></svg>',
    down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 18.5 19.5 11l-1.7-1.7L13 14.1V5h-2v9.1L6.2 9.3 4.5 11z"/></svg>'
  };
  var w = document.createElement('div');
  w.className = 'nav4';
  w.setAttribute('role', 'group');
  w.setAttribute('aria-label', 'أزرار التنقل');
  w.innerHTML =
    '<button type="button" data-k="up" aria-label="أعلى الصفحة" title="أعلى الصفحة">' + SVG.up + '</button>' +
    '<button type="button" data-k="back" aria-label="رجوع" title="رجوع">' + SVG.back + '</button>' +
    '<button type="button" data-k="fwd" aria-label="تقدم" title="تقدم">' + SVG.fwd + '</button>' +
    '<button type="button" data-k="down" aria-label="أسفل الصفحة" title="أسفل الصفحة">' + SVG.down + '</button>';
  document.body.appendChild(w);

  var bk = w.querySelector('[data-k="back"]'), fw = w.querySelector('[data-k="fwd"]');
  function paintHist() {
    if (bk) bk.disabled = history.length <= 1;
    if (fw) fw.disabled = true;
  }
  paintHist();
  w.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-k]');
    if (!b || b.disabled) return;
    var k = b.getAttribute('data-k');
    if (k === 'up') window.scrollTo({ top: 0, behavior: 'smooth' });
    else if (k === 'down') window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
    else if (k === 'back') { try { history.back(); } catch (err) {} }
    else if (k === 'fwd') { try { history.forward(); } catch (err) {} }
  });
  window.addEventListener('popstate', paintHist);

  /* ===== ٢) ألوان الموقع: أربع لوحات، الاختيار محفوظ ===== */
  var KEY = 'qapp_theme', DEF = 'bronze';
  var NAMES = { bronze: 'برونزي', gold: 'ذهبي', emerald: 'زمردي', sky: 'سماوي' };
  var DOTS = {
    bronze: 'linear-gradient(140deg,#a8763f,#8a5a30)',
    gold: 'linear-gradient(140deg,#b3893f,#7d5430)',
    emerald: 'linear-gradient(140deg,#0d6b52,#073f32)',
    sky: 'linear-gradient(140deg,#1b6d8c,#17607e)'
  };
  function getT() {
    try { var v = localStorage.getItem(KEY); return NAMES[v] ? v : DEF; } catch (e) { return DEF; }
  }
  function applyT(k) {
    if (!NAMES[k]) k = DEF;
    document.documentElement.setAttribute('data-jqt', k);
    try { localStorage.setItem(KEY, k); } catch (e) {}
    paintT();
  }
  function paintT() {
    var cur = getT();
    var opts = document.querySelectorAll('#thmSheet .opt');
    for (var i = 0; i < opts.length; i++) {
      var on = opts[i].getAttribute('data-k') === cur;
      opts[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      var ck = opts[i].querySelector('.ck');
      if (ck) ck.innerHTML = on ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.4"/></svg>' : '';
    }
  }
  applyT(getT());

  var hdr = document.querySelector('.hright') || document.querySelector('.hdr');
  /* زرار الألوان القديم (البالِتة) اتشال نهائيًا — الألوان بقت من أيقونة الموقع #sami_colors */
  if (hdr && !document.getElementById('thmBtn') && !document.getElementById('sami_colors')) {
    var btn = document.createElement('button');
    btn.className = 'hbtn hicon';
    btn.id = 'thmBtn';
    btn.type = 'button';
    btn.title = 'لون الموقع';
    btn.setAttribute('aria-label', 'تغيير لون الموقع');
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 0-5H13a2 2 0 0 1 0-4h4a4 4 0 0 0 0-8h-5z"/><circle cx="7.5" cy="10" r="1.1" fill="currentColor" stroke="none"/><circle cx="10" cy="6.6" r="1.1" fill="currentColor" stroke="none"/><circle cx="14.5" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>';
    var night = document.getElementById('nightBtn');
    if (night && night.parentNode) night.parentNode.insertBefore(btn, night);
    else hdr.appendChild(btn);
  }

  var sheet = document.createElement('div');
  sheet.id = 'thmSheet';
  sheet.innerHTML = '<div class="box"><h٣>لون الموقع</h٣>' +
    Object.keys(NAMES).map(function (k) {
      return '<button class="opt" type="button" data-k="' + k + '"><span class="dot" style="background:' + DOTS[k] + '"></span><span class="nm">' + NAMES[k] + '</span><span class="ck"></span></button>';
    }).join('') +
    '<button class="cls" type="button">إغلاق</button></div>';
  document.body.appendChild(sheet);
  paintT();

  var tb = document.getElementById('thmBtn');
  if (tb) tb.addEventListener('click', function () { sheet.classList.add('on'); paintT(); });
  sheet.addEventListener('click', function (e) {
    if (e.target === sheet || e.target.closest('.cls')) { sheet.classList.remove('on'); return; }
    var o = e.target.closest('.opt');
    if (o) { applyT(o.getAttribute('data-k')); }
  });
})();

/* ==== js/app-counters.js ==== */
/* عدّاد app: زوار + تنزيلات — من عدّادنا المشترك (sami-counters). مفيش خدمة خارجية.
   بيستخدم عناصر الصفحة الحقيقية: #aCounts / #aCntVisits / #aCntDl.
   لو الـendpoint فشل: السطر كله يختفي — مفيش نقط ولا صفر وهمي. */
(function () {
  "use strict";
  if (window.__appCounters) return; /* مرة واحدة بس — لو اتحمّل في أكتر من مكان */
  window.__appCounters = 1;

  var BASE = "https://sami-counters.samisaleh875.workers.dev/api/count";
  var V = BASE + "?site=app";
  var D = BASE + "?site=app-dl";
  var LS = "app.counters.v3";
  var APK = "quran-qibla.apk";

  function day() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function ar(n) { return String(n).replace(/[0-9]/g, function (c) { return "٠١٢٣٤٥٦٧٨٩"[+c]; }); }
  function box() { return document.getElementById("aCounts"); }
  function sv() { return document.getElementById("aCntVisits"); }
  function sd() { return document.getElementById("aCntDl"); }

  function hide() {
    var b = box();
    if (b) { b.hidden = true; b.style.display = "none"; }
  }

  function paint(v, d) {
    var b = box(), a = sv(), c = sd();
    if (!b || !a || !c) return;
    if (v === null || d === null) { hide(); return; }
    a.textContent = "الزيارات " + ar(v);
    c.textContent = "التنزيلات " + ar(d);
    b.style.display = "";
    b.hidden = false;
  }

  function cached() { try { var o = JSON.parse(localStorage.getItem(LS) || "null"); if (o && o.day === day()) return o; } catch (e) {} return null; }
  function save(v, d) { try { localStorage.setItem(LS, JSON.stringify({ day: day(), v: v, d: d })); } catch (e) {} }
  function vid() {
    var K = "app.vid", v = "";
    try { v = localStorage.getItem(K) || ""; } catch (e) {}
    if (!v) { v = "v" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); try { localStorage.setItem(K, v); } catch (e) {} }
    return v;
  }
  function get(u) { return fetch(u, { mode: "cors", cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
  function num(o, keys) { if (!o) return null; for (var i = 0; i < keys.length; i++) if (typeof o[keys[i]] === "number") return o[keys[i]]; return null; }

  function run() {
    var c = cached();
    if (c) { paint(c.v, c.d); return; }
    var id = vid();
    get(V + "&hit=1&vid=" + encodeURIComponent(id) + "&_=" + Date.now()).then(function (o) {
      if (o && typeof o.views === "number") return o;
      return get(V + "&_=" + Date.now()); /* احتياطي: قراءة بدون نبضة */
    }).then(function (o) {
      var v = num(o, ["real", "views", "total"]);
      if (v === null) { hide(); return; }
      return get(D + "&_=" + Date.now()).then(function (dl) {
        var d = num(dl, ["installs", "downloads", "dlTotal"]);
        paint(v, d);
        if (d !== null) save(v, d);
      });
    }).catch(function () { hide(); });
  }

  /* التنزيل: نبضة واحدة في الجلسة + زيادة فورية في الرقم المعروض */
  function countApk(a) {
    var u; try { u = new URL(a.getAttribute("href"), location.href); } catch (e) { return; }
    if (!APK || u.pathname !== APK) return;
    var K = "app.dl.counted";
    try { if (sessionStorage.getItem(K) === "1") return; sessionStorage.setItem(K, "1"); } catch (e) {}
    var c = sd();
    if (c) {
      var m = (c.textContent || "").match(/[٠-٩]+/);
      if (m) {
        var cur = Number(m[0].replace(/[٠-٩]/g, function (ch) { return "٠١٢٣٤٥٦٧٨٩".indexOf(ch); })) || 0;
        c.textContent = "التنزيلات " + ar(cur + 1);
      }
    }
    var q = D + "&hit=1&vid=" + encodeURIComponent(vid()) + "&type=download&f=app.apk";
    try { if (!navigator.sendBeacon || !navigator.sendBeacon(q)) fetch(q, { mode: "cors", cache: "no-store", keepalive: true }); } catch (e) {}
  }
  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
    if (a) countApk(a);
  }, true);

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
