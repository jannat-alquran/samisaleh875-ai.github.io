#!/usr/bin/env python3
"""Build /en/hadith/index.html and /en/tafsir/index.html from existing English chrome."""
import re, json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # .../en
SITE = 'https://samisaleh875-ai.github.io'

def head_from(path):
    s = open(path, encoding='utf-8').read()
    return s[:s.find('<body')]

def set_head(head, title, desc, canon, alt_ar):
    head = re.sub(r'<title>.*?</title>', '<title>%s</title>' % title, head, count=1)
    head = re.sub(r'<meta name="description" content="[^"]*">',
                  '<meta name="description" content="%s">' % desc, head, count=1)
    head = re.sub(r'<link rel="canonical" href="[^"]*">',
                  '<link rel="canonical" href="%s">' % canon, head, count=1)
    head = re.sub(r'<meta property="og:title" content="[^"]*">',
                  '<meta property="og:title" content="%s">' % title, head, count=1)
    head = re.sub(r'<meta property="og:url" content="[^"]*">',
                  '<meta property="og:url" content="%s">' % canon, head, count=1)
    # collapse any duplicated og:locale to a single en_GB
    head = re.sub(r'(<meta property="og:locale" content="[^"]*">\s*)+',
                  '<meta property="og:locale" content="en_GB">\n', head, count=1)
    alts = ('<link rel="alternate" hreflang="ar" href="%s">\n'
            '<link rel="alternate" hreflang="en" href="%s">\n'
            '<link rel="alternate" hreflang="x-default" href="%s">\n') % (alt_ar, canon, alt_ar)
    head = re.sub(r'(<link rel="alternate" hreflang="[^"]*"[^>]*>\s*)+', '', head)
    head = head.replace('<link rel="canonical"', alts + '<link rel="canonical"', 1)
    assert 'og:locale" content="en_GB">' in head
    return head

# ---------------- hadith index ----------------
COLLS = [
    ('bukhari', 'Sahih al-Bukhari', 'الإمام محمد بن إسماعيل البخاري', 7274, 97, True),
    ('muslim', 'Sahih Muslim', 'الإمام مسلم بن الحجاج النيسابوري', 7212, 56, False),
    ('nawawi', "al-Arba'un an-Nawawiyyah", 'الإمام يحيى بن شرف النووي', 42, 0, False),
    ('qudsi', 'Hadith Qudsi', '', 40, 0, False),
    ('abudawud', 'Sunan Abi Dawud', '', 242, 0, False),
    ('tirmidhi', "Jami' at-Tirmidhi", '', 253, 0, False),
    ('nasai', "Sunan an-Nasa'i", '', 284, 0, False),
    ('ibnmajah', 'Sunan Ibn Majah', '', 251, 0, False),
    ('malik', 'Muwatta Malik', '', 248, 0, False),
]

def build_hadith_index():
    head = head_from(os.path.join(ROOT, 'hadith/bukhari/index.html'))
    title = 'Hadith: the collections in English | Jannat Al-Qur\'an'
    desc = ('Sahih al-Bukhari in English: 97 books and 7274 hadiths, with the Arabic text '
            'and the source number for each hadith. The other collections are not yet in English.')
    canon = SITE + '/en/hadith/'
    head = set_head(head, title, desc, canon, SITE + '/hadith/')
    cards = []
    for key, name, ar, count, books, live in COLLS:
        n = '{:,}'.format(count).replace(',', '')
        sub = '%s hadiths' % n + (' in %d books' % books if books else '')
        if live:
            cards.append('<a class="hx-coll" href="/en/hadith/%s/"><b>%s</b><span>%s</span></a>'
                         % (key, name, sub))
        else:
            cards.append('<span class="hx-coll" aria-disabled="true" style="opacity:.55">'
                         '<b>%s</b><span>%s · not yet in English</span></span>' % (name, sub))
    body = '''<body class="hx">
<div class="wrap">
<nav><a href="/en/">Jannat Al-Qur'an</a> &rsaquo; Hadith</nav>
<h1>Hadith</h1>
<p class="meta">1 collection in English · 7274 hadiths</p>
<main>
<div class="hx-note">So far only <b>Sahih al-Bukhari</b> has English pages: 97 books, 7274 hadiths.
Each book page gives the hadith in Arabic with its source number, because an English translation of
the hadith text needs a licensed, named source and none is available for publication.</div>
<h2 class="hx-h2">Collections</h2>
<div class="hx-grid">%s</div>
<h2 class="hx-h2" id="method">Method</h2>
<ul class="hx-note" style="padding-inline-start:20px">
<li>The Arabic text is copied letter for letter from the source; the build fails if one letter changes.</li>
<li>Book names come from the <code>hadith-json</code> collection used by the Arabic site, not from a translation.</li>
<li>Hadith numbers are the source's own numbering, marked <i>(source numbering)</i>.</li>
<li>Records the source leaves without a book (its introduction or duplicate records) are not shown.</li>
</ul>
</main>
<footer>Source: data from <b>hadith-api</b> (public domain, The Unlicense) · book names from <b>hadith-json</b> · Jannat Al-Qur'an</footer>
</div>
</body>
</html>
''' % ''.join(cards)
    out = os.path.join(ROOT, 'hadith/index.html')
    open(out, 'w', encoding='utf-8').write(head + body)
    return out

