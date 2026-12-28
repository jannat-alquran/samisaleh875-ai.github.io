/* جنة القرءان — نظام الخطوط العربية
   زر «أ» في الشريط يفتح قائمة الخطوط. الاختيار بيتحفظ على الجهاز.
   نص المصحف (.jqt) بيفضل على خط المصحف دايمًا — fonts.css بتستثنيه. */
(function () {
  'use strict';

  var KEY = 'jn-site-font';
  var CSS_HREF = '/assets/css/fonts.css';

  var FONTS = [
    { id: '',            name: 'خط الموقع الافتراضي', label: 'زي ما هو',        stack: '' },
    { id: 'amiri',       name: 'أميري',               label: 'نسخ كلاسيكي',    stack: "'Amiri',serif" },
    { id: 'scheherazade',name: 'شهرزاد',              label: 'نسخ واضح كبير',  stack: "'Scheherazade New',serif" },
    { id: 'lateef',      name: 'لطيف',                label: 'نسخ خفيف',       stack: "'Lateef',serif" },
    { id: 'noto-kufi',   name: 'نوتو كوفي',           label: 'كوفي حديث',      stack: "'Noto Kufi Arabic',sans-serif" },
    { id: 'reem-kufi',   name: 'ريم كوفي',            label: 'كوفي أنيق',      stack: "'Reem Kufi',sans-serif" },
    { id: 'aref-ruqaa',  name: 'عارف رقعة',           label: 'رقعة فخمة',      stack: "'Aref Ruqaa',serif" },
    { id: 'cairo',       name: 'القاهرة',             label: 'حديث سهل',       stack: "'Cairo',sans-serif" },
    { id: 'tajawal',     name: 'تجوّل',               label: 'حديث رشيق',      stack: "'Tajawal',sans-serif" },
    { id: 'almarai',     name: 'المراعي',             label: 'حديث مريح',      stack: "'Almarai',sans-serif" }
  ];

  function ensureCss() {
    if (document.querySelector('link[data-jn-fonts-css]')) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = CSS_HREF;
    l.setAttribute('data-jn-fonts-css', '1');
    document.head.appendChild(l);
  }

  function read() {
    try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; }
  }

  function apply(id) {
    var h = document.documentElement;
    if (id) { h.setAttribute('data-site-font', id); }
    else { h.removeAttribute('data-site-font'); }
    try { if (id) localStorage.setItem(KEY, id); else localStorage.removeItem(KEY); } catch (e) {}
  }

  function close(sheet) {
    sheet.classList.remove('on');
    var b = document.getElementById('jnFontBtn');
    if (b) { b.setAttribute('aria-expanded', 'false'); }
  }

  function build() {
    var sheet = document.createElement('div');
    sheet.className = 'jn-fontsheet';
    sheet.id = 'jnFontSheet';
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    sheet.setAttribute('aria-label', 'الخطوط');

    var box = document.createElement('div');
    box.className = 'jn-fontbox';

    var h = document.createElement('h3');
    h.textContent = 'الخطوط';
    box.appendChild(h);

    var cur = read();
    FONTS.forEach(function (f) {
      var row = document.createElement('button');
      row.type = 'button';
      row.className = 'jn-fontrow';
      row.setAttribute('aria-pressed', f.id === cur ? 'true' : 'false');
      row.setAttribute('data-font', f.id);
      if (f.stack) row.style.fontFamily = f.stack;

      var n = document.createElement('span');
      n.className = 'jn-fname';
      n.textContent = f.name;

      var lab = document.createElement('span');
      lab.className = 'jn-flabel';
      lab.textContent = f.label;

      row.appendChild(n);
      row.appendChild(lab);

      row.addEventListener('click', function () {
        apply(f.id);
        Array.prototype.forEach.call(box.querySelectorAll('.jn-fontrow'), function (r) {
          r.setAttribute('aria-pressed', r === row ? 'true' : 'false');
        });
        close(sheet);
      });

      box.appendChild(row);
    });

    var x = document.createElement('button');
    x.type = 'button';
    x.className = 'jn-fontx';
    x.textContent = 'إغلاق';
    x.addEventListener('click', function () { close(sheet); });
    box.appendChild(x);

    sheet.appendChild(box);

    sheet.addEventListener('click', function (ev) {
      if (ev.target === sheet) close(sheet);
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') close(sheet);
    });

    document.body.appendChild(sheet);
    return sheet;
  }

  function wire() {
    ensureCss();
    apply(read());

    var btn = document.getElementById('jnFontBtn');
    if (!btn) return;
    var sheet = document.getElementById('jnFontSheet') || build();

    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', function (ev) {
      ev.preventDefault();
      var open = sheet.classList.toggle('on');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wire);
  } else {
    wire();
  }
})();
