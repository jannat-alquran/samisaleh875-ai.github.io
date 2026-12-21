import json,time,urllib.request,subprocess
import websocket
PORT=9234
def http(p): return json.loads(urllib.request.urlopen(f"http://127.0.0.1:{PORT}{p}",timeout=10).read().decode())
proc=subprocess.Popen(["google-chrome","--headless=new","--remote-debugging-port=%d"%PORT,"--user-data-dir=/tmp/cdpprofD","--no-first-run","--disable-gpu","--hide-scrollbars","about:blank"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
for i in range(40):
    try: http("/json/version"); break
    except Exception: time.sleep(0.5)
tabs=[t for t in http("/json/list") if t["type"]=="page"]
ws=websocket.create_connection(tabs[0]["webSocketDebuggerUrl"],timeout=60,max_size=100*1024*1024)
_id=[0]
def cmd(m,p=None):
    _id[0]+=1; mid=_id[0]; ws.send(json.dumps({"id":mid,"method":m,"params":p or {}}))
    while True:
        r=json.loads(ws.recv())
        if r.get("id")==mid: return r.get("result",{})
def ev(js): return cmd("Runtime.evaluate",{"expression":js,"returnByValue":True}).get("result",{}).get("value")
cmd("Page.enable"); cmd("Runtime.enable")
JS=r"""(function(){
 var els=[];
 var all=document.querySelectorAll('body *');
 for(var i=0;i<all.length;i++){var e=all[i];var cs=getComputedStyle(e);var r=e.getBoundingClientRect();
  if(cs.display==='none'||cs.visibility==='hidden'||parseFloat(cs.opacity)<0.1)continue;
  if(r.width<18||r.height<18)continue; if(r.bottom<0||r.top>160)continue;
  if(!(e.id||e.className))continue;
  if(e.children.length>3)continue;
  els.push({n:(e.id||('.'+String(e.className).split(' ')[0])).slice(0,24),r:[r.left,r.top,r.right,r.bottom]});}
 var bad=[];
 for(var i=0;i<els.length;i++)for(var j=i+1;j<els.length;j++){
   var a=els[i].r,b=els[j].r;
   var x=Math.min(a[2],b[2])-Math.max(a[0],b[0]),y=Math.min(a[3],b[3])-Math.max(a[1],b[1]);
   if(x>1&&y>1)bad.push(els[i].n+' x '+els[j].n+' = '+Math.round(x)+'x'+Math.round(y));}
 return JSON.stringify({n:els.length,bad:bad.slice(0,8),names:els.map(function(e){return e.n+'@'+Math.round(e.r[0])+'-'+Math.round(e.r[2])}).slice(0,12)});})()"""
B="https://samisaleh875-ai.github.io"
for w in [1024,1280,1366,1440,1920]:
    cmd("Emulation.setDeviceMetricsOverride",{"width":w,"height":900,"deviceScaleFactor":1,"mobile":False})
    for p in ["/","/quran/"]:
        cmd("Page.navigate",{"url":B+p}); time.sleep(3)
        print(w,p,ev(JS)[:520])
ws.close(); proc.terminate()
