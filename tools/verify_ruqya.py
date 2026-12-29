import json, os, re, subprocess, sys, time, urllib.request, socket
import websocket

ROOT = '/workspace/jannat'
PORT = 8770; DBG = 9228
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT)], cwd=ROOT,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
chrome = subprocess.Popen(['google-chrome', '--headless=new', '--no-sandbox', '--disable-gpu',
                           '--remote-debugging-port=%d' % DBG, '--user-data-dir=/tmp/chrome-rq6', 'about:blank'],
                          stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def wait(p):
    for _ in range(200):
        try:
            socket.create_connection(('127.0.0.1', p), 0.2).close(); return True
        except OSError:
            time.sleep(0.1)


report = {}
try:
    wait(PORT); wait(DBG)
    t = json.loads(urllib.request.urlopen('http://127.0.0.1:%d/json' % DBG).read())
    ws = websocket.create_connection([x for x in t if x['type'] == 'page'][0]['webSocketDebuggerUrl'], timeout=30)
    i = [0]; errs = []

    def send(m, **p):
        i[0] += 1; mid = i[0]
        ws.send(json.dumps({'id': mid, 'method': m, 'params': p}))
        while True:
            r = json.loads(ws.recv())
            if r.get('method') in ('Runtime.exceptionThrown', 'Log.entryAdded'):
                errs.append(json.dumps(r.get('params'))[:200])
            if r.get('id') == mid:
                return r.get('result', {})

    def ev(e):
        return send('Runtime.evaluate', returnByValue=True, expression=e)['result'].get('value')

    send('Runtime.enable'); send('Log.enable'); send('Page.enable')
    widths = {}
    for w in (320, 360, 390, 414, 768, 1280):
        send('Emulation.setDeviceMetricsOverride', width=w, height=800, deviceScaleFactor=1, mobile=w < 500)
        send('Page.navigate', url='http://127.0.0.1:%d/ruqya.html' % PORT)
        time.sleep(1.8)
        widths[w] = ev(r'''(function(){
          var de=document.documentElement, minF=999, wide=[];
          document.querySelectorAll('.wrap *').forEach(function(el){
            var cs=getComputedStyle(el);
            if(cs.display==='none'||cs.visibility==='hidden')return;
            if(el.textContent.trim()){var f=parseFloat(cs.fontSize); if(f&&f<minF)minF=f;}
            var r=el.getBoundingClientRect();
            if(r.width>0&&(r.right>innerWidth+1||r.left<-1))wide.push((el.className||el.tagName)+':'+Math.round(r.width));
          });
          return {scrollW:de.scrollWidth,innerW:innerWidth,minFont:minF,overflow:wide.slice(0,4)};})()''')
    report['widths'] = widths
    report['console'] = errs[:6]
    print(json.dumps(report, ensure_ascii=False, indent=1))
finally:
    chrome.terminate(); srv.terminate()

# فحص أن كل رابط حديث في البيانات موجود فعلًا في المستودع
d = json.load(open(os.path.join(ROOT, 'data', 'ruqya.json'), encoding='utf-8'))
bad = []
for k in ('steps', 'duas', 'adab'):
    for x in d[k]:
        p = x.get('path')
        if not p:
            continue
        f, _, frag = p.partition('#')
        full = os.path.join(ROOT, f.lstrip('/') + '.html')
        if not os.path.exists(full):
            bad.append(('missing file', p)); continue
        if 'id="%s"' % frag not in open(full, encoding='utf-8').read():
            bad.append(('missing anchor', p))
print('links checked, bad =', bad)
