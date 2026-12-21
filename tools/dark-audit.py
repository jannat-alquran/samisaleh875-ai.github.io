#!/usr/bin/env python3
"""Jannat dark-theme + contrast audit in real Firefox (WebDriver BiDi).

usage: audit.py URLS_FILE OUT.json [width]
URLS_FILE: one absolute URL per line.
Writes a JSON list: {url, lightBg:[{sel,bg,area}], lowContrast:[{sel,fg,bg,ratio,text}]}
"""
import base64, json, os, subprocess, sys, time, socket
import websocket

URLS = [u.strip() for u in open(sys.argv[1]) if u.strip()]
OUT = sys.argv[2]
W = int(sys.argv[3]) if len(sys.argv) > 3 else 1366
H = 900

AUDIT_JS = r"""
(() => {
  const lum = (r,g,b) => { const f = c => { c/=255; return c<=0.03928 ? c/12.92 : Math.pow((c+0.055)/1.055,2.4); };
    return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b); };
  const parse = s => { const m = (s||'').match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/);
    return m ? {r:+m[1],g:+m[2],b:+m[3],a:m[4]===undefined?1:+m[4]} : null; };
  const sel = el => { let s = el.tagName.toLowerCase();
    if (el.id) s += '#' + el.id;
    if (el.className && typeof el.className === 'string') s += '.' + el.className.trim().split(/\s+/).slice(0,2).join('.');
    return s; };
  const effBg = el => { let e = el;
    while (e) { const c = parse(getComputedStyle(e).backgroundColor);
      if (c && c.a > 0.5) return c; e = e.parentElement; }
    return {r:255,g:255,b:255,a:1}; };
  const light = [], lowc = [];
  const seen = new Set();
  document.querySelectorAll('body *').forEach(el => {
    const s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return;
    const r = el.getBoundingClientRect();
    if (r.width * r.height < 2500) return;
    const bg = parse(s.backgroundColor);
    if (bg && bg.a > 0.5) {
      const L = lum(bg.r,bg.g,bg.b);
      if (L > 0.6) { const k = sel(el)+'|'+s.backgroundColor; if (!seen.has(k)) { seen.add(k);
        light.push({sel: sel(el), bg: s.backgroundColor, lum: +L.toFixed(2), area: Math.round(r.width*r.height)}); } }
    }
    // text contrast: element with its own direct text
    const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1);
    if (!own) return;
    const fg = parse(s.color); if (!fg) return;
    const b2 = effBg(el);
    const L1 = lum(fg.r,fg.g,fg.b), L2 = lum(b2.r,b2.g,b2.b);
    const ratio = (Math.max(L1,L2)+0.05)/(Math.min(L1,L2)+0.05);
    if (ratio < 4.5) { const k2 = sel(el)+'|'+s.color;
      if (!seen.has(k2)) { seen.add(k2);
        lowc.push({sel: sel(el), fg: s.color, bg: 'rgb('+b2.r+','+b2.g+','+b2.b+')',
          ratio: +ratio.toFixed(2), text: (el.textContent||'').trim().slice(0,40)}); } }
  });
  return JSON.stringify({light: light.slice(0,25), lowContrast: lowc.slice(0,25),
    nLight: light.length, nLow: lowc.length});
})()
"""

PROFILE = "/tmp/ffbidi-prof"
os.makedirs(PROFILE, exist_ok=True)


def free_port():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p


PORT = free_port()
proc = subprocess.Popen(["firefox-esr", "--headless", "--profile", PROFILE,
                         f"--remote-debugging-port={PORT}", "--no-remote", "about:blank"],
                        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
ws = None
for _ in range(160):
    try:
        ws = websocket.create_connection(f"ws://127.0.0.1:{PORT}/session", timeout=30, suppress_origin=True)
        break
    except Exception:
        time.sleep(0.25)
if ws is None:
    print("FAIL: no bidi endpoint"); proc.kill(); sys.exit(1)

_id = [0]


def cmd(method, params=None):
    _id[0] += 1
    mid = _id[0]
    ws.send(json.dumps({"id": mid, "method": method, "params": params or {}}))
    while True:
        msg = json.loads(ws.recv())
        if msg.get("id") == mid:
            if msg.get("type") == "error":
                raise RuntimeError(f"{method}: {msg.get('error')} {msg.get('message')}")
            return msg.get("result", {})


results = []
try:
    cmd("session.new", {"capabilities": {}})
    CTX = cmd("browsingContext.getTree")["contexts"][0]["context"]
    cmd("browsingContext.setViewport", {"context": CTX, "viewport": {"width": W, "height": H}, "devicePixelRatio": 1})
    for u in URLS:
        try:
            cmd("browsingContext.navigate", {"context": CTX, "url": u, "wait": "complete"})
            time.sleep(1.6)
            # scroll once to trigger lazy content, then back
            cmd("script.evaluate", {"expression": "window.scrollTo(0,600)", "target": {"context": CTX},
                                    "awaitPromise": False, "resultOwnership": "none"})
            time.sleep(0.5)
            cmd("script.evaluate", {"expression": "window.scrollTo(0,0)", "target": {"context": CTX},
                                    "awaitPromise": False, "resultOwnership": "none"})
            time.sleep(0.4)
            r = cmd("script.evaluate", {"expression": AUDIT_JS, "target": {"context": CTX},
                                        "awaitPromise": True, "resultOwnership": "none"})
            val = r.get("result", {}).get("value")
            d = json.loads(val) if isinstance(val, str) else (val or {})
            d["url"] = u
            d["ok"] = True
        except Exception as e:
            d = {"url": u, "ok": False, "err": str(e)[:120]}
        results.append(d)
        print(f"{u} light={d.get('nLight','-')} lowc={d.get('nLow','-')}", flush=True)
finally:
    try:
        ws.close()
    except Exception:
        pass
    proc.kill()

json.dump(results, open(OUT, "w"), ensure_ascii=False, indent=1)
print("WROTE", OUT, len(results))
