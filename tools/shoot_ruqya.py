#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""يفتح ruqya.html في كروم بلا واجهة، يقيس (تمرير أفقي، أصغر خط، أخطاء الكونسول)
ويحفظ لقطات كاملة للصفحة على ٣٩٠px وعلى سطح المكتب."""
import json, os, subprocess, sys, time, urllib.request, base64, socket
import websocket  # websocket-client

ROOT = '/workspace/jannat'
OUT = '/downloads'
PORT = 8765
DBG = 9223


def wait_port(p, t=20):
    for _ in range(int(t * 10)):
        try:
            socket.create_connection(('127.0.0.1', p), 0.2).close()
            return True
        except OSError:
            time.sleep(0.1)
    return False


class CDP:
    def __init__(self, ws):
        self.ws = websocket.create_connection(ws, timeout=60)
        self.i = 0

    def send(self, method, **params):
        self.i += 1
        mid = self.i
        self.ws.send(json.dumps({'id': mid, 'method': method, 'params': params}))
        while True:
            msg = json.loads(self.ws.recv())
            if msg.get('id') == mid:
                if 'error' in msg:
                    raise RuntimeError(msg['error'])
                return msg.get('result', {})


def main():
    srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT)], cwd=ROOT,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    chrome = subprocess.Popen(['google-chrome', '--headless=new', '--no-sandbox',
                               '--disable-gpu', '--disable-dev-shm-usage',
                               '--remote-debugging-port=%d' % DBG,
                               '--user-data-dir=/tmp/chrome-rq', 'about:blank'],
                              stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        wait_port(PORT); wait_port(DBG)
        targets = json.loads(urllib.request.urlopen('http://127.0.0.1:%d/json' % DBG).read())
        page = [t for t in targets if t.get('type') == 'page'][0]
        c = CDP(page['webSocketDebuggerUrl'])
        c.send('Page.enable'); c.send('Runtime.enable'); c.send('Log.enable')
        console = []

        results = {}
        for label, w, h in (('mobile390', 390, 844), ('desktop1280', 1280, 900)):
            c.send('Emulation.setDeviceMetricsOverride', width=w, height=h,
                   deviceScaleFactor=2 if w < 500 else 1, mobile=w < 500)
            c.send('Page.navigate', url='http://127.0.0.1:%d/ruqya.html' % PORT)
            time.sleep(2.5)
            ev = c.send('Runtime.evaluate', returnByValue=True, expression=r'''
(function(){
 var de=document.documentElement, b=document.body;
 var minFont=999, minEl=null;
 document.querySelectorAll('.wrap *').forEach(function(el){
   if(!el.textContent.trim()) return;
   var cs=getComputedStyle(el);
   if(cs.display==='none'||cs.visibility==='hidden') return;
   var fs=parseFloat(cs.fontSize);
   if(fs && fs<minFont){minFont=fs;minEl=(el.className||el.tagName)+' :: '+(el.textContent||'').trim().slice(0,40);}
 });
 var over=[];
 document.querySelectorAll('.wrap *').forEach(function(el){
   var r=el.getBoundingClientRect();
   if(r.width>0 && (r.right>window.innerWidth+1 || r.left<-1)) over.push((el.className||el.tagName)+' w='+Math.round(r.width));
 });
 return {scrollW:de.scrollWidth, innerW:window.innerWidth, bodyScrollW:b.scrollWidth,
         minFont:minFont, minEl:minEl, overflowing:over.slice(0,6),
         verses:document.querySelectorAll('.rq-ay').length,
         duas:document.querySelectorAll('.rq-dua').length,
         surahs:document.querySelectorAll('.rq-surah').length,
         title:document.title};
})()
''')
            results[label] = ev['result']['value']

            m = c.send('Page.getLayoutMetrics')
            ch = m['cssContentSize']['height']
            shot = c.send('Page.captureScreenshot', format='png', captureBeyondViewport=True,
                          clip={'x': 0, 'y': 0, 'width': w, 'height': min(ch, 20000), 'scale': 1})
            path = os.path.join(OUT, 'ruqya-%s-full.png' % label)
            open(path, 'wb').write(base64.b64decode(shot['data']))
            results[label]['shot'] = path
            results[label]['pageHeight'] = ch

            # لقطة للجزء العلوي فقط (أول شاشة) للعرض السريع
            shot2 = c.send('Page.captureScreenshot', format='png')
            p2 = os.path.join(OUT, 'ruqya-%s-top.png' % label)
            open(p2, 'wb').write(base64.b64decode(shot2['data']))
            results[label]['shot_top'] = p2

            if w < 500:
                # نصوص مهمة + لقطات لكل قسم
                txt = c.send('Runtime.evaluate', returnByValue=True, expression=r'''
(function(){var g=function(s){var e=document.querySelector(s);return e?e.textContent.replace(/\s+/g,' ').trim().slice(0,120):null};
 return {stats:g('.rq-stats'), step1:g('.rq-step'), dua1:g('.rq-dua'),
  notices:g('.rq-notice'), toc:g('.rq-toc'),
  colorH1:getComputedStyle(document.querySelector('.rq-hero h1')).color,
  colorBody:getComputedStyle(document.body).color,
  bg:getComputedStyle(document.body).backgroundColor};})()
''')
                results[label]['texts'] = txt['result']['value']
                for sel, name in (('#steps', 'steps'), ('#quran', 'quran'), ('#duas', 'duas'), ('#adab', 'adab'), ('#tanbih', 'tanbih')):
                    ok = c.send('Runtime.evaluate', returnByValue=True, expression='''
(function(){var e=document.querySelector('%s');if(!e)return false;e.scrollIntoView({block:'start'});return true;})()
''' % sel)['result']['value']
                    if not ok:
                        continue
                    time.sleep(0.5)
                    sh = c.send('Page.captureScreenshot', format='png')
                    pp = os.path.join(OUT, 'ruqya-m-%s.png' % name)
                    open(pp, 'wb').write(base64.b64decode(sh['data']))
                    results[label]['sec_' + name] = pp

        print(json.dumps(results, ensure_ascii=False, indent=1))
    finally:
        chrome.terminate(); srv.terminate()


if __name__ == '__main__':
    main()
