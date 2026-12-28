#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Audit a built English page: leftover Arabic anywhere (text or attributes),
internal links, hreflang/canonical, dir/lang."""
import re, sys, os, json
A, Z = chr(0x0600), chr(0x06FF)
AR = re.compile('[' + A + '-' + Z + ']')
BASE = 'https://samisaleh875-ai.github.io'

def check(path, verbose=True):
    s = open(path, encoding='utf-8').read()
    problems = []
    body_i = s.find('<body')
    head, body = s[:body_i], s[body_i:]
    # attributes in body
    for m in re.finditer(r'([a-zA-Z:_.-]+)="([^"]*)"', body):
        if AR.search(m.group(2)):
            problems.append(('attr', m.group(1), m.group(2)[:90]))
    # meta/link in head
    for m in re.finditer(r'<(meta|link)[^>]*>', head):
        if AR.search(m.group(0)):
            problems.append(('head', m.group(1), m.group(0)[:110]))
    # text nodes outside script/style
    t = re.sub(r'<script[\s\S]*?</script>', '', body)
    t = re.sub(r'<style[\s\S]*?</style>', '', t)
    t = re.sub(r'<[^>]+>', ' ', t)
    for m in re.finditer('[' + A + '-' + Z + '][^<>]*', t):
        w = m.group(0).strip()
        if w and w not in ('العربية',):
            problems.append(('text', '', w[:90]))
    if verbose:
        print(f'== {path}')
        print('   lang/dir:', re.search(r'<html[^>]*>', s).group(0)[:120])
        print('   title:', re.search(r'<title>(.*?)</title>', s).group(1)[:90])
        for c in re.findall(r'<link rel="(?:canonical|alternate)"[^>]*>', s):
            print('   ', c)
        print('   arabic leftovers:', len(problems))
        seen = set()
        for kind, k, v in problems:
            key = (kind, k, v)
            if key in seen: continue
            seen.add(key)
            print(f'     [{kind}] {k}: {v}')
    return problems

if __name__ == '__main__':
    bad = 0
    for p in sys.argv[1:]:
        bad += len(check(p))
    sys.exit(1 if bad else 0)
