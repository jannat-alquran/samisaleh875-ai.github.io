import os, re, glob

FONT_PAGES = ['adawat','atlas','hifz','manasik','quran','salahayat','shuyukh','tafsir','usra','zakat']
MAP = [
 ("https://miraj-7ng.pages.dev","https://samisaleh875-ai.github.io/miraj"),
 ("https://rawabti.pages.dev","https://samisaleh875-ai.github.io/rawabti"),
 ("https://mawso3at-alshatranj.pages.dev","https://samisaleh875-ai.github.io/mawso3at-alshatranj"),
 ("https://withaq-ez4.pages.dev","https://samisaleh875-ai.github.io/withaq"),
 ("https://rawafed-dio.pages.dev","https://samisaleh875-ai.github.io/rawafed"),
 ("https://sanad-c19.pages.dev","https://samisaleh875-ai.github.io/sanad"),
 ("https://mashro3ak.pages.dev","https://samisaleh875-ai.github.io/mashro3ak"),
 ("https://eshtaghal-min-elbait.pages.dev","https://samisaleh875-ai.github.io/eshtaghal-min-elbait"),
 ("https://bawsala-tools.pages.dev","https://samisaleh875-ai.github.io/bawsala-tools"),
 ("https://quran-qibla.pages.dev","https://samisaleh875-ai.github.io/quran-qibla"),
]
CACHE = ('<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">\n'
         '<meta http-equiv="Pragma" content="no-cache">\n'
         '<meta http-equiv="Expires" content="0">\n'
         '<script>addEventListener("pageshow",function(e){if(e.persisted)location.reload();});</script>\n')

pages = sorted(set(glob.glob('*.html') + glob.glob('*/index.html') + glob.glob('*/*/index.html')))
pages = [p for p in pages if not p.startswith(('.github','node_modules'))]
st = dict(files=0, fonts=0, titles=0, links=0, cache=0, hdr=0)
for p in pages:
    try:
        s = open(p, encoding='utf-8').read()
    except Exception:
        continue
    o = s
    # 1) روابط كلاودفلير
    for a,b in MAP:
        if a in s:
            s = s.replace(a,b); st['links'] += 1
    # 2) الخط: أي مقاس أصغر من ١٤px يبقى ١٤
    if any(p.startswith(x+'/') for x in FONT_PAGES) or p.split('/')[0].replace('.html','') in FONT_PAGES:
        def bump(m):
            v = float(m.group(1))
            return 'font-size:14px' if v < 14 else m.group(0)
        s2 = re.sub(r'font-size:\s*([0-9]+(?:\.[0-9]+)?)px', bump, s)
        if s2 != s: st['fonts'] += 1
        s = s2
    # 3) العناوين: القرآن -> القرءان في title و h1 و og
    def fix_titles(t):
        def rep(m):
            return m.group(1).replace('القرآن','القرءان') + m.group(3)
        return re.sub(r'(<title[^>]*>)(.*?)(</title>)', lambda m: m.group(1)+m.group(2).replace('القرآن','القرءان')+m.group(3), t, flags=re.S)
    s2 = fix_titles(s)
    if s2 != s: st['titles'] += 1
    s = s2
    # 4) الكاش
    if 'name="jn-build"' in s or '<html' in s:
        if 'must-revalidate' not in s and '</head>' in s:
            s = s.replace('</head>', CACHE + '</head>', 1); st['cache'] += 1
    # 5) نسخة في مسار الهيدر
    s2 = re.sub(r'(<script[^>]*src="[^"]*sami-header\.js)[^"]*"', r'\1?v=20261229b"', s)
    if s2 != s: st['hdr'] += 1
    s = s2
    if s != o:
        open(p,'w',encoding='utf-8').write(s); st['files'] += 1
print('صفحات مفحوصة:', len(pages))
print('ملفات اتغيرت:', st['files'], '| روابط كلاودفلير:', st['links'], '| صفحات خط:', st['fonts'], '| عناوين:', st['titles'], '| كاش:', st['cache'], '| هيدر:', st['hdr'])
left = sum(1 for p in pages if 'pages.dev' in open(p,encoding='utf-8',errors='ignore').read())
print('صفحات لسه فيها pages.dev:', left)
