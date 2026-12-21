import json,time,urllib.request,subprocess,sys
import websocket
PORT=9232
def http(p): return json.loads(urllib.request.urlopen(f"http://127.0.0.1:{PORT}{p}",timeout=10).read().decode())
proc=subprocess.Popen(["google-chrome","--headless=new","--remote-debugging-port=%d"%PORT,"--user-data-dir=/tmp/cdpprofB","--no-first-run","--disable-gpu","--hide-scrollbars","about:blank"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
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
 function lum(c){var m=c.match(/[\d.]+/g);if(!m)return null;var v=m.slice(0,3).map(function(x){x=parseFloat(x)/255;return x<=0.03928?x/12.92:Math.pow((x+0.055)/1.055,2.4)});return 0.2126*v[0]+0.7152*v[1]+0.0722*v[2];}
 function bgOf(e){while(e){var b=getComputedStyle(e).backgroundColor;if(b&&b!=='rgba(0, 0, 0, 0)')return b;e=e.parentElement;}return 'rgb(255,255,255)';}
 var o={hScroll:document.documentElement.scrollWidth-innerWidth,white:[],floating:[],lowContrast:[]};
 var all=document.querySelectorAll('body *');
 for(var i=0;i<all.length;i++){var e=all[i];var r=e.getBoundingClientRect();var cs=getComputedStyle(e);
  if(r.width<20||r.height<20)continue;
  if(cs.display==='none'||cs.visibility==='hidden'||parseFloat(cs.opacity)<0.05)continue;
  var bg=cs.backgroundColor;
  if(bg==='rgb(255, 255, 255)'&&r.width*r.height>6000&&!e.closest('img,svg,picture')) o.white.push((e.id||e.className||e.tagName)+' '+Math.round(r.width)+'x'+Math.round(r.height));
  if(cs.position==='fixed'&&(innerHeight-r.bottom)<90&&r.left<120) o.floating.push((e.id||e.className||e.tagName)+' '+Math.round(r.left)+','+Math.round(r.top));
 }
 var txt=document.querySelectorAll('p,li,a,span,h1,h2,h3,td');
 var n=0;
 for(var j=0;j<txt.length&&n<4;j++){var t=txt[j];var rr=t.getBoundingClientRect();
  if(rr.width<10||rr.height<8)continue; if(!t.textContent||t.textContent.trim().length<3)continue;
  var cs2=getComputedStyle(t); if(cs2.visibility==='hidden')continue;
  var bg2=bgOf(t),fg=cs2.color,l1=lum(bg2),l2=lum(fg);
  if(l1===null||l2===null)continue;
  var cr=(Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);
  if(cr<3){o.lowContrast.push((t.tagName+'.'+(typeof t.className==='string'?t.className:'')).slice(0,26)+' cr'+cr.toFixed(1)+' bg'+bg2+' fg'+fg);n++;}}
 o.white=o.white.slice(0,5); o.floating=o.floating.slice(0,4);
 return JSON.stringify(o);})()"""
B="https://samisaleh875-ai.github.io"
pages=["/","/quran/","/adhkar/","/search","/prayer-times/","/sections/","/lib/","/fatawa/","/seerah/","/ulama/","/ulum/","/hadith/","/kids/"]
w,h=(1366,900) if sys.argv[1]=="d" else (390,844)
cmd("Emulation.setDeviceMetricsOverride",{"width":w,"height":h,"deviceScaleFactor":1,"mobile":w<761})
for p in pages:
    cmd("Page.navigate",{"url":B+p}); time.sleep(2.6)
    ev("document.documentElement.setAttribute('data-jn-theme','dark');document.documentElement.setAttribute('data-jn-dark','1')"); time.sleep(0.5)
    d=json.loads(ev(JS))
    bad = d["hScroll"]>0 or d["white"] or d["floating"] or d["lowContrast"]
    print(w,p,"OK" if not bad else json.dumps(d,ensure_ascii=False)[:400])
ws.close(); proc.terminate()
