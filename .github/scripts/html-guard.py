#!/usr/bin/env python3
"""حارس HTML: يمنع نشر صفحة فيها كود ظاهر كنص أو وسوم مهرّبة أو قالب مكسور.

بيقرأ كل ملفات .html في المستودع ويفشل (exit 1) لو لقى نص ظاهر للمستخدم فيه
كود جافاسكربت أو بقايا قالب. ده اللي حصل في ١٨ ديسمبر: <script> كان مقفول بدري
فالكود طلع نص مرئي آخر الصفحة الرئيسية.
"""
import os, re, sys
from html.parser import HTMLParser

CODE = re.compile(r'(function\s*\(|=>\s*\{|\bdocument\.\w|\bwindow\.\w|'
                  r'\bvar\s+[A-Za-z_$]|\bconst\s+[A-Za-z_$]|\blet\s+[A-Za-z_$]|'
                  r'\breturn\s+[A-Za-z_$]|\bconsole\.\w|;\s*\}|getElementById)')
TPL = re.compile(r'(\{\{|&lt;(div|span|script|style|p|a|h[1-6])\b)')
SKIP = ('script', 'style')

class TextScan(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.depth = 0
        self.hits = []
    def handle_starttag(self, tag, attrs):
        if tag in SKIP:
            self.depth += 1
    def handle_endtag(self, tag):
        if tag in SKIP and self.depth:
            self.depth -= 1
    def handle_entityref(self, name):
        # convert_charrefs=False: الكيانات بتوصل هنا لوحدها، فبنجمعها مع النص
        self._txt = getattr(self, '_txt', '') + '&' + name + ';'

    def handle_charref(self, name):
        self._txt = getattr(self, '_txt', '') + '&#' + name + ';'

    def handle_data(self, data):
        if self.depth:
            self._txt = ''
            return
        data = getattr(self, '_txt', '') + data
        self._txt = ''
        t = data.strip()
        if not t:
            return
        m = CODE.search(t)
        if m:
            self.hits.append(('code', t[:120]))
        elif TPL.search(t):
            self.hits.append(('template', t[:120]))

def check(path):
    raw = open(path, encoding='utf-8', errors='replace').read()
    p = TextScan()
    try:
        p.feed(raw)
    except Exception as e:                     # HTML غير قابل للتحليل
        return [('parse', str(e)[:120])]
    hits = list(p.hits)
    opens = len(re.findall(r'<script\b', raw, re.I))
    closes = len(re.findall(r'</script\s*>', raw, re.I))
    if opens != closes:
        hits.append(('unbalanced', f'<script>={opens} </script>={closes}'))
    return hits

def main(root='.'):
    bad = 0
    checked = 0
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in ('.git', 'node_modules')]
        for name in filenames:
            if not name.lower().endswith(('.html', '.htm')):
                continue
            path = os.path.join(dirpath, name)
            checked += 1
            hits = check(path)
            if hits:
                bad += 1
                print(f'FAIL {path}')
                for kind, sample in hits[:3]:
                    print(f'     {kind}: {sample}')
    print(f'html-guard: فحص {checked} صفحة — {bad} فيها مشكلة')
    return 1 if bad else 0

if __name__ == '__main__':
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else '.'))
