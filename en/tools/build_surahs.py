#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build /en/surah/N.html and /en/quran/ from the Arabic surah pages plus the
Pickthall translation file in the repository. The Arabic Qur'an text is copied
byte for byte; the English appears only in a separate labelled block."""
import json, os, re, html, sys

HERE = os.path.dirname(os.path.abspath(__file__))
EN_ROOT = os.path.dirname(HERE)
OUT = os.path.dirname(EN_ROOT)
SRC = os.environ.get('JANNAT_SRC', '/workspace/jannat')
BASE = 'https://samisaleh875-ai.github.io'
NAMES = json.load(open(os.path.join(HERE, 'surahs.en.json')))['names']

pk = json.load(open(os.path.join(SRC, 'quran-english-pickthall-1930.json')))
TR = {}
for v in pk['verses']:
    TR[(v['surah'], v['ayah'])] = v['translation']
ATTRIB = ('Translation of the meanings: Mohammed Marmaduke Pickthall, '
          '<i>The Meaning of the Glorious Koran</i> (1930) — public domain. '
          'The Arabic text above each line is the Qur\'an itself; the English is a translation of its meaning.')

CSS = """<style id="en-surah-css">
html[lang="en"] body{font-family:"Segoe UI",Helvetica,Arial,sans-serif}
html[lang="en"] .wrap{max-width:900px;margin:0 auto;padding:16px}
html[lang="en"] h1{font-size:1.6rem;margin:8px 0 4px}
html[lang="en"] .arname{font-family:"Amiri","Scheherazade New",serif;font-size:1.1em;color:#0e7490;margin-inline-start:.4em;white-space:nowrap}
html[lang="en"] p.a{direction:rtl;text-align:justify;font-size:21px;line-height:2;margin:16px 0 4px;color:#1a1a1a;
 font-family:'JNaskh','Noto Naskh Arabic',"KFGQPC Hafs V30","Amiri","Traditional Arabic",serif}
html[lang="en"] p.bsm{direction:rtl;text-align:center;font-size:24px;line-height:2;margin:14px 0 18px;color:#0e7490;
 font-family:'JNaskh','Noto Naskh Arabic',"KFGQPC Hafs V30","Amiri","Traditional Arabic",serif}
html[lang="en"] p.a b{font-size:17px;font-weight:700;color:#0e7490;margin:0 4px;vertical-align:baseline}
html[lang="en"] p.tr{direction:ltr;text-align:left;margin:0 0 20px;padding-inline-start:12px;
 border-inline-start:3px solid rgba(14,116,144,.35);color:#26404f;font-size:1.02rem;line-height:1.7}
html[lang="en"] .tr-note{background:rgba(14,116,144,.07);border:1px solid rgba(14,116,144,.25);border-radius:12px;
 padding:10px 14px;font-size:.9rem;line-height:1.6;margin:14px 0 18px;color:#26404f}
html[lang="en"] .tr-note b{color:#0e7490}
html[lang="en"] nav,html[lang="en"] .nav2{direction:ltr}
html[lang="en"] .nav2{display:flex;gap:14px;justify-content:space-between;margin:26px 0 10px;flex-wrap:wrap}
</style>"""

def esc(t): return html.escape(t, quote=False)

def build(n):
    name = NAMES[n-1]
    s = open(os.path.join(SRC, 'surah', '%d.html' % n), encoding='utf-8').read()
    ar_name = re.search(r'<h1>([^<]*)</h1>', s).group(1)
    meta = re.search(r'<p class="meta">([^<]*)</p>', s).group(1)
    ayahs = len(re.findall(r'<p class="a" id="a\d+"', s))
    rev = 'Makki' if 'مكية' in meta else ('Madani' if 'مدنية' in meta else '')

    title = "Surah %s — the Noble Qur'an, with a translation of the meanings | Jannat Al-Qur'an" % name
    desc = ("Surah %s (%d verses, %s) in the Uthmani script, with a translation of the meanings "
            "by Mohammed Marmaduke Pickthall (1930, public domain).") % (name, ayahs, rev)

    # head
    s = re.sub(r'<title>.*?</title>', '<title>' + esc(title) + '</title>', s, count=1, flags=re.S)
    s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % html.escape(desc, quote=True), s, count=1)
    s = re.sub(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="%s">' % html.escape('Surah ' + name + " | Jannat Al-Qur'an", quote=True), s, count=1)
    s = re.sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="%s">' % html.escape(desc, quote=True), s, count=1)
    en_url = '%s/en/surah/%d.html' % (BASE, n)
    ar_url = '%s/surah/%d.html' % (BASE, n)
    head = ('<link rel="canonical" href="%s">'
            '<link rel="alternate" hreflang="en" href="%s">'
            '<link rel="alternate" hreflang="ar" href="%s">'
            '<link rel="alternate" hreflang="x-default" href="%s">'
            '<meta property="og:locale" content="en_GB">'
            '<link rel="stylesheet" href="/en/assets/en.css">'
            '<script src="/en/assets/lang.js" defer></script>' % (en_url, en_url, ar_url, ar_url))
    s = re.sub(r'<link rel="canonical"[^>]*>', head, s, count=1)
    s = re.sub(r'<meta property="og:url" content="[^"]*">', '<meta property="og:url" content="%s">' % en_url, s, count=1)
    s = s.replace('<meta property="og:locale" content="ar_AR">', '<meta property="og:locale" content="en_GB">')
    s = re.sub(r'<html([^>]*)>', lambda m: '<html' + re.sub(r'\s(lang|dir)="[^"]*"', '', m.group(1)) + ' lang="en" dir="ltr">', s, count=1)
    s = s.replace('</head>', CSS + '</head>', 1)
    # Arabic-digit formatters inside scripts emit Latin digits
    s = re.sub(r'<script[\s\S]*?</script>',
               lambda m: m.group(0).replace('\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669', '0123456789'), s)
    # drop the old external-API English script
    s = re.sub(r'<script src="/js/en-surah\.js[^"]*"[^>]*></script>', '', s)

    # nav + title + meta
    s = re.sub(r'<nav>[\s\S]*?</nav>',
               '<nav><a href="%s/en/">Jannat Al-Qur\'an</a> &rsaquo; <a href="%s/en/quran/">The Noble Qur\'an</a> &rsaquo; Surah %s</nav>' % (BASE, BASE, name),
               s, count=1)
    s = re.sub(r'<h1>[^<]*</h1>', '<h1>Surah %s <span class="arname" dir="rtl">%s</span></h1>' % (name, ar_name), s, count=1)
    s = re.sub(r'<p class="meta">[^<]*</p>',
               '<p class="meta">%d verses · %s · Uthmani script</p><div class="tr-note"><b>%s</b></div>'
               % (ayahs, rev, ATTRIB), s, count=1)

    # Arabic verse kept verbatim, with dir=rtl, then the translation block
    def verse(m):
        num = int(m.group(1))
        p = m.group(0)
        p = p.replace('<p class="a" id="a%d">' % num, '<p class="a" id="a%d" dir="rtl">' % num, 1)
        t = esc(TR.get((n, num), ''))
        return p + '<p class="tr" id="t%d" lang="en">%s</p>' % (num, t)
    s = re.sub(r'<p class="a" id="a(\d+)">[\s\S]*?</p>', verse, s)

    # prev / next
    prev = ('<a href="/en/surah/%d.html">&larr; Surah %s</a>' % (n-1, NAMES[n-2])) if n > 1 else '<a href="/en/quran/">The Noble Qur\'an</a>'
    nxt = ('<a href="/en/surah/%d.html">Surah %s &rarr;</a>' % (n+1, NAMES[n])) if n < 114 else '<a href="/en/quran/">The Noble Qur\'an</a>'
    s = re.sub(r'<div class="nav2">[\s\S]*?</div>',
               '<div class="nav2"><a href="%s/en/">Home</a>%s%s</div>' % (BASE, prev, nxt), s, count=1)
    s = s.replace('كل روابطي', 'All my links')
    s = s.replace('<p class="bsm">', '<p class="bsm" dir="rtl">')
    s = re.sub(r'<footer>[\s\S]*?</footer>',
               '<footer>Uthmani script, as in the printed mushaf · Jannat Al-Qur\'an</footer>', s, count=1)
    return s, name, ayahs, rev

def index_page():
    items = []
    for n in range(1, 115):
        items.append('<li><a href="/en/surah/%d.html"><span class="n">%d</span> <span class="nm">%s</span></a></li>'
                     % (n, n, NAMES[n-1]))
    return """<!DOCTYPE html><html lang="en" dir="ltr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Noble Qur'an — all 114 surahs, with a translation of the meanings | Jannat Al-Qur'an</title>
<meta name="description" content="Read all 114 surahs of the Noble Qur'an in the Uthmani script, with a translation of the meanings by Mohammed Marmaduke Pickthall (1930, public domain).">
<link rel="canonical" href="%s/en/quran/">
<link rel="alternate" hreflang="en" href="%s/en/quran/">
<link rel="alternate" hreflang="ar" href="%s/quran/">
<link rel="alternate" hreflang="x-default" href="%s/quran/">
<link rel="stylesheet" href="/janna-theme.css">
<link rel="stylesheet" href="/en/assets/en.css">
<script src="/en/assets/lang.js" defer></script>
<style>
.wrap{max-width:1000px;margin:0 auto;padding:18px}
h1{font-size:1.7rem;margin:6px 0 6px}
.intro{color:#5a6b7b;line-height:1.7;margin:0 0 16px}
ul.surahs{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px}
ul.surahs a{display:flex;gap:10px;align-items:center;text-decoration:none;padding:10px 12px;border-radius:10px;
 border:1px solid rgba(14,116,144,.2);background:rgba(14,116,144,.05);color:#0b2f3f}
ul.surahs a:hover{background:rgba(14,116,144,.12)}
ul.surahs .n{min-width:30px;text-align:right;color:#0e7490;font-weight:700}
footer{margin-top:22px;font-size:.9rem;color:#5a6b7b}
</style></head><body><div class="wrap">
<nav><a href="%s/en/">Jannat Al-Qur'an</a> &rsaquo; The Noble Qur'an</nav>
<h1>The Noble Qur'an</h1>
<p class="intro">All 114 surahs in the Uthmani script of the printed mushaf, with a translation of the meanings by
Mohammed Marmaduke Pickthall (<i>The Meaning of the Glorious Koran</i>, 1930 — public domain) shown beneath each verse.
The Arabic text is never altered.</p>
<ul class="surahs">%s</ul>
<footer>Uthmani script, as in the printed mushaf · Jannat Al-Qur'an</footer>
</div></body></html>""" % (BASE, BASE, BASE, BASE, BASE, ''.join(items))

def main():
    bad = []
    for n in range(1, 115):
        s, name, ayahs, rev = build(n)
        d = os.path.join(OUT, 'en', 'surah')
        os.makedirs(d, exist_ok=True)
        open(os.path.join(d, '%d.html' % n), 'w', encoding='utf-8').write(s)
        got = len(re.findall(r'<p class="tr"', s))
        if got != ayahs: bad.append((n, ayahs, got))
    os.makedirs(os.path.join(OUT, 'en', 'quran'), exist_ok=True)
    open(os.path.join(OUT, 'en', 'quran', 'index.html'), 'w', encoding='utf-8').write(index_page())
    print('built 114 surah pages + /en/quran/')
    if bad:
        print('MISMATCH verses vs translations:', bad[:10]); return 1
    print('every verse has a translation block')
    return 0

if __name__ == '__main__':
    sys.exit(main())
