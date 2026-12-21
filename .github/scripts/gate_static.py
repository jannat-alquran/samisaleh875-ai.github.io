#!/usr/bin/env python3
"""بوابة النشر — الفحوص الرخيصة على كل صفحات HTML.

بترجع exit 1 لو أي فحص وقع، والـworkflow بيمنع النشر بسببها (needs: guard).

الفحوص:
  1) كل صفحة عليها data-jn-dark أو data-jn-theme (الثيم مفعّل).
  2) كل لينك داخلي بيوصل لملف موجود (صفر 404).
  3) الصفحة فيها شريط تنقّل: <header> أو jn-bar.js/site-nav.js.

استثناءات معلنة في ALLOW — أي إضافة ليها لازم سبب مكتوب.
"""
import os
import re
import sys
from urllib.parse import unquote, urlsplit

ROOT = sys.argv[1] if len(sys.argv) > 1 else "."

# مسارات مستثناة بسبب مكتوب — مش استثناءات صامتة
ALLOW_NO_THEME = {
    "index.html": "الرئيسية — بالِتة دافية متعمدة، مش بتاخد طبقة الثيم",
    "google3ad5c865b30be6b6.html": "ملف تحقق جوجل — مش صفحة HTML كاملة",
}
SKIP_DIRS = {".git", "node_modules", "_site"}

HREF = re.compile(r'(?:href|src)\s*=\s*["\']([^"\']+)["\']', re.I)
HOME_ROUTE = re.compile(r'(href\s*=\s*["\'](?:\./|/|index\.html|/\.\./)?["\']|jn-bar\.js|site-nav\.js)', re.I)
NAV = re.compile(r'jn-bar\.js|site-nav\.js|<header\b', re.I)


def pages():
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for name in filenames:
            if name.lower().endswith((".html", ".htm")):
                yield os.path.join(dirpath, name)


def rel(p):
    return os.path.relpath(p, ROOT).replace(os.sep, "/")


BASE = re.compile(r'<base\b[^>]*href\s*=\s*["\']([^"\']+)["\']', re.I)


def page_base(f, raw):
    """<base href> بيغيّر مرجع اللينكات النسبية (زي /cards/index.html)."""
    m = BASE.search(raw)
    if not m:
        return None
    href = m.group(1)
    if re.match(r'^[a-z]+://', href, re.I):
        href = urlsplit(href).path or "/"
    return href


def resolve(base_file, link, base=None):
    """يرجّع True لو اللينك الداخلي بيوصل لملف/مجلد موجود."""
    parts = urlsplit(link)
    path = unquote(parts.path)
    if not path:
        return True                      # #anchor أو ?query بس
    if path.startswith("/"):
        target = os.path.join(ROOT, path.lstrip("/"))
    elif base is not None:
        target = os.path.join(ROOT, (base.lstrip("/").rstrip("/") + "/" + path).lstrip("/"))
    else:
        target = os.path.join(os.path.dirname(base_file), path)
    if os.path.isdir(target):
        return os.path.exists(os.path.join(target, "index.html"))
    # GitHub Pages بيخدم /quran/48 كـ /quran/48.html (روابط من غير امتداد)
    for cand in (target, target + ".html", os.path.join(target, "index.html")):
        if os.path.exists(cand):
            return True
    return False


def main():
    problems = []
    n = 0
    for f in pages():
        n += 1
        raw = open(f, encoding="utf-8", errors="replace").read()
        r = rel(f)
        # 1) الثيم
        if r not in ALLOW_NO_THEME:
            if 'data-jn-dark' not in raw and 'data-jn-theme' not in raw:
                problems.append((r, "theme", "مفيش data-jn-dark/data-jn-theme على <html>"))
        # 3) شريط التنقّل
        if not NAV.search(raw):
            problems.append((r, "nav", "مفيش header ولا jn-bar.js/site-nav.js"))
        # 4) طريق للرئيسية: لينك للجذر أو jn-bar.js (بيحقن «الرئيسية» في كل صفحة)
        if not HOME_ROUTE.search(raw):
            problems.append((r, "home", "مفيش طريق للرئيسية (لينك للجذر ولا jn-bar.js)"))
        # 2) اللينكات
        base = page_base(f, raw)
        for link in HREF.findall(raw):
            l = link.strip()
            if not l or l.startswith(("#", "mailto:", "tel:", "javascript:", "data:")):
                continue
            if re.match(r'^[a-z]+://', l, re.I) or l.startswith("//"):
                continue                 # خارجي — فحصه محتاج شبكة
            if not resolve(f, l, base):
                problems.append((r, "link", f"لينك ميت: {l[:80]}"))

    kinds = {}
    for _, k, _ in problems:
        kinds[k] = kinds.get(k, 0) + 1
    for r, k, msg in problems[:60]:
        print(f"FAIL [{k}] {r}: {msg}")
    if len(problems) > 60:
        print(f"... و{len(problems) - 60} مشكلة كمان")
    print(f"gate-static: فحص {n} صفحة — {len(problems)} مشكلة "
          f"(theme={kinds.get('theme',0)} nav={kinds.get('nav',0)} home={kinds.get('home',0)} link={kinds.get('link',0)})")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
