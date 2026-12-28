/* © سامي صالح — ودجت الألوان الموحّد v5
   زر عائم واحد بأيقونة الموقع + لوحة فيها: الأيقونة والاسم · نهاري/ليلي · ١٣ لون · رجوع للأصل.
   مفتاح واحد: sami.color — وبيكتب data-jqt و data-theme على <html> و<body>. */
(function () {
  'use strict';
  var me = document.currentScript;
  var KEY = 'sami.color';
  var site = (me && me.getAttribute('data-site')) || (location.hostname.split('.')[0] || '');
  var icon = (me && me.getAttribute('data-icon')) || ('/brand/' + site + '-v1/header.webp');
  var name = (me && me.getAttribute('data-name')) || document.title || site;
  var MOUNT = (me && me.getAttribute('data-mount')) || '';
  var THEMES = [
    {id:'bronze',name:'برونزي',dot:'#a8763f'},{id:'gold',name:'ذهبي',dot:'#b3893f'},
    {id:'emerald',name:'زمردي',dot:'#0d6b52'},{id:'sky',name:'سماوي',dot:'#1b6d8c'},
    {id:'sand',name:'رملي',dot:'#a9853f'},{id:'olive',name:'زيتوني',dot:'#7c8a3a'},
    {id:'rose',name:'وردي',dot:'#c25b74'},{id:'amber',name:'عنبري',dot:'#c98429'},
    {id:'turquoise',name:'فيروزي',dot:'#15938c'},{id:'navy',name:'كحلي',dot:'#4f86c0'},
    {id:'violet',name:'بنفسجي',dot:'#7a5fc0'},{id:'charcoal',name:'فحمي',dot:'#8b9aa6'},
    {id:'night',name:'ليلي',dot:'#C4AE86'}
  ];
  var PALETTE = "/* © سامي صالح — الثيمات الأربعة للمواقع اللي ألوانها مكتوبة هيكس مش متغيّرات. */\nhtml[data-jqt=\"bronze\"]{--t-accent:#8a5a30;--t-accent2:#a8763f;--si-bg:#f6f2e8;--si-hd1:#0a4f5c;--si-hd2:#12697a;--si-card:#fffdf8;--si-line:#e2dccb;--si-ink:#1d2a24;--si-muted:#5f6f67}\nhtml[data-jqt=\"gold\"]{--t-accent:#7d5430;--t-accent2:#b3893f;--si-bg:#f7f2e6;--si-hd1:#5b3d1f;--si-hd2:#7d5430;--si-card:#fffdf7;--si-line:#e7dcc2;--si-ink:#2a2214;--si-muted:#6b5a41}\nhtml[data-jqt=\"emerald\"]{--t-accent:#0b5a46;--t-accent2:#0d6b52;--si-bg:#f2f6f2;--si-hd1:#073f32;--si-hd2:#0b5a46;--si-card:#ffffff;--si-line:#d9e5dc;--si-ink:#16241e;--si-muted:#54655c}\nhtml[data-jqt=\"sky\"]{--t-accent:#17607e;--t-accent2:#1b6d8c;--si-bg:#e6f4fd;--si-hd1:#0f4a63;--si-hd2:#17607e;--si-card:#ffffff;--si-line:#cfe3ec;--si-ink:#16242c;--si-muted:#4a6070}\nhtml[data-jqt]{background:var(--si-bg)!important}\nhtml[data-jqt] body{background-color:var(--si-bg)!important;color:var(--si-ink)!important}\nhtml[data-jqt] body *{border-color:var(--si-line)}\nhtml[data-jqt] header,html[data-jqt] header.site,html[data-jqt] .site-header,html[data-jqt] .topbar,html[data-jqt] .navbar,html[data-jqt] #accessibility-slot{\n  background:linear-gradient(165deg,var(--si-hd1),var(--si-hd2))!important;color:#fdf9ee!important}\nhtml[data-jqt] header a,html[data-jqt] header button,html[data-jqt] .site-header a{color:#fdf9ee!important}\nhtml[data-jqt] .hero,html[data-jqt] .hero-wrap{background:linear-gradient(165deg,var(--si-hd1),var(--si-hd2))!important;color:#fdf9ee!important}\nhtml[data-jqt] aside.pt,html[data-jqt] .pt{background-color:var(--si-card)!important;color:var(--si-ink)!important;border-color:var(--si-line)!important}\nhtml[data-jqt] .pt *{color:var(--si-ink)!important;background-color:transparent!important}\nhtml[data-jqt] .pt .k,html[data-jqt] .pt b{color:var(--t-accent2)!important}\nhtml[data-jqt] .card,html[data-jqt] .box,html[data-jqt] .panel,html[data-jqt] article{\n  background:var(--si-card)!important;border-color:var(--si-line)!important;color:var(--si-ink)!important}\nhtml[data-jqt] .btn,html[data-jqt] .button,html[data-jqt] .b,html[data-jqt] button.primary,html[data-jqt] .cta{\n  background:linear-gradient(180deg,var(--si-hd2),var(--si-hd1))!important;color:#fdf9ee!important;\n  border-color:transparent!important}\nhtml[data-jqt] .btn.ghost,html[data-jqt] .chip{background:transparent!important;color:var(--si-ink)!important;border-color:var(--si-line)!important}\nhtml[data-jqt] a:not(header a):not(.btn):not(.button):not(.flinks a):not(.fapp a):not(.foot a){color:var(--t-accent)!important}\nhtml[data-jqt] h1,html[data-jqt] h2,html[data-jqt] h3{color:var(--si-hd1)!important}\nhtml[data-jqt] header h1,html[data-jqt] header h2,html[data-jqt] .hero h1,html[data-jqt] .hero h2{color:#fdf9ee!important}\nhtml[data-jqt] footer{background:var(--si-card)!important;color:var(--si-muted)!important;border-color:var(--si-line)!important}\n/* © سامي صالح — الثيمات الأربعة للمواقع اللي ألوانها مكتوبة هيكس مش متغيّرات. */\nhtml[data-jqt=\"bronze\"]{--t-accent:#8a5a30;--t-accent2:#a8763f;--t-bg1:#f6f0e4;--t-bg2:#efe6d4;--t-card:#fffdf8;--t-ink:#2b2118;--t-muted:#6b5b45;--t-line:#dfd3c0;--t-soft:#efe6d4;--si-bg:#f6f0e4;--si-bg2:#efe6d4;--si-hd1:#8a5a30;--si-hd2:#906536;--si-card:#fffdf8;--si-line:#dfd3c0;--si-ink:#2b2118;--si-muted:#6b5b45;--si-soft:#efe6d4}\nhtml[data-jqt=\"gold\"]{--t-accent:#8a6d12;--t-accent2:#b3893f;--t-bg1:#f7f2e6;--t-bg2:#f1e8d4;--t-card:#fffdf7;--t-ink:#2a2214;--t-muted:#6b5a41;--t-line:#e7dcc2;--t-soft:#f1e8d4;--si-bg:#f7f2e6;--si-bg2:#f1e8d4;--si-hd1:#C9A227;--si-hd2:#B8860B;--si-card:#fffdf7;--si-line:#e7dcc2;--si-ink:#2a2214;--si-muted:#6b5a41;--si-soft:#f1e8d4}\nhtml[data-jqt=\"emerald\"]{--t-accent:#0b5a46;--t-accent2:#0d6b52;--t-bg1:#f2f6f2;--t-bg2:#e7efe8;--t-card:#ffffff;--t-ink:#16241e;--t-muted:#54655c;--t-line:#d9e5dc;--t-soft:#e7efe8;--si-bg:#f2f6f2;--si-bg2:#e7efe8;--si-hd1:#0b5a46;--si-hd2:#0d6b52;--si-card:#ffffff;--si-line:#d9e5dc;--si-ink:#16241e;--si-muted:#54655c;--si-soft:#e7efe8}\nhtml[data-jqt=\"sky\"]{--t-accent:#17607e;--t-accent2:#1b6d8c;--t-bg1:#e9f4fb;--t-bg2:#d7ebf7;--t-card:#ffffff;--t-ink:#16242c;--t-muted:#4a6070;--t-line:#cfe3ec;--t-soft:#d7ebf7;--si-bg:#e9f4fb;--si-bg2:#d7ebf7;--si-hd1:#17607e;--si-hd2:#1b6d8c;--si-card:#ffffff;--si-line:#cfe3ec;--si-ink:#16242c;--si-muted:#4a6070;--si-soft:#d7ebf7}\nhtml[data-jqt=\"sand\"]{--t-accent:#8b6b34;--t-accent2:#a9853f;--t-bg1:#f7f0e2;--t-bg2:#efe3cc;--t-card:#fffcf5;--t-ink:#2d2617;--t-muted:#6f6247;--t-line:#e3d6ba;--t-soft:#efe3cc;--si-bg:#f7f0e2;--si-bg2:#efe3cc;--si-hd1:#886933;--si-hd2:#876a32;--si-card:#fffcf5;--si-line:#e3d6ba;--si-ink:#2d2617;--si-muted:#6f6247;--si-soft:#efe3cc}\nhtml[data-jqt=\"olive\"]{--t-accent:#5f6b2a;--t-accent2:#7c8a3a;--t-bg1:#f5f6ec;--t-bg2:#eaecd8;--t-card:#ffffff;--t-ink:#23261a;--t-muted:#5c6347;--t-line:#dde0c4;--t-soft:#eaecd8;--si-bg:#f5f6ec;--si-bg2:#eaecd8;--si-hd1:#5f6b2a;--si-hd2:#687431;--si-card:#ffffff;--si-line:#dde0c4;--si-ink:#23261a;--si-muted:#5c6347;--si-soft:#eaecd8}\nhtml[data-jqt=\"rose\"]{--t-accent:#9d3b52;--t-accent2:#c25b74;--t-bg1:#fdf1f3;--t-bg2:#f8e2e7;--t-card:#fffdfd;--t-ink:#2c1a1e;--t-muted:#6d4a51;--t-line:#f0d3d9;--t-soft:#f8e2e7;--si-bg:#fdf1f3;--si-bg2:#f8e2e7;--si-hd1:#9d3b52;--si-hd2:#ab5066;--si-card:#fffdfd;--si-line:#f0d3d9;--si-ink:#2c1a1e;--si-muted:#6d4a51;--si-soft:#f8e2e7}\nhtml[data-jqt=\"amber\"]{--t-accent:#a8681a;--t-accent2:#c98429;--t-bg1:#fdf6e8;--t-bg2:#f8ead0;--t-card:#fffdf7;--t-ink:#2b2113;--t-muted:#6b5a3d;--t-line:#f0dcb8;--t-soft:#f8ead0;--si-bg:#fdf6e8;--si-bg2:#f8ead0;--si-hd1:#9b6018;--si-hd2:#99641f;--si-card:#fffdf7;--si-line:#f0dcb8;--si-ink:#2b2113;--si-muted:#6b5a3d;--si-soft:#f8ead0}\nhtml[data-jqt=\"turquoise\"]{--t-accent:#0f6f6a;--t-accent2:#15938c;--t-bg1:#eefaf8;--t-bg2:#d9f2ee;--t-card:#ffffff;--t-ink:#12282a;--t-muted:#47635f;--t-line:#c7e8e2;--t-soft:#d9f2ee;--si-bg:#eefaf8;--si-bg2:#d9f2ee;--si-hd1:#0f6f6a;--si-hd2:#127b76;--si-card:#ffffff;--si-line:#c7e8e2;--si-ink:#12282a;--si-muted:#47635f;--si-soft:#d9f2ee}\nhtml[data-jqt=\"navy\"]{--t-accent:#3a6ea5;--t-accent2:#4f86c0;--t-bg1:#101a2b;--t-bg2:#16223a;--t-card:#16223a;--t-ink:#e6edf7;--t-muted:#9fb0c9;--t-line:#24334f;--t-soft:#16223a;--si-bg:#101a2b;--si-bg2:#16223a;--si-hd1:#3a6ea5;--si-hd2:#4271a1;--si-card:#16223a;--si-line:#24334f;--si-ink:#e6edf7;--si-muted:#9fb0c9;--si-soft:#16223a}\nhtml[data-jqt=\"violet\"]{--t-accent:#5b3f9e;--t-accent2:#7a5fc0;--t-bg1:#f4f1fb;--t-bg2:#e9e2f7;--t-card:#ffffff;--t-ink:#221b33;--t-muted:#5a4f74;--t-line:#ddd3f0;--t-soft:#e9e2f7;--si-bg:#f4f1fb;--si-bg2:#e9e2f7;--si-hd1:#5b3f9e;--si-hd2:#785dbc;--si-card:#ffffff;--si-line:#ddd3f0;--si-ink:#221b33;--si-muted:#5a4f74;--si-soft:#e9e2f7}\nhtml[data-jqt=\"charcoal\"]{--t-accent:#6b7a86;--t-accent2:#8b9aa6;--t-bg1:#1b1d20;--t-bg2:#23262a;--t-card:#23262a;--t-ink:#e9ecef;--t-muted:#a3adb6;--t-line:#343a40;--t-soft:#23262a;--si-bg:#1b1d20;--si-bg2:#23262a;--si-hd1:#62707b;--si-hd2:#646f78;--si-card:#23262a;--si-line:#343a40;--si-ink:#e9ecef;--si-muted:#a3adb6;--si-soft:#23262a}\nhtml[data-jqt=\"night\"]{--t-accent:#D8C39A;--t-accent2:#C4AE86;--t-bg1:#0f1620;--t-bg2:#16202c;--t-card:#16202c;--t-ink:#e8eef4;--t-muted:#9fb0bf;--t-line:#26333f;--t-soft:#16202c;--si-bg:#0f1620;--si-bg2:#16202c;--si-hd1:#D8C39A;--si-hd2:#C4AE86;--si-card:#16202c;--si-line:#26333f;--si-ink:#e8eef4;--si-muted:#9fb0bf;--si-soft:#16202c}\nhtml[data-jqt]{background:var(--si-bg)!important}\nhtml[data-jqt] body{background-color:var(--si-bg)!important;color:var(--si-ink)!important}\nhtml[data-jqt] body *{border-color:var(--si-line)}\nhtml[data-jqt] header,html[data-jqt] header.site,html[data-jqt] .site-header,html[data-jqt] .topbar,html[data-jqt] .navbar,html[data-jqt] #accessibility-slot{\n  background:linear-gradient(165deg,var(--si-hd1),var(--si-hd2))!important;color:#fdf9ee!important}\nhtml[data-jqt] header a,html[data-jqt] header button,html[data-jqt] .site-header a{color:#fdf9ee!important}\nhtml[data-jqt] .hero,html[data-jqt] .hero-wrap{background:linear-gradient(165deg,var(--si-hd1),var(--si-hd2))!important;color:#fdf9ee!important}\nhtml[data-jqt] .card,html[data-jqt] .box,html[data-jqt] .panel,html[data-jqt] article{\n  background:var(--si-card)!important;border-color:var(--si-line)!important;color:var(--si-ink)!important}\nhtml[data-jqt] .btn,html[data-jqt] .button,html[data-jqt] .b,html[data-jqt] button.primary,html[data-jqt] .cta{\n  background:linear-gradient(180deg,var(--si-hd2),var(--si-hd1))!important;color:#fdf9ee!important;\n  border-color:transparent!important}\nhtml[data-jqt] .btn.ghost,html[data-jqt] .chip{background:transparent!important;color:var(--si-ink)!important;border-color:var(--si-line)!important}\nhtml[data-jqt] a:not(header a):not(.btn):not(.button):not(.cta):not(.dl):not(.flinks a):not(.fapp a):not(.foot a){color:var(--t-accent)!important}\nhtml[data-jqt] h1,html[data-jqt] h2,html[data-jqt] h3{color:var(--si-hd1)!important}\nhtml[data-jqt] header h1,html[data-jqt] header h2,html[data-jqt] .hero h1,html[data-jqt] .hero h2{color:#fdf9ee!important}\nhtml[data-jqt] footer{background:var(--si-card)!important;color:var(--si-muted)!important;border-color:var(--si-line)!important}\n/* هيدرات مركّبة: الخلفية بتتحدد على الأبناء */\nhtml[data-jqt] header > *,html[data-jqt] header .barwrap,html[data-jqt] header .wrap,html[data-jqt] .top > *{\n  background-image:none!important}\nhtml[data-jqt] header,html[data-jqt] header.top,html[data-jqt] .barwrap{\n  background:linear-gradient(165deg,var(--si-hd1),var(--si-hd2))!important;color:#fdf9ee!important}\nhtml[data-jqt] header a,html[data-jqt] header button,html[data-jqt] header span{color:#fdf9ee!important}\n\n/* ===== تباين مضمون (18 ديسمبر): كل حاجة جوه الهيدر على التدرّج الداكن ===== */\nhtml[data-jqt] header *,html[data-jqt] .site-header *,html[data-jqt] header.top *{\n  background-color:transparent!important;background-image:none!important;color:#fdf9ee!important}\nhtml[data-jqt] header a,html[data-jqt] header button,html[data-jqt] header span,\nhtml[data-jqt] header p,html[data-jqt] header h1,html[data-jqt] header h2{color:#fdf9ee!important}\n/* أزرار الدعوة: نص كريمي على خلفية الثيم الداكنة */\nhtml[data-jqt] a.cta,html[data-jqt] a.cta.alt,html[data-jqt] a.dl,html[data-jqt] .cta{\n  background:linear-gradient(165deg,var(--si-hd1),var(--si-hd2))!important;\n  color:#fdf9ee!important;border-color:transparent!important}\nhtml[data-jqt] a.cta *,html[data-jqt] a.cta.alt *,html[data-jqt] a.dl *{color:#fdf9ee!important}\n/* نصوص الهيرو على الخلفية الداكنة، مع حماية الصناديق الفاتحة جواه */\nhtml[data-jqt] .hero p,html[data-jqt] .hero li,html[data-jqt] .hero small{color:#fdf9ee!important}\nhtml[data-jqt] .warn p,html[data-jqt] .note p,html[data-jqt] .callout p,html[data-jqt] .warn,html[data-jqt] .note{color:var(--si-ink)!important}\nhtml[data-jqt] a.appdl{background:linear-gradient(165deg,var(--si-hd1),var(--si-hd2))!important;color:#fdf9ee!important}\nhtml[data-jqt] h4,html[data-jqt] .card h4{color:var(--si-hd1)!important}\nhtml[data-jqt] section,html[data-jqt] .sec,html[data-jqt] .section,html[data-jqt] main,html[data-jqt] .wrap,html[data-jqt] .container{background-color:var(--si-bg)!important}\nhtml[data-jqt] .card,html[data-jqt] .note,html[data-jqt] .warn,html[data-jqt] .callout,html[data-jqt] .panel,html[data-jqt] .box{background-color:var(--si-card)!important}\n/* ===== بلوك APK + توست البحث: ألوان هيكس ثابتة جوه CSS و inline ===== */\nhtml[data-jqt] .rb-apk,html[data-jqt] a.rb-apk,html[data-jqt] a.appdl,html[data-jqt] #stdSearchMsg,\nhtml[data-jqt] [style*=\"1e3a8a\"],html[data-jqt] [style*=\"#1b3479\"]{\n  background:linear-gradient(165deg,var(--si-hd1),var(--si-hd2))!important;color:#fdf9ee!important;\n  border-color:transparent!important;box-shadow:none!important}\nhtml[data-jqt] .rb-apk:hover,html[data-jqt] a.rb-apk:hover,html[data-jqt] [style*=\"1e3a8a\"]:hover{\n  background:linear-gradient(165deg,var(--si-hd2),var(--si-hd1))!important}\nhtml[data-jqt] .rb-apk *,html[data-jqt] a.rb-apk *,html[data-jqt] #stdSearchMsg *,html[data-jqt] [style*=\"1e3a8a\"] *{\n  color:#fdf9ee!important;background-color:transparent!important}\n/* ===== ٢٠ ديسمبر: نص البحث في الهيدر + ودجت الوصولية ===== */\nhtml[data-jqt] header input,html[data-jqt] header textarea,html[data-jqt] #stdQ,\nhtml[data-jqt] .site-header input{\n  color:#fdf9ee!important;background-color:rgba(255,255,255,.14)!important;\n  border-color:rgba(255,255,255,.45)!important;caret-color:#fdf9ee!important}\nhtml[data-jqt] header input::placeholder,html[data-jqt] header textarea::placeholder,html[data-jqt] #stdQ::placeholder{\n  color:rgba(253,249,238,.95)!important;opacity:1!important}\nhtml[data-jqt] header svg,html[data-jqt] header svg *{stroke:#fdf9ee!important;fill:none!important}\nhtml[data-jqt] sami-a11y,html[data-jqt] sami-a11y *{\n  --sami-a11y-bg:var(--si-card);--sami-a11y-fg:var(--si-ink);--sami-a11y-line:var(--si-line)}\nhtml[data-jqt] sami-a11y{background:var(--si-card)!important;color:var(--si-ink)!important;border-color:var(--si-line)!important}\n/* ===== ٢٠ ديسمبر: طبقة Tailwind — أسطح فاتحة ونصوص ثابتة بتتحوّل للباليتة ===== */\nhtml[data-jqt] [class*=\"bg-white\"],html[data-jqt] [class*=\"bg-gray-50\"],html[data-jqt] [class*=\"bg-gray-100\"],\nhtml[data-jqt] [class*=\"bg-slate-50\"],html[data-jqt] [class*=\"bg-slate-100\"],html[data-jqt] [class*=\"bg-zinc-50\"],\nhtml[data-jqt] [class*=\"bg-neutral-50\"],html[data-jqt] [class*=\"bg-stone-50\"],html[data-jqt] [class*=\"bg-amber-50\"],\nhtml[data-jqt] [class*=\"bg-emerald-50\"],html[data-jqt] [class*=\"bg-teal-50\"],html[data-jqt] [class*=\"bg-sky-50\"],\nhtml[data-jqt] [class*=\"bg-blue-50\"],html[data-jqt] [class*=\"bg-indigo-50\"],html[data-jqt] [class*=\"bg-rose-50\"]{\n  background-color:var(--si-card)!important;color:var(--si-ink)!important}\nhtml[data-jqt] [class*=\"bg-white\"] *,html[data-jqt] [class*=\"-50\"] *{border-color:var(--si-line)}\nhtml[data-jqt] .text-gray-900,html[data-jqt] .text-gray-800,html[data-jqt] .text-gray-700,\nhtml[data-jqt] .text-slate-900,html[data-jqt] .text-slate-800,html[data-jqt] .text-zinc-900,\nhtml[data-jqt] .text-black{color:var(--si-ink)!important}\nhtml[data-jqt] .text-gray-600,html[data-jqt] .text-gray-500,html[data-jqt] .text-slate-600,\nhtml[data-jqt] .text-slate-500,html[data-jqt] .text-zinc-600{color:var(--si-muted)!important}\nhtml[data-jqt] .border-gray-200,html[data-jqt] .border-gray-100,html[data-jqt] .border-slate-200,\nhtml[data-jqt] .border-slate-100{border-color:var(--si-line)!important}\nhtml[data-jqt] input,html[data-jqt] textarea,html[data-jqt] select{color:var(--si-ink)!important}\nhtml[data-jqt] main input:not([type=\"checkbox\"]):not([type=\"radio\"]),html[data-jqt] main textarea,\nhtml[data-jqt] main select{background-color:var(--si-card)!important;border-color:var(--si-line)!important}\nhtml[data-jqt] main input::placeholder,html[data-jqt] main textarea::placeholder{color:var(--si-muted)!important;opacity:1!important}\n/* أسطح فاتحة مكتوبة inline أو بأسماء كلاسات الموقع */\nhtml[data-jqt] .mk-in,html[data-jqt] .mk-chk,html[data-jqt] .mk-card,\nhtml[data-jqt] [style*=\"background:#fff\"],html[data-jqt] [style*=\"background: #fff\"],\nhtml[data-jqt] [style*=\"background-color:#fff\"],html[data-jqt] [style*=\"background-color: #fff\"],\nhtml[data-jqt] [style*=\"background:#fffdf8\"],html[data-jqt] [style*=\"background: #fffdf8\"]{\n  background-color:var(--si-card)!important;color:var(--si-ink)!important;border-color:var(--si-line)!important}\n/* ===== ربط متغيّرات الموقع نفسها بالباليتة (نمط متكرر في مواقع سامي) ===== */\nhtml[data-jqt]{\n  --paper:var(--si-card);--card:var(--si-card);--surface:var(--si-card);\n  --cream:var(--si-bg);--bg:var(--si-bg);--background:var(--si-bg);\n  --gold-soft:var(--si-bg2);--green-soft:var(--si-bg2);--soft:var(--si-bg2);\n  --ink:var(--si-ink);--text:var(--si-ink);--foreground:var(--si-ink);\n  --line:var(--si-line);--border:var(--si-line);\n  --muted:var(--si-muted);--muted-foreground:var(--si-muted);\n  --navy:var(--si-hd1);--brand:var(--si-hd1);--primary:var(--si-hd1);\n  --gold:var(--t-accent2);--green:var(--t-accent2);--accent:var(--t-accent2);\n  --panel:var(--si-card);--panel2:var(--si-bg2)}\n/* شريط التكت/الإعلان العلوي: تدرّج الهيدر ونص كريمي في كل الباليتات */\nhtml[data-jqt] [class*=\"bg-[var(--gold)]\"]{\n  background:linear-gradient(165deg,var(--si-hd1),var(--si-hd2))!important;color:#fdf9ee!important}\nhtml[data-jqt] [class*=\"bg-[var(--gold)]\"] *{color:#fdf9ee!important}\n/* الباليتات الداكنة: أي نص هيكس غامق ثابت يتحوّل لحبر الباليتة */\nhtml[data-jqt=\"night\"] [class*=\"text-[#1d2a24]\"],html[data-jqt=\"navy\"] [class*=\"text-[#1d2a24]\"],\nhtml[data-jqt=\"charcoal\"] [class*=\"text-[#1d2a24]\"]{color:var(--si-ink)!important}\n/* خلفية الصفحة: نلغي توهّج body الفاتح ونخليها باليتة */\nhtml[data-jqt] body{background-image:none!important;background-color:var(--si-bg)!important}\n/* أسماء متغيّرات إضافية شائعة عند سامي */\nhtml[data-jqt]{--bg2:var(--si-bg2);--card2:var(--si-card);--mut:var(--si-muted);\n  --brand-2:var(--si-hd1);--brand-3:var(--si-hd2);--hd1:var(--si-hd1);--hd2:var(--si-hd2)}\n/* نص فوق صور الهيرو: ظلّ قوي عشان يفضل مقروء في الفاتحة والليلية */\nhtml[data-jqt] .hero h1,html[data-jqt] .hero h2,html[data-jqt] .hero p,html[data-jqt] .hero small,\nhtml[data-jqt] .hero .sub,html[data-jqt] .hero-media + * h1,html[data-jqt] .hero * {\n  text-shadow:0 2px 14px rgba(0,0,0,.92),0 0 4px rgba(0,0,0,.8)!important}\nhtml[data-jqt] .hero-media::after{background:linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,.55))!important}\n/* صورة الهيرو: تعتيم خفيف عشان النص الكريمي يبان فوقها */\nhtml[data-jqt] .hero-media img,html[data-jqt] .hero > img{filter:brightness(.48) saturate(.92)!important}\nhtml[data-jqt] .hero h1,html[data-jqt] .hero h2,html[data-jqt] .hero p,html[data-jqt] .hero small,\nhtml[data-jqt] .hero *{text-shadow:0 1px 6px rgba(0,0,0,.75)!important}\n/* 20 Dec: gold/night headers are light now - dark ink for contrast */\nhtml[data-jqt=\"gold\"] header,html[data-jqt=\"gold\"] .site-header,html[data-jqt=\"gold\"] .topbar,html[data-jqt=\"gold\"] .navbar,html[data-jqt=\"gold\"] #accessibility-slot,html[data-jqt=\"night\"] header,html[data-jqt=\"night\"] .site-header,html[data-jqt=\"night\"] .topbar,html[data-jqt=\"night\"] .navbar,html[data-jqt=\"night\"] #accessibility-slot{color:#1b1408!important}\nhtml[data-jqt=\"gold\"] header *,html[data-jqt=\"gold\"] .site-header *,html[data-jqt=\"gold\"] .topbar *,html[data-jqt=\"gold\"] .navbar *,html[data-jqt=\"night\"] header *,html[data-jqt=\"night\"] .site-header *,html[data-jqt=\"night\"] .topbar *,html[data-jqt=\"night\"] .navbar *{color:#1b1408!important}\nhtml[data-jqt=\"gold\"] header a,html[data-jqt=\"gold\"] header button,html[data-jqt=\"gold\"] .site-header a,html[data-jqt=\"night\"] header a,html[data-jqt=\"night\"] header button,html[data-jqt=\"night\"] .site-header a{color:#1b1408!important}\n";
  /* ٢٢ ديسمبر: البالِتات الداكنة تشيل وضع القراءة الفاتح معاها.
     صفحة /adhkar/ بتستخدم data-rd="1" (وضع قراءة فاتح بمتغيّرات --rd-*)،
     والبالِتة الليلية بتغيّر لون اللينك بس. النتيجة كانت لينك فاتح على صفحة بيضة.
     هنا بنخلي --rd-* نفسها داكنة مع البالِتة الداكنة، فالخلفية واللينك يتّفقوا. */
  var DARK = ''
    + 'html[data-rd="1"][data-jqt="night"]{--rd-bg:#0f1620!important;--rd-page:#16202c!important;--rd-ink:#e8eef4!important;--rd-muted:#9fb0bf!important;--rd-line:#26333f!important;--rd-link:#7fc8e8!important;--rd-gold:#d8c39a!important;--rd-gold-ink:#e8d5ae!important;--rd-gold-soft:#1d2937!important;--rd-grade-bg:#152218!important;--rd-grade-ink:#c9e2b4!important;--rd-grade-line:#4c6b3a!important;--rd-foot-bg:#0a1119!important;--rd-foot-ink:#c9d8e6!important;--rd-shadow:none!important}'
    + 'html[data-rd="1"][data-jqt="navy"]{--rd-bg:#101a2b!important;--rd-page:#16223a!important;--rd-ink:#e6edf7!important;--rd-muted:#9fb0c9!important;--rd-line:#24334f!important;--rd-link:#8fb6e0!important;--rd-gold:#c9d8f0!important;--rd-gold-ink:#dbe6f7!important;--rd-gold-soft:#1b2740!important;--rd-foot-bg:#0a1320!important;--rd-shadow:none!important}'
    + 'html[data-rd="1"][data-jqt="charcoal"]{--rd-bg:#1b1d20!important;--rd-page:#23262a!important;--rd-ink:#e9ecef!important;--rd-muted:#a3adb6!important;--rd-line:#343a40!important;--rd-link:#a9c4d6!important;--rd-gold:#cfd6dd!important;--rd-gold-ink:#e4e9ee!important;--rd-gold-soft:#26292d!important;--rd-foot-bg:#141618!important;--rd-shadow:none!important}'
    + 'html.sc-fab-safe body{padding-bottom:calc(var(--sc-fab-h,56px) + 26px)!important}'
    + 'html.sc-fab-safe body>footer{margin-bottom:calc(var(--sc-fab-h,56px) + 26px)!important}'
    + 'html[data-rd="1"][data-jqt="night"] .card,html[data-rd="1"][data-jqt="navy"] .card,html[data-rd="1"][data-jqt="charcoal"] .card{background:var(--rd-page)!important;color:var(--rd-ink)!important}'
  var CSS = ''
    + '.sc-panel{position:fixed!important;z-index:2147483601!important;inset-inline-end:14px!important;top:72px!important;width:min(340px,calc(100vw - 24px))!important;max-height:76vh!important;overflow:auto!important;background:#fff!important;color:#14202b!important;border:1px solid #dcd6c8!important;border-radius:18px!important;box-shadow:0 14px 40px rgba(0,0,0,.32)!important;padding:14px!important;font-family:inherit!important;direction:rtl!important;text-align:right!important}'
    + '.sc-panel[hidden]{display:none!important}'
    + '.sc-modes{display:block!important;margin:10px 0 4px!important;padding:11px 12px!important;border-radius:12px!important;'
    + 'background:#0b1b2c!important;color:#f3e3b6!important;font-weight:800!important;font-size:15px!important;'
    + 'text-decoration:none!important;text-align:center!important;line-height:1.7!important}'
    + '.sc-modes:hover,.sc-modes:focus{background:#132b43!important}'
    + '.sc-modes small{display:block!important;font-weight:400!important;font-size:12.5px!important;color:#cfd8e2!important;margin-top:2px!important}'
    + '.sc-head{display:flex!important;align-items:center!important;gap:12px!important;margin:0 0 12px!important;padding:0 0 12px!important;border-bottom:1px solid #ece5d6!important}'
    + '.sc-panel img.sc-face{display:block!important;width:72px!important;height:72px!important;border-radius:16px!important;object-fit:cover!important;flex:0 0 auto!important;border:1px solid #e2dccb!important}'
    + '.sc-head b{display:block!important;font-size:20px!important;font-weight:800!important;line-height:1.35!important;color:#14202b!important}'
    + '.sc-head small{display:block!important;font-size:13px!important;color:#5d6470!important;margin-top:2px!important}'
    + '.sc-dn{display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px!important;margin:0 0 12px!important}'
    + '.sc-dn button{font:800 16px/1.2 inherit!important;padding:11px 8px!important;border-radius:12px!important;border:2px solid #d9d2c2!important;background:#faf7f0!important;color:#14202b!important;cursor:pointer!important}'
    + '.sc-dn button[aria-pressed="true"]{border-color:#0b5a46!important;background:#eaf3ef!important}'
    + '.sc-grid{display:grid!important;grid-template-columns:repeat(4,1fr)!important;gap:8px!important;margin:0 0 12px!important}'
    + '.sc-grid button{display:flex!important;flex-direction:column!important;align-items:center!important;gap:4px!important;border:2px solid #ece5d6!important;background:#fff!important;border-radius:11px!important;padding:7px 3px!important;cursor:pointer!important;font:700 12px/1.2 inherit!important;color:#14202b!important}'
    + '.sc-grid button[aria-pressed="true"]{border-color:#0b5a46!important;box-shadow:0 0 0 2px #cfe6dc inset!important}'
    + '.sc-grid .sw{width:24px!important;height:24px!important;border-radius:50%!important;border:1px solid rgba(0,0,0,.18)!important}'
    + '.sc-reset{display:block!important;width:100%!important;font:700 15px/1.2 inherit!important;padding:10px!important;border-radius:12px!important;border:1px solid #d9d2c2!important;background:#faf7f0!important;color:#5d6470!important;cursor:pointer!important}'
    + '.sc-hide{display:none!important}'
    + 'body>.si-bar,body>.saminav,body>.sami-nav,body>.samiui-nav,.si-bar,.saminav,.samiui-nav{display:none!important}'
    + 'sami-a11y{display:none!important}'
    + '.sc-fs{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:8px!important;margin:0 0 12px!important}'
    + '.sc-fs button{font:800 15px/1.2 inherit!important;padding:10px 4px!important;border-radius:11px!important;border:2px solid #d9d2c2!important;background:#faf7f0!important;color:#14202b!important;cursor:pointer!important}'
    + '.sc-fs button[aria-pressed="true"]{border-color:#0b5a46!important;background:#eaf3ef!important}';

  function apply(id) {
    var root = document.documentElement, bd = document.body;
    ['data-jqt','data-theme'].forEach(function (a) {
      if (id) { root.setAttribute(a, id); if (bd) bd.setAttribute(a, id); }
      else { root.removeAttribute(a); if (bd) bd.removeAttribute(a); }
    });
    try { if (id) localStorage.setItem(KEY, id); else localStorage.removeItem(KEY); } catch (e) {}
    /* توافق جَنَّة: نفس مفاتيح الوضع والباليتة القديمة */
    var isNight = (id === 'night' || id === 'navy' || id === 'charcoal');
    try {
      var cls = (root.className || '').replace(/\bjn-theme-[a-z]+\b/g, '').replace(/\s+/g, ' ').trim();
      root.className = (cls + (id ? ' jn-theme-' + id : '')).replace(/\s+/g, ' ').trim();
      root.setAttribute('data-jn-theme', isNight ? 'dark' : 'light');
      if (isNight) root.setAttribute('data-jn-dark', '1'); else root.removeAttribute('data-jn-dark');
      if (id) { localStorage.setItem('jq_theme', id); localStorage.setItem('jq_palette', id); localStorage.setItem('jq_portal_theme', isNight ? 'dark' : 'light'); }
    } catch (e) {}
  }
  var FS = [1, 1.15, 1.3], fsi = 0;
  try { var f0 = parseInt(localStorage.getItem('sami.font'), 10); if (f0 >= 0 && f0 < 3) fsi = f0; else if (localStorage.getItem('sami.font') !== null) localStorage.removeItem('sami.font'); } catch (e) {}
  function applyFont() {
    var z = FS[fsi];
    if (z === 1) document.body.style.zoom = ''; else document.body.style.zoom = String(z);
    try { localStorage.setItem('sami.font', String(fsi)); localStorage.setItem('jq_portal_fs', String(fsi)); } catch (e) {}
  }
  applyFont();
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var st = document.createElement('style'); st.textContent = PALETTE + DARK + CSS;
  (document.head || document.documentElement).appendChild(st);
  /* ٢٥ ديسمبر ٢٠٢٦ — تحقق: أي لون محفوظ مش من باليتات الموقع يتمسح (كان بيقلب الصفحة لمتغيّرات مش موجودة) */
  var VALID = {}; try { THEMES.forEach(function(t){ VALID[t.id] = 1; }); VALID['night'] = 1; } catch (e) {}
  if (saved && !VALID[saved]) { try { localStorage.removeItem(KEY); } catch (e) {} saved = null; }
  if (saved) apply(saved);

  var panelEl = null;
  function mount() {
    var panel = document.createElement('div');
    panel.className = 'sc-panel'; panel.hidden = true;
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'لون الموقع');
    var head = '<div class="sc-head"><img class="sc-face" src="' + icon + '" alt=""><div><b>' + name + '</b><small>اللون والوضع الليلي</small></div></div>';
    var dn = '<div class="sc-dn"><button type="button" data-dn="light">نهاري</button><button type="button" data-dn="night">ليلي</button></div>';
    var fs = '<div class="sc-fs"><button type="button" data-fs="0">حجم عادي</button><button type="button" data-fs="1">أكبر</button><button type="button" data-fs="2">الأكبر</button></div>';
    var grid = '<div class="sc-grid">';
    THEMES.forEach(function (t) {
      grid += '<button type="button" data-id="' + t.id + '"><span class="sw" style="background:' + t.dot + '"></span><span>' + t.name + '</span></button>';
    });
    grid += '</div>';
    var modes = '<a class="sc-modes" href="/quran/reader/">أنماط القراءة<small>صفحة · متصل · آية بآية · حفظ · تفسير · ترجمة · استماع</small></a>';
    panel.innerHTML = head + dn + fs + grid + modes + '<button type="button" class="sc-reset">رجوع للأصل</button>';
    /* ٢٦ ديسمبر ٢٠٢٦: صورة الهوية — لو فشلت نجرب /icon-192.png، ولو فشلت برضه المربع يتشال خالص */
    (function () {
      var face = panel.querySelector('img.sc-face');
      if (!face) return;
      var tried = false;
      face.addEventListener('error', function () {
        if (!tried) { tried = true; face.src = '/icon-192.png'; }
        else if (face.parentNode) { face.parentNode.removeChild(face); }
      });
    })();

    function cur() { return document.documentElement.getAttribute('data-jqt') || ''; }
    function sync() {
      var c = cur();
      panel.querySelectorAll('.sc-grid button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.id === c ? 'true' : 'false'); });
      panel.querySelectorAll('.sc-fs button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.fs === String(fsi) ? 'true' : 'false'); });
      panel.querySelectorAll('.sc-dn button').forEach(function (b) {
        var on = (b.dataset.dn === 'night' && c === 'night') || (b.dataset.dn === 'light' && c !== 'night' && c !== 'navy' && c !== 'charcoal');
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    panel.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.fs !== undefined) { fsi = parseInt(b.dataset.fs, 10); applyFont(); }
      else if (b.dataset.dn) apply(b.dataset.dn === 'night' ? 'night' : '');
      else if (b.dataset.id) apply(b.dataset.id);
      else if (b.classList.contains('sc-reset')) apply('');
      sync();
    });
    document.body.appendChild(panel);
    panelEl = panel;
    var mountEl = null;
    try { if (MOUNT) mountEl = document.querySelector(MOUNT); } catch (e) { mountEl = null; }
    function placePanel() {
      if (!mountEl) return;
      var r = mountEl.getBoundingClientRect();
      var pw = panel.offsetWidth || 340;
      var vw = window.innerWidth || document.documentElement.clientWidth;
      var vh = window.innerHeight || document.documentElement.clientHeight;
      var left = r.right - pw;
      if (left < 8) left = 8;
      if (left + pw > vw - 8) left = vw - pw - 8;
      panel.style.insetInlineEnd = 'auto';
      panel.style.right = 'auto';
      panel.style.left = Math.round(left) + 'px';
      panel.style.top = Math.round(r.bottom + 8) + 'px';
      panel.style.maxHeight = Math.max(180, vh - r.bottom - 24) + 'px';
    }
    function setAria(on) {
      if (!mountEl) return;
      mountEl.setAttribute('aria-expanded', on ? 'true' : 'false');
      if (!mountEl.id) mountEl.id = 'sami-color-mount';
      panel.id = panel.id || 'sami-color-panel';
      mountEl.setAttribute('aria-controls', panel.id);
    }
    setAria(false);
    /* 22 Dec: الزر العائم بيغطي آخر زرار في الصفحة على الموبايل */
    function reserveFabSpace() {
      try {
        var el2 = mountEl || document.querySelector('[data-sami-colors]');
        if (!el2) return;
        var cs2 = getComputedStyle(el2);
        if (cs2.position !== 'fixed' && cs2.position !== 'sticky') return;
        var r2 = el2.getBoundingClientRect();
        var vh2 = window.innerHeight || document.documentElement.clientHeight;
        if (r2.height < 24) return;
        if (r2.top < vh2 * 0.45) return;
        document.documentElement.style.setProperty('--sc-fab-h', Math.round(r2.height) + 'px');
        document.documentElement.classList.add('sc-fab-safe');
      } catch (e2) {}
    }
    reserveFabSpace();
    window.addEventListener('resize', reserveFabSpace);
    document.addEventListener('click', function (e) {
      if (panel.hidden) return;
      if (panel.contains(e.target)) return;
      if (e.target.closest && e.target.closest('[data-sami-colors]')) return;
      window.SamiColors.close();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') window.SamiColors.close(); });
    sync();
    window.SamiColors = {
      open: function () { panel.hidden = false; sync(); placePanel(); setAria(true); },
      close: function () { panel.hidden = true; setAria(false); },
      toggle: function () { if (panel.hidden) { panel.hidden = false; sync(); placePanel(); setAria(true); } else { panel.hidden = true; setAria(false); } },
      isOpen: function () { return !panel.hidden; }
    };
    if (mountEl) {
      mountEl.addEventListener('click', function (e) { e.stopPropagation(); window.SamiColors.toggle(); });
    }
    window.addEventListener('resize', function () { if (!panel.hidden) placePanel(); });
    window.addEventListener('scroll', function () { if (!panel.hidden) placePanel(); }, true);
  }
  function dropA11y() {
    var els = document.querySelectorAll('sami-a11y');
    for (var i = 0; i < els.length; i++) { if (els[i].parentNode) els[i].parentNode.removeChild(els[i]); }
  }
  function boot() { mount(); dropA11y(); setTimeout(dropA11y, 1500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
