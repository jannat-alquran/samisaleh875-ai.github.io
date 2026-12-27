#!/usr/bin/env python3
"""يبني شجرة معاينة الواجهة الجديدة تحت preview/20261227/ من نفس نسخة النشر.

بياخد الهيدر وشريط الأدوات والفوتر والـCSS من صفحة الرئيسية الجديدة
(preview/20261227/index.html) ويحقنهم في كل صفحة، ويحوّل كل لينك مطلق
لجوه المعاينة عشان الزائر يفضل جوه الشجرة. الاستثناءات: /brand/ و /fonts/
بتفضل من الجذر (أصول ثابتة) عشان الصور والخطوط تشتغل.
"""
import os
import re
import sys

PRE = '/preview/20261227/'
HOME = 'preview/20261227/index.html'
KEEP_ROOT = ('/brand/', '/fonts/', '//', 'http://', 'https://', '#', 'mailto:', 'tel:', 'data:')


def _pre_url(u):
    if u.startswith(KEEP_ROOT):
        return u
    if u.startswith(PRE):
        return u
    if u.startswith('/'):
        return PRE + u[1:]
    return u


def _rewrite(s):
    s = re.sub(r'(\s(?:href|src|action)=)"(/[^"]*)"', lambda m: m.group(1) + '"' + _pre_url(m.group(2)) + '"', s)
    s = re.sub(r"(\s(?:href|src|action)=)'(/[^']*)'", lambda m: m.group(1) + "'" + _pre_url(m.group(2)) + "'", s)
    s = s.replace("url('cards/", "url('" + PRE + "cards/")
    return s


OLD_DOMAINS = ('withaq-ez4', 'sanad-c19', 'mashro3ak', 'eshtaghal-min-elbait',
               'bawsala-tools', 'rawabti.pages.dev', 'mawso3at-alshatranj',
               'miraj-7ng', 'rawafed-dio')
LINK_RE = re.compile(r'<a\b[^>]*>.*?</a>', re.S | re.I)



# شرائح الأقسام: صورة الكارت المقصوصة من تصميم سامي + عنوان القسم
SEC = {
 'quran/': ('r0c0', 'القرآن الكريم'),
 'tafsir/': ('r0c1', 'التفسير'),
 'prayer-times/': ('r0c2', 'مواقيت الصلاة والقبلة'),
 'shuyukh/': ('r0c3', 'موسوعة الشيوخ'),
 'ulum/': ('r0c4', 'علوم القرآن'),
 'fatawa/': ('r0c5', 'الفتاوى والإرشادات'),
 'adhkar/': ('r0c6', 'الأذكار والرقية'),
 'tadabbur/': ('r1c0', 'مقالات وخواطر'),
 'maktaba/': ('r1c1', 'المكتبة الإسلامية'),
 'kids/': ('r1c2', 'ركن الأطفال'),
 'muraja3a/': ('r1c3', 'التسميع الصوتي'),
 'radio.html': ('r1c4', 'إذاعة القرآن'),
 'seera/': ('r1c6', 'السيرة النبوية'),
 'ulama/': ('r2c1', 'موسوعة العلماء'),
 'heritage/': ('r2c2', 'التاريخ الإسلامي'),
 'learn/': ('r2c3', 'العقيدة والمنهج'),
 'zakat/': ('r2c4', 'الزكاة والعبادات'),
 'duaa/': ('r2c5', 'الدعاء والأدعية'),
 'qurra/': ('r2c6', 'التلاوات والقراء'),
}

SEC_CSS = """
.sec-hero{display:flex;align-items:center;gap:14px;background:var(--t-card,#FAF4E4);border:1px solid var(--t-line,#E5D8BC);border-radius:16px;padding:12px;margin:12px 0 16px}
.sec-hero img{width:104px;height:70px;object-fit:cover;border-radius:12px;flex:0 0 auto;display:block}
.sec-hero .tx{min-width:0}
.sec-hero h1{margin:0;font-size:20px;line-height:1.5;color:var(--t-ink,#1F2E27)}
.sec-hero p{margin:2px 0 0;font-size:12.5px;color:var(--t-ink,#1F2E27);opacity:.75}
@media(max-width:420px){.sec-hero img{width:88px;height:60px}.sec-hero h1{font-size:17px}}
"""

