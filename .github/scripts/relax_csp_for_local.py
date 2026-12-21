#!/usr/bin/env python3
"""يفكّ قيود CSP في نسخة الاختبار المحلية فقط (في _site، مش في المصدر).

صفحات فيها <meta http-equiv="Content-Security-Policy"> بتسمح بالنطاق الحقيقي بس،
فلما تُختبَر من 127.0.0.1 المتصفح يمنع السكربتات وتبقى الصفحة مش زي المنشورة.
السكربت ده بيضيف الأصل المحلي لكل توجيه في الـCSP داخل _site فقط.
"""
import os
import re
import sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else "_site"
LOCAL = "http://127.0.0.1:8080"
changed = 0
for base, _dirs, files in os.walk(ROOT):
    for name in files:
        if not name.endswith(".html"):
            continue
        path = os.path.join(base, name)
        try:
            with open(path, encoding="utf-8") as f:
                src = f.read()
        except Exception:
            continue
        # صفحات فيها <base href> بتشير للنطاق الحقيقي: لازم تتحول للأصل المحلي
        # وإلا الاختبار بيحمّل أصول الموقع الحقيقي مش النسخة اللي هتتنشر.
        if "<base " in src:
            src2 = re.sub(r'<base[^>]*href="https?://[^"]*"[^>]*>', '<base href="/">', src)
            if src2 != src:
                src = src2
                with open(path, "w", encoding="utf-8") as f:
                    f.write(src)
                changed += 1

        if "Content-Security-Policy" not in src:
            continue

        def patch(m):
            content = m.group(2)
            parts = []
            for d in content.split(";"):
                d = d.strip()
                if not d:
                    continue
                if LOCAL not in d:
                    d = d + " " + LOCAL
                parts.append(d)
            return m.group(1) + "; ".join(parts) + m.group(3)

        new = re.sub(r'(content=")([^"]*)(\")', patch, src) if 'http-equiv="Content-Security-Policy"' in src else src
        if new != src:
            with open(path, "w", encoding="utf-8") as f:
                f.write(new)
            changed += 1
print(f"relax-csp: {changed} صفحة اتعدلت في {ROOT}")
