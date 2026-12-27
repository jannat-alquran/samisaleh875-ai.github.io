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
            s = _rewrite(s)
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
