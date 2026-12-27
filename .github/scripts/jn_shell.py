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
            if rel.startswith('preview/'):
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
            head_add = ('' if meta in s else meta) + '<style id="jn-shell">' + styles + '</style>'
            s = s.replace('</head>', head_add + '</head>', 1)
            s = s[:m.end()] + header + '\n<div class="wrap">' + bar + '</div>\n' + s[m.end():]
            s = s.replace('</body>', footer + '</body>', 1)
            s = _rewrite(s)
            out = os.path.join(root, 'preview', '20261227', rel)
            try:
                os.makedirs(os.path.dirname(out), exist_ok=True)
                open(out, 'w', encoding='utf-8').write(s)
                done += 1
            except Exception:
                continue
    print('jn-shell: %d صفحة معاينة اتبنت، %d اتخطت' % (done, skipped))


if __name__ == '__main__':
    try:
        build(sys.argv[1] if len(sys.argv) > 1 else '_site')
    except Exception as e:
        print('::warning::jn-shell ما اشتغلش (%s) — النشر يكمل' % e)
