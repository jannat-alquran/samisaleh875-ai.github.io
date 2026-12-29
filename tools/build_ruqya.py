#!/usr/bin/env python3
import json, re, os, html
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC='/workspace/newsec/data/ruqya-export.json'
rows=json.load(open(SRC,encoding='utf-8'))
names=json.load(open(os.path.join(ROOT,'tools/surahs.en.json'),encoding='utf-8'))['names']
quran=[r for r in rows if r['section']=='quran']
duas=[r for r in rows if r['section']=='dua']
assert len(quran)==1229 and len(duas)==3, (len(quran),len(duas))

cur=open(os.path.join(ROOT,'ruqya.html'),encoding='utf-8').read()
head=cur[:cur.find('<body')]
head=re.sub(r'<title>.*?</title>','<title>Ruqya: the verses in the Uthmani script, with a reference for each verse | Jannat Al-Qur\'an</title>',head,count=1)
head=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="The verses recited for ruqya in the Qur\'an, in the Uthmani script, each with its reference (surah: ayah), and the three du\'as given with their source. No audio on this page.">',head,count=1)

by_surah={}
for r in quran: by_surah.setdefault(r['surah_number'],[]).append(r)
order=sorted(by_surah)
toc=''.join('<a href="#s%d">%s</a>'%(n,html.escape(names[n-1])) for n in order)
secs=[]
for n in order:
    vs=by_surah[n]
    body=''.join('<p class="ref">%s:%s</p><p class="ay" lang="ar" dir="rtl">%s</p>'%(n,html.escape(str(r['ayah_number'])),html.escape(r['text_ar'])) for r in vs)
    secs.append('<section class="sec" id="s%d"><h2>%d. %s</h2>%s</section>'%(n,n,html.escape(names[n-1]),body))
dcards=[]
for r in duas:
    dcards.append('<div class="dua"><p class="ay" lang="ar" dir="rtl">%s</p><p class="src">%s</p></div>'%(
        html.escape(r['text_ar']), html.escape(r.get('takhrij') or r.get('source') or '')))
body='''<body>
<div class="wrap">
<main>
<h1>Ruqya</h1>
<p class="lead">The verses recited for ruqya in the Qur'an, complete in the Uthmani script, with the reference of every verse (surah: ayah). The three du'as given in the ruqya follow, each with its source.</p>
<p class="jn-note">The Qur'anic text and the du'as are given in the Arabic original, without translation. Nothing is added to them.</p>
<div class="toc">%s</div>
%s
<section class="sec" id="dua"><h2>The du'as given in the ruqya</h2>
<p class="jn-note">The du'as are given in the Arabic original, without translation.</p>
%s
</section>
</main>
<footer class="foot">
  <p>&copy; 2026 Sami Saleh — all rights reserved</p>
  <div><a href="/en/">Home</a><a href="/en/quran/">The Qur'an</a><a href="/en/adhkar/">Remembrances</a><a href="/en/about/">About</a><a href="/en/contact/">Contact</a><a href="/en/privacy/">Privacy</a><a href="/en/terms/">Terms</a></div>
</footer>
</div>
</body>
</html>
'''%(toc,'\n'.join(secs),'\n'.join(dcards))
style=('<style>.ref{font-size:13px;color:#7b8f9a;margin:10px 0 0;font-weight:400}'
       '.ay{font-size:21px;line-height:2.1;margin:2px 0 10px;font-family:"Noto Naskh Arabic","Amiri",serif}'
       '.dua{border:1px solid #d6e2f0;border-radius:10px;padding:10px 12px;margin:10px 0;background:#fbfdff}'
       '.dua .src{font-size:13px;color:#7b8f9a;margin:6px 0 0}'
       '.jn-note{font-size:0.82em;font-weight:400;color:#7b8f9a;line-height:1.55;margin:6px 0 10px}'
       '.toc a{display:inline-block;margin:3px 8px 3px 0}</style>')
head=head.replace('</head>',style+'</head>',1)
open(os.path.join(ROOT,'ruqya.html'),'w',encoding='utf-8').write(head+body)
print('verses',len(quran),'duas',len(duas),'surahs',len(order))
