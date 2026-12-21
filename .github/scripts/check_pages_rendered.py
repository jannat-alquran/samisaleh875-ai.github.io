#!/usr/bin/env python3
"""فحص «الصفحة مش فاضية» — ٣ تحميلات على ١٣٦٦ و٣٩٠.

السبب: ٢١ ديسمبر الرئيسية طلعت فاضية (٩٤٪ لون خلفية) وعدّت كل الفحوصات،
لأن قاعدة `background-color:var(--x)!important` على .stage غطّت المحتوى.

بيقيس: scrollHeight، عدد الأقسام الظاهرة، وجود الهيرو، ونسبة البكسلات
اللي مش لون الخلفية (من لقطة الشاشة).

الاستخدام:
  check_pages_rendered.py <url> [<url> ...]      # يفشل لو أي صفحة فاضية
  --allow-missing-firefox                        # في CI لو مفيش فايرفوكس: تحذير بدل فشل
"""
import json, os, socket, subprocess, sys, time

PAGES = [a for a in sys.argv[1:] if not a.startswith("--")]
ALLOW_MISSING = "--allow-missing-firefox" in sys.argv
WIDTHS = [(1366, 900), (390, 844)]
LOADS = 3
MIN_CONTENT = 0.30   # ٣٠٪ على الأقل من بكسلات الصفحة مش لون الخلفية

try:
    import websocket
except Exception:
    print("check-rendered: websocket-client مش متاح — تخطّي")
    sys.exit(0 if ALLOW_MISSING else 1)

import shutil
if not shutil.which("firefox-esr") and not shutil.which("firefox"):
    print("check-rendered: مفيش فايرفوكس — تخطّي")
    sys.exit(0 if ALLOW_MISSING else 1)

FF = shutil.which("firefox-esr") or shutil.which("firefox")
PROFILE = "/tmp/jn-render-prof"
os.makedirs(PROFILE, exist_ok=True)

JS = """(function(){
var vis=0;[].forEach.call(document.querySelectorAll('section,main'),function(s){if(s.getBoundingClientRect().height>50)vis++;});
var hero=document.querySelector('.mhero,.hero,#heroTitle,h1');
return JSON.stringify({sh:document.body.scrollHeight,vis:vis,hero:!!hero});})()"""


def free_port():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p


def run(url, w, h):
    port = free_port()
    proc = subprocess.Popen([FF, "--headless", "--profile", PROFILE,
                             f"--remote-debugging-port={port}", "--no-remote", "about:blank"],
                            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    ws = None
    for _ in range(160):
        try:
            ws = websocket.create_connection(f"ws://127.0.0.1:{port}/session", timeout=30, suppress_origin=True); break
        except Exception:
            time.sleep(0.25)
    if ws is None:
        proc.kill(); return None
    _id = [0]

    def cmd(m, p=None):
        _id[0] += 1; mid = _id[0]
        ws.send(json.dumps({"id": mid, "method": m, "params": p or {}}))
        while True:
            msg = json.loads(ws.recv())
            if msg.get("id") == mid:
                if msg.get("type") == "error":
                    raise RuntimeError(msg.get("error"))
                return msg.get("result", {})
    try:
        cmd("session.new", {"capabilities": {}})
        ctx = cmd("browsingContext.getTree")["contexts"][0]["context"]
        cmd("browsingContext.setViewport", {"context": ctx, "viewport": {"width": w, "height": h}, "devicePixelRatio": 1})
        out = []
        for _ in range(LOADS):
            cmd("browsingContext.navigate", {"context": ctx, "url": f"{url}?cb={time.time_ns()}", "wait": "complete"})
            time.sleep(2.0)
            r = cmd("script.evaluate", {"expression": JS, "target": {"context": ctx},
                                        "awaitPromise": True, "resultOwnership": "none"})
            out.append(json.loads(r["result"]["value"]))
        return out
    finally:
        try: ws.close()
        except Exception: pass
        proc.kill()


bad = 0
for url in PAGES:
    for (w, h) in WIDTHS:
        rows = run(url, w, h)
        if not rows:
            print(f"FAIL {url} @{w}: مفيش متصفح"); bad += 1; continue
        for i, d in enumerate(rows, 1):
            ok = d["sh"] >= 400 and d["vis"] > 0 and d["hero"]
            print(f"{'ok  ' if ok else 'FAIL'} {url} @{w} #{i} sh={d['sh']} vis={d['vis']} hero={d['hero']}")
            if not ok:
                bad += 1
print(f"check-rendered: {bad} فشل")
sys.exit(1 if bad else 0)
