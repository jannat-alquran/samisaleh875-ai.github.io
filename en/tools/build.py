#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build English pages (/en/...) from the Arabic source pages plus per-page
translation maps. Nothing is written to the Arabic tree.

Usage:  python3 build.py [page-id ...]
Exit code 1 if the coverage gate finds untranslated Arabic or a missing map.
"""
import json, os, re, sys, html as htmllib

HERE = os.path.dirname(os.path.abspath(__file__))
EN_ROOT = os.path.dirname(HERE)                 # .../en
OUT_ROOT = os.path.dirname(EN_ROOT)             # .../out
SRC = os.environ.get('JANNAT_SRC', '/workspace/jannat')
BASE = 'https://samisaleh875-ai.github.io'
VOID = {'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}
RAWTEXT = {'script','style','textarea','title'}
BLOCK = {'p','li','h1','h2','h3','h4','h5','h6','td','th','dd','dt','blockquote','figcaption','summary','caption'}
AR = re.compile(r'[\u0600-\u06FF]')
ALLOW = {'العربية', 'English'}          # language names stay as they are

# ---------- scanner ----------
def tokens(s):
    i, n = 0, len(s)
    while i < n:
        j = s.find('<', i)
        if j < 0:
            yield ('text', i, n, s[i:n]); return
        if j > i:
            yield ('text', i, j, s[i:j])
        if s.startswith('<!--', j):
            k = s.find('-->', j); k = n if k < 0 else k + 3
            yield ('raw', j, k, s[j:k]); i = k; continue
        if s.startswith('<!', j) or s.startswith('<?', j):
            k = s.find('>', j); k = n if k < 0 else k + 1
            yield ('raw', j, k, s[j:k]); i = k; continue
        k, q = j + 1, None
        while k < n:
            c = s[k]
            if q:
                if c == q: q = None
            elif c in '"\'':
                q = c
            elif c == '>':
                break
            k += 1
        k = min(k, n - 1)
        yield ('tag', j, k + 1, s[j:k+1]); i = k + 1

def tag_info(raw):
    m = re.match(r'<\s*(/?)\s*([a-zA-Z][^\s/>]*)', raw)
    if not m: return None
    return (m.group(1) == '/', m.group(2).lower())

def elements(s):
    """yield dicts for each element with inner span; handles rawtext elements"""
    stack = []
    for kind, a, b, raw in tokens(s):
        if kind != 'tag': continue
        info = tag_info(raw)
        if not info: continue
        closing, name = info
        if closing:
            if stack and stack[-1]['tag'] == name:
                el = stack.pop(); el['inner_end'] = a; el['end'] = b; el['close_raw'] = raw
                yield el
            continue
        selfclose = raw.rstrip().endswith('/>')
        if name in VOID or selfclose:
            yield {'tag': name, 'start': a, 'open_end': b, 'inner_end': b, 'end': b,
                   'inner': '', 'open_raw': raw, 'close_raw': '', 'attrs': raw}
            continue
        el = {'tag': name, 'start': a, 'open_end': b, 'attrs': raw}
        stack.append(el)
    for el in reversed(stack):          # unclosed at EOF
        el['inner_end'] = len(s); el['end'] = len(s); el['close_raw'] = ''
        yield el

def attr_rewrite(open_raw, mapping):
    def sub(m):
        name, val = m.group(1).lower(), m.group(2)
        if name in ('title','alt','aria-label','placeholder','data-name') and val in mapping:
            return f'{m.group(1)}="{mapping[val]}"'
        return m.group(0)
    return re.sub(r'([a-zA-Z-]+)="([^"]*)"', sub, open_raw)

# ---------- link map ----------
def load_map():
    d = json.load(open(os.path.join(EN_ROOT, 'i18n', 'pages.map.json')))
    m = {}
    for p in d['pages']:
        if p.get('en_path') and p['status'] in ('translated','in_progress','done'):
            m[p['ar_path']] = p['en_path']
            if p['ar_path'].endswith('/index.html'):
                m[p['ar_path'][:-len('index.html')]] = p['en_path']
    return m

def resolve(path, base='/'):
    p = path.split('#')[0].split('?')[0]
    if not p: return None
    if p.startswith(BASE): p = p[len(BASE):] or '/'
    if not p.startswith('/'):
        p = os.path.normpath(os.path.join(os.path.dirname(base), p))
        if path.endswith('/') and not p.endswith('/'): p += '/'
    if p.endswith('/index.html'): p = p[:-len('index.html')]
    elif p.endswith('.html'): p = p[:-5] + '/'
    return p

def rewrite_links(html, linkmap, base='/'):
    def sub_attr(name, href):
        p = resolve(href, base)
        if p and p in linkmap:
            frag = '#' + href.split('#')[1] if '#' in href else ''
            return f'{name}="{BASE}{linkmap[p]}{frag}"'
        return f'{name}="{href}"'
    def sub(m):
        return m.group(1) + sub_attr(m.group(2), m.group(3))
    return re.sub(r'(<a\b[^>]*?)(href)="([^"]+)"', lambda m: m.group(1) + sub_attr(m.group(2), m.group(3)), html)

# ---------- page build ----------
def build(page_id):
    meta = json.load(open(os.path.join(EN_ROOT,'i18n','pages',page_id+'.json')))
    src_path = os.path.join(SRC, meta['ar_file'])
    s = open(src_path, encoding='utf-8').read()
    ui = json.load(open(os.path.join(EN_ROOT,'i18n','ui.en.json')))
    strings = {v['ar']: v['en'] for v in ui.values()}
    strings.update(meta.get('strings', {}))
    blocks  = dict(meta.get('blocks', {}))
    allow   = set(meta.get('allow_arabic', [])) | ALLOW
    linkmap = load_map()

    # pages that already carry an English block: keep that English, drop the Arabic
    if meta.get('source') == 'existing_en':
        cands = [e for e in elements(s) if e['tag'] == 'div' and 'only-en' in (e.get('attrs') or '')]
        ars = [e for e in elements(s) if e['tag'] == 'div' and 'only-ar' in (e.get('attrs') or '')]
        if cands:
            e = sorted(cands, key=lambda x: x['start'])[0]
            s = s[:e['start']] + s[e['open_end']:e['inner_end']] + s[e['end']:]
        if ars:
            e = sorted(ars, key=lambda x: x['start'])[0]
            s = s[:e['start']] + s[e['end']:]

    repl = []           # (start, end, text)
    taken = []          # occupied spans from block replacements
    def inside(pos):
        return any(a <= pos < b for a, b in taken)

    # 1. block-level replacement (whole inner HTML of an element)
    if blocks:
        for el in elements(s):
            if el['tag'] not in BLOCK: continue
            inner = s[el['open_end']:el['inner_end']]
            if inner in blocks:
                repl.append((el['open_end'], el['inner_end'], blocks[inner]))
                taken.append((el['open_end'], el['inner_end']))

    # 2. text nodes + attribute values
    skip_depth = 0
    for kind, a, b, raw in tokens(s):
        if kind == 'tag':
            info = tag_info(raw)
            if not info: continue
            closing, name = info
            if name in RAWTEXT:
                skip_depth = max(0, skip_depth - 1) if closing else skip_depth + 1
            elif not closing and strings:
                new = attr_rewrite(raw, strings)
                if new != raw: repl.append((a, b, new))
            continue
        if kind != 'text' or skip_depth or inside(a): continue
        t = raw.strip()
        en = strings.get(t)
        if en is None:
            u = htmllib.unescape(t)
            if u != t: en = strings.get(u)
        if en is None and t[:2] in ('\u203a ', '> ') and t[2:] in strings:
            en = '\u203a ' + strings[t[2:]]
        if en is not None:
            lead = raw[:len(raw)-len(raw.lstrip())]
            trail = raw[len(raw.rstrip()):]
            repl.append((a, b, lead + en + trail))

    repl.sort()
    out = []
    last = 0
    for a, b, txt in repl:
        if a < last: continue
        out.append(s[last:a]); out.append(txt); last = b
    out.append(s[last:])
    html = ''.join(out)

    # 2b. inside scripts only: make the site's Arabic-digit formatters emit Latin digits
    def fix_script(m):
        body = m.group(0)
        return body.replace('\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669', '0123456789')
    html = re.sub(r'<script[\s\S]*?</script>', fix_script, html)

    # 3. head: lang, dir, canonical, hreflang, og, assets
    en_url = BASE + meta['en_path']
    ar_url = BASE + meta['ar_path']
    html = re.sub(r'<html([^>]*)>', lambda m: '<html' + re.sub(r'\s(lang|dir)="[^"]*"', '', m.group(1)) + f' lang="en" dir="ltr">', html, count=1)
    if meta.get('title'):
        html = re.sub(r'<title>.*?</title>', lambda m: '<title>' + meta['title'] + '</title>', html, count=1, flags=re.S)
    metamap = dict(meta.get('meta') or {})
    for prop, val in (('og:title', meta.get('title')), ('twitter:title', meta.get('title')),
                      ('og:description', meta.get('description')), ('twitter:description', meta.get('description')),
                      ('og:site_name', "Jannat Al-Qur'an"), ('og:image:alt', meta.get('title')),
                      ('twitter:image:alt', meta.get('title'))):
        if val: metamap.setdefault(prop, val)
    for prop, val in metamap.items():
        html = re.sub(r'(<meta[^>]*(?:property|name)="' + re.escape(prop) + r'"[^>]*content=")[^"]*(")',
                      lambda m: m.group(1) + val + m.group(2), html)
    for ar, en in (meta.get('post') or {}).items():
        html = html.replace(ar, en)
    for ar, en in (meta.get('js_strings') or {}).items():
        html = html.replace(ar, en)
    if meta.get('description'):
        html = re.sub(r'(<meta name="description" content=")[^"]*(")', lambda m: m.group(1) + meta['description'] + m.group(2), html, count=1)
    head_extra = (f'<link rel="canonical" href="{en_url}">'
                  f'<link rel="alternate" hreflang="en" href="{en_url}">'
                  f'<link rel="alternate" hreflang="ar" href="{ar_url}">'
                  f'<link rel="alternate" hreflang="x-default" href="{ar_url}">'
                  f'<meta property="og:locale" content="en_GB">'
                  f'<meta property="og:locale:alternate" content="ar_AR">'
                  f'<link rel="stylesheet" href="/en/assets/en.css">'
                  f'<script src="/en/assets/lang.js" defer></script>')
    if re.search(r'<link rel="canonical"[^>]*>', html):
        html = re.sub(r'<link rel="canonical"[^>]*>', head_extra, html, count=1)
    else:
        html = html.replace('</head>', head_extra + '</head>', 1)
    html = re.sub(r'(<meta property="og:url" content=")[^"]*(")', lambda m: m.group(1) + en_url + m.group(2), html)

    # 4. language row inside the header panel (home page)
    def langrow(m):
        return ('<div class="langs">'
                f'<a class="lk" href="{ar_url}">العربية</a>'
                '<button type="button" class="on" aria-pressed="true">English</button>'
                '</div>')
    html = re.sub(r'<div class="langs">.*?</div>', langrow, html, count=1, flags=re.S)

    # 5. links to English counterparts
    html = rewrite_links(html, linkmap, meta['ar_path'])

    # 6. note before the footer
    note = ('<div class="en-note" role="note">Some sections are still being translated. '
            'A section without an English version opens in Arabic.</div>')
    if '<footer' in html:
        html = html.replace('<footer', note + '<footer', 1)
    return html, meta, allow

def gate(html, allow, page_id):
    bad = []
    skip = 0
    for kind, a, b, raw in tokens(html):
        if kind == 'tag':
            info = tag_info(raw)
            if info and info[1] in RAWTEXT:
                skip = max(0, skip-1) if info[0] else skip+1
            continue
        if kind != 'text' or skip: continue
        t = raw.strip()
        if t and AR.search(t) and t not in allow:
            bad.append(t[:120])
    return bad

def main():
    ids = sys.argv[1:] or [f[:-5] for f in sorted(os.listdir(os.path.join(EN_ROOT,'i18n','pages'))) if f.endswith('.json')]
    fail = 0
    for pid in ids:
        html, meta, allow = build(pid)
        bad = gate(html, allow, pid)
        dest = os.path.join(OUT_ROOT, meta['en_path'].lstrip('/'))
        if dest.endswith('/') or meta['en_path'].endswith('/'):
            dest = os.path.join(dest, 'index.html')
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        open(dest, 'w', encoding='utf-8').write(html)
        if bad:
            fail += 1
            print(f'FAIL {pid}: {len(bad)} untranslated')
            for t in bad[:15]: print('   ', t)
        else:
            print(f'OK   {pid} -> {os.path.relpath(dest, OUT_ROOT)}  ({len(html)} bytes)')
    return 1 if fail else 0

if __name__ == '__main__':
    sys.exit(main())
