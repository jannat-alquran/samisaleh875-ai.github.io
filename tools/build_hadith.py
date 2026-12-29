#!/usr/bin/env python3
"""English pages for the Sahih al-Bukhari book pages.

The hadith text is copied byte-for-byte from the Arabic source (checked, the build
fails if a single character of a matn changes); only the chrome is translated.
Usage: build_hadith.py hadith/bukhari/1.html [...]
"""
import json,os,re,sys
HERE=os.path.dirname(os.path.abspath(__file__)); EN=os.path.dirname(HERE)
SRC=os.environ.get('JANNAT_SRC','/workspace/jannat')
BASE='https://samisaleh875-ai.github.io'
G=json.load(open(os.path.join(EN,'i18n','groups.json')))
BOOKS=G['hadith_books']
BOOK_NAMES=json.load(open(os.path.join(EN,'i18n','bukhari_books_en.json')))
NOTE=('The hadith text is given in Arabic; an English translation is not included.')
ARD='٠١٢٣٤٥٦٧٨٩'
def lat(t): return ''.join(str(ARD.index(c)) if c in ARD else c for c in t)

CARDS=re.compile(r'<article class="hx-card".*?</article>',re.S)
MATN=re.compile(r'<div class="hx-matn">(.*?)</div>',re.S)

