/* وحدة الخطوط — جَنَّة — ٢٨ ديسمبر ٢٠٢٦
   اختيار خط عربي للموقع كله، محفوظ للزائر في نفس المفتاح القديم (jn-font).
   مستقلة تمامًا عن شريط جنة (jn-bar.js) عشان تقدر تشتغل على الرئيسية من غير
   ما تحمّل الشريط أو تخفي هيدر الصفحة.
   الاستخدام: حط عنصر بـid="jnFontBtn" في الهيدر، والحمل الملف بس. */
(function () {
  'use strict';
  if (window.__jnFonts) return;
  window.__jnFonts = 1;

  var FONTS = [
    { id: '', name: 'خط الموقع الأصلي', note: '' },
    { id: 'amiri', name: 'أميري', note: 'نسخي كلاسيكي' },
    { id: 'scheherazade', name: 'شهارزاد', note: 'نسخي للمتون' },
    { id: 'lateef', name: 'لطيف', note: 'نسخي خفيف' },
    { id: 'cairo', name: 'القاهرة', note: 'حديث واضح' },
    { id: 'tajawal', name: 'تجوال', note: 'حديث رشيق' },
    { id: 'almarai', name: 'المراعي', note: 'حديث مريح' },
    { id: 'noto-kufi', name: 'نوتو كوفي', note: 'كوفي هندسي' },
    { id: 'reem-kufi', name: 'ريم كوفي', note: 'كوفي أنيق' },
    { id: 'aref-ruqaa', name: 'عارف رقعة', note: 'رقعة تحريرية' }
  ];
  var KEY = 'jn-font';
  var CSS_ID = 'jnFontsCss';
  var STYLE_ID = 'jnFontsUi';

  var FAMILY = {
    amiri: 'Amiri', scheherazade: 'Scheherazade New', lateef: 'Lateef',
    cairo: 'Cairo', tajawal: 'Tajawal', almarai: 'Almarai',
    'noto-kufi': 'Noto Kufi Arabic', 'reem-kufi': 'Reem Kufi', 'aref-ruqaa': 'Aref Ruqaa'
  };

  function loadCss() {
    if (document.getElementById(CSS_ID)) return;
    var l = document.createElement('link');
    l.id = CSS_ID; l.rel = 'stylesheet'; l.href = '/assets/css/fonts.css?v=20261228a';
    document.head.appendChild(l);
  }
  function uiCss() {
    if (document.getElementById(STYLE_ID)) return;
    var st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = [
      '.jn-fontsheet{position:fixed;inset:0;z-index:9999;display:none;align-items:flex-end;justify-content:center;background:rgba(4,14,24,.62);padding:16px}',
      '.jn-fontsheet.on{display:flex}',
      '.jn-fontbox{width:100%;max-width:520px;max-height:82vh;overflow:auto;background:#0d2436;color:#eaf4fb;border:1px solid rgba(120,190,220,.28);border-radius:18px;padding:14px 14px 18px;box-shadow:0 18px 60px rgba(0,0,0,.45)}',
      '.jn-fontbox h3{margin:2px 0 12px;font-size:1.05rem;font-weight:700;text-align:center}',
      '.jn-fontrow{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:11px 14px;margin:6px 0;background:rgba(255,255,255,.05);color:inherit;border:1px solid rgba(120,190,220,.18);border-radius:12px;font:inherit;cursor:pointer;text-align:start}',
      '.jn-fontrow:hover{background:rgba(255,255,255,.09)}',
      '.jn-fontrow[aria-pressed="true"]{border-color:#f1c96d;background:rgba(241,201,109,.14)}',
      '.jn-fname{font-size:1.15rem;line-height:1.5}',
      '.jn-flabel{font-size:.78rem;opacity:.72;white-space:nowrap}',
      '.jn-fontx{width:100%;margin-top:10px;padding:11px;border-radius:12px;border:1px solid rgba(120,190,220,.28);background:transparent;color:inherit;font:inherit;cursor:pointer}'
    ].join('');
    document.head.appendChild(st);
  }
  function saved() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }

  function applyFont(id) {
    var h = document.documentElement;
    if (id) h.setAttribute('data-site-font', id); else h.removeAttribute('data-site-font');
    try { if (id) localStorage.setItem(KEY, id); else localStorage.removeItem(KEY); } catch (e) {}
    var rows = document.querySelectorAll('.jn-fontrow');
    for (var i = 0; i < rows.length; i++) {
      rows[i].setAttribute('aria-pressed', rows[i].getAttribute('data-font') === (id || '') ? 'true' : 'false');
    }
  }

  function sheet() {
    var el = document.getElementById('jnFontSheet');
    if (el) return el;
    el = document.createElement('div');
    el.className = 'jn-fontsheet'; el.id = 'jnFontSheet';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'اختيار الخط');
    var box = document.createElement('div');
    box.className = 'jn-fontbox';
    var h3 = document.createElement('h3');
    h3.textContent = 'خط الموقع';
    box.appendChild(h3);
    for (var i = 0; i < FONTS.length; i++) {
      (function (f) {
        var row = document.createElement('button');
        row.type = 'button'; row.className = 'jn-fontrow';
        row.setAttribute('data-font', f.id);
        row.setAttribute('aria-pressed', 'false');
        var nm = document.createElement('span');
        nm.className = 'jn-fname';
        nm.textContent = 'جنة القرءان';
        if (f.id && FAMILY[f.id]) nm.style.fontFamily = "'" + FAMILY[f.id] + "'";
        var lb = document.createElement('span');
        lb.className = 'jn-flabel';
        lb.textContent = f.name + (f.note ? ' · ' + f.note : '');
        row.appendChild(nm); row.appendChild(lb);
        row.addEventListener('click', function () { applyFont(f.id); });
        box.appendChild(row);
      })(FONTS[i]);
    }
    var x = document.createElement('button');
    x.type = 'button'; x.className = 'jn-fontx'; x.textContent = 'إغلاق';
    x.addEventListener('click', function () { el.classList.remove('on'); });
    box.appendChild(x);
    el.appendChild(box);
    el.addEventListener('click', function (e) { if (e.target === el) el.classList.remove('on'); });
    document.body.appendChild(el);
    return el;
  }

  function open() {
    var el = sheet();
    var cur = document.documentElement.getAttribute('data-site-font') || '';
    var rows = el.querySelectorAll('.jn-fontrow');
    for (var i = 0; i < rows.length; i++) {
      rows[i].setAttribute('aria-pressed', rows[i].getAttribute('data-font') === cur ? 'true' : 'false');
    }
    el.classList.add('on');
  }

  function ensure() {
    uiCss(); loadCss();
    var btn = document.getElementById('jnFontBtn');
    if (btn && !btn.getAttribute('data-wired')) {
      btn.setAttribute('data-wired', '1');
      btn.addEventListener('click', open);
    }
  }

  var s = saved();
  if (s) { loadCss(); document.documentElement.setAttribute('data-site-font', s); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ensure);
  else ensure();
  setTimeout(ensure, 700);
  setTimeout(ensure, 1800);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { var el = document.getElementById('jnFontSheet'); if (el) el.classList.remove('on'); }
  });
})();
