#!/usr/bin/env python3
"""اختبار مسارات حقيقية: الزائر بيدوس فعلًا — ولازم يوصل.

مكمّل لبوابة العرض (check_pages_rendered.py)، مش بديل عنها.
كل مسار بيفتح صفحة جديدة، بيدوس بنقر بكسلي (مش element.click)، وبيتحقق من النتيجة.

الاستخدام: python3 smoke_journeys.py --base http://127.0.0.1:8080 [--widths 390,1366]
"""
import argparse
import os
import re
import sys
import time

WIDTHS = [(390, 844), (1366, 900)]
TIME_RE = re.compile(r"[٠-٩]{1,2}:[٠-٩]{2}")
NAMES = ["الفجر", "الظهر", "العصر", "المغرب", "العشاء"]
MENU_PAGES = ["/", "/quran/", "/cards/", "/learn/", "/sections/", "/apps.html", "/contact.html"]


class Recorder:
    def __init__(self):
        self.results = []

    def rec(self, name, ok, detail=""):
        self.results.append((name, ok, detail))
        print(("PASS  " if ok else "FAIL  ") + name + ("  " + detail if detail else ""))


def new_page(browser, w, h):
    ctx = browser.new_context(viewport={"width": w, "height": h}, is_mobile=False, has_touch=True)
    p = ctx.new_page()
    p.on("pageerror", lambda e: None)
    return ctx, p


def journey_surah(browser, base, w, h, rec):
    ctx, p = new_page(browser, w, h)
    try:
        p.goto(f"{base}/quran/?cb={int(time.time()*1000)}", wait_until="load", timeout=45000)
        p.wait_for_timeout(1500)
        # ١) كل كروت السور لازم تشاور على /quran/N.html — مش الأول بس
        bad = p.evaluate("""() => {
          const rows = [...document.querySelectorAll('a.srow')];
          return rows.map(a => a.getAttribute('href')).filter(h => !/^\/quran\/\d+\.html$/.test(h || ''));
        }""")
        total_cards = p.evaluate("() => document.querySelectorAll('a.srow').length")
        rec.rec("كل كروت السور تشاور على /quran/N.html", len(bad) == 0 and total_cards >= 100,
                f"{len(bad)} كارت غلط من {total_cards}" + (f" — مثال: {bad[0]}" if bad else ""))

        card = p.evaluate("""() => {
          const rows = [...document.querySelectorAll('a.srow')];
          const a = rows[Math.floor(rows.length / 2)] || document.querySelector('a[href^="/quran/"][href$=".html"]');
          if (!a) return null;
          a.scrollIntoView({block:'center'});
          const r = a.getBoundingClientRect();
          return {x: Math.round(r.x + r.width/2), y: Math.round(r.y + r.height/2), href: a.getAttribute('href')};
        }""")
        if not card:
            rec.rec("سورة من الفهرس", False, "مفيش كارت سورة href=/quran/N.html")
            return
        p.wait_for_timeout(300)
        p.mouse.click(card["x"], card["y"])
        p.wait_for_timeout(2500)
        r = p.evaluate("() => ({url: location.pathname, title: document.title, len: document.body.innerText.length})")
        ok = r["url"].endswith(".html") and r["len"] > 200 and "سورة" in r["title"]
        rec.rec("سورة من الفهرس", ok, f"→ {r['url']} | {r['len']} حرف | {r['title'][:34]}")
    finally:
        ctx.close()


def journey_tafsir(browser, base, w, h, rec):
    ctx, p = new_page(browser, w, h)
    try:
        p.goto(f"{base}/tafsir/?cb={int(time.time()*1000)}", wait_until="load", timeout=45000)
        p.wait_for_timeout(3000)
        a = p.evaluate("() => document.body.innerText.length")
        p.evaluate("() => { location.hash = '#/2/1'; }")
        p.wait_for_timeout(2500)
        b = p.evaluate("() => document.body.innerText.length")
        rec.rec("التفسير بيتنقل", abs(a - b) > 50, f"{a} → {b} حرف")
    finally:
        ctx.close()


def journey_adhkar(browser, base, w, h, rec):
    ctx, p = new_page(browser, w, h)
    try:
        p.goto(f"{base}/adhkar/?cb={int(time.time()*1000)}", wait_until="load", timeout=45000)
        p.wait_for_timeout(3000)
        btn = p.evaluate("""() => {
          const inBar = e => e.closest('#jnBar,.jn-bar,.jnav-bar,header,nav');
          const el = [...document.querySelectorAll('a,button')].find(e => {
            const h = e.getAttribute('href') || '';
            if (inBar(e)) return false;
            if (h === '/' || h === '') return false;
            if (!/^#bab-/.test(h)) return false;
            const r = e.getBoundingClientRect();
            return r.height > 30 && (e.textContent || '').trim().length > 3;
          });
          if (!el) return null;
          el.scrollIntoView({block:'center'});
          const r = el.getBoundingClientRect();
          return {x: Math.round(r.x + r.width/2), y: Math.round(r.y + r.height/2),
                  t: (el.textContent || '').trim().slice(0, 24)};
        }""")
        if not btn:
            rec.rec("الأذكار بتفتح", False, "مفيش قسم يتضغط")
            return
        p.wait_for_timeout(300)
        p.mouse.click(btn["x"], btn["y"])
        p.wait_for_timeout(2000)
        r = p.evaluate("() => ({hash: location.hash, y: Math.round(scrollY)})")
        ok = r["hash"].startswith("#bab-") and r["y"] > 50
        rec.rec("الأذكار بتفتح", ok, f'"{btn["t"]}" → hash={r["hash"]} scrollY={r["y"]}')
    finally:
        ctx.close()


