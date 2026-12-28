# -*- coding: utf-8 -*-
"""فحص ملفات علامات التجويد قبل النشر.

يرفض: ملفًا ناقصًا أو لا يفتح، مخططًا خاطئًا، آية خارج نطاق سورتها،
أو فهرس حرف خارج نص الآية (وهو أخطرها: النقطة تقع في مكان غلط).

الاستخدام:  python3 tools/validate-tajweed-marks.py [مجلد البيانات]
الخروج: 0 لو سليم، 1 لو فيه أي خطأ.
"""
import json, os, sys, unicodedata, collections

KEYS = {'ghunna','ikhfa','qalqala','idgham_no_ghunna','idgham_shafawi','ikhfa_shafawi','iqlab'}
SKIP_EXTRA = '\u0640\u06DE\u06E9\u06E5\u06E6'   # تطويل · بداية حزب · سجدة · واو/ياء صغيرة

def letters(text):
    """[(حرف, علاماته)] — نفس تعريف الواجهة: تجاهل المسافات والعلامات والتطويل."""
    out, i = [], 0
    while i < len(text):
        ch = text[i]
        if ch.isspace() or ch in SKIP_EXTRA or unicodedata.category(ch) == 'Mn':
            i += 1; continue
        j = i + 1
        while j < len(text) and (text[j] in SKIP_EXTRA or unicodedata.category(text[j]) == 'Mn'):
            j += 1
        out.append((ch, text[i+1:j])); i = j
    return out

def main(data_dir):
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    src = os.path.join(root, 'quran-uthmani.txt')
    if not os.path.exists(src):
        print('لا أجد quran-uthmani.txt بجوار أدوات الفحص'); return 2
    ours = {}
    for line in open(src, encoding='utf-8'):
        p = line.rstrip('\n').split('|')
        if len(p) < 3: continue
        ours[(int(p[0]), int(p[1]))] = '|'.join(p[2:])
    vc = {}
    for (s, a) in ours: vc[s] = max(vc.get(s, 0), a)
    errs = collections.Counter(); tot = 0; rows = []
    for s in range(1, 115):
        f = os.path.join(data_dir, '%d.json' % s)
        if not os.path.exists(f):
            errs['ملف ناقص'] += 1; rows.append((s, vc.get(s, 0), 0, 'ملف ناقص')); continue
        try:
            d = json.load(open(f, encoding='utf-8'))
        except Exception:
            errs['JSON لا يفتح'] += 1; rows.append((s, vc.get(s, 0), 0, 'JSON لا يفتح')); continue
        if not isinstance(d, dict):
            errs['مخطط خاطئ'] += 1; continue
        n = bad = 0
        for k, v in d.items():
            try: a = int(k)
            except ValueError:
                errs['مفتاح غير رقمي'] += 1; bad += 1; continue
            if a < 1 or a > vc.get(s, 0):
                errs['آية خارج المدى'] += 1; bad += 1; continue
            L = letters(ours[(s, a)]); n += len(v)
            for item in v:
                if not (isinstance(item, list) and len(item) == 2 and isinstance(item[0], int) and item[1] in KEYS):
                    errs['مخطط خاطئ'] += 1; bad += 1; continue
                i = item[0]
                if i < 0 or i >= len(L):
                    errs['فهرس حرف خارج النص'] += 1; bad += 1
        tot += n
        rows.append((s, vc.get(s, 0), n, 'سليم' if bad == 0 else '%d خطأ' % bad))
    print(json.dumps({'total': tot, 'errors': dict(errs), 'files': len(rows)}, ensure_ascii=False))
    for s, a, n, st in rows:
        if st != 'سليم': print('سورة %d: %d آية · %d موضع · %s' % (s, a, n, st))
    return 0 if not errs else 1

if __name__ == '__main__':
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'data', 'tajweed')))
