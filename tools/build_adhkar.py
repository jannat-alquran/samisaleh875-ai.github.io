#!/usr/bin/env python3
"""Rebuild /en/adhkar/index.html from adhkar-export.json (267 entries, 9 chapters).
Arabic text stays Arabic; headings, categories, grades and interface are English."""
import json, re, os, html
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = '/workspace/newsec/adhkar/data/adhkar-export.json'
rows = json.load(open(SRC, encoding='utf-8'))
assert len(rows) == 267, len(rows)

CH = {'bab-1':'The remembrance of the day and the night','bab-2':'The remembrance of the prayer',
      'bab-3':'The remembrance of the home and of food','bab-4':'The remembrance of the mosque',
      'bab-5':'The remembrance of travel','bab-6':'Supplications for worry, distress and hardship',
      'bab-7':'Supplications for the sick and the dead','bab-8':'The remembrance of Hajj and Umrah',
      'bab-9':'Various remembrances and supplications'}
SUB = {
'أذكار الصباح والمساء':'Morning and evening','أذكار النوم':'Sleep','أذكار الاستيقاظ من النوم':'Waking from sleep',
'الدعاء إذا تقلب ليلا':'Turning over at night','دعاء الفزع في النوم و من بُلِيَ بالوحشة':'Fear in sleep, and loneliness at night',
'ما يفعل من رأى الرؤيا أو الحلم':'On seeing a dream','الذكر قبل الوضوء':'Before ablution',
'الذكر بعد الفراغ من الوضوء':'After finishing ablution','أذكار الآذان':'The call to prayer',
'دعاء الاستفتاح':'The opening supplication','دعاء الركوع':'Bowing','دعاء الرفع من الركوع':'Rising from bowing',
'دعاء السجود':'Prostration','دعاء الجلسة بين السجدتين':'Sitting between the two prostrations',
'دعاء سجود التلاوة':'The prostration of recitation','التشهد':'The tashahhud',
'الصلاة على النبي بعد التشهد':'Blessing on the Prophet after the tashahhud',
'الدعاء بعد التشهد الأخير قبل السلام':'After the last tashahhud, before the salutation',
'الأذكار بعد السلام من الصلاة':'After the prayer','دعاء صلاة الاستخارة':'The istikhara prayer',
'دعاء قنوت الوتر':'The qunut in witr','الذكر عقب السلام من الوتر':'After the salutation in witr',
'دعاء الوسوسة في الصلاة و القراءة':'Whispering in prayer and recitation',
'الذكر عند الخروج من المنزل':'Leaving the house','الذكر عند دخول المنزل':'Entering the house',
'دعاء ُلبْس الثوب':'Putting on a garment','دعاء ُلبْس الثوب الجديد':'Putting on a new garment',
'الدعاء لمن لبس ثوبا جديدا':'For someone wearing a new garment','ما يقول إذا وضع ثوبه':'Taking off a garment',
'دعاء دخول الخلاء':'Entering the lavatory','دعاء الخروج من الخلاء':'Leaving the lavatory',
'الدعاء قبل الطعام':'Before food','الدعاء عند الفراغ من الطعام':'After finishing food',
'دعاء الضيف لصاحب الطعام':'The guest for the host','التعريض بالدعاء لطلب الطعام أو الشراب':'Hinting a request for food or drink',
'الدعاء إذا أفطر عند أهل بيت':'Breaking the fast with a household',
'دعاء الصائم إذا حضر الطعام ولم يفطر':'The fasting person when food is present',
'ما يقول الصائم إذا سابه أحد':'The fasting person when insulted','الدعاء عند رؤية باكورة الثمر':'On seeing the first fruit',
'دعاء العطاس':'Sneezing','ما يقال للكافر إذا عطس فحمد الله':'To a non-Muslim who sneezes and praises God',
'دعاء الذهاب إلى المسجد':'Going to the mosque','دعاء دخول المسجد':'Entering the mosque',
'دعاء الخروج من المسجد':'Leaving the mosque','دعاء الركوب':'Mounting a ride','دعاء السفر':'Setting out on a journey',
'دعاء دخول القرية أو البلدة':'Entering a village or town','دعاء دخول السوق':'Entering the market',
'الدعاء إذا تعس المركوب':'When the mount stumbles','دعاء المسافر للمقيم':'The traveller for the one staying',
'دعاء المقيم للمسافر':'The one staying for the traveller','التكبير و التسبيح في سير السفر':'Takbir and tasbih on the road',
'دعاء المسافر إذا أسحر':'The traveller in the last part of the night',
'الدعاء إذا نزل مترلا في سفر أو غيره':'On alighting at a place','ذكر الرجوع من السفر':'Returning from a journey',
'دعاء الهم والحزن':'Anxiety and sorrow','دعاء الكرب':'Distress',
'دعاء لقاء العدو و ذي السلطان':'Meeting an enemy or a ruler','دعاء من خاف ظلم السلطان':"Fear of a ruler's injustice",
'الدعاء على العدو':'Against an enemy','ما يقول من خاف قوما':'Fear of a people',
'دعاء من أصابه وسوسة في الإيمان':'Whispering about faith','دعاء قضاء الدين':'Paying off a debt',
'دعاء من استصعب عليه أمر':'When a matter is hard','ما يقول ويفعل من أذنب ذنبا':'After committing a sin',
'دعاء طرد الشيطان و وساوسه':'Driving away Satan and his whispering',
'الدعاء حينما يقع ما لا يرضاه أو ُ غلب على أمره':'When something disliked happens',
'دعاء من أصيب بمصيبة':'Affliction','دعاء من رأى مبتلى':'On seeing someone afflicted','ما يقال عند الفزع':'At a fright',
'ما يقول عند الذبح أو النحر':'At slaughter or sacrifice','الدعاء للمريض في عيادته':'For the sick when visiting',
'فضل عيادة المريض':'The merit of visiting the sick','دعاء المريض الذي يئس من حياته':'The sick who has lost hope of life',
'تلقين المحتضر':'Prompting the dying','الدعاء عند إغماض الميت':'Closing the eyes of the dead',
'الدعاء للميت في الصلاة عليه':'For the dead in the funeral prayer',
'الدعاء للفرط في الصلاة عليه':'For a child who died, in the funeral prayer','دعاء التعزية':'Consoling the bereaved',
'الدعاء عند إدخال الميت القبر':'Placing the dead in the grave','الدعاء بعد دفن الميت':'After burial',
'دعاء زيارة القبور':'Visiting the graves','ما يقول من أحس وجعا في جسده':'Pain in the body',
'دعاء من خشي أن يصيب شيئا بعينه':'Fear of the evil eye','كيف يلبي المحرم في الحج أو العمرة':"The pilgrim's talbiyah",
'التكبير إذا أتى الركن الأسود':'Takbir at the Black Stone',
'الدعاء بين الركن اليماني والحجر الأسود':'Between the Yemeni corner and the Black Stone',
'دعاء الوقوف على الصفا والمروة':'Standing on Safa and Marwa','الدعاء يوم عرفة':'The day of Arafah',
'الذكر عند المشعر الحرام':"At al-Mash'ar al-Haram",'التكبير عند رمي الجمار مع كل حصاة':'Takbir with each pebble',
'تهنئة المولود له وجوابه':'Congratulating on a newborn, and the reply','ما يعوذ به الأولاد':'Seeking refuge for children',
'دعاء الريح':'The wind','دعاء الرعد':'Thunder','من أدعية الاستسقاء':'Prayers for rain',
'الدعاء إذا نزل المطر':'When the rain comes','الذكر بعد نزول المطر':'After the rain',
'من أدعية الاستصحاء':'Prayers for the rain to stop','دعاء رؤية الهلال':'Seeing the new moon',
'الدعاء عند إفطار الصائم':'When a fasting person breaks the fast','الدعاء للمتزوج':'For the newly married',
'دعاء المتزوج و شراء الدابة':'The newly married, and buying an animal','الدعاء قبل إتيان الزوجة':'Before intimacy',
'دعاء الغضب':'Anger','ما يقال في المجلس':'In a gathering','كفارة المجلس':'Expiation for a gathering',
'الدعاء لمن قال غفر الله لك':'For one who says, may God forgive you',
'الدعاء لمن صنع إليك معروفا':'For one who does you a kindness','ما يعصم الله به من الدجال':'Protection from the Dajjal',
'الدعاء لمن قال إني أحبك في الله':'For one who says, I love you for God\u2019s sake',
'الدعاء لمن عرض عليك ماله':'For one who offers you his wealth','الدعاء لمن أقرض عند القضاء':'For a lender at repayment',
'دعاء الخوف من الشرك':'Fear of shirk','الدعاء لمن قال بارك الله فيك':'For one who says, may God bless you',
'دعاء كراهية الطيرة':'Disliking an omen','ما يقول من أتاه أمر يسره أو يكرهه':'When something pleasing or disliked happens',
'فضل الصلاة على النبي':'The merit of blessing on the Prophet',
'فضل الصلاة على النبي صلى الله عليه و سلم':'The merit of blessing on the Prophet','إفشاء السلام':'Spreading the greeting of peace',
'كيف يرد السلام على الكافر إذا سلم':"Replying to a non-Muslim's greeting",
'الدُّعاءُ عِنْدَ سَمَاعِ صِياحِ الدِّيكِ ونَهِيقِ الْحِمَارِ':'On hearing a cock crow or a donkey bray',
'دعاء نباح الكلاب بالليل':'Dogs barking at night','الدعاء لمن سببته':'For one you have cursed',
'ما يقول المسلم إذا مدح المسلم':'When praising a Muslim','ما يقول المسلم إذا زكي':'When one is praised',
'دعاء التعجب والأمر السار':'Wonder and good news','ما يفعل من أتى أمرا يسره':'When something pleasing happens',
'ما يفعل من أتاه أمر يسره':'When something pleasing happens',
'ما يقول لرد كيد مردة الشياطين':'Repelling the cunning of the rebellious devils',
'الاستغفار و التوبة':'Seeking forgiveness and repentance',
'فضل التسبيح و التحميد، و التهليل، و التكبير':'The merit of tasbih, tahmid, tahlil and takbir',
'كيف كان النبي يسبح':'How the Prophet glorified God',
'من أنواع الخير والآداب الجامعة':'Kinds of good and comprehensive manners',
}
KIND = {'مأثور':'From the Sunnah','دعاء مطلق':'Free supplication','قرآن':'Qur\u2019anic',
        'أثر موقوف':'Companion report','غير مصنّف':'Unclassified'}