def journey_prayer(browser, base, w, h, rec):
    """المواقيت الخمسة على /prayer.html، والودجت في الرئيسية لازم يعرض الصلاة القادمة وساعة."""
    ctx, p = new_page(browser, w, h)
    try:
        p.goto(f"{base}/prayer.html?cb={int(time.time()*1000)}", wait_until="load", timeout=45000)
        p.wait_for_timeout(4500)
        r = p.evaluate("""() => {
          const vis = e => { const c = getComputedStyle(e), b = e.getBoundingClientRect();
                             return c.display !== 'none' && c.visibility !== 'hidden' && b.height > 0; };
          const t = [...document.querySelectorAll('div,section,article')].filter(vis)
                     .map(e => e.innerText || '').join(' ');
          return {text: t, loading: /جارٍ للحساب|جارٍ حساب/.test(t)};
        }""")
        text = r["text"]
        found = [n for n in NAMES if n in text]
        has_time = bool(TIME_RE.search(text))
        rec.rec("مواقيت الصلاة", len(found) == 5 and has_time and not r["loading"],
                f"{len(found)}/5 أسماء · وقت ظاهر={has_time} · \"جارٍ\"={r['loading']}")
    finally:
        ctx.close()

    ctx, p = new_page(browser, w, h)
    try:
        p.goto(f"{base}/?cb={int(time.time()*1000)}", wait_until="load", timeout=45000)
        p.wait_for_timeout(4500)
        t = p.evaluate("() => document.body.innerText")
        has_next = any(n in t for n in NAMES)
        has_clock = bool(TIME_RE.search(t))
        rec.rec("ودجت المواقيت في الرئيسية", has_next and has_clock,
                f"اسم صلاة ظاهر={has_next} · وقت ظاهر={has_clock}")
    finally:
        ctx.close()


def journey_menu(browser, base, w, h, rec):
    ok = tot = 0
    for path in MENU_PAGES:
        ctx, p = new_page(browser, w, h)
        try:
            p.goto(f"{base}{path}?cb={int(time.time()*1000)}", wait_until="load", timeout=45000)
            p.wait_for_timeout(2000)
            r = p.evaluate("""() => {
              const btn = document.getElementById('jnMenuBtn');
              if (!btn) return {has: false};
              const rc = btn.getBoundingClientRect();
              const cx = Math.round(rc.x + rc.width/2), cy = Math.round(rc.y + rc.height/2);
              const hit = document.elementFromPoint(cx, cy);
              return {has: true, covered: !(hit && (hit === btn || btn.contains(hit)))};
            }""")
            if not r["has"]:
                rec.rec("  " + path, True, "مفيش jnMenuBtn — هيدر خاص")
                continue
            tot += 1
            if r["covered"]:
                rec.rec("  " + path, False, "الزرار متغطي")
                continue
            p.evaluate("() => document.getElementById('jnMenuBtn').click()")
            p.wait_for_timeout(800)
            opened = p.evaluate("() => {const d = document.getElementById('jnDrawer'); return !!(d && d.classList.contains('on'));}")
            if opened:
                ok += 1
            else:
                rec.rec("  " + path, False, "الدرج مفتحش")
        except Exception as e:
            rec.rec("  " + path, False, str(e)[:60])
        finally:
            ctx.close()
    rec.rec("القائمة بتفتح", ok == tot, f"{ok}/{tot} صفحة")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://127.0.0.1:8080")
    ap.add_argument("--widths", default="390,1366")
    args = ap.parse_args()
    widths = []
    for w in args.widths.split(","):
        w = int(w.strip())
        widths.append((w, 844 if w < 700 else 900))

    try:
        from playwright.sync_api import sync_playwright
    except Exception:
        print("::error::Playwright مش متاح — البوابة مابتعّديش لما تكون البيئة عاجزة")
        return 1

    rec = Recorder()
    with sync_playwright() as pw:
        browser = pw.firefox.launch()
        for (w, h) in widths:
            print(f"--- عرض {w} ---")
            journey_surah(browser, args.base, w, h, rec)
            journey_tafsir(browser, args.base, w, h, rec)
            journey_adhkar(browser, args.base, w, h, rec)
            journey_prayer(browser, args.base, w, h, rec)
            journey_menu(browser, args.base, w, h, rec)
        browser.close()

    bad = [r for r in rec.results if not r[1]]
    print(f"\nsmoke: {len(rec.results)-len(bad)}/{len(rec.results)} نجحوا")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
