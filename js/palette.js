/* jn-palette.js — لوحة الـ١٣ لون: نسخة غامقة من كل صبغة. مالك واحد لـ jqSetTheme على الصفحات الغامقة. */
(function(){
  'use strict';
  if (window.__jnPalette) return;
  window.__jnPalette = true;
  var KEY = 'jq_theme', DEF = 'navy';
  /* bg, card, ink, muted, accent, accent2 — كلها درجات غامقة بنفس صبغة الاسم */
  var P = {
    /* البرونزي محجوز للهوية الدافئة في الرئيسية، وليس ضمن اختيارات الزائر. */
    bronze:   ['#12100c','#1b1710','#f2ece0','#b8ad99','#c9a24e','#8a6a2a'],
    navy:     ['#0b1524','#16202C','#e8f0f8','#9fb0c4','#c9a24e','#8a6a2a'],
    night:    ['#050f1f','#0b1726','#e8f0f8','#9fb0c4','#e4c778','#a8853c'],
    sand:     ['#17140f','#242018','#f2ebdc','#bdb29c','#c8a86a','#8f7642'],
    charcoal: ['#121415','#1c1f21','#e9eced','#a9b3b8','#c9b98f','#8d8060']
  };
  var NAMES = {navy:'كحلي ملكي',night:'ليلي هادئ',sand:'رملي دافئ',charcoal:'فحمي هادئ'};
  var ORDER = ['bg','card','ink','muted','accent','accent2'];
  var VAR = {bg:['--jn-bg','--bg','--jq-paper','--t-bg1','--panel2'],card:['--jn-card','--card','--jq-card','--t-card','--panel'],
             ink:['--jn-ink','--ink','--jq-ink','--t-ink'],muted:['--jn-muted','--muted','--jq-muted','--t-muted'],
             accent:['--jn-gold','--brand','--link','--jq-gold','--t-accent','--t-accent2'],accent2:['--jn-gold2','--brand2','--t-accent2']};

  function css(){
    if (document.getElementById('jn-pal-css')) return;
    var s = document.createElement('style'); s.id = 'jn-pal-css';
    s.textContent =
      'html[data-jqt] body{background-color:var(--jn-bg)!important;color:var(--jn-ink)!important}'
      + 'html[data-jqt]:not([data-jn-warm]) .stage,html[data-jqt]:not([data-jn-warm]) .wrap{background-color:var(--jn-bg)!important}'
      + 'html[data-jqt] a{color:var(--jn-gold)}'
      + '#jnPalSheet{position:fixed;inset:0;z-index:2147482000;display:none;background:rgba(3,10,20,.72);backdrop-filter:blur(3px)}'
      + '#jnPalSheet.on{display:flex;align-items:center;justify-content:center}'
      + '#jnPalBox{background:var(--jn-card,#0b1726);border:1px solid rgba(201,162,78,.55);border-radius:18px;padding:18px;width:min(92vw,420px);max-height:86vh;overflow:auto;box-shadow:0 20px 60px rgba(0,0,0,.6)}'
      + '#jnPalBox h3{margin:0 0 4px;color:var(--jn-gold,#c9a24e);font:800 19px/1.4 inherit}'
      + '#jnPalBox p{margin:0 0 12px;color:var(--jn-muted,#9fb0c4);font:600 14px/1.6 inherit}'
      + '#jnPalReader{display:flex;align-items:center;justify-content:center;min-height:46px;margin:12px 0 6px;border-radius:12px;border:1.5px solid rgba(201,162,78,.55);background:rgba(201,162,78,.10);color:var(--jn-gold,#c9a24e);font:800 15px/1.4 inherit;text-decoration:none}'
      + '#jnPalReader:hover{background:rgba(201,162,78,.18)}'
      + '#jnPalGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}'
      + '.jnPalB{display:flex;align-items:center;gap:8px;min-height:48px;padding:10px;border-radius:12px;border:1.5px solid rgba(201,162,78,.3);background:rgba(255,255,255,.04);color:var(--jn-ink,#e8f0f8);font-family:inherit;font-size:14px;font-weight:700;line-height:1.4;cursor:pointer}'
      + '.jnPalB[aria-pressed="true"]{border-color:var(--jn-gold,#c9a24e);box-shadow:0 0 0 2px rgba(201,162,78,.45)}'
      + '.jnPalB i{width:16px;height:16px;border-radius:50%;display:block;flex:0 0 auto;border:1px solid rgba(255,255,255,.25)}'
      + '#jnPalX{margin-top:14px;width:100%;min-height:46px;padding:11px;border-radius:12px;border:1px solid rgba(201,162,78,.5);background:transparent;color:var(--jn-ink,#e8f0f8);font-family:inherit;font-size:15px;font-weight:800;cursor:pointer}';
    (document.head || document.documentElement).appendChild(s);
  }

  function get(){
    try{ var v = localStorage.getItem(KEY); if (P[v]) return v; if (v) localStorage.removeItem(KEY); }catch(e){}
    /* صفحات القراءة (data-rd): الفاتح هو الافتراضي — نطبّق البالِتة الغامقة بس
       لو الزائر اختارها بنفسه (محفوظة في localStorage). */
    if (document.documentElement.hasAttribute('data-rd')) { return ''; }
    return DEF;
  }

  function apply(k){
    if (!k) { return; }
    /* الرئيسية: البالِتة الدافية (برونزي #12100c) — مش كحلي الموقع */
    if (document.documentElement.hasAttribute('data-jn-warm')) { k = 'bronze'; }
    if (!P[k]) k = DEF;
    var p = P[k], r = document.documentElement, st = r.style, i, j, list;
    for (i = 0; i < ORDER.length; i++){
      list = VAR[ORDER[i]];
      for (j = 0; j < list.length; j++) st.setProperty(list[j], p[i], 'important');
    }
    r.setAttribute('data-jqt', k);
    var cls = (' ' + r.className + ' ').replace(/ jn-theme-[a-z]+ /g,' ').replace(/\s+/g,' ').replace(/^ | $/g,'');
    r.className = (cls ? cls + ' ' : '') + 'jn-theme-' + k;
    if (r.hasAttribute('data-jn-warm')) { return; }   /* الرئيسية: بالِتة دافية متعمدة */
    r.setAttribute('data-jn-dark','1');
    try{ if (document.body){ document.body.style.setProperty('background-color', p[0], 'important'); document.body.style.setProperty('color', p[2], 'important'); document.body.classList.add('dark'); } }catch(e){}
    try{ localStorage.setItem(KEY, k); }catch(e){}
    mark(k);
  }
  window.jqSetTheme = function(k){ css(); apply(k); };

  function mark(k){
    var b = document.querySelectorAll('.jnPalB'), i;
    for (i = 0; i < b.length; i++) b[i].setAttribute('aria-pressed', b[i].getAttribute('data-k') === k ? 'true' : 'false');
  }

  function sheet(){
    css();
    var s = document.getElementById('jnPalSheet');
    if (s) return s;
    s = document.createElement('div'); s.id = 'jnPalSheet';
    var opts = '', k;
    for (k in P) if (P.hasOwnProperty(k) && k !== 'bronze') opts += '<button class="jnPalB" type="button" data-k="' + k + '" aria-pressed="false"><i style="background:' + P[k][4] + '"></i><span>' + NAMES[k] + '</span></button>';
    s.innerHTML = '<div id="jnPalBox" role="dialog" aria-modal="true" aria-label="لون الموقع"><h3>لون الموقع</h3><p>اختر ما يريح عينك. يُحفظ اختيارك على جهازك.</p><div id="jnPalGrid">' + opts + '</div><a id="jnPalReader" href="/quran/reader/">أنماط القراءة</a><button id="jnPalX" type="button">إغلاق</button></div>';
    document.body.appendChild(s);
    function closeSheet(){
      s.classList.remove('on');
      if (s._returnFocus && typeof s._returnFocus.focus === 'function') s._returnFocus.focus();
    }
    s.addEventListener('click', function(e){ if (e.target === s) closeSheet(); });
    document.getElementById('jnPalX').onclick = closeSheet;
    document.addEventListener('keydown', function(e){
      if (!s.classList.contains('on')) return;
      if (e.key === 'Escape'){ e.preventDefault(); closeSheet(); return; }
      if (e.key === 'Tab'){
        var focusable = s.querySelectorAll('button:not([disabled])');
        if (!focusable.length) return;
        var first = focusable[0], last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
      }
    });
    s.querySelectorAll('.jnPalB').forEach(function(b){
      b.onclick = function(){ apply(b.getAttribute('data-k')); setTimeout(closeSheet, 160); };
    });
    return s;
  }

  function wire(){
    /* صفحة عندها لوحة ألوان خاصة بيها (زي الرئيسية): مانلمسش زرارها،
       عشان ما يفتحوش قائمتين مع بعض. */
    if (document.getElementById('palSheet')) return;
    var ids = ['btnPalette','sami_colors','jqtBtn'], i, b;
    for (i = 0; i < ids.length; i++){
      b = document.getElementById(ids[i]);
      if (b && b.getAttribute('data-jnPal') !== '1'){
        b.setAttribute('data-jnPal','1');
        b.addEventListener('click', function(e){ e.preventDefault(); var s = sheet(); s._returnFocus = b; mark(get()); s.classList.add('on'); var active = s.querySelector('.jnPalB[aria-pressed="true"]') || s.querySelector('.jnPalB'); if (active) active.focus(); });
      }
    }
  }

  css();
  apply(get());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ css(); apply(get()); wire(); });
  else { wire(); }
  [300, 1200, 3000].forEach(function(t){ setTimeout(wire, t); });
})();
