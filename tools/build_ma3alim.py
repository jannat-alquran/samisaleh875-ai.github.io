# -*- coding: utf-8 -*-
"""بناء صفحة «معالم إسلامية» في جَنَّة من ملف البيانات.

    python3 tools/build_ma3alim.py            # يبني ma3alim/index.html
    python3 tools/build_ma3alim.py --check    # يفحص البيانات والحد الأدنى للخطوط

المصدر الوحيد للمحتوى: ma3alim/data/ma3alim.json
الصفحة الناتجة: ma3alim/index.html (HTML ثابت + فلترة بالجافاسكربت)
قاعدة الموقع: مفيش خط أصغر من ١٤px، والنص القرآني ما يتنسخش هنا — بيتلينك للمصحف.
"""
import json, os, sys, html, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "ma3alim", "data", "ma3alim.json")
OUT  = os.path.join(ROOT, "ma3alim", "index.html")
SITE = "https://samisaleh875-ai.github.io"
TYPES = [("all", "الكل"), ("haram", "الحرم والمسجد الأقصى"), ("masjid", "مساجد"),
         ("qubba", "قباب"), ("ma3lam", "معالم تاريخية")]

def esc(s):
    return html.escape(s, quote=True)

def arnum(n):
    return str(n).translate(str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩"))

def card(e):
    q = " · ".join('<a href="%s">%s</a>' % (esc(u), esc(t)) for t, u in e.get("quran", []))
    h = " · ".join('%s <span class="grade">(%s)</span>' % (esc(t), esc(g)) for t, g in e.get("hadith", []))
    proof = esc(e["why"])
    if q:
        proof += ' <span class="refs">— ' + q + "</span>"
    if h:
        proof += ' <span class="refs">— ' + h + "</span>"
    src = " · ".join('<a href="%s" rel="nofollow noopener">%s</a>' % (esc(u), esc(t)) for t, u in e.get("sources", []))
    if e.get("further"):
        src += " · لمزيد التفصيل: " + esc("؛ ".join(e["further"]))
    return (
      '<article class="card" id="%s" data-type="%s">\n'
      '  <div class="chead"><span class="badge">%s</span><span class="era">%s</span></div>\n'
      '  <h2>%s</h2>\n'
      '  <p class="place">%s</p>\n'
      '  <p class="sum">%s</p>\n'
      '  <p class="row"><b>الدليل:</b> %s</p>\n'
      '  <p class="row cert"><b>درجة اليقين:</b> %s</p>\n'
      '  <p class="src"><b>المصادر:</b> %s</p>\n'
      '</article>'
    ) % (esc(e["id"]), esc(e["type_key"]), esc(e["type"]), esc(e["era"]),
         esc(e["name"]), esc(e["place"]), esc(e["summary"]), proof,
         esc(e["certainty"]), src)

CSS = """
:root{--navy:#0B1524;--navy2:#111F33;--card:#16202C;--line:#26333F;
--ink:#E8F0F8;--muted:#9FB0C4;--gold:#C9A24E;--gold2:#E4C778;--gold3:#FFD777;--r:16px}
*{box-sizing:border-box}
html{scroll-padding-top:84px;background:var(--navy);color-scheme:dark}
body{margin:0;background:var(--navy);color:var(--ink);
font-family:var(--jn-font-arabic,"Noto Sans Arabic",Tahoma,Arial,sans-serif);
font-size:17px;line-height:1.9}
.wrap{max-width:1060px;margin:0 auto;padding:0 14px 30px}
.jhead{position:sticky;top:0;z-index:900;background:#111F33;border-bottom:1px solid var(--gold)}
.jhead .wrap{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:64px;padding:6px 14px}
.jhead .brand{display:inline-flex;align-items:center;gap:10px;color:var(--gold3);font-weight:700;
font-size:18px;text-decoration:none;white-space:nowrap}
.jhead .sh-brand img{border-radius:10px}
.jhead .sh-tools{display:flex;gap:8px;align-items:center}
a{color:var(--gold3)}
.crumb{font-size:15px;color:var(--muted);margin:16px 0 6px}
.crumb a{color:var(--gold2);text-decoration:none}
h1{font-size:clamp(26px,6.4vw,34px);line-height:1.35;margin:6px 0 8px;color:var(--gold3)}
.lead{font-size:17px;color:#C8D6E4;margin:0 0 14px}
.tools{background:var(--navy2);border:1px solid var(--line);border-radius:var(--r);padding:12px;margin:0 0 16px}
input[type=search]{width:100%;font:inherit;font-size:17px;padding:12px 14px;border-radius:12px;
border:1px solid var(--line);background:#0F1B2C;color:var(--ink)}
input[type=search]::placeholder{color:#8FA2B8}
input[type=search]:focus{outline:2px solid var(--gold);outline-offset:1px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.chip{font:inherit;font-size:15px;font-weight:600;padding:9px 14px;min-height:42px;border-radius:999px;
border:1px solid var(--gold);background:transparent;color:var(--gold2);cursor:pointer}
.chip[aria-pressed=true]{background:var(--gold);color:#0B1524;border-color:var(--gold3)}
.meta{font-size:15px;color:var(--muted);margin-top:8px}
.grid{display:grid;gap:14px;grid-template-columns:1fr}
@media(min-width:760px){.grid{grid-template-columns:1fr 1fr}}
.card{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:16px;
display:flex;flex-direction:column;gap:8px}
.card[hidden]{display:none!important}
.card:target{border-color:var(--gold3);box-shadow:0 0 0 2px rgba(255,215,119,.35)}
.chead{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.badge{font-size:14px;font-weight:700;color:#0B1524;background:var(--gold2);border-radius:999px;padding:3px 11px}
.era{font-size:14px;color:var(--muted);border:1px solid var(--line);border-radius:999px;padding:3px 11px}
.card h2{font-size:22px;line-height:1.4;margin:2px 0 0;color:var(--gold3)}
.place{font-size:15px;color:var(--gold2);margin:0}
.sum{font-size:17px;margin:0;color:#DCE7F2}
.row{font-size:15px;color:#C8D6E4;border-top:1px solid var(--line);padding-top:9px;margin:0}
.row b{color:var(--gold2);font-weight:700}
.row a{color:var(--gold3);text-decoration:none;border-bottom:1px dotted var(--gold)}
.refs{display:block;margin-top:5px;color:#B9C9DA}
.grade{color:var(--muted)}
.src{font-size:14px;color:var(--muted);margin:0}
.src b{color:var(--gold2)}
.src a{color:#C8D6E4;text-decoration:underline;text-decoration-color:#3A4A5A}
.empty{background:var(--navy2);border:1px solid var(--gold);border-radius:var(--r);
padding:14px 16px;font-size:16px;color:var(--gold2);margin:14px 0}
.method{background:var(--navy2);border:1px solid var(--line);border-radius:var(--r);
padding:16px;margin-top:20px;font-size:16px}
.method h2{font-size:20px;color:var(--gold3);margin:0 0 8px}
.method ul{margin:0;padding-inline-start:20px}
.method li{margin:6px 0}
.related{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 0}
.related a{font-size:15px;font-weight:700;padding:10px 14px;border-radius:12px;
border:1px solid var(--gold);color:var(--gold2);text-decoration:none}
footer.jfoot{margin-top:26px;padding:20px 14px 30px;border-top:1px solid var(--line);text-align:center}
.flinks{display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;max-width:680px;margin:0 auto}
.flinks a{color:#C8D6E4;font-weight:700;text-decoration:none;padding:8px 4px;font-size:15px}
html.bm body{font-size:19px}
html.bm .card h2{font-size:25px}
@media(max-width:420px){h1{font-size:27px}.card h2{font-size:21px}}
"""

JS = """
(function(){
  var N=function(x){return String(x).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]});};
  var grid=document.getElementById('grid'), q=document.getElementById('q'),
      chips=document.getElementById('chips'), meta=document.getElementById('meta'),
      empty=document.getElementById('empty');
  var cards=[].slice.call(grid.querySelectorAll('.card'));
  cards.forEach(function(c){c.dataset.txt=(c.textContent||'').replace(/\\s+/g,' ');});
  var type='all';
  var TOTAL=cards.length;
  function apply(){
    var term=(q.value||'').trim();
    var shown=0;
    cards.forEach(function(c){
      var okT=(type==='all'||c.dataset.type===type);
      var okQ=!term||c.dataset.txt.indexOf(term)>-1;
      var on=okT&&okQ;
      c.hidden=!on; if(on) shown++;
    });
    meta.textContent='يظهر '+N(shown)+' من '+N(TOTAL)+' معلمًا';
    empty.hidden=shown>0;
  }
  chips.addEventListener('click',function(ev){
    var b=ev.target.closest('.chip'); if(!b) return;
    type=b.getAttribute('data-type');
    [].forEach.call(chips.querySelectorAll('.chip'),function(x){
      x.setAttribute('aria-pressed', x===b?'true':'false');
    });
    apply();
  });
  q.addEventListener('input',apply);
  apply();
})();
"""

def build():
    data = json.load(open(DATA, encoding="utf-8"))
    entries = data["entries"]
    chips = "".join(
        '<button type="button" class="chip" data-type="%s" aria-pressed="%s">%s</button>'
        % (k, "true" if k == "all" else "false", esc(label)) for k, label in TYPES)
    counts = {}
    for e in entries:
        counts[e["type_key"]] = counts.get(e["type_key"], 0) + 1
    stat = " · ".join("%s %s" % (arnum(counts[k]), label) for k, label in TYPES[1:] if counts.get(k))
    cards = "\n".join(card(e) for e in entries)

    page = """<!doctype html>
<html lang="ar" dir="rtl" data-jn-theme="dark" data-jn-dark="1" data-rd="1">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>معالم إسلامية — مساجد وقباب وأماكن موثقة | جنة القرءان</title>
<meta name="description" content="معالم إسلامية: المسجد الحرام والمسجد النبوي والمسجد الأقصى ومساجد وقباب ومعالم تاريخية، لكل معلم موضعه وعصره ودليله ومصادره ودرجة اليقين في تحديده.">
<meta name="robots" content="index,follow">
<link rel="canonical" href="__SITE__/ma3alim/">
<link rel="alternate" hreflang="ar" href="__SITE__/ma3alim/">
<link rel="alternate" hreflang="x-default" href="__SITE__/ma3alim/">
<meta property="og:type" content="article">
<meta property="og:site_name" content="جنة القرءان">
<meta property="og:locale" content="ar_AR">
<meta property="og:title" content="معالم إسلامية — مساجد وقباب وأماكن موثقة | جنة القرءان">
<meta property="og:description" content="المسجد الحرام والمسجد النبوي والمسجد الأقصى ومساجد وقباب ومعالم تاريخية، بمصادرها ودرجة اليقين في تحديدها.">
<meta property="og:url" content="__SITE__/ma3alim/">
<meta property="og:image" content="__SITE__/brand/jannat-v1/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/brand/jannat-v1/favicon.ico?v=2" sizes="16x16 32x32 48x48 64x64">
<link rel="icon" type="image/png" sizes="192x192" href="/brand/jannat-v1/icon-192.png?v=2">
<link rel="stylesheet" href="/assets/css/jn-typography.css">
<style>__CSS__</style>
</head>
<body>
<header class="jhead"><div class="wrap"><a class="brand" href="/" aria-label="جَنَّةُ القُرءَانِ — الصفحة الرئيسية"></a></div></header>
<div class="wrap">
<nav class="crumb" aria-label="مسار الصفحة"><a href="/">الرئيسية</a> · <a href="/sections/">الأقسام</a> · معالم إسلامية</nav>
<main>
<h1>معالم إسلامية</h1>
<p class="lead">مساجد وقباب وأماكن موثقة، لكل معلم: موضعه وعصره، ودليله من الكتاب والسنة، ومصادره، ودرجة اليقين في تحديد موضعه.</p>

<div class="tools">
  <label for="q" class="meta" style="display:block;margin:0 0 6px">ابحث باسم المعلم أو المدينة</label>
  <input id="q" type="search" inputmode="search" placeholder="مثال: الأقصى · المدينة · قبة · بدر" aria-label="ابحث باسم المعلم أو المدينة">
  <div class="chips" id="chips" role="group" aria-label="تصفية حسب النوع">__CHIPS__</div>
  <div class="meta" id="meta">__STAT__</div>
</div>

<div class="grid" id="grid">
__CARDS__
</div>
<div class="empty" id="empty" hidden>لا يوجد معلم مطابق لهذه الكلمة. جرّب «الأقصى» أو «المدينة» أو اختر نوعًا من الأزرار.</div>

<section class="method">
<h2>كيف بُنيت هذه الصفحة</h2>
<ul>
<li>كل مدخل فيه: الموضع، والعصر، والدليل، والمصادر، ودرجة اليقين في تحديد الموضع.</li>
<li>آيات القرآن لا تُنسخ في الصفحة؛ كل دليل قرآني رابط إلى السورة في المصحف داخل الموقع، حتى يبقى نص المصحف من مصدره الواحد.</li>
<li>الأحاديث مختصرة ومنسوبة إلى من رواها، وتُراجع قبل النشر.</li>
<li>التواريخ والأوصاف من المراجع المذكورة في كل مدخل، وما اختلف فيه المؤرخون مذكور في «درجة اليقين».</li>
<li>لا صور في هذه النسخة؛ الصور تحتاج توثيق حقوق وتُراجع قبل إضافتها.</li>
</ul>
</section>

<nav class="related" aria-label="أقسام قريبة">
<a href="/alam/">أعلام وأماكن القرآن</a>
<a href="/manasik/">دليل الحج والعمرة</a>
<a href="/mawsu/">الموسوعة</a>
<a href="/seera/">السيرة</a>
<a href="/masader/">المصادر</a>
</nav>
</main>
<footer class="jfoot">
<nav class="flinks" aria-label="روابط الموقع"><a href="/">الرئيسية</a><a href="/about/">حول المشروع</a><a href="/sections/">الأقسام</a><a href="/favorites/">المفضلة</a><a href="/masader/">المصادر</a><a href="/privacy.html">سياسة الخصوصية</a><a href="/terms.html">الشروط والأحكام</a><a href="/copyright.html">حقوق الملكية</a><a href="/contact.html">اتصل بنا</a><a href="/rawabti/">روابطي</a><a href="/app/jannat-alquran.apk">تطبيق الأندرويد</a></nav>
</footer>
</div>
<script src="/sami-header.js" data-site="jannat" data-name="جَنَّةُ القُرءَانِ" data-apk="/apps.html" data-globe="1" defer></script>
<script src="/bigmode.js" defer></script>
<script>__JS__</script>
</body>
</html>
"""
    page = (page.replace("__SITE__", SITE).replace("__CSS__", CSS).replace("__JS__", JS)
                .replace("__CHIPS__", chips).replace("__STAT__", stat).replace("__CARDS__", cards))
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    open(OUT, "w", encoding="utf-8").write(page)
    print("built", OUT, len(page), "bytes,", len(entries), "entries")

def check():
    data = json.load(open(DATA, encoding="utf-8"))
    problems = []
    ids = set()
    for e in data["entries"]:
        if e["id"] in ids:
            problems.append("مكرر: " + e["id"])
        ids.add(e["id"])
        for k in ("name", "type", "type_key", "place", "era", "summary", "why", "certainty"):
            if not e.get(k):
                problems.append("%s: حقل فاضي %s" % (e["id"], k))
        if not e.get("sources"):
            problems.append("%s: مفيش مصادر" % e["id"])
        if len(e["summary"]) < 60:
            problems.append("%s: الوصف قصير" % e["id"])
    html_txt = open(OUT, encoding="utf-8").read()
    import re
    small = sorted({int(x) for x in re.findall(r"font-size:\\s*(\\d+)px", CSS) if int(x) < 14})
    if small:
        problems.append("خط أصغر من ١٤px: %s" % small)
    if 'lang="ar"' not in html_txt or 'dir="rtl"' not in html_txt:
        problems.append("الصفحة مش عربية RTL")
    print("مداخل: %d · مشاكل: %d" % (len(data["entries"]), len(problems)))
    for p in problems:
        print(" -", p)
    return 0 if not problems else 1

if __name__ == "__main__":
    if "--check" in sys.argv:
        sys.exit(check())
    build()
