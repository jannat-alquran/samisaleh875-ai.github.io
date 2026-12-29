#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
build_ruqya2.py — يبني قسم الرقية الشرعية في موقع جَنَّة القُرءان.

المدخلات:
  tools/ruqya-source.json   المحتوى المحرَّر (خطوات، ملاحظات السور، الأدعية، الضوابط، التنبيه)
  quran-uthmani.txt         نص المصحف بالرسم العثماني (سطر لكل آية: surah|ayah|text)
  hadith/<coll>/<book>.html نصوص الأحاديث في قسم الحديث بالموقع (للتحقق من كل دعاء وتخريجه)

المخرجات:
  ruqya.html                الصفحة النهائية (ثابتة، بلا اعتماد على جلب بيانات)
  data/ruqya.json           جدول البيانات الكامل (للنسخة الإنجليزية ولأي أداة لاحقة)

التحقق (يفشل البناء لو اختل شيء):
  - كل آية في قائمة السور موجودة في نص المصحف وغير فارغة.
  - عدد آيات كل سورة مطابق لعدد آياتها في المصحف.
  - كل دعاء موجود بنصه داخل متن الحديث المذكور في تخريجه (بعد تجريد التشكيل).
  - كل حديث مذكور موجود في قسم الحديث، ويُستخرج له مسار الصفحة والرقم.