GRADE = {'صحيح':'Sahih (authentic)','حسن':'Hasan (good)','غير مذكور':'Grade not stated'}
GRADER = {'الألباني':'al-Albani'}
FLAG = {'تخريج مقطوع':'takhrij cut short','نص قصير':'short text','بنحوه':'similar wording',
        'فيه آيات':'contains verses','مكرر ×2':'duplicate \u00d72'}
AR2LAT = str.maketrans('٠١٢٣٤٥٦٧٨٩','0123456789')

def repeat_en(r):
    t = r['repeat'].strip()
    if not t: return ''
    m = re.findall(r'[٠-٩0-9]+', t)
    return ('\u00d7' + m[0].translate(AR2LAT)) if m else ''

missing = sorted({r['sub'] for r in rows if r['sub'] not in SUB})
assert not missing, missing

cur = open(os.path.join(ROOT,'adhkar/index.html'),encoding='utf-8').read()
head = cur[:cur.find('<body')]
title = 'Remembrances and supplications: 267 from the Sunnah, with their grading | Jannat Al-Qur\u2019an'
desc = ('267 remembrances and supplications in 9 chapters and 132 sections, with the Arabic text, '
        'the repetition, the takhrij and the grading of each one.')
canon = 'https://samisaleh875-ai.github.io/en/adhkar/'
head = re.sub(r'<title>.*?</title>','<title>%s</title>'%title,head,count=1)
head = re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="%s">'%desc,head,count=1)