def build(root):
    home_path = os.path.join(root, HOME)
    if not os.path.isfile(home_path):
        print('jn-shell: الرئيسية الجديدة مش موجودة — تخطي')
        return
    home = open(home_path, encoding='utf-8').read()
    styles = ''.join(re.findall(r'<style[^>]*>(.*?)</style>', home, re.S))
    hm = re.search(r'<header class="top">.*?</header>', home, re.S)
    fm = re.search(r'<footer class="foot">.*?</footer>', home, re.S)
    bm = re.search(r'<nav class="bar".*?</nav>', home, re.S)
    if not (styles and hm and fm and bm):
        print('jn-shell: أجزاء الواجهة ناقصة في الرئيسية — تخطي')
        return
    styles, header, footer, bar = (_rewrite(styles), _rewrite(hm.group(0)),
                                   _rewrite(fm.group(0)), _rewrite(bm.group(0)))
    styles = styles + '\n\n/* توحيد ألوان الشرائط الغامقة القديمة: خلفيتها ثابتة غامقة، فلازم نصها يبقى فاتح */\nheader.topbar,.topbar,.phead-dark{background:var(--t-card,#FAF4E4)!important;color:var(--t-ink,#1F2E27)!important;border-color:var(--t-line,#E5D8BC)!important}\nheader.topbar a,header.topbar span,.topbar a,.topbar span,.phead-dark a,.phead-dark span{color:inherit!important}\nheader.topbar .bar,header.topbar .wrap{color:inherit}\n.bar-items a,.bar-items span,.bar-items b,.bar-items i{color:var(--t-on-dark,#E8EEF4)!important}.bar-items svg{stroke:currentColor;fill:none}\n.fnav a,.fnav a span,.foot .fnav a{color:#E8EEF4!important}\n.ameta,.ameta span,.ameta b{color:var(--t-ink,#1F2E27)!important}\n@media(min-width:601px) and (max-width:1000px){.top-in{flex-wrap:wrap}.top-in .search{order:4;flex:1 1 100%!important;max-width:none!important;margin:2px 0 0!important;box-sizing:border-box}}\n@media(max-width:600px){.top-in{box-sizing:border-box}.top-in .search{flex:0 0 auto!important;width:calc(100% - 20px)!important;max-width:calc(100% - 20px)!important;margin:2px 10px 0!important;box-sizing:border-box}.top-in .search input{min-width:0}}\n'
    # أي ملفات jn_extra*.css جانب السكربت بتتضاف للواجهة (تحديثات بدون لمس الملف ده)
    try:
        import glob as _glob
        _d = os.path.dirname(os.path.abspath(__file__))
        for _f in sorted(_glob.glob(os.path.join(_d, 'jn_extra*.css'))):
            styles = styles + '\n' + open(_f, encoding='utf-8').read()
    except Exception as _e:
        print('jn-shell: extra css skipped (%s)' % _e)

    styles = styles + '\n' + SEC_CSS
    meta = '<meta name="color-scheme" content="light">'
    done = 0
    skipped = 0
    for base, dirs, files in os.walk(root):
        dirs[:] = [d for d in dirs if d not in ('.git', 'node_modules')]
        for name in files:
            if not name.endswith('.html'):
                continue
            path = os.path.join(base, name)
            rel = os.path.relpath(path, root).replace('\\', '/')
            if rel.startswith('preview/') or rel == 'index.html':
                continue
            try:
                s = open(path, encoding='utf-8').read()
            except Exception:
                continue
            if 'jn-shell' in s:
                skipped += 1
                continue
            m = re.search(r'<body[^>]*>', s)
            if not m:
                skipped += 1
                continue
            s = re.sub(r'<footer[^>]*>.*?</footer>', '', s, count=1, flags=re.S)
            s = s[:m.end()] + header + '\n<div class="wrap">' + bar + '</div>\n' + s[m.end():]
            head_add = ('' if meta in s else meta) + '<style id="jn-shell">' + styles + '</style>'
            s = s.replace('</head>', head_add + '</head>', 1)
            s = s.replace('</body>', footer + '</body>', 1)
            sec = SEC.get(rel) or SEC.get(rel.rsplit('/',1)[0] + '/')
            if sec:
                img, title = sec
                banner = ('<div class="sec-hero"><img src="/cards/d/%s%%20(3).webp" alt="%s" width="208" height="140" loading="lazy" decoding="async">'
                          '<div class="tx"><h1>%s</h1><p>جنة القرءان — الموسوعة الإسلامية الشاملة</p></div></div>') % (img, title, title)
                m2 = re.search(r'<nav class="bar".*?</nav>', s, re.S)
                if m2:
                    s = s[:m2.end()] + banner + s[m2.end():]
            s = _rewrite(s)
            s = s.replace(PRE + 'cards/d/', '/cards/d/')
            out = os.path.join(root, 'preview', '20261227', rel)
            try:
                os.makedirs(os.path.dirname(out), exist_ok=True)
                open(out, 'w', encoding='utf-8').write(s)
                done += 1
            except Exception:
                continue

    # روابط الدومينات القديمة تتشال من كل الصفحات + apps.html يتشال نهائيًا
    old_total = 0
    old_pages = 0
    for base, dirs, files in os.walk(root):
        dirs[:] = [d for d in dirs if d not in ('.git', 'node_modules')]
        for name in files:
            full = os.path.join(base, name)
            if name == 'apps.html':
                try:
                    os.remove(full)
                    print('apps.html: اتشال من %s' % base)
                except Exception:
                    pass
                continue
            if not name.endswith('.html'):
                continue
            try:
                src = open(full, encoding='utf-8').read()
            except Exception:
                continue
            hits = [0]

            def _sub(mm):
                tag = mm.group(0)
                h = re.search(r'href\s*=\s*"([^"]*)"', tag)
                href = h.group(1) if h else ''
                if any(d in href for d in OLD_DOMAINS) or 'apps.html' in href:
                    hits[0] += 1
                    return ''
                return tag

            new_src = LINK_RE.sub(_sub, src)
            if hits[0]:
                try:
                    open(full, 'w', encoding='utf-8').write(new_src)
                    old_total += hits[0]
                    old_pages += 1
                except Exception:
                    pass
    print('old-domains: %d رابط قديم اتشال من %d صفحة' % (old_total, old_pages))

    print('jn-shell: %d صفحة معاينة اتبنت، %d اتخطت' % (done, skipped))


if __name__ == '__main__':
    try:
        build(sys.argv[1] if len(sys.argv) > 1 else '_site')
    except Exception as e:
        print('::warning::jn-shell ما اشتغلش (%s) — النشر يكمل' % e)
