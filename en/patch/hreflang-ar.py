#!/usr/bin/env python3
"""Add the mutual hreflang set to every Arabic page that has an English twin.

Reads i18n/pages.map.json (the page map built for the English edition) and, for
each Arabic file, inserts three link elements into <head>:

    <link rel="alternate" hreflang="ar" href="https://samisaleh875-ai.github.io/<ar>">
    <link rel="alternate" hreflang="en" href="https://samisaleh875-ai.github.io/en/...">
    <link rel="alternate" hreflang="x-default" href="https://samisaleh875-ai.github.io/<ar>">

Nothing else in the file changes: no text, no links, no scripts. Running it twice
is a no-op. Use --dry-run to see what it would touch.

Usage:  python3 hreflang-ar.py --repo /path/to/repo [--map pages.map.json] [--dry-run]
"""
import json, os, re, sys, argparse

BASE = 'https://samisaleh875-ai.github.io'

def ar_url(ar_path):
    return BASE + ar_path

def en_url(en_path):
    return BASE + en_path

def links(ar_path, en_path):
    return ('<link rel="alternate" hreflang="ar" href="%s">'
            '<link rel="alternate" hreflang="en" href="%s">'
            '<link rel="alternate" hreflang="x-default" href="%s">'
            % (ar_url(ar_path), en_url(en_path), ar_url(ar_path)))

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--repo', required=True)
    ap.add_argument('--map', default='i18n/pages.map.json')
    ap.add_argument('--dry-run', action='store_true')
    ap.add_argument('--out', help='write modified copies under this directory instead of editing in place')
    ap.add_argument('--skipped-out', help='write the list of skipped pages here')
    a = ap.parse_args()
    pages = json.load(open(a.map, encoding='utf-8'))
    if isinstance(pages, dict):
        pages = pages.get('pages', [])
    touched = skipped = missing = 0
    skipped_list = []
    for p in pages:
        ar_path, en_path = p.get('ar_path'), p.get('en_path')
        status = p.get('status', '')
        if not ar_path or not en_path or status in ('none', 'todo'):
            skipped += 1
            skipped_list.append((ar_path or '', status or 'no twin'))
            continue
        rel = ar_path.lstrip('/')
        if rel.endswith('/'):
            rel += 'index.html'
        if not rel.endswith('.html'):
            rel += '.html' if '.' in os.path.basename(rel) else '/index.html'
        f = os.path.join(a.repo, rel)
        if not os.path.exists(f):
            missing += 1
            continue
        s = open(f, encoding='utf-8').read()
        if 'hreflang="ar"' in s and 'hreflang="en"' in s:
            skipped += 1
            continue
        block = links(ar_path, en_path)
        if '</head>' in s:
            s2 = s.replace('</head>', block + '</head>', 1)
        elif '<body' in s:
            s2 = s.replace('<body', block + '<body', 1)
        else:
            skipped += 1
            continue
        if a.out:
            dest = os.path.join(a.out, rel)
            os.makedirs(os.path.dirname(dest), exist_ok=True)
            open(dest, 'w', encoding='utf-8').write(s2)
        elif not a.dry_run:
            open(f, 'w', encoding='utf-8').write(s2)
        touched += 1
    if a.skipped_out:
        with open(a.skipped_out, 'w', encoding='utf-8') as fh:
            for path, why in skipped_list:
                fh.write('%s\t%s\n' % (path, why))
    print('pages with English twin: %d | written: %d | skipped: %d | file not found: %d'
          % (touched + skipped, touched, skipped, missing))

if __name__ == '__main__':
    main()
