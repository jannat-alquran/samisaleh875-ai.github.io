#!/usr/bin/env python3
"""بوابة العرض: فحص بصري حقيقي لعيّنة معلنة من صفحات جَنَّة بفايرفوكس.

بتشتغل بـPlaywright (فايرفوكس بتاعه) لأن firefox-esr مش متاح على ubuntu-latest.
لو Playwright مش متاح، بترجع فشل — البوابة مابتعّديش لما تكون البيئة عاجزة.

الفحص لكل صفحة على عرضين (١٣٦٦ و٣٩٠):
  1. الصفحة مش فاضية: scrollHeight + عناصر ظاهرة + وجود عنوان.
  2. مفيش سحب أفقي: scrollWidth <= innerWidth + 1
  3. صفر أخطاء كونسول (console.error) وصفر pageerror.
لقطة شاشة بتتحفظ مع كل فشل في مجلد المخرجات (artifact في الـCI).

الاستخدام:
  python3 check_pages_rendered.py --base http://127.0.0.1:8080 --out render-artifacts [مسار ...]
"""
import argparse
import os
import sys

# العيّنة المعلنة: الرئيسية + الـ١٣ صفحة + ٢٠ صفحة بالاسم
SAMPLE = [
    "/",
    # الـ١٣
    "/quran/", "/terms.html", "/radio.html", "/apps.html", "/kids.html", "/lib.html",
    "/ruqya.html", "/tasbeeh.html", "/contact.html", "/copyright.html", "/privacy.html",
    "/cards/", "/khaled-mohamed-khaled/",
    # ٢٠ بالاسم
    "/quran/1.html", "/tafsir.html", "/adhkar.html", "/hadith.html", "/prayer.html",
    "/search.html", "/v4/", "/about/", "/qurra/", "/qiraat/", "/cards/copyright.html",
    "/app/", "/quran/2.html", "/quran/50.html", "/quran/112.html", "/quran/114.html",
    "/quran/36.html", "/about/index.html", "/v4/index.html", "/quran/67.html",
]

WIDTHS = [(1366, 900), (390, 844)]
MIN_HEIGHT = 400

JS = """() => {
  let vis = 0;
  document.querySelectorAll('section,main').forEach(s => {
    if (s.getBoundingClientRect().height > 50) vis++;
  });
  const hero = document.querySelector('.mhero,.hero,#heroTitle,h1');
  const de = document.documentElement;
  return {
    sh: document.body.scrollHeight,
    vis: vis,
    hero: !!hero,
    sw: de.scrollWidth,
    cw: de.clientWidth,
    iw: window.innerWidth
  };
}"""


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://127.0.0.1:8080")
    ap.add_argument("--out", default="render-artifacts")
    ap.add_argument("paths", nargs="*")
    args = ap.parse_args()

    try:
        from playwright.sync_api import sync_playwright
    except Exception:
        print("::error::Playwright مش متاح — البيئة مش قادرة تفحص")
        return 1

    paths = args.paths or SAMPLE
    os.makedirs(args.out, exist_ok=True)
    bad = 0
    checked = 0

    with sync_playwright() as pw:
        browser = pw.firefox.launch()
        for path in paths:
            url = args.base.rstrip("/") + "/" + path.lstrip("/")
            for (w, h) in WIDTHS:
                checked += 1
                page = browser.new_page(viewport={"width": w, "height": h})
                errors = []

                def _on_console(m, bucket=errors):
                    """أخطاء الشبكة الخارجية (API/خطوط مش متاحة في الـCI) مش عيب في الصفحة."""
                    if m.type != "error":
                        return
                    t = m.text or ""
                    noise = ("Failed to load", "downloadable font", "NS_ERROR",
                             "NetworkError", "net::", "ERR_", "the server responded with a status of",
                             "Content-Security-Policy")
                    if any(n in t for n in noise):
                        return
                    bucket.append("console:" + t[:120])

                page.on("console", _on_console)
                page.on("pageerror", lambda e: errors.append("pageerror:" + str(e)[:120]))
                tag = f"{path} @{w}"
                try:
                    page.goto(f"{url}?cb={os.getpid()}-{w}", wait_until="load", timeout=45000)
                    page.wait_for_timeout(1200)
                    d = page.evaluate(JS)
                except Exception as e:
                    print(f"FAIL {tag}: {str(e)[:110]}")
                    bad += 1
                    shot = os.path.join(args.out, f"{abs(hash(tag)) % 10**8}.png")
                    try:
                        page.screenshot(path=shot, full_page=False)
                        print(f"     لقطة: {shot}")
                    except Exception:
                        pass
                    page.close()
                    continue

                problems = []
                if d["sh"] < MIN_HEIGHT:
                    problems.append(f"صفحة قصيرة sh={d['sh']}")
                if d["vis"] == 0:
                    problems.append("مفيش عناصر ظاهرة")
                if not d["hero"]:
                    problems.append("مفيش عنوان")
                if d["sw"] > d["iw"] + 1:
                    problems.append(f"سحب أفقي sw={d['sw']} > iw={d['iw']}")
                if errors:
                    problems.append(f"{len(errors)} خطأ كونسول: {errors[0]}")

                if problems:
                    bad += 1
                    print(f"FAIL {tag}: " + " · ".join(problems))
                    shot = os.path.join(args.out, f"{abs(hash(tag)) % 10**8}.png")
                    try:
                        page.screenshot(path=shot, full_page=True)
                        print(f"     لقطة: {shot}")
                    except Exception:
                        pass
                else:
                    print(f"ok   {tag} sh={d['sh']} vis={d['vis']} sw={d['sw']}/{d['iw']}")
                page.close()
        browser.close()

    print(f"check-rendered: فحص {checked} حالة — {bad} فشل")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