counts = {}
for r in rows: counts[r['kind']] = counts.get(r['kind'],0)+1
chips = ['<button type="button" class="chip on" data-kind="all">All <b>267</b></button>']
for k,v in counts.items():
    chips.append('<button type="button" class="chip" data-kind="%s">%s <b>%d</b></button>'%(html.escape(KIND[k]),html.escape(KIND[k]),v))

out=[]
order=[]
for r in rows:
    if r['bab'] not in order: order.append(r['bab'])
for bab in order:
    grp=[r for r in rows if r['bab']==bab]
    out.append('<section class="chap" id="%s"><h2>%s</h2>'%(bab,html.escape(CH[bab])))
    subs=[]
    for r in grp:
        if r['sub'] not in subs: subs.append(r['sub'])
    for sub in subs:
        out.append('<h3>%s</h3>'%html.escape(SUB[sub]))
        for r in [x for x in grp if x['sub']==sub]:
            bits=[]
            bits.append('<p class="dh" lang="ar" dir="rtl">%s</p>'%html.escape(r['text_ar']))
            meta=[]
            meta.append('<span class="tag k">%s</span>'%html.escape(KIND[r['kind']]))
            rep=repeat_en(r)
            if rep: meta.append('<span class="tag rep">%s</span>'%rep)
            g=GRADE.get(r['grade'],r['grade'])
            if r['grader']: g += ' \u2014 ' + GRADER.get(r['grader'],r['grader'])
            meta.append('<span class="tag g">%s</span>'%html.escape(g))
            for f in [x.strip() for x in r['flags'].split('|') if x.strip()]:
                meta.append('<span class="tag f">%s</span>'%html.escape(FLAG.get(f,f)))
            bits.append('<p class="tags">%s</p>'%''.join(meta))
            if r['takhrij']:
                bits.append('<p class="tj"><b>Takhrij:</b> <span lang="ar" dir="rtl">%s</span></p>'%html.escape(r['takhrij']))
            out.append('<article class="entry" data-kind="%s" id="%s">%s</article>'%(
                html.escape(KIND[r['kind']]),r['id'],''.join(bits)))
    out.append('</section>')

