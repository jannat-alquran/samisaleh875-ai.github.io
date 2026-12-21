#!/usr/bin/env python3
"""بوابة التدرّجات — أي تدرّج فيه لون مش من البالِت (أخضر/تيل/أزرق) يوقف النشر.

التدرّج مش بيتقاس بـbackground-color، عشان كده عدّى من كل الفحوصات قبل ٢١ ديسمبر.
الطريقة: نفكّ كل gradient في CSS/HTML/JS ونصنّف ألوانه بالدرجة (hue).
الأخضر والتيل والأزرق الفاتح = مخالفة. الكحلي الغامق (زي #123a63) مسموح لأنه من البالِت.

baseline: gate_gradient_baseline.json فيه المخالفات الموجودة وقت تركيب البوابة.
النشر بيتوقف لو ظهرت مخالفة **جديدة** أو زاد عدد موجود — مش عشان الدين القديم.
"""
import json, os, re, sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else "."
BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "gate_gradient_baseline.json")
GRAD = re.compile(r"(linear|radial|conic)-gradient\(([^)]*)\)", re.I)
COL = re.compile(r"#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b|rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)", re.I)


def cls(r, g, b):
    """أخضر/تيل/أزرق = مخالفة. الكحلي (#16202C / #111F33) مسموح."""
    mx, mn = max(r, g, b), min(r, g, b)
    d = mx - mn
    if mx < 35 or d < 16:
        return None
    if mx == g and d >= 18:                       # الأخضر هو القناة الغالبة
        return "teal" if (b > g - 25 and b > r + 10 and d >= 45) else "green"
    if mx == b and d >= 45:                       # أزرق/تيل: لازم تشبّع واضح
        return "teal" if (g > b - 30 and g > r + 10) else ("blue" if (b > r + 45 and b > g + 20) else None)
    return None


def hx(h):
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    return int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)


def scan():
    hits = {}
    for dp, dn, fn in os.walk(ROOT):
        dn[:] = [d for d in dn if d not in (".git", "node_modules", "_site")]
        for f in fn:
            if not f.lower().endswith((".html", ".css", ".js")):
                continue
            p = os.path.join(dp, f)
            try:
                s = open(p, encoding="utf-8", errors="replace").read()
            except Exception:
                continue
            for g in GRAD.finditer(s):
                for m in COL.finditer(g.group(2)):
                    if m.group(1):
                        r, gg, b = hx(m.group(1))
                    else:
                        r, gg, b = int(m.group(2)), int(m.group(3)), int(m.group(4))
                    k = cls(r, gg, b)
                    if k:
                        key = "%s|%s|#%02x%02x%02x" % (os.path.relpath(p, ROOT), k, r, gg, b)
                        hits[key] = hits.get(key, 0) + 1
    return hits


def main():
    hits = scan()
    if "--write-baseline" in sys.argv:
        json.dump(hits, open(BASE, "w"), indent=1, sort_keys=True)
        print("baseline written:", len(hits), "entries")
        return 0
    base = {}
    if os.path.exists(BASE):
        base = json.load(open(BASE))
    new = {k: v for k, v in hits.items() if k not in base}
    worse = {k: v for k, v in hits.items() if k in base and v > base[k]}
    for k, v in list(new.items())[:25]:
        print("FAIL [new] %s x%d" % (k, v))
    for k, v in list(worse.items())[:10]:
        print("FAIL [worse] %s x%d (كان %d)" % (k, v, base[k]))
    print("gate-gradients: %d مخالفة حالية، %d جديدة، %d زادت" % (len(hits), len(new), len(worse)))
    return 1 if (new or worse) else 0


if __name__ == "__main__":
    sys.exit(main())
