#!/usr/bin/env python3
"""Point English pages at English paths, and remove Arabic from English chrome."""
import re, glob, os, collections
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://samisaleh875-ai.github.io'
stats = collections.Counter()

# ---- tafsir pages ----
for f in sorted(glob.glob(os.path.join(ROOT, 'tafsir/*.html'))):
    s = open(f, encoding='utf-8').read(); o = s
    s = s.replace('aria-label="تصغير الخط"', 'aria-label="Decrease font size"')
    s = s.replace('aria-label="تكبير الخط"', 'aria-label="Increase font size"')
    # English meta description from the page's own English title
    m = re.search(r'<title>Tafsir of Surah ([^<—]+?) — al-Muyassar', s)
    if m:
        surah = m.group(1).strip()
        s = re.sub(r'<meta name="description" content="[^"]*">',
                   '<meta name="description" content="Tafsir of Surah %s, verse by verse: the Uthmani text with '
                   'Tafsir al-Muyassar and Tafsir al-Sa\'di beneath it, each passage credited to its edition and source.">'
                   % surah, s, count=1)
        s = re.sub(r'<meta property="og:title" content="[^"]*">',
                   '<meta property="og:title" content="Tafsir of Surah %s — al-Muyassar and al-Sa\'di, verse by verse | '
                   'Jannat Al-Qur\'an">' % surah, s, count=1)
    s = re.sub(r'<meta property="og:locale" content="ar_AR">', '<meta property="og:locale" content="en_GB">', s)
    s = re.sub(r'<meta property="og:url" content="' + re.escape(SITE) + r'/tafsir/([^"]*)">',
               '<meta property="og:url" content="%s/en/tafsir/\\1">' % SITE, s)
    s = s.replace('href="/tafsir/', 'href="/en/tafsir/')
    if s != o:
        open(f, 'w', encoding='utf-8').write(s); stats['tafsir_fixed'] += 1

# ---- hadith pages ----
for f in sorted(glob.glob(os.path.join(ROOT, 'hadith/**/*.html'), recursive=True)):
    if f.endswith('/hadith/index.html'): continue
    s = open(f, encoding='utf-8').read(); o = s
    s = s.replace('href="/hadith/manhaj.html"', 'href="/en/hadith/#method"')
    s = s.replace('href="/hadith/', 'href="/en/hadith/')
    if s != o:
        open(f, 'w', encoding='utf-8').write(s); stats['hadith_fixed'] += 1
print(dict(stats))
