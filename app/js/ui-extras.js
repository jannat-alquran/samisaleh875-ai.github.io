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