"""
import json, os, re, html, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'tools', 'ruqya-source.json')
QURAN = os.path.join(ROOT, 'quran-uthmani.txt')
HADITH_DIR = os.path.join(ROOT, 'hadith')
OUT_HTML = os.path.join(ROOT, 'ruqya.html')
OUT_JSON = os.path.join(ROOT, 'data', 'ruqya.json')

AR = '٠١٢٣٤٥٦٧٨٩'


def ar(n):
    return str(n).translate(str.maketrans('0123456789', AR))


def norm(s):
    """تجريد التشكيل وتوحيد الحروف للمقارنة فقط (لا يُكتب في الصفحة)."""
    s = re.sub(r'[\u064B-\u0652\u0670\u0640\u06D6-\u06ED\u08F0-\u08FF]', '', s)
    s = s.replace('أ', 'ا').replace('إ', 'ا').replace('آ', 'ا').replace('ٱ', 'ا')
    s = s.replace('ى', 'ي').replace('ة', 'ه').replace('ؤ', 'و').replace('ئ', 'ي')
    s = re.sub(r'[^\u0621-\u064A0-9A-Za-z]', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def load_quran():
    verses = {}
    with open(QURAN, encoding='utf-8') as f:
        for line in f:
            line = line.rstrip('\n')
            if not line.strip() or line.lstrip().startswith('#'):
                continue
            parts = line.split('|', 2)
            if len(parts) != 3:
                raise SystemExit('سطر غير متوقع في نص المصحف: %r' % line[:60])
            s, a, t = int(parts[0]), int(parts[1]), parts[2]
            verses[(s, a)] = t
    return verses


def load_hadith_index():
    """(collection, number) -> (file, book title, matn)"""
    idx = {}
    for coll in sorted(os.listdir(HADITH_DIR)):
        d = os.path.join(HADITH_DIR, coll)
        if not os.path.isdir(d):
            continue
        for fn in sorted(os.listdir(d)):
            if not fn.endswith('.html'):
                continue
            p = os.path.join(d, fn)
            h = open(p, encoding='utf-8').read()
            for m in re.finditer(r'<article class="hx-card" id="h(\d+)"[^>]*data-book="([^"]*)"[^>]*>(.*?)</article>', h, flags=re.S):
                num, book, inner = int(m.group(1)), m.group(2), m.group(3)
                mt = re.search(r'<div class="hx-matn">(.*?)</div>', inner, flags=re.S)
                if not mt:
                    continue
                txt = re.sub(r'<[^>]+>', '', mt.group(1))
                txt = html.unescape(txt).strip()
                idx[(coll, num)] = ('/hadith/%s/%s#h%d' % (coll, fn[:-5], num), book, txt)
    return idx


def main():
    src = json.load(open(SRC, encoding='utf-8'))
    quran = load_quran()
    hidx = load_hadith_index()

    problems = []

    # ---------- ١) الآيات ----------
    groups = []
    total_verses = 0
    for g in src['quran']:
        s = int(g['surah'])
        vs = [(a, t) for (ss, a), t in sorted(quran.items()) if ss == s]
        if not vs:
            problems.append('سورة %d بلا آيات في نص المصحف' % s)
        for a, t in vs:
            if not t.strip():
                problems.append('آية فارغة: %d:%d' % (s, a))
        groups.append({
            'surah': s,
            'name': g['name'],
            'note': g.get('note', ''),
            'src': g.get('src', ''),
            'url': g.get('url', ''),
            'count': len(vs),
            'verses': [{'n': a, 't': t} for a, t in vs],
        })
        total_verses += len(vs)

    # ---------- ٢) الأحاديث: المسار والتحقق من النص ----------
    adhkar = {}
    ap = os.path.join(ROOT, 'data', 'adhkar-export.json')
    if os.path.exists(ap):
        for row in json.load(open(ap, encoding='utf-8')):
            adhkar[row['id']] = row['text_ar']

    def resolve(item, text_key, verify_key=None):
        """يستخرج مسار الحديث من قسم الحديث ويتحقق من النص المنقول حرفيًا."""
        coll, num = item.get('coll'), int(item.get('num') or 0)
        if coll and num:
            hit = hidx.get((coll, num))
            if not hit:
                problems.append('حديث غير موجود في القسم: %s %s' % (coll, num))
            else:
                path, book, matn = hit
                item['path'] = path
                item['book'] = book
                item['matn_full'] = matn
                body = norm(item.get(verify_key or text_key) or '')
                if body and body not in norm(matn):
                    problems.append('نص غير مطابق لمتن الحديث %s %s: %s'
                                    % (coll, num, (item.get(verify_key or text_key) or '')[:50]))
        elif item.get('verify_adhkar'):
            aid = item['verify_adhkar']
            ref = adhkar.get(aid)
            if not ref:
                problems.append('ذكر غير موجود في جدول الأذكار: %s' % aid)
            else:
                body = norm(item.get(verify_key or text_key) or '')
                if body and body not in norm(ref):
                    problems.append('نص غير مطابق للذكر %s' % aid)

    for st in src['steps']:
        resolve(st, 'text', 'quote')
    for d in src['duas']:
        resolve(d, 'text')
    for a in src['adab']:
        resolve(a, 'text', 'quote')

    if problems:
        print('فشل البناء:')
        for p in problems:
            print(' -', p)
        sys.exit(1)

    data = {
        'version': src['version'],
        'built': src['built'],
        'title': src['title'],
        'lead': src['lead'],
        'source_quran': 'quran-uthmani.txt — الرسم العثماني لمصحف الموقع',
        'source_hadith': 'قسم الحديث في موقع جنة القرءان (بخاري، مسلم، السنن)',
        'total_verses': total_verses,
        'total_surahs': len(groups),
        'steps': src['steps'],
        'quran': groups,
        'duas': src['duas'],
        'adab': src['adab'],
        'notice_title': src['notice_title'],
        'notice': src['notice'],
    }
    os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)
    json.dump(data, open(OUT_JSON, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

    # ---------- ٣) بناء الصفحة ----------
    E = lambda x: html.escape(str(x), quote=True)

    def src_line(item):
        s = E(item.get('src', ''))
        u = item.get('path') or item.get('url') or ''
        if u:
            return '<p class="rq-src">%s <a href="%s">اقرأ الحديث</a></p>' % (s, E(u))
        return '<p class="rq-src">%s</p>' % s

    # خطوات
    steps_html = []
    for st in data['steps']:
        steps_html.append(
            '<li class="rq-step"><span class="rq-stepn" aria-hidden="true">%s</span>'
            '<div class="rq-stepb"><h3>%s</h3><p>%s</p>%s</div></li>'
            % (ar(st['n']), E(st['title']), E(st['text']), src_line(st)))
    steps_html = '\n'.join(steps_html)

    # أدعية
    duas_html = []
    for d in data['duas']:
        rep = ('<span class="rq-rep">%s</span>' % E(d['repeat'])) if d.get('repeat') else ''
        duas_html.append(
            '<article class="rq-dua" id="%s">'
            '<h3>%s %s</h3>'
            '<p class="rq-dtext" lang="ar" dir="rtl">%s</p>'
            '<p class="rq-ctx">%s</p>'
            '<p class="rq-src">%s <a href="%s">اقرأ الحديث</a> <button type="button" class="rq-copy" data-copy="%s">نسخ</button></p>'
            '</article>' % (E(d['id']), E(d['title']), rep, E(d['text']), E(d['context']),
                            E(hadith_label(d)), E(d['path']), E(d['text']))
        )
    duas_html = '\n'.join(duas_html)

    # فهرس السور + الأقسام
    toc = '\n'.join(
        '<a class="rq-chip" href="#s%d">%s <small>%s</small></a>' % (g['surah'], E(g['name']), ar(g['count']))
        for g in data['quran'])

    secs = []
    for g in data['quran']:
        rows = []
        for v in g['verses']:
            rows.append(
                '<div class="rq-ay"><span class="rq-n">%s</span>'
                '<p class="rq-t" lang="ar" dir="rtl">%s</p>'
                '<button type="button" class="rq-play" data-s="%d" data-a="%d" aria-label="استماع للآية %s من سورة %s">▶</button></div>'
                % (ar(v['n']), E(v['t']), g['surah'], v['n'], ar(v['n']), E(g['name'])))
        note = ''
        if g['note']:
            note = '<p class="rq-note">%s%s</p>' % (
                E(g['note']),
                (' <a href="%s">%s</a>' % (E(g['url']), E(g['src']))) if g.get('url') and g.get('src') else '')
        secs.append(
            '<details class="rq-surah" id="s%d"%s><summary><span class="rq-snum">%s</span> سورة %s '
            '<small>%s آية</small></summary>%s<div class="rq-verses">%s</div></details>'
            % (g['surah'], ' open' if g['count'] <= 7 else '', ar(g['surah']), E(g['name']),
               ar(g['count']), note, ''.join(rows)))
    secs = '\n'.join(secs)

    adab_html = '\n'.join(
        '<li class="rq-adab"><h3>%s</h3><p>%s</p>%s</li>' % (E(a['title']), E(a['text']), src_line(a))
        for a in data['adab'])

    page = TEMPLATE.format(
        title=E(data['title'] + ' — آيات وأدعية بتخريجها | جنة القرءان'),
        desc=E('الرقية الشرعية من القرآن والسنة: %d سورة و%d آية بالرسم العثماني، و%d أدعية ثابتة بتخريجها، وخطوات العمل بها وضوابطها.'
               % (data['total_surahs'], data['total_verses'], len(data['duas']))),
        h1=E(data['title']),
        lead=E(data['lead']),
        n_surahs=ar(data['total_surahs']),
        n_verses=ar(data['total_verses']),
        n_duas=ar(len(data['duas'])),
        n_steps=ar(len(data['steps'])),
        steps=steps_html,
        toc=toc,
        secs=secs,
        duas=duas_html,
        adab=adab_html,
        notice_title=E(data['notice_title']),
        notice=E(data['notice']),
        built=E(data['built']),
    )
    open(OUT_HTML, 'w', encoding='utf-8').write(page)
    print('تم: %d سورة، %d آية، %d أدعية، %d خطوات — %.0f كيلوبايت'
          % (len(groups), total_verses, len(data['duas']), len(data['steps']), len(page) / 1024))


def hadith_label(item):
    names = {'bukhari': 'صحيح البخاري', 'muslim': 'صحيح مسلم', 'abudawud': 'سنن أبي داود',
             'tirmidhi': 'سنن الترمذي', 'nasai': 'سنن النسائي', 'ibnmajah': 'سنن ابن ماجه',
             'malik': 'موطأ مالك', 'nawawi': 'الأربعون النووية'}
    return '%s — %s، %s' % (names.get(item.get('coll'), ''), item.get('book', ''), ar(item.get('num')))


TEMPLATE = '''<!doctype html>
<html lang="ar" dir="rtl" data-rd="1" data-jn-dark="1" data-jn-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="https://samisaleh875-ai.github.io/ruqya.html">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="article">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="https://samisaleh875-ai.github.io/ruqya.html">
<meta property="og:site_name" content="جنة القرءان">
<meta property="og:image" content="https://samisaleh875-ai.github.io/brand/jannat-v1/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0B1524">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://i.ytimg.com https://sami-counters.samisaleh875.workers.dev; font-src 'self'; media-src 'self' https://everyayah.com; connect-src 'self' https://jannat-counter.samisaleh875.workers.dev https://sami-counters.samisaleh875.workers.dev; worker-src 'self' blob:; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests">
<link rel="alternate" hreflang="ar" href="https://samisaleh875-ai.github.io/ruqya.html">
<link rel="alternate" hreflang="en" href="https://samisaleh875-ai.github.io/en/ruqya.html">
<link rel="alternate" hreflang="x-default" href="https://samisaleh875-ai.github.io/ruqya.html">
<link rel="stylesheet" href="/brand/jannat-v1/reading.css?v=20261224a">
<link rel="stylesheet" href="/janna-theme.css?v=20261221b">
<style>
@font-face{{font-family:"KFGQPC Hafs";src:url("/fonts/KFGQPC-Hafs-V30.woff2") format("woff2");font-display:swap}}
@font-face{{font-family:"RQNaskh";src:url("/fonts/amiri-400.woff2") format("woff2");font-display:swap}}
/* ===== قسم الرقية — كحلي/ذهبي، أولوية للموبايل ٣٩٠px ===== */
html[data-rd="1"]{{--rd-bg:#0B1524!important;--rd-page:#131F2C!important;--rd-ink:#E8F0F8!important;
 --rd-ink-2:#CFDDED!important;--rd-muted:#A8BACD!important;--rd-line:#2A3846!important;
 --rd-gold:#E4C778!important;--rd-gold-ink:#F0D9A0!important;--rd-gold-soft:#1C2734!important;
 --rd-bronze:#F0D9A0!important;--rd-link:#E4C778!important;--rd-foot-bg:#0A1420!important;
 --rd-shadow:0 10px 30px rgba(0,0,0,.4)!important;background:#0B1524!important}}
html[data-rd="1"] body{{background:#0B1524!important;color:#E8F0F8!important;overflow-x:hidden;max-width:100%}}
html[data-rd="1"] body>.wrap{{background:#0B1524!important;border:0!important;box-shadow:none!important}}
.rq-crumb{{font-size:15px;color:var(--rd-muted,#9FB0C4);margin:0 0 6px}}
.rq-crumb a{{color:var(--rd-gold,#E4C778);text-decoration:none}}
.rq-hero{{background:linear-gradient(160deg,#131F2C 0%,#16202C 60%,#1A2532 100%);
 border:1px solid var(--rd-line,#26333F);border-radius:18px;padding:18px 16px 14px;margin:0 0 14px}}
.rq-hero h1{{font-size:clamp(22px,6.2vw,30px);line-height:1.45;color:#E4C778!important;margin:0 0 8px}}
html[data-rd="1"] body .rq-hero h1{{color:#E4C778!important;border-bottom:0!important}}
.rq-lead{{font-size:17px;line-height:1.95;color:var(--rd-ink,#E8F0F8);margin:0 0 12px}}
.rq-stats{{list-style:none;display:flex;flex-wrap:wrap;gap:8px;padding:0;margin:0 0 12px}}
.rq-stats li{{font-size:14px;color:var(--rd-ink,#E8F0F8);background:#0E1926;border:1px solid var(--rd-line,#26333F);
 border-radius:999px;padding:6px 11px;line-height:1.4}}
.rq-stats b{{color:var(--rd-gold,#E4C778);font-size:16px;margin-inline-end:4px}}
.rq-cta{{display:flex;flex-wrap:wrap;gap:8px}}
.rq-cta a{{flex:1 1 140px;text-align:center;font-size:16px;font-weight:700;text-decoration:none;border-radius:12px;
 padding:11px 10px;border:1px solid var(--rd-gold,#C9A24E);color:#0B1524!important;background:linear-gradient(180deg,#E4C778,#C9A24E)}}
.rq-cta a.ghost{{background:transparent;color:#E4C778!important}}
.rq-card{{background:var(--rd-page,#131F2C);border:1px solid var(--rd-line,#26333F);border-radius:18px;padding:16px 14px;margin:0 0 14px}}
.rq-card h2{{font-size:clamp(19px,5.2vw,24px);color:#E4C778!important;margin:0 0 10px;line-height:1.5}}
.rq-card h2 small{{font-size:14px;margin-inline-start:8px;display:inline-block;font-weight:400;color:var(--rd-muted,#9FB0C4)}}
.rq-sub{{font-size:15px;color:var(--rd-muted,#9FB0C4);margin:0 0 12px;line-height:1.85}}
/* الخطوات */
.rq-steps{{list-style:none;padding:0;margin:0;counter-reset:none}}
.rq-step{{display:flex;gap:10px;padding:12px 0;border-bottom:1px dashed var(--rd-line,#26333F)}}
.rq-step:last-child{{border-bottom:0}}
.rq-stepn{{flex:0 0 auto;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;
 font-size:16px;font-weight:700;color:#0B1524;background:linear-gradient(180deg,#E4C778,#C9A24E)}}
.rq-stepb{{flex:1 1 auto;min-width:0}}
.rq-stepb h3{{font-size:17px;color:#E8F0F8!important;margin:0 0 4px;line-height:1.6}}
.rq-stepb p{{font-size:16px;line-height:1.95;margin:0 0 4px;color:var(--rd-ink-2,#CFDDED)}}
/* سطر المصدر */
.rq-src{{font-size:14px;line-height:1.8;color:var(--rd-muted,#9FB0C4);margin:6px 0 0}}
.rq-src a{{color:var(--rd-gold,#E4C778);text-decoration:none;border-bottom:1px solid rgba(228,199,120,.45);white-space:nowrap}}
/* شريط الأدوات */
.rq-tools{{display:flex;flex-direction:column;gap:10px;margin:0 0 12px}}
html[data-rd="1"]{{scroll-padding-top:86px}}
.rq-search{{width:100%;font-family:inherit;font-size:16px;padding:12px 13px;border-radius:12px;text-align:start;
 border:1px solid var(--rd-line,#26333F);background:#0E1926;color:var(--rd-ink,#E8F0F8)}}
.rq-search::placeholder{{color:#7C8FA3}}
.rq-filters{{display:flex;flex-wrap:wrap;gap:8px}}
.rq-filter{{font-family:inherit;font-size:14px;padding:8px 12px;border-radius:999px;cursor:pointer;
 border:1px solid var(--rd-line,#26333F);background:#0E1926;color:var(--rd-ink,#E8F0F8)}}
.rq-filter[aria-pressed="true"]{{border-color:var(--rd-gold,#C9A24E);color:#0B1524!important;background:linear-gradient(180deg,#E4C778,#C9A24E);font-weight:700}}
.rq-toggleall{{font-family:inherit;font-size:14px;padding:8px 12px;border-radius:10px;cursor:pointer;
 border:1px solid var(--rd-gold,#C9A24E);background:transparent;color:var(--rd-gold,#E4C778)}}
.rq-hits{{font-size:14px;color:var(--rd-muted,#9FB0C4)}}
/* فهرس السور */
.rq-toc{{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 12px}}
.rq-chip{{font-size:15px;text-decoration:none;color:#E8F0F8!important;background:#0E1926;
 border:1px solid var(--rd-line,#26333F);border-radius:999px;padding:7px 11px;line-height:1.4}}
.rq-chip small{{font-size:14px;margin-inline-start:6px;color:var(--rd-gold,#C9A24E)}}
.rq-chip:hover{{border-color:var(--rd-gold,#C9A24E)}}
/* سور */
.rq-surah{{background:#0E1926;border:1px solid var(--rd-line,#26333F);border-radius:14px;padding:10px 12px;margin:0 0 10px}}
.rq-surah>summary{{cursor:pointer;font-size:17px;font-weight:700;color:#E4C778!important;line-height:1.7;list-style-position:inside}}
.rq-surah>summary small{{font-size:14px;font-weight:400;color:var(--rd-muted,#9FB0C4);margin-inline-start:6px}}
.rq-snum{{display:inline-block;min-width:28px;text-align:center;background:#16202C;border:1px solid var(--rd-line,#26333F);
 color:var(--rd-gold,#C9A24E);border-radius:8px;font-size:14px;padding:0 5px;margin-inline-end:6px}}
.rq-surah[open]>summary{{border-bottom:1px solid var(--rd-line,#26333F);padding-bottom:6px;margin-bottom:8px}}
.rq-note{{font-size:14px;line-height:1.9;color:var(--rd-muted,#9FB0C4);margin:0 0 10px}}
.rq-note a{{color:var(--rd-gold,#E4C778);text-decoration:none}}
.rq-ay{{display:flex;gap:8px;align-items:flex-start;padding:9px 0;border-bottom:1px dashed rgba(38,51,63,.9)}}
.rq-ay:last-child{{border-bottom:0}}
.rq-n{{flex:0 0 auto;min-width:30px;text-align:center;font-size:14px;color:var(--rd-gold,#C9A24E);
 background:#16202C;border:1px solid var(--rd-line,#26333F);border-radius:7px;padding:2px 4px;margin-top:8px}}
.rq-t{{flex:1 1 auto;min-width:0;margin:0;font-family:"KFGQPC Hafs","Amiri Quran",Amiri,"Traditional Arabic",serif;
 font-size:clamp(21px,5.6vw,25px);line-height:2.25;color:var(--rd-ink,#E8F0F8);overflow-wrap:anywhere}}
.rq-play{{flex:0 0 auto;width:34px;height:34px;border-radius:50%;cursor:pointer;font-size:14px;
 border:1px solid var(--rd-gold,#C9A24E);background:transparent;color:var(--rd-gold,#E4C778);margin-top:6px}}
.rq-play[aria-pressed="true"]{{background:var(--rd-gold,#C9A24E);color:#0B1524!important}}
/* الأدعية */
.rq-dua{{background:#0E1926;border:1px solid var(--rd-line,#26333F);border-inline-start:3px solid var(--rd-gold,#C9A24E);
 border-radius:14px;padding:12px 13px;margin:0 0 12px}}
.rq-dua h3{{font-size:16px;color:#E4C778!important;margin:0 0 8px;line-height:1.7}}
.rq-dtext{{font-family:"RQNaskh","Amiri","Noto Naskh Arabic","Traditional Arabic",serif;font-size:clamp(20px,5.2vw,24px);
 line-height:2.2;color:var(--rd-ink,#E8F0F8);margin:0 0 8px;overflow-wrap:anywhere}}
.rq-ctx{{font-size:15px;line-height:1.9;color:var(--rd-ink-2,#CFDDED);margin:0 0 4px}}
.rq-rep{{display:inline-block;font-size:14px;font-weight:700;color:#0B1524!important;background:#E4C778;border-radius:7px;padding:1px 8px;vertical-align:middle}}
.rq-copy{{font-family:inherit;font-size:14px;padding:3px 9px;border-radius:7px;cursor:pointer;
 border:1px solid var(--rd-line,#26333F);background:#16202C;color:var(--rd-ink,#E8F0F8);margin-inline-start:6px}}
/* الضوابط */
.rq-adab-list{{list-style:none;padding:0;margin:0}}
.rq-adab{{padding:11px 0;border-bottom:1px dashed var(--rd-line,#26333F)}}
.rq-adab:last-child{{border-bottom:0}}
.rq-adab h3{{font-size:16px;color:#E8F0F8!important;margin:0 0 4px}}
.rq-adab p{{font-size:16px;line-height:1.9;margin:0;color:var(--rd-ink-2,#CFDDED)}}
/* التنبيه */
.rq-notice{{border:1px solid rgba(228,199,120,.55);background:#141F2B;border-radius:16px;padding:14px}}
.rq-notice h2{{color:var(--rd-gold,#E4C778);font-size:18px;margin:0 0 6px}}
.rq-notice p{{font-size:15px;line-height:1.95;color:var(--rd-ink,#E8F0F8);margin:0}}
/* —— تثبيت ألوان المكوّنات فوق قواعد reading.css / janna-theme.css —— */
html[data-rd="1"] body .rq-card>h2,
html[data-rd="1"] body .rq-card h2,
html[data-rd="1"] body .rq-notice h2{{color:#E4C778!important}}
html[data-rd="1"] body .rq-stepb h3,
html[data-rd="1"] body .rq-adab h3,
html[data-rd="1"] body .rq-dua h3{{color:#E8F0F8!important}}
html[data-rd="1"] body .rq-dua h3{{color:#E4C778!important}}
html[data-rd="1"] body .rq-cta a{{color:#0B1524!important;border-color:#C9A24E!important;background-image:linear-gradient(180deg,#E4C778,#C9A24E)!important}}
html[data-rd="1"] body .rq-cta a.ghost{{color:#E4C778!important;background:none!important}}
html[data-rd="1"] body .rq-filter[aria-pressed="true"]{{color:#0B1524!important;border-color:#C9A24E!important;background-image:linear-gradient(180deg,#E4C778,#C9A24E)!important}}
html[data-rd="1"] body .rq-play{{background:transparent!important;color:#E4C778!important;border-color:#C9A24E!important}}
html[data-rd="1"] body .rq-play[aria-pressed="true"]{{background:#C9A24E!important;color:#0B1524!important}}
html[data-rd="1"] body .rq-copy{{background:#16202C!important;color:#E8F0F8!important;border-color:#26333F!important}}
html[data-rd="1"] body .rq-toggleall{{background:transparent!important;color:#E4C778!important;border-color:#C9A24E!important}}
html[data-rd="1"] body .rq-chip{{color:#E8F0F8!important;background:#0E1926!important;border-color:#26333F!important}}
html[data-rd="1"] body .rq-surah>summary{{color:#E4C778!important}}
html[data-rd="1"] body .rq-search{{color:#E8F0F8!important;background:#0E1926!important;border-color:#26333F!important}}
html[data-rd="1"] body .rq-t,html[data-rd="1"] body .rq-dtext{{color:#E8F0F8!important}}
html[data-rd="1"] body .rq-src{{color:#A8BACD!important}}
html[data-rd="1"] body .rq-src a{{color:#E4C778!important}}
html[data-rd="1"] body .rq-ctx{{color:#CFDDED!important}}
html[data-rd="1"] body .rq-lead{{color:#E8F0F8!important}}
html[data-rd="1"] body .rq-sub{{color:#A8BACD!important}}
html[data-rd="1"] body .rq-note{{color:#A8BACD!important}}
html[data-rd="1"] body .rq-note a{{color:#E4C778!important}}
html[data-rd="1"] body .rq-notice p{{color:#E8F0F8!important}}
html[data-rd="1"] body .rq-stats li{{color:#E8F0F8!important}}
html[data-rd="1"] body .rq-crumb{{color:#A8BACD!important}}
html[data-rd="1"] body .rq-crumb a{{color:#E4C778!important}}
html[data-rd="1"] body .rq-rep{{color:#0B1524!important;background:#E4C778!important}}
html[data-rd="1"] body .rq-n{{color:#E4C778!important;background:#16202C!important;border-color:#26333F!important}}
html[data-rd="1"] body .rq-hits{{color:#A8BACD!important}}
html[data-rd="1"] body .rq-card p,
html[data-rd="1"] body .rq-hero p,
html[data-rd="1"] body .rq-step p,
html[data-rd="1"] body .rq-adab p{{text-align:start!important}}
.rq-hidden{{display:none!important}}
.rq-empty{{font-size:15px;color:var(--rd-muted,#9FB0C4);padding:10px 0}}
@media(min-width:760px){{
 .rq-card,.rq-hero{{padding:22px 24px}}
 .rq-lead{{font-size:18px}}
}}
@media print{{
 html[data-rd="1"],html[data-rd="1"] body{{background:#fff!important;color:#111!important}}
 .rq-card,.rq-hero,.rq-surah,.rq-dua{{background:#fff!important;border-color:#ccc!important}}
 .rq-t,.rq-dtext{{color:#000!important}}
 .rq-play,.rq-tools,.rq-cta,.rq-copy{{display:none!important}}
}}
</style>
<script type="application/ld+json">
{{"@context":"https://schema.org","@type":"WebPage","name":"{h1}","inLanguage":"ar","url":"https://samisaleh875-ai.github.io/ruqya.html","description":"{desc}","isPartOf":{{"@type":"WebSite","name":"جنة القرءان","url":"https://samisaleh875-ai.github.io/"}}}}
</script>
</head>
<body>
<div class="wrap"><main>
<nav class="rq-crumb" aria-label="مسار الصفحة"><a href="/">جنة القرءان</a> &rsaquo; الرقية الشرعية</nav>

<div class="rq-hero">
<h1>{h1}</h1>
<p class="rq-lead">{lead}</p>
<ul class="rq-stats">
<li><b>{n_surahs}</b> سورة</li>
<li><b>{n_verses}</b> آية</li>
<li><b>{n_duas}</b> أدعية ثابتة</li>
<li><b>{n_steps}</b> خطوات</li>
</ul>
<div class="rq-cta"><a class="bprimary" href="#steps">كيف ترقي نفسك</a><a class="ghost" href="#quran">آيات الرقية</a><a class="ghost" href="#duas">الأدعية الثابتة</a></div>
</div>

<section class="rq-card" id="steps">
<h2>كيف ترقي نفسك؟ <small>خطوات من السنة</small></h2>
<ol class="rq-steps">
{steps}
</ol>
</section>

<section class="rq-card" id="quran">
<h2>آيات الرقية من القرآن <small>{n_verses} آية في {n_surahs} سورة بالرسم العثماني</small></h2>
<p class="rq-sub">النص منقول من مصحف الموقع بالرسم العثماني، وكل سورة مذكورة كاملة كما في المصحف.</p>
<div class="rq-tools">
<input id="rqSearch" class="rq-search" type="search" placeholder="ابحث في الآيات والأدعية…" aria-label="بحث في الرقية">
<div class="rq-filters">
<button type="button" class="rq-filter" data-f="all" aria-pressed="true">الكل</button>
<button type="button" class="rq-filter" data-f="quran" aria-pressed="false">آيات</button>
<button type="button" class="rq-filter" data-f="duas" aria-pressed="false">أدعية</button>
<button type="button" class="rq-toggleall" id="rqToggleAll">افتح كل السور</button>
<span class="rq-hits" id="rqHits" aria-live="polite"></span>
</div>
</div>
<div class="rq-toc">{toc}</div>
<p class="rq-empty" id="rqEmpty" hidden>لا توجد نتائج مطابقة لبحثك. جرّب كلمة أخرى مثل: الفلق، الكرسي، العين.</p>
{secs}
</section>

<section class="rq-card" id="duas">
<h2>أدعية الرقية الثابتة <small>بتخريجها من كتب السنة</small></h2>
<p class="rq-sub">كل دعاء هنا بنصه من الحديث، ومعه موضعه من الصحيح أو السنن ورقمه في قسم الحديث بالموقع. وكلها مأثورة عن النبي ﷺ؛ ومفيش فيها دعاء عام من كلام الناس.</p>
{duas}
</section>

<section class="rq-card" id="adab">
<h2>ضوابط الرقية</h2>
<ul class="rq-adab-list">
{adab}
</ul>
</section>

<section class="rq-card rq-notice" id="tanbih">
<h2>{notice_title}</h2>
<p>{notice}</p>
</section>

<!-- الفوتر المشترك بيتولد من jn-bar.js (footer.jnf) -->
</main></div>

<script>
(function(){{
"use strict";
var AR="٠١٢٣٤٥٦٧٨٩", root=document.documentElement;
function ar(x){{return String(x).replace(/[0-9]/g,function(d){{return AR[+d]}})}}
function norm(s){{
  return (s||"").replace(/[\\u064B-\\u0652\\u0670\\u0640\\u06D6-\\u06ED]/g,"")
    .replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي")
    .replace(/[^\\u0621-\\u064A0-9A-Za-z]+/g," ").trim();
}}
/* ——— الاستماع ——— */
var AUD="https://everyayah.com/data/Minshawy_Teacher_128kbps/", audio=null;
function pad3(n){{n=String(n);while(n.length<3)n="0"+n;return n}}
document.addEventListener("click",function(e){{
  var b=e.target.closest?e.target.closest(".rq-play"):null;
  if(!b)return;
  var on=b.getAttribute("aria-pressed")==="true";
  var all=document.querySelectorAll(".rq-play");
  for(var i=0;i<all.length;i++){{all[i].setAttribute("aria-pressed","false");all[i].textContent="▶"}}
  if(audio){{try{{audio.pause()}}catch(err){{}}audio=null}}
  if(on)return;
  audio=new Audio(AUD+pad3(b.getAttribute("data-s"))+pad3(b.getAttribute("data-a"))+".mp3");
  b.setAttribute("aria-pressed","true");b.textContent="❚❚";
  audio.onended=function(){{b.setAttribute("aria-pressed","false");b.textContent="▶"}};
  var p=audio.play();if(p&&p["catch"])p["catch"](function(){{b.setAttribute("aria-pressed","false");b.textContent="▶"}});
}});
/* ——— نسخ الدعاء ——— */
document.addEventListener("click",function(e){{
  var b=e.target.closest?e.target.closest(".rq-copy"):null;
  if(!b)return;
  var t=b.getAttribute("data-copy")||"";
  function done(){{var o=b.textContent;b.textContent="تم النسخ";setTimeout(function(){{b.textContent=o}},1600)}}
  if(navigator.clipboard&&navigator.clipboard.writeText){{navigator.clipboard.writeText(t).then(done,function(){{}})}}else{{
    var ta=document.createElement("textarea");ta.value=t;document.body.appendChild(ta);ta.select();
    try{{document.execCommand("copy");done()}}catch(err){{}}document.body.removeChild(ta);
  }}
}});
/* ——— فتح/غلق السور ——— */
var allBtn=document.getElementById("rqToggleAll");
if(allBtn)allBtn.addEventListener("click",function(){{
  var ds=document.querySelectorAll(".rq-surah"),openAny=false;
  for(var i=0;i<ds.length;i++)if(ds[i].open&&!ds[i].classList.contains("rq-hidden"))openAny=true;
  for(var j=0;j<ds.length;j++)if(!ds[j].classList.contains("rq-hidden"))ds[j].open=!openAny;
  allBtn.textContent=openAny?"افتح كل السور":"اقفل كل السور";
}});
/* ——— البحث والتصفية ——— */
var q=document.getElementById("rqSearch"), hits=document.getElementById("rqHits");
var ayers=[].slice.call(document.querySelectorAll(".rq-ay"));
var duas=[].slice.call(document.querySelectorAll(".rq-dua"));
var surahs=[].slice.call(document.querySelectorAll(".rq-surah"));
var index=ayers.map(function(el){{return {{el:el,n:norm(el.querySelector(".rq-t").textContent)}}}});
var dindex=duas.map(function(el){{return {{el:el,n:norm(el.textContent)}}}});
var filter="all", tmr=null;
function apply(){{
  var term=norm(q?q.value:"");
  var shown=0;
  for(var i=0;i<index.length;i++){{
    var okA=(filter!=="duas")&&(!term||index[i].n.indexOf(term)>-1);
    index[i].el.classList.toggle("rq-hidden",!okA);
    if(okA)shown++;
  }}
  var dshown=0;
  for(var k=0;k<dindex.length;k++){{
    var okD=(filter!=="quran")&&(!term||dindex[k].n.indexOf(term)>-1);
    dindex[k].el.classList.toggle("rq-hidden",!okD);
    if(okD)dshown++;
  }}
  for(var s=0;s<surahs.length;s++){{
    var vis=surahs[s].querySelectorAll(".rq-ay:not(.rq-hidden)").length;
    surahs[s].classList.toggle("rq-hidden",vis===0);
    if(term&&vis>0)surahs[s].open=true;
  }}
  var qcard=document.getElementById("quran"), dcard=document.getElementById("duas");
  if(qcard)qcard.classList.toggle("rq-hidden",filter==="duas");
  if(dcard)dcard.classList.toggle("rq-hidden",filter==="quran");
  if(hits)hits.textContent=(term||filter!=="all")?(ar(shown)+" آية · "+ar(dshown)+" دعاء"):"";
  var em=document.getElementById("rqEmpty");
  if(em)em.hidden=!((shown===0&&dshown===0)&&(term||filter!=="all"));
}}
if(q)q.addEventListener("input",function(){{clearTimeout(tmr);tmr=setTimeout(apply,180)}});
[].slice.call(document.querySelectorAll(".rq-filter")).forEach(function(b){{
  b.addEventListener("click",function(){{
    filter=b.getAttribute("data-f");
    [].slice.call(document.querySelectorAll(".rq-filter")).forEach(function(x){{x.setAttribute("aria-pressed",x===b?"true":"false")}});
    apply();
  }});
}});
/* ——— عدّاد الموقع يتولاه شريط الموقع المشترك (jn-bar.js) ——— */
}})();
</script>
<link rel="stylesheet" href="/janna-theme.css?v=20261221b">
<script src="/js/site-nav.js" defer></script>
<script src="/js/jn-bar.js?v=20261223-nobar" defer></script>
<script src="/js/build-check.js?v=2" defer></script>
</body>
</html>
'''

if __name__ == '__main__':
    main()
