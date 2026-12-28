#!/usr/bin/env python3
"""يحقن Content-Security-Policy في كل صفحات _site اللي مفيهاش واحدة.

بيشتغل وقت الـbuild فقط: الملفات المصدرية ما بتتلمسش، والنسخة اللي بتتنشر
(_site) هي اللي بتاخد الرأس. السياسة مأخوذة من الصفحات اللي كانت شغالة فعلاً
(/cards/ و stats.html) وموحّدة في مكان واحد.
"""
import os
import sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else "_site"

POLICY = (
    "default-src 'self'; "
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:; "
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
    "img-src 'self' data: blob: https://i.ytimg.com https://sami-counters.samisaleh875.workers.dev; "
    "font-src 'self' https://fonts.gstatic.com; "
    "media-src 'self' https://stream.zeno.fm https://*.zeno.fm https://*.surfernetwork.com "
    "https://backup.qurango.net https://cdn.mp3quran.net https://www.mp3quran.net "
    "https://verses.quran.com https://everyayah.com; "
    "connect-src 'self' https://jannat-counter.samisaleh875.workers.dev https://sami-counters.samisaleh875.workers.dev https://api.quran.com "
    "https://verses.quran.com https://api.alquran.cloud https://api.aladhan.com "
    "https://geocoding-api.open-meteo.com https://cdn.jsdelivr.net https://www.mp3quran.net "
    "https://cdn.mp3quran.net https://backup.qurango.net https://quranenc.com https://text.quran.ws https://*.quran.ws; "
    "frame-src https://www.youtube-nocookie.com https://www.youtube.com; "
    "worker-src 'self' blob:; manifest-src 'self'; object-src 'none'; "
    "base-uri 'self'; form-action 'self'; upgrade-insecure-requests"
)
TAG = '<meta http-equiv="Content-Security-Policy" content="%s">' % POLICY

# متصفح الموبايل بيعمل Dark تلقائي بيقلب الخلفية ويسيب الكروت فاتحة → النص بيبقى باهت.
# color-scheme=light بيمنع التحويل التلقائي ده في الصفحة.
# إصلاح التباين: الكروت والبلاطات تاخد ألوانها من البالِتة الحالية بدل اللون الثابت.
# المشكلة: بالِتة غامقة بتحط نص فاتح، والكارت بيفضل لونه الفاتح الثابت → نص باهت.
PALETTE_FIX = ('<style id="jn-palette-fix">'
               '.zk,.bab,.card,.panel{background:var(--t-card,#FAF4E4);color:var(--t-ink,#1F2E27);'
               'border-color:var(--t-line,#E5D8BC)}'
               '.zk .zt,.zk .zr,.bab>summary,.bab>summary small{color:inherit}'
               '</style>')

COLOR_SCHEME_TAG = ('<meta name="color-scheme" content="light">'
                    '<style>:root{color-scheme:light}</style>')

# سياسة المُحيل: تمنع تسريب المسار الكامل لأي موقع خارجي.
REFERRER_TAG = '<meta name="referrer" content="strict-origin-when-cross-origin">'

# الفوتر مش فاضي — فيه محتوى؛ السبب الحقيقي لسه مش متحدد. الاستثناء ده مؤقت.

changed = 0
skipped = 0
for base, _dirs, files in os.walk(ROOT):
    for name in files:
        if not name.endswith(".html"):
            continue
        path = os.path.join(base, name)
        try:
            with open(path, encoding="utf-8") as f:
                src = f.read()
        except Exception:
            continue
        tags = ""
        if "Content-Security-Policy" in src:
            skipped += 1
        else:
            tags += TAG
        if 'name="referrer"' not in src:
            tags += REFERRER_TAG
        if 'name="color-scheme"' not in src:
            tags += COLOR_SCHEME_TAG
        if 'jn-palette-fix' not in src:
            tags += PALETTE_FIX
        if not tags:
            continue
        # آخر <head> مش أوله: صفحات التحويل بتحط meta refresh في أول ١٥٠٠ حرف،
        # وبوابة العرض بتقرا من هناك عشان تعرف إنها صفحة تحويل. الحقن في الأول بيزحزحها برّه النافذة.
        close = src.lower().find("</head>")
        if close < 0:
            continue
        new = src[:close] + tags + src[close:]
        try:
            with open(path, "w", encoding="utf-8") as f:
                f.write(new)
            changed += 1
        except Exception:
            continue
print("inject-csp: %d صفحة اتحقنت، %d كانت عندها CSP" % (changed, skipped))


# بناء شجرة المعاينة (الواجهة الجديدة على كل الصفحات) — فشلها ما يوقفش النشر.
try:
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import jn_shell
    jn_shell.build(ROOT)
except Exception as e:
    print('::warning::بناء المعاينة ما اشتغلش (%s) — النشر يكمل' % e)

# تأكيد color-scheme: أي صفحة لسه ناقصاها الميتا تتصلّح هنا، والعدد يتسجل.
fixed = 0
missing = []
for base, _dirs, files in os.walk(ROOT):
    for name in files:
        if not name.endswith('.html'):
            continue
        path = os.path.join(base, name)
        try:
            src = open(path, encoding='utf-8').read()
        except Exception:
            continue
        if 'name="color-scheme"' in src:
            continue
        close = src.lower().find('</head>')
        if close < 0:
            missing.append(path)
            continue
        try:
            open(path, 'w', encoding='utf-8').write(src[:close] + COLOR_SCHEME_TAG + src[close:])
            fixed += 1
        except Exception:
            missing.append(path)
print('color-scheme: %d صفحة كانت ناقصة واتصلحت، %d لسه ناقصة' % (fixed, len(missing)))


# تأكيد طبقة تباين الكروت: أي صفحة اتقدّمت للنشر ولازم يكون فيها الستايل ده.
# من غيره خلفية الكارت بتضيع والنص يبان باهتًا. البوابة دي تمنع النشر لو صفحة ناقصة.
no_fix = []
for base, _dirs, files in os.walk(ROOT):
    for name in files:
        if not name.endswith('.html'):
            continue
        path = os.path.join(base, name)
        try:
            src = open(path, encoding='utf-8').read()
        except Exception:
            continue
        # صفحات التحقق والملفات الصغيرة (زي ملفات تأكيد ملكية جوجل) مش صفحات عرض.
        if len(src) < 600 or '</head>' not in src.lower():
            continue
        if 'jn-palette-fix' not in src:
            no_fix.append(path)
print('palette-fix: %d صفحة ناقصة' % len(no_fix))
if no_fix:
    for p in no_fix[:20]:
        print('  -', p)
    sys.exit(1)