body = '''<body><div class="wrap"><main>
<section class="card"><div class="crumb"><a href="/en/">Jannat Al-Qur\u2019an</a> &rsaquo; Remembrances</div>
<h1>Remembrances and supplications</h1>
<p class="jn-note">The remembrances are given in the Arabic original, without translation.</p>
<p><b>267</b> remembrances and supplications in <b>9</b> chapters and <b>132</b> sections, from the morning and evening to sleep, prayer, travel, and the supplications of worry and distress \u2014 with the repetition, the takhrij and the grading of each one as the author gave it.</p>
<p class="jn-note">Source: <b>Hisn al-Muslim</b> by Sa\u2019id ibn Ali ibn Wahf al-Qahtani. The printed edition and its editor are not named in the digital source. Gradings are those of <b>al-Albani</b> where the source states one; where it states none, the card says so.</p>
<div class="chips">%s</div>
</section>
%s
</main></div>
<style>
.jn-note{font-size:0.82em;font-weight:400;color:#7b8f9a;line-height:1.55;margin:6px 0 10px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
.chip{font:inherit;font-size:15px;padding:7px 12px;border:1px solid #cfe3ea;border-radius:999px;background:#fff;color:#0b5f7a;cursor:pointer}
.chip.on{background:#e6f2f6;border-color:#0e7490;font-weight:700}
.chap{margin:26px 0}
.chap h2{font-size:21px;color:#0e7490;margin:0 0 10px;border-bottom:1px solid #e3eef3;padding-bottom:6px}
.chap h3{font-size:17px;color:#0b5f7a;margin:18px 0 8px}
.entry{background:#fff;border:1px solid #dbe9ef;border-radius:12px;padding:12px 14px;margin:0 0 12px}
.dh{font-size:20px;line-height:2.1;margin:0 0 8px;font-family:"Noto Naskh Arabic","Amiri",serif}
.tags{margin:0 0 8px;display:flex;flex-wrap:wrap;gap:6px}
.tag{font-size:12.5px;padding:3px 8px;border-radius:999px;background:#f2f8fb;color:#41556d;border:1px solid #dceaf1}
.tag.g{background:#eef7f0;border-color:#cfe6d6;color:#2f5d3f}
.tag.rep{background:#fff6e6;border-color:#f0dcb4;color:#7a5a1c}
.tj{font-size:14px;line-height:1.9;color:#41556d;margin:0}
</style>
<script>
(function(){var b=document.querySelectorAll('.chip'),e=document.querySelectorAll('.entry');
b.forEach(function(x){x.addEventListener('click',function(){b.forEach(function(y){y.classList.remove('on')});x.classList.add('on');
var k=x.dataset.kind;e.forEach(function(n){n.style.display=(k==='all'||n.dataset.kind===k)?'':'none'})})})})();
</script>
</body>
</html>
''' % (''.join(chips), '\n'.join(out))
open(os.path.join(ROOT,'adhkar/index.html'),'w',encoding='utf-8').write(head+body)
print('entries written:', sum(1 for _ in re.finditer('class="entry"', body)))