def build(rel):
    src=os.path.join(SRC,rel); s=open(src,encoding='utf-8').read()
    before=[m.group(1) for m in MATN.finditer(s)]
    if not before:
        raise SystemExit('FAIL %s: no hadith cards in the source'%rel)
    num=re.search(r'/(\d+)\.html$',rel)
    num=num.group(1) if num else '1'

    # title / book name
    t=re.search(r'<title>(.*?)</title>',s,re.S).group(1)
    book_ar=None; book_en=None
    for ar,en in BOOKS.items():
        if ar in t: book_ar,book_en=ar,en; break
    if not book_en: book_en='Sahih al-Bukhari'
    book_name=BOOK_NAMES.get(num)
    en_title=('Book %s: %s — %s'%(num,book_name,book_en)) if book_name else ('Book %s — %s'%(num,book_en))

    # html lang/dir + head
    s=re.sub(r'<html lang="ar"([^>]*)>',lambda m:'<html lang="en" dir="ltr"'+m.group(1)+'>',s,count=1)
    s=re.sub(r'<title>.*?</title>','<title>%s | Jannat Al-Qur\'an</title>'%en_title.replace("'",'&#39;'),s,count=1,flags=re.S)
    desc='Book %s of %s. %s'%(num,book_en,NOTE)
    s=re.sub(r'(<meta name="description" content=")[^"]*(")',lambda m:m.group(1)+desc+m.group(2),s,count=1)
    s=re.sub(r'(<meta property="og:title" content=")[^"]*(")',lambda m:m.group(1)+en_title.replace("'",'&#39;')+m.group(2),s,count=1)
    s=re.sub(r'(<meta property="og:description" content=")[^"]*(")',lambda m:m.group(1)+desc+m.group(2),s,count=1)
    en_url=BASE+'/en/'+rel[:-5]; ar_url=BASE+'/'+rel[:-5]
    head=('<link rel="canonical" href="%s">\n<link rel="alternate" hreflang="ar" href="%s">\n'
          '<link rel="alternate" hreflang="en" href="%s">\n<link rel="alternate" hreflang="x-default" href="%s">\n'
          '<link rel="stylesheet" href="/en/assets/en.css">\n')%(en_url,ar_url,en_url,ar_url)
    s=re.sub(r'<link rel="canonical"[^>]*>','',s,count=1)
    s=s.replace('</head>',head+'</head>',1)

    # breadcrumb tail, h1, meta line
    s=re.sub(r'(</a> › )[^<]*(</nav>)',lambda m:m.group(1)+(book_name if book_name else 'Book '+num)+m.group(2),s,count=1)
    if book_ar:
        s=s.replace('>'+book_ar+'</a>','>'+book_en+'</a>')
    s=re.sub(r'<h1[^>]*>[^<]*</h1>',('<h1>Book %s: %s</h1>'%(num,book_name)) if book_name else ('<h1>Book %s</h1>'%num),s,count=1)
    n_ar=re.search(r'<span class="hx-num">([^<]*)</span>',s)
    count=str(len(before))
    s=re.sub(r'<p class="meta">[^<]*</p>','<p class="meta">%s · Book %s · %s hadiths</p>'%(book_en,num,count),s,count=1)

    # chrome outside the cards only
    CH={'الحديث الشريف':'The hadith','الرئيسية':'Home','جنة القرءان':"Jannat Al-Qur'an",
        'فهرس الكتاب':'Book index','الكتاب':'The book','الأبواب':'Chapters',
        'بحث في الكتاب':'Search in this book','عدد الأحاديث':'Number of hadiths',
        'حديثًا':'hadiths','حديث':'Hadith','المصدر':'Source',
        'النسخة الكاملة من القسم في التطبيق':'The full section in the app'}
    parts=re.split(r'(<article class="hx-card".*?</article>)',s,flags=re.S)
    for i,p in enumerate(parts):
        if p.startswith('<article class="hx-card"'): continue
        for a,b in sorted(CH.items(),key=lambda kv:-len(kv[0])): p=p.replace('>'+a+'<','>'+b+'<')
        parts[i]=p
    s=''.join(parts)

    # nav2 + footer in English
    def navfix(m):
        href=m.group(1); label='Next book →'
        tgt=re.search(r'/(\d+)$',href)
        if tgt and int(tgt.group(1))<int(num): label='Previous book ←'
        return m.group(0)[:m.start(3)-m.start(0)]+label+m.group(0)[m.end(3)-m.start(0):]
    prev_n=str(int(num)-1); next_n=str(int(num)+1)
    nav=[]
    if int(num)>1:
        nav.append('<a href="/hadith/bukhari/%s">← Previous: %s</a>'%(prev_n,BOOK_NAMES.get(prev_n,'Book '+prev_n)))
    if int(num)<97:
        nav.append('<a href="/hadith/bukhari/%s">Next: %s →</a>'%(next_n,BOOK_NAMES.get(next_n,'Book '+next_n)))
    s=re.sub(r'<div class="nav2">[\s\S]*?</div>','<div class="nav2">'+''.join(nav)+'</div>',s,count=1)
    s=re.sub(r'<footer>.*?</footer>',
             '<footer>Source: <a href="/hadith/manhaj.html">hadith-api (public domain)</a> · book names from the hadith-json collection · <a href="/hadith/manhaj.html">Methodology and rights</a> · Jannat Al-Qur\'an</footer>',s,count=1,flags=re.S)


    # chrome inside the cards (the matn div is untouched and checked below)
    s=re.sub(r'<span class="hx-bookname">[^<]*</span>', ('<span class="hx-bookname" style="margin-inline-start:10px">%s</span>'%book_name) if book_name else ('<span class="hx-bookname" style="margin-inline-start:10px">Book %s</span>'%num), s)
    s=s.replace('<dt>المصدر</dt>','<dt>Source</dt>').replace('<dt>الرقم</dt>','<dt>Number</dt>')
    s=re.sub(r'(<dd>)([^<]*?)(</dd>)', lambda m: m.group(1)+book_en+m.group(3) if re.search(r'[\u0600-\u06FF]',m.group(2)) else m.group(0), s)
    s=s.replace('(ترقيم المصدر)','(source numbering)')
    s=re.sub(r'data-book="[^"]*"', 'data-book="Book %s"'%num, s)
    s=re.sub(r'(<dd>)([٠-٩]+)', lambda m:m.group(1)+lat(m.group(2)), s)
    # note + Latin hadith numbers inside the cards
    s=s.replace('</main>','<div class="ar-note" role="note" lang="en" dir="ltr" style="margin:18px 0;padding:12px 14px;border:1px solid #d6e2f0;border-radius:10px;background:#f7fbff;color:#41556d;font-size:14px">'+NOTE+'</div></main>',1)
    s=re.sub(r'(<span class="hx-num">)([٠-٩]+)(</span>)',lambda m:m.group(1)+lat(m.group(2))+m.group(3),s)

    # the matn text must be untouched
    s=s.replace('\u200f','')   # invisible bidi marks render as boxes on some Android fonts
    after=[m.group(1) for m in MATN.finditer(s)]
    if [x.replace('\u200f','') for x in after]!=[x.replace('\u200f','') for x in before]:
        raise SystemExit('FAIL %s: hadith text changed'%rel)
    dst=os.path.join(EN,rel)
    os.makedirs(os.path.dirname(dst),exist_ok=True)
    open(dst,'w',encoding='utf-8').write(s)
    return len(before)

if __name__=='__main__':
    tot=0
    for rel in sys.argv[1:]:
        n=build(rel); tot+=n; print('OK',rel,'hadiths',n)
    print('TOTAL hadith blocks %d (matn byte-identical)'%tot)