# ---------------- tafsir index ----------------
def build_tafsir_index():
    head = head_from(os.path.join(ROOT, 'tafsir/1.html'))
    title = "Tafsir of the Qur'an, verse by verse | Jannat Al-Qur'an"
    desc = ("Tafsir of all 114 surahs, verse by verse: the Uthmani text with Tafsir al-Muyassar and "
            "Tafsir al-Sa'di beneath it, each passage credited to its edition and source.")
    canon = SITE + '/en/tafsir/'
    head = set_head(head, title, desc, canon, SITE + '/tafsir/')
    EXTRA = ('<style>.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}'
             '.grid a{display:block;background:#fff;border:1px solid #dbe9ef;border-radius:10px;padding:9px 11px;text-decoration:none;color:#0b5f7a}'
             '.grid b{display:block;font-weight:700;font-size:16px}'
             '.grid span{display:block;font-size:13px;color:#4a6572;margin-top:2px}</style>\n')
    head = head.replace('</head>', EXTRA + '</head>', 1)
    names = json.load(open(os.path.join(ROOT, 'tools/surahs.en.json'), encoding='utf-8'))['names']
    links = []
    for i, nm in enumerate(names, 1):
        s = open(os.path.join(ROOT, 'tafsir/%d.html' % i), encoding='utf-8').read()
        m = re.search(r'<p class="meta">(\d+) verses', s)
        assert m, 'no verse count in tafsir/%d.html' % i
        links.append('<a href="/en/tafsir/%d.html"><b>%d. %s</b><span>%s verses</span></a>'
                     % (i, i, nm, m.group(1)))
    body = '''<body>

<a class="skiplink" href="#main">Skip to the content</a>
<div class="wrap">
<nav><a href="/en/">Jannat Al-Qur'an</a> &rsaquo; Tafsir</nav>
<h1>Tafsir of the Qur'an, verse by verse</h1>
<p class="meta">114 surahs · the Uthmani text as it is, with two documented tafsirs beneath it, each credited to its source and edition</p>
<main id="main">
<section class="card" aria-labelledby="libh">
  <h2 id="libh" style="margin:0 0 6px;font-size:20px;color:#0e7490">The tafsir library</h2>
  <p class="note">Every tafsir is shown with a card naming its author, edition and digital source. No text is shown before its source is documented.</p>
  <div class="lib" style="margin-top:10px">
    <div class="card">
      <h3>Tafsir al-Muyassar <span class="badge">available</span></h3>
      <p>A group of scholars under the supervision of the King Fahd Complex for the Printing of the Holy Qur'an.</p>
      <p>Version 1.0.1 · 114 surahs · 6,236 verses · text supplied by QuranEnc.com</p>
      <p><a href="/en/tafsir/sources.html#muyassar">Source and rights card &rarr;</a></p>
    </div>
    <div class="card">
      <h3>Tafsir al-Sa'di <span class="badge">available</span></h3>
      <p><i>Taysir al-Karim al-Rahman</i> by Abd al-Rahman ibn Nasir al-Sa'di (d. 1376 AH).</p>
      <p>Al-Risalah Foundation edition, first printing 1420 AH · 114 surahs · 6,236 verses · the author's text without the editor's notes</p>
      <p><a href="/en/tafsir/sources.html#saadi">Source and rights card &rarr;</a></p>
    </div>
    <div class="card">
      <h3>Tafsir Ibn Kathir <span class="badge stop">withheld</span></h3>
      <p><i>Tafsir al-Qur'an al-'Azim</i> by Isma'il ibn Umar Ibn Kathir (d. 774 AH).</p>
      <p>The work is public domain, but the digital copy came from a source whose terms forbid redistribution. It is withheld until the text is sourced again.</p>
    </div>
    <div class="card">
      <h3>Tafsir at-Tabari <span class="badge stop">withheld</span></h3>
      <p><i>Jami' al-Bayan</i> by Muhammad ibn Jarir at-Tabari (d. 310 AH).</p>
      <p>Same reason: the digital text is being sourced again.</p>
    </div>
    <div class="card">
      <h3>Tafsir al-Qurtubi <span class="badge stop">withheld</span></h3>
      <p><i>Al-Jami' li-Ahkam al-Qur'an</i> by Ahmad ibn Abi Bakr al-Qurtubi (d. 671 AH).</p>
      <p>Same reason: the digital text is being sourced again.</p>
    </div>
  </div>
</section>

<section class="card">
  <h2 style="margin:0 0 6px;font-size:20px;color:#0e7490">How this section is built</h2>
  <ul class="note" style="padding-inline-start:20px;margin:8px 0 0">
    <li>The Qur'anic text is the Uthmani text from the Tanzil project (CC BY 3.0). Not one letter is changed, and the tafsir sits apart from it in its own space.</li>
    <li>The translation of the meanings under each verse is Pickthall's (1930), which is in the public domain, and is credited under every verse.</li>
    <li>Every tafsir passage is credited to its author or body, its edition and its digital source.</li>
    <li>No tafsir of our own, no machine-written summary, and nothing copied without a documented source.</li>
    <li>Any tafsir whose source or rights turn out to be unsound is withheld until it is verified again.</li>
  </ul>
</section>

<section class="card">
  <h2 style="margin:0 0 6px;font-size:20px;color:#0e7490">Index of the surahs</h2>
  <div class="grid">%s</div>
</section>
</main>
<footer><p class="src">Al-Muyassar — King Fahd Complex, via QuranEnc.com 1.0.1 · Al-Sa'di — Al-Risalah Foundation 1420 AH · <a href="/en/tafsir/sources.html">Sources and rights</a></p></footer>
</div>
</body>
</html>
''' % '\n'.join(links)
    out = os.path.join(ROOT, 'tafsir/index.html')
    open(out, 'w', encoding='utf-8').write(head + body)
    return out

if __name__ == '__main__':
    for p in (build_hadith_index(), build_tafsir_index()):
        print('wrote', p, os.path.getsize(p), 'bytes')
