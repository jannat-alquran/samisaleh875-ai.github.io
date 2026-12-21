#!/usr/bin/env python3
"""فحص «الصفحة مش فاضية» — ٣ تحميلات على ١٣٦٦ و٣٩٠، بفايرفوكس.

بيشتغل بـPlaywright (فايرفوكس بتاعه) — لأن firefox-esr مش متاح على ubuntu-latest.
لو Playwright مش متاح، بيرجع فشل — البوابة مابتعّديش لما البيئة عاجزة.

بيقيس: scrollHeight، عدد الأقسام الظاهرة، وجود الهيرو.
"""
import sys

PAGES = [a for a in sys.argv[1:] if not a.startswith("-")]
LOADS = 3
WIDTHS = [(1366, 900), (390, 844)]
MIN_HEIGHT = 400

try:
    from playwright.sync_api import sync_playwright
except Exception:
    print("::error::Playwright مش متاح — البيئة مش قادرة تفحص")
    sys.exit(1)

JS = """() => {
  let vis = 0;
  document.querySelectorAll('section,main').forEach(s => {
    if (s.getBoundingClientRect().height > 50) vis++;
  });
  const hero = document.querySelector('.mhero,.hero,#heroTitle,h1');
  return {sh: document.body.scrollHeight, vis: vis, hero: !!hero};
}"""

bad = 0
with sync_playwright() as pw:
    browser = pw.firefox.launch()
    for url in PAGES:
        for (w, h) in WIDTHS:
            page = browser.new_page(viewport={"width": w, "height": h})
            for i in range(LOADS):
                try:
                    page.goto(f"{url}?cb={i}-{w}", wait_until="load", timeout=45000)
                    page.wait_for_timeout(2000)
                    d = page.evaluate(JS)
                except Exception as e:
                    print(f"FAIL {url} @{w} #{i+1}: {str(e)[:90]}")
                    bad += 1
                    continue
                ok = d["sh"] >= MIN_HEIGHT and d["vis"] > 0 and d["hero"]
                print(f"{'ok  ' if ok else 'FAIL'} {url} @{w} #{i+1} sh={d['sh']} vis={d['vis']} hero={d['hero']}")
                if not ok:
                    bad += 1
            page.close()
    browser.close()

print(f"check-rendered: {bad} فشل")
sys.exit(1 if bad else 0)
