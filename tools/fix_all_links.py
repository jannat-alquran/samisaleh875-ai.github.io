#!/usr/bin/env python3
"""English pages: point every internal link at its English page; mark links with no English page '(in Arabic)'."""
import re, os, glob, collections, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIP = ('/en/', '/js/', '/css/', '/fonts/', '/brand/', '/assets/', '/sami', '/images/',
        '/favicon', '/manifest', '/app/', '/hadith/hadith.css', '/hadith/hadith.js')
SKIP_EXT = ('.js', '.css', '.apk', '.webp', '.png', '.jpg', '.jpeg', '.svg', '.ico', '.xml', '.json', '.woff2', '.pdf')
MARK = '<span class="in-ar">(in Arabic)</span>'

def resolve(path):
    """Return the English URL for an Arabic-root path, or None when no English page exists."""
    p = path.strip('/')
    if not p:
        return '/en/'
    for cand, url in ((os.path.join(ROOT, p + '.html'), '/en/' + p + '.html'),
                      (os.path.join(ROOT, p, 'index.html'), '/en/' + p + '/')):
        if os.path.isfile(cand):
            return url
    if os.path.isdir(os.path.join(ROOT, p)):
        return '/en/' + p + '/'
    return None

stats = collections.Counter()
A = re.compile(r'<a\b([^>]*?)href="(/[^"#?]*)([^"]*)"([^>]*)>(.*?)</a>', re.S)

def fix(f):
    s = open(f, encoding='utf-8').read()
    o = s
    def repl(m):
        pre, path, tail, post, inner = m.groups()
        if path.startswith(SKIP) or path.endswith(SKIP_EXT):
            return m.group(0)
        en = resolve(path)
        if en is None:
            stats['marked'] += 1
            if '(in Arabic)' in inner:
                return m.group(0)
            return '<a%s href="%s%s"%s>%s</a> %s' % (pre, path, tail, post, inner, MARK)
        stats['rewritten'] += 1
        return '<a%s href="%s%s"%s>%s</a>' % (pre, en, tail, post, inner)
    s = A.sub(repl, s)
    if 'in-ar' not in o and MARK in s:
        s = s.replace('</head>', '<style>.in-ar{font-size:12px;opacity:.75;white-space:nowrap}</style></head>', 1)
        stats['style_added'] += 1
    if s != o:
        open(f, 'w', encoding='utf-8').write(s)
        stats['files'] += 1

for f in sorted(glob.glob(os.path.join(ROOT, '**/*.html'), recursive=True)):
    fix(f)
print(dict(stats))
