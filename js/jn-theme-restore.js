/* jn-theme-restore.js — ES5 · يقرأ اللون المحفوظ من الرئيسية ويطبّقه على أي صفحة داخلية */
(function () {
  if (window.__jnThemeRestore) { return; }
  window.__jnThemeRestore = true;

  var P = {
    bronze:  ['#f6f0e4','#efe6d4','#fffdf8','#2b2118','#6b5b45','#dfd3c0','#8a5a30','#a8763f'],
    gold:    ['#f7f2e6','#f1e8d4','#fffdf7','#2a2214','#6b5a41','#e7dcc2','#7d5430','#b3893f'],
    emerald: ['#f2f6f2','#e7efe8','#ffffff','#16241e','#54655c','#d9e5dc','#0b5a46','#0d6b52'],
    sky:     ['#e9f4fb','#d7ebf7','#ffffff','#16242c','#4a6070','#cfe3ec','#17607e','#1b6d8c'],
    sand:    ['#f7f0e2','#efe3cc','#fffcf5','#2d2617','#6f6247','#e3d6ba','#8b6b34','#a9853f'],
    olive:   ['#f5f6ec','#eaecd8','#ffffff','#23261a','#5c6347','#dde0c4','#5f6b2a','#7c8a3a'],
    rose:    ['#fdf1f3','#f8e2e7','#fffdfd','#2c1a1e','#6d4a51','#f0d3d9','#9d3b52','#c25b74'],
    amber:   ['#fdf6e8','#f8ead0','#fffdf7','#2b2113','#6b5a3d','#f0dcb8','#a8681a','#c98429'],
    turquoise:['#eefaf8','#d9f2ee','#ffffff','#12282a','#47635f','#c7e8e2','#0f6f6a','#15938c'],
    navy:    ['#101a2b','#16223a','#16223a','#e6edf7','#9fb0c9','#24334f','#3a6ea5','#4f86c0'],
    violet:  ['#f4f1fb','#e9e2f7','#ffffff','#221b33','#5a4f74','#ddd3f0','#5b3f9e','#7a5fc0'],
    charcoal:['#1b1d20','#23262a','#23262a','#e9ecef','#a3adb6','#343a40','#6b7a86','#8b9aa6'],
    night:   ['#0f1620','#16202c','#16202c','#e8eef4','#9fb0bf','#26333f','#2f6f8f','#4a90b0']
  };
  var VARS = ['--t-bg1','--t-bg2','--t-card','--t-ink','--t-muted','--t-line','--t-accent','--t-accent2'];
  var ALT = {
    '--t-bg1': ['--bg','--jq-paper','--jn-paper'],
    '--t-card': ['--card','--jq-card','--jn-card'],
    '--t-ink': ['--ink','--jq-ink','--jn-ink'],
    '--t-muted': ['--muted','--jq-muted','--jn-muted'],
    '--t-line': ['--line','--jq-line','--jn-line'],
    '--t-accent': ['--brand','--brand-d','--link','--jq-green','--jn-green'],
    '--t-accent2': ['--brand2','--jq-gold','--jn-gold']
  };

  function apply(k) {
    var p = P[k];
    if (!p) { return; }
    var r = document.documentElement, st = r.style, i, j, a;
    for (i = 0; i < VARS.length; i++) {
      st.setProperty(VARS[i], p[i], 'important');
      a = ALT[VARS[i]] || [];
      for (j = 0; j < a.length; j++) { st.setProperty(a[j], p[i], 'important'); }
    }
    r.setAttribute('data-jqt', k);
    var dark = (k === 'night' || k === 'charcoal' || k === 'navy');
    if (!dark) { return; }
    if (r.hasAttribute('data-jn-warm')) { return; }   /* الرئيسية: بالِتة دافية متعمدة */
    r.setAttribute('data-jn-dark', '1');
    try {
      var css = 'html[data-jn-dark="1"] body{background:' + p[0] + '!important;color:' + p[3] + '!important}'
        + 'html[data-jn-dark="1"] .card,html[data-jn-dark="1"] .ex,html[data-jn-dark="1"] .aya,html[data-jn-dark="1"] .box,html[data-jn-dark="1"] section{background:' + p[2] + '!important;border-color:' + p[5] + '!important;color:' + p[3] + '!important}'
        + 'html[data-jn-dark="1"] h1,html[data-jn-dark="1"] h2,html[data-jn-dark="1"] h3,html[data-jn-dark="1"] h4,html[data-jn-dark="1"] .card h1,html[data-jn-dark="1"] .card h2,html[data-jn-dark="1"] .card h3{color:#E4C778!important}'
        + 'html[data-jn-dark="1"] p,html[data-jn-dark="1"] li,html[data-jn-dark="1"] td,html[data-jn-dark="1"] th,html[data-jn-dark="1"] span{color:' + p[3] + '!important}'
        + 'html[data-jn-dark="1"] a{color:#D9B455!important}'
        + 'html[data-jn-dark="1"] .src,html[data-jn-dark="1"] .crumb,html[data-jn-dark="1"] .muted,html[data-jn-dark="1"] small{color:' + p[4] + '!important}'
        + 'html[data-jn-dark="1"] table,html[data-jn-dark="1"] tr,html[data-jn-dark="1"] td{border-color:' + p[5] + '!important}'
        + 'html[data-jn-dark="1"] input,html[data-jn-dark="1"] select{background:' + p[2] + '!important;color:' + p[3] + '!important;border-color:' + p[5] + '!important}'
        + 'html[data-jn-dark="1"] a.btn,html[data-jn-dark="1"] .btn,html[data-jn-dark="1"] button,html[data-jn-dark="1"] a.dl,html[data-jn-dark="1"] .links a{background:#1D4B3B!important;color:#F0DDA8!important;border:1px solid #C8A24A!important}'
        + 'html[data-jn-dark="1"] header,html[data-jn-dark="1"] .top{background:linear-gradient(180deg,#12241E,#0B1713)!important;border-bottom-color:#C8A24A!important}';
      var s = document.createElement('style');
      s.id = 'jn-dark-css';
      s.appendChild(document.createTextNode(css));
      (document.head || document.documentElement).appendChild(s);
    } catch (e) {}
  }

  function init() {
    var k = '';
    try { k = localStorage.getItem('jq_theme') || ''; } catch (e) {}
    if (!k) { k = document.documentElement.getAttribute('data-jqt') || ''; }
    if (k && P[k]) { apply(k); }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();
