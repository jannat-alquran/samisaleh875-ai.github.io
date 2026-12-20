(function(){
function P(s){var m=s.match(/[\d.]+/g);if(!m)return[0,0,0,1];return[+m[0],+m[1],+m[2],m[3]===undefined?1:+m[3]];}
function L(c){var a=c.map(function(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);});return 0.2126*a[0]+0.7152*a[1]+0.0722*a[2];}
function R(f,b){var l1=L(f),l2=L(b);if(l1<l2){var t=l1;l1=l2;l2=t;}return (l1+0.05)/(l2+0.05);}
function over(f,b){var a=f[3];return [f[0]*a+b[0]*(1-a),f[1]*a+b[1]*(1-a),f[2]*a+b[2]*(1-a),1];}
function bgOf(el){var n=el,photo=null;while(n&&n.nodeType===1){var cs=getComputedStyle(n);var bi=cs.backgroundImage||'none';
 if(bi!=='none'&&bi.indexOf('gradient')>=0){var st=(bi.match(/rgba?\([^)]*\)/g)||[]).map(P);if(st.length)return{stops:st,photo:null};}
 if(bi!=='none'&&bi.indexOf('url(')>=0&&!photo)photo=n;var c=P(cs.backgroundColor);if(c[3]>0.001)return{stops:[c],photo:photo};n=n.parentElement;}
 return{stops:[[255,255,255,1]],photo:photo};}
function path(el){var p=[],n=el,i=0;while(n&&n.nodeType===1&&i<4){var s=n.tagName.toLowerCase();if(n.id)s+='#'+n.id;else if(n.className&&typeof n.className==='string')s+='.'+n.className.trim().split(/\s+/).slice(0,2).join('.');p.unshift(s);n=n.parentElement;i++;}return p.join('>');}
function opac(el){var o=1,n=el;while(n&&n.nodeType===1){o*=parseFloat(getComputedStyle(n).opacity||'1');n=n.parentElement;}return o;}
window.addEventListener('load',function(){setTimeout(function(){
 var out={palette:(location.search.match(/p=(\w+)/)||[])[1]||'default',total:0,fails:[],photo:0};
 var all=document.querySelectorAll('body *');
 for(var i=0;i<all.length;i++){var el=all[i],txt='';
  for(var j=0;j<el.childNodes.length;j++){var nd=el.childNodes[j];if(nd.nodeType===3)txt+=nd.nodeValue;}
  txt=txt.replace(/\s+/g,' ').trim();if(!txt||txt.length<2)continue;
  var cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden')continue;
  var rc=el.getBoundingClientRect();if(rc.width<2||rc.height<2)continue;out.total++;
  var fg=P(cs.color),bg=bgOf(el),o=opac(el);var fgc=fg;if(o<0.999)fgc=[fg[0],fg[1],fg[2],fg[3]*o];
  var worst=99,wb=null;for(var q=0;q<bg.stops.length;q++){var e2=over(fgc,bg.stops[q]);var r=R([e2[0],e2[1],e2[2]],[bg.stops[q][0],bg.stops[q][1],bg.stops[q][2]]);if(r<worst){worst=r;wb=bg.stops[q];}}
  var fs=parseFloat(cs.fontSize),fw=parseInt(cs.fontWeight,10)||400;var need=(fs>=24||(fs>=18.66&&fw>=700))?3:4.5;
  if(bg.photo)out.photo++;
  if(worst<need)out.fails.push({sel:path(el),text:txt.slice(0,45),fg:cs.color,bg:'rgb('+wb.slice(0,3).map(Math.round).join(',')+')',ratio:Math.round(worst*100)/100,need:need,fs:fs,op:Math.round(o*100)/100,photo:!!bg.photo});}
 out.fails.sort(function(a,b){return a.ratio-b.ratio;});out.fails=out.fails.slice(0,80);
 var pre=document.createElement('pre');pre.id='jn-out';pre.textContent='JNOUT'+JSON.stringify(out);pre.style.cssText='position:absolute;left:-9999px';document.body.appendChild(pre);},2500);});
})();
