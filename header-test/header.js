/* ===== الهيدر المعياري — السلوك =====
   المتغيّرات (تتحدد قبل تحميل الملف):
   window.STDHDR = {
     name:'جَنَّة القُرءَان', icon:'/brand/jannat-v1/icon-192.png',
     search:'/search.html', index:'/quran/', install:'/apps.html',
     themeKey:'jq_theme', palettes:{bronze:'برونزي',gold:'ذهبي',emerald:'زمردي',sky:'سماوي'}
   }; */
(function () {
  'use strict';
  var C = window.STDHDR || {};
  var KEY = C.themeKey || 'jq_theme';
  var PAL = C.palettes || { bronze: 'برونزي', gold: 'ذهبي', emerald: 'زمردي', sky: 'سماوي' };
  var $ = function (id) { return document.getElementById(id); };

  /* 0) الهيدر الجديد يستبدل القديم — مفيش صفّين (data-std-header="off" يلغي ده) */
  if (document.body && !document.body.hasAttribute('data-std-header')) {
    document.body.setAttribute('data-std-header', '');
  }

  /* 1) المفضلة */
  var fav = $('stdFav');
  if (fav) fav.addEventListener('click', function () {
    var url = location.href, title = document.title;
    if (window.sidebar && window.sidebar.addPanel) { window.sidebar.addPanel(title, url, ''); return; }
    if (window.external && ('AddFavorite' in window.external)) { window.external.AddFavorite(url, title); return; }
    alert('اضغط Ctrl+D لإضافة الصفحة للمفضلة');
  });

  /* 2) الفهرس */
  var idx = $('stdIndex');
  if (idx) idx.addEventListener('click', function () { location.href = C.index || '/quran/'; });

  /* 3) الألوان — قايمة الألوان، والاختيار محفوظ */
  function currentTheme() { try { return localStorage.getItem(KEY) || 'bronze'; } catch (e) { return 'bronze'; } }
  function setTheme(k) {
    document.documentElement.setAttribute('data-jqt', k);
    try { localStorage.setItem(KEY, k); } catch (e) {}
  }
  setTheme(currentTheme());
  var colorsBtn = $('stdColors');
  var sheet = null;
  function buildSheet() {
    if (sheet) return sheet;
    sheet = document.createElement('div');
    sheet.id = 'stdSheet';
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-label', 'لون الموقع');
    var html = '<div class="stdsheet-box"><h3>لون الموقع</h3><div class="stdsheet-opts">';
    Object.keys(PAL).forEach(function (k) {
      html += '<button type="button" class="stdopt" data-k="' + k + '"><span>' + PAL[k] + '</span></button>';
    });
    html += '</div><button type="button" class="stdclose">إغلاق</button></div>';
    sheet.innerHTML = html;
    document.body.appendChild(sheet);
    sheet.addEventListener('click', function (e) { if (e.target === sheet) sheet.classList.remove('on'); });
    sheet.querySelector('.stdclose').addEventListener('click', function () { sheet.classList.remove('on'); });
    sheet.querySelectorAll('.stdopt').forEach(function (b) {
      b.addEventListener('click', function () { setTheme(b.dataset.k); sheet.classList.remove('on'); });
    });
    return sheet;
  }
  if (colorsBtn) colorsBtn.addEventListener('click', function () { buildSheet().classList.add('on'); });

  /* 4) اللغات */
  var lang = $('stdLang');
  if (lang) lang.addEventListener('click', function () {
    var langs = C.langs || { ar: 'العربية', en: 'English', fr: 'Français', id: 'Bahasa' };
    var box = $('stdLangMenu');
    if (!box) {
      box = document.createElement('div');
      box.id = 'stdLangMenu';
      box.className = 'stdlangmenu';
      box.innerHTML = Object.keys(langs).map(function (k) {
        return '<a href="?lang=' + k + '">' + langs[k] + '</a>';
      }).join('');
      document.body.appendChild(box);
    }
    box.classList.toggle('on');
  });

  /* 5) مشاركة */
  var share = $('stdShare');
  if (share) share.addEventListener('click', function () {
    var data = { title: document.title, url: location.href };
    if (navigator.share) { navigator.share(data).catch(function () {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { alert('تم نسخ الرابط'); });
  });

  /* 6) تثبيت التطبيق */
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; });
  var inst = $('stdInstall');
  if (inst) inst.addEventListener('click', function () {
    if (deferred) { deferred.prompt(); deferred = null; return; }
    location.href = C.install || '/apps.html';
  });

  /* 7) البحث */
  var form = $('stdSearchForm');
  if (form) {
    form.action = C.search || '/search.html';
    form.addEventListener('submit', function (e) {
      var q = ($('stdQ').value || '').trim();
      if (!q) { e.preventDefault(); return; }
      form.action = (C.search || '/search.html') + '?q=' + encodeURIComponent(q);
    });
  }

  /* 8) الشريط المرسوم: سهم فوق + تراك + سهم تحت */
  var bar = $('stdBar'), thumb = $('stdThumb'), track = $('stdTrack');
  if (bar && thumb && track) {
    var raf = 0;
    function upd() {
      raf = 0;
      var d = document.documentElement, vh = window.innerHeight, sh = d.scrollHeight;
      if (sh <= vh + 2) { bar.style.display = 'none'; return; }
      bar.style.display = 'flex';
      var trackH = track.clientHeight || (vh - 32);
      var h = Math.max(40, Math.round(trackH * vh / sh));
      thumb.style.height = h + 'px';
      var max = sh - vh, y = Math.min(max, Math.max(0, window.scrollY || d.scrollTop));
      thumb.style.transform = 'translateY(' + Math.round(y / max * (trackH - h)) + 'px)';
    }
    function q() { if (!raf) raf = requestAnimationFrame(upd); }
    window.addEventListener('scroll', q, { passive: true });
    window.addEventListener('resize', q);
    window.addEventListener('load', q);
    setTimeout(q, 300); setTimeout(q, 1200); q();
    $('stdUp').addEventListener('click', function () { window.scrollBy({ top: -window.innerHeight * 0.9, behavior: 'smooth' }); });
    $('stdDown').addEventListener('click', function () { window.scrollBy({ top: window.innerHeight * 0.9, behavior: 'smooth' }); });
  }
})();
