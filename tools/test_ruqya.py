import json, subprocess, sys, time, urllib.request, socket
import websocket

PORT = 8766; DBG = 9225
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT)], cwd='/workspace/jannat',
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
chrome = subprocess.Popen(['google-chrome', '--headless=new', '--no-sandbox', '--disable-gpu',
                           '--remote-debugging-port=%d' % DBG, '--user-data-dir=/tmp/chrome-rq3', 'about:blank'],
                          stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def wait(p):
    for _ in range(200):
        try:
            socket.create_connection(('127.0.0.1', p), 0.2).close(); return True
        except OSError:
            time.sleep(0.1)
    return False


try:
    wait(PORT); wait(DBG)
    t = json.loads(urllib.request.urlopen('http://127.0.0.1:%d/json' % DBG).read())
    ws = websocket.create_connection([x for x in t if x['type'] == 'page'][0]['webSocketDebuggerUrl'], timeout=30)
    i = [0]

    def send(m, **p):
        i[0] += 1; mid = i[0]
        ws.send(json.dumps({'id': mid, 'method': m, 'params': p}))
        while True:
            r = json.loads(ws.recv())
            if r.get('id') == mid:
                return r.get('result', {})

    def ev(expr):
        return send('Runtime.evaluate', returnByValue=True, expression=expr)['result'].get('value')

    send('Emulation.setDeviceMetricsOverride', width=390, height=844, deviceScaleFactor=2, mobile=True)
    send('Page.navigate', url='http://127.0.0.1:%d/ruqya.html' % PORT)
    time.sleep(2.5)

    out = {}
    out['colors'] = ev(r'''(function(){var g=function(s){var e=document.querySelector(s);return e?getComputedStyle(e).color:null};
      return {h2duas:g('#duas h2'), h2quran:g('#quran h2'), stepH3:g('.rq-stepb h3'), duaH3:g('.rq-dua h3'),
              cta:g('.rq-cta a'), play:g('.rq-play'), src:g('.rq-src')};})()''')

    # بحث بكلمة موجودة
    out['search_alfalaq'] = ev(r'''(function(){var q=document.getElementById('rqSearch');
      q.value='الفلق';q.dispatchEvent(new Event('input'));return 'ok'})()''')
    time.sleep(0.6)
    out['after_alfalaq'] = ev(r'''(function(){return {hits:document.getElementById('rqHits').textContent,
      visVerses:document.querySelectorAll('.rq-ay:not(.rq-hidden)').length,
      visDuas:document.querySelectorAll('.rq-dua:not(.rq-hidden)').length,
      visSurahs:document.querySelectorAll('.rq-surah:not(.rq-hidden)').length}})()''')

    # بحث بكلمة في دعاء
    ev(r'''(function(){var q=document.getElementById('rqSearch');q.value='جبريل';q.dispatchEvent(new Event('input'));})()''')
    time.sleep(0.6)
    out['after_jibril'] = ev(r'''(function(){return {hits:document.getElementById('rqHits').textContent,
      visVerses:document.querySelectorAll('.rq-ay:not(.rq-hidden)').length,
      visDuas:document.querySelectorAll('.rq-dua:not(.rq-hidden)').length}})()''')

    # مسح البحث + فلتر الأدعية
    ev(r'''(function(){var q=document.getElementById('rqSearch');q.value='';q.dispatchEvent(new Event('input'));})()''')
    time.sleep(0.5)
    out['cleared'] = ev(r'''(function(){return {visVerses:document.querySelectorAll('.rq-ay:not(.rq-hidden)').length,
      visDuas:document.querySelectorAll('.rq-dua:not(.rq-hidden)').length}})()''')
    ev(r'''(function(){document.querySelector('.rq-filter[data-f="duas"]').click();})()''')
    time.sleep(0.3)
    out['filter_duas'] = ev(r'''(function(){return {quranHidden:document.getElementById('quran').classList.contains('rq-hidden'),
      duasHidden:document.getElementById('duas').classList.contains('rq-hidden')}})()''')

    # فتح كل السور
    ev(r'''(function(){document.querySelector('.rq-filter[data-f="all"]').click();document.getElementById('rqToggleAll').click();})()''')
    time.sleep(0.3)
    out['toggle_all'] = ev(r'''(function(){return {open:document.querySelectorAll('.rq-surah[open]').length,
      total:document.querySelectorAll('.rq-surah').length,
      btn:document.getElementById('rqToggleAll').textContent}})()''')

    # البحث بلا نتيجة
    ev(r'''(function(){var q=document.getElementById('rqSearch');q.value='ززززز';q.dispatchEvent(new Event('input'));})()''')
    time.sleep(0.6)
    out['no_result'] = ev(r'''(function(){return {hits:document.getElementById('rqHits').textContent,
      visSurahs:document.querySelectorAll('.rq-surah:not(.rq-hidden)').length,
      visDuas:document.querySelectorAll('.rq-dua:not(.rq-hidden)').length}})()''')

    print(json.dumps(out, ensure_ascii=False, indent=1))
finally:
    chrome.terminate(); srv.terminate()
