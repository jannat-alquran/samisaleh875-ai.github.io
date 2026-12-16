(function(){try{if(document.getElementById('jq_designA'))return;var st=document.createElement('style');st.id='jq_designA';st.textContent="/* ===== \u0627\u062a\u062c\u0627\u0647 \u00ab\u0645\u0635\u062d\u0641 \u062a\u062d\u0631\u064a\u0631\u064a\u00bb \u2014 \u0637\u0628\u0642\u0629 \u062a\u0646\u0633\u064a\u0642 \u0645\u0648\u062d\u0651\u062f\u0629 \u0644\u0643\u0644 \u0627\u0644\u0635\u0641\u062d\u0627\u062a ===== */\n:root{\n  --jq-paper:#f6f2e8; --jq-card:#fffdf8; --jq-ink:#1d2a24; --jq-muted:#5f6f67;\n  --jq-line:#e2dccb; --jq-green:#0e7490; --jq-green-d:#0a4f5c; --jq-gold:#a9824c;\n}\nhtml{background:var(--jq-paper)}\nbody{\n  background:var(--jq-paper)!important;\n  background-image:none!important;\n  color:var(--jq-ink)!important;\n  font-family:\"Amiri\",\"Noto Naskh Arabic\",\"Traditional Arabic\",\"Segoe UI\",Tahoma,sans-serif!important;\n  font-size:19px!important; line-height:1.95!important;\n  -webkit-font-smoothing:antialiased;\n}\nbody::before{content:none!important}\n\n/* \u0627\u0644\u062d\u0627\u0648\u064a\u0629: \u0639\u0631\u0636 \u0648\u0627\u0633\u0639 \u0645\u062a\u0645\u0631\u0643\u0632 */\nmain{max-width:1180px!important;margin:0 auto!important;padding:14px 18px 26px!important}\n@media(min-width:1240px){main{padding-left:24px!important;padding-right:24px!important}}\n\n/* \u0627\u0644\u0634\u0631\u064a\u0637 \u0627\u0644\u0639\u0644\u0648\u064a */\nheader,#phd{\n  background:rgba(246,242,232,.96)!important;\n  border-bottom:1px solid var(--jq-line)!important;\n  box-shadow:none!important;\n  color:var(--jq-ink)!important;\n}\nheader *,#phd *{color:var(--jq-ink)}\nheader button,#phd button{background:transparent!important;border:1px solid var(--jq-line)!important;color:var(--jq-green)!important}\n#phd .ic,#phd svg{color:var(--jq-green)!important}\n\n/* \u0627\u0644\u0643\u0631\u0648\u062a */\n.card{\n  background:var(--jq-card)!important;\n  border:1px solid var(--jq-line)!important;\n  border-radius:18px!important;\n  box-shadow:none!important;\n  padding:18px!important;\n  margin-bottom:14px!important;\n}\n.card h2,.card h3{\n  font-size:17px!important;line-height:1.65!important;font-weight:800!important;\n  color:var(--jq-green)!important;letter-spacing:0;\n  display:flex;align-items:center;gap:9px;flex-wrap:nowrap;\n  margin:0 0 10px!important;\n  padding-bottom:8px;\n  border-bottom:1px solid var(--jq-line);\n}\n.card h2 .ic,.card h3 svg{width:19px;height:19px;flex:none;color:var(--jq-green)}\n.card h2 span,.card h3 span{min-width:0;overflow-wrap:anywhere}\n.card p{font-size:17.5px!important;line-height:1.95!important;color:#28352f!important}\n\n/* \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646 \u0627\u0644\u0641\u0631\u0639\u064a\u0629/\u0627\u0644\u0634\u0631\u062d */\n.src,.note,.ayahsrc{color:var(--jq-muted)!important;font-size:14.5px!important;line-height:1.8!important}\n\n/* \u0627\u0644\u0623\u0632\u0631\u0627\u0631 */\n.b{\n  background:var(--jq-green)!important;color:#fff!important;\n  border:0!important;border-radius:14px!important;\n  min-height:52px;padding:13px 20px!important;\n  font-size:17.5px!important;font-weight:800!important;\n  box-shadow:0 2px 0 var(--jq-green-d)!important;\n  display:inline-flex;align-items:center;justify-content:center;gap:9px;\n}\n.b:active{transform:translateY(2px);box-shadow:none!important}\n.b.sec,.b[onclick*=\"reset\"],.b[onclick*=\"share\"]{background:#fff!important;color:var(--jq-green)!important;border:1.5px solid #cfd9d2!important;box-shadow:none!important}\n\n/* \u0627\u0644\u0622\u064a\u0627\u062a */\n.ayah{font-size:27px!important;line-height:2.1!important;color:#16302a!important}\n@media(min-width:900px){.ayah{font-size:31px!important}}\n\n/* \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629: \u0634\u0628\u0643\u0629 \u0628\u0639\u0631\u0636 \u0627\u0644\u0635\u0641\u062d\u0629 */\n.home-cols{display:grid!important;grid-template-columns:1fr!important;gap:14px!important}\n.hgroup{display:grid!important;grid-template-columns:1fr!important;gap:14px!important;align-content:start}\n.hlabel{\n  font-size:13.5px!important;font-weight:800!important;color:var(--jq-gold)!important;\n  letter-spacing:2px;display:flex;align-items:center;gap:12px;margin:6px 2px -6px;\n}\n.hlabel:after{content:\"\";flex:1;height:1px;background:var(--jq-line)}\n@media(min-width:900px){\n  .home-cols{grid-template-columns:1fr 1fr 1fr!important;gap:18px!important;align-items:start!important}\n  .hgroup{grid-column:span 1;grid-template-columns:1fr!important}\n  .hgroup.wide{grid-column:span 1}\n}\n/* \u0627\u0644\u0647\u064a\u0631\u0648 */\n.card.hero{border-radius:20px!important;padding:22px!important}\n.hero-cta{margin:14px 0 4px;text-align:center}\n.bprimary{background:var(--jq-green)!important;color:#fff!important;border:0!important;border-radius:14px!important;\n  min-height:56px;padding:15px 26px!important;font-size:19px!important;font-weight:800!important;\n  display:inline-flex;align-items:center;gap:10px;box-shadow:0 2px 0 var(--jq-green-d)!important}\n\n/* \u0627\u0644\u0641\u0648\u062a\u0631 */\nfooter{\n  background:transparent!important;color:var(--jq-muted)!important;\n  border-top:1px solid var(--jq-line)!important;margin-top:22px!important;\n  padding:20px 14px 30px!important;font-size:14.5px!important;line-height:2!important;\n}\nfooter *{color:var(--jq-muted)!important}\nfooter a{color:var(--jq-green)!important}\n#si_links{background:var(--jq-card)!important;border:1px solid var(--jq-line)!important;color:var(--jq-green)!important;opacity:1!important}\n#si_links svg{color:var(--jq-green)!important}\n\n/* \u0627\u0644\u0635\u0641\u062d\u0627\u062a \u0627\u0644\u0641\u0631\u0639\u064a\u0629 \u0648\u0627\u0644\u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u0639\u0627\u0645\u0629 */\n.sheet,.modal,.bottom-sheet{background:var(--jq-card)!important;color:var(--jq-ink)!important}\nselect,input,textarea{font-family:inherit!important;font-size:17px!important;color:var(--jq-ink)!important}\na{color:var(--jq-green)}\n.grid{gap:12px!important}\nbutton{font-family:inherit}\n\n/* \u0634\u0631\u064a\u0637 \u0627\u0644\u062a\u0646\u0642\u0644 \u0641\u064a \u0627\u0644\u0635\u0641\u062d\u0627\u062a \u0627\u0644\u0645\u0633\u062a\u0642\u0644\u0629: \u0635\u0641 \u0648\u0627\u062d\u062f \u0623\u0641\u0642\u064a \u0628\u062f\u0648\u0646 \u0627\u0644\u062a\u0641\u0627\u0641 */\nheader .nav{display:flex!important;flex-wrap:nowrap!important;gap:8px!important;overflow-x:auto!important;overflow-y:hidden!important;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:4px 0 6px;max-width:100%}\nheader .nav::-webkit-scrollbar{display:none}\nheader .nav a{flex:none;white-space:nowrap;font-size:14px!important;line-height:1.5;padding:8px 14px!important;border-radius:999px!important;background:#fffdf8!important;border:1px solid #e2dccb!important;color:#33423b!important}\nheader .brand{font-size:19px!important;font-weight:800!important;color:#0e7490!important;text-decoration:none}\n";(document.head||document.documentElement).appendChild(st)}catch(e){}})();
/* جنة القرءان - زر المشاركة (ملف مشترك لكل صفحات الموقع) */
(function(){
var SITE='https://samisaleh875-ai.github.io/';
var RTL={ar:1,ur:1,fa:1};
var D={
 ar:['شارك جنة القرءان','مشاركة عبر الهاتف','نسخ الرابط','تم نسخ الرابط','تعذر النسخ، انسخ الرابط يدويًا','واتساب','تيليجرام','فيسبوك','إكس','جنة القرءان: القرآن الكريم كاملًا بالرسم العثماني، مع التفسير والأذكار والرقية الشرعية ومواقيت الصلاة، مجانًا وبدون إعلانات. «الدال على الخير كفاعله»'],
 en:['Share Jannat Al-Quran','Share via phone','Copy link','Link copied','Could not copy, please copy the link manually','WhatsApp','Telegram','Facebook','X','Jannat Al-Quran: the full Quran in the Uthmani script, with tafsir, adhkar, ruqya and prayer times. Free, no ads.'],
 fr:['Partager Jannat Al-Quran','Partager via le téléphone','Copier le lien','Lien copié','Copie impossible, copiez le lien','WhatsApp','Telegram','Facebook','X','Jannat Al-Quran : le Coran complet en écriture uthmanienne, avec tafsir, adhkar, rouqya et horaires de prière. Gratuit, sans publicité.'],
 ur:['جنۃ القرآن شیئر کریں','فون سے شیئر کریں','لنک کاپی کریں','لنک کاپی ہو گیا','کاپی نہیں ہوا، لنک خود کاپی کریں','واٹس ایپ','ٹیلی گرام','فیس بک','ایکس','جنۃ القرآن: عثمانی رسم الخط میں مکمل قرآن، تفسیر، اذکار، رقیہ اور نماز کے اوقات۔ مفت، بغیر اشتہارات۔'],
 id:['Bagikan Jannat Al-Quran','Bagikan lewat ponsel','Salin tautan','Tautan disalin','Gagal menyalin, salin tautan secara manual','WhatsApp','Telegram','Facebook','X','Jannat Al-Quran: Al-Qur\'an lengkap dengan rasam Utsmani, tafsir, zikir, ruqyah, dan jadwal salat. Gratis tanpa iklan.'],
 tr:['Jannat Al-Quran paylaş','Telefonla paylaş','Bağlantıyı kopyala','Bağlantı kopyalandı','Kopyalanamadı, bağlantıyı elle kopyalayın','WhatsApp','Telegram','Facebook','X','Jannat Al-Quran: tam Kur\'an-ı Kerim (Osmanlı hattı), tefsir, zikirler, rukye ve namaz vakitleri. Ücretsiz, reklamsız.'],
 es:['Compartir Jannat Al-Quran','Compartir desde el móvil','Copiar enlace','Enlace copiado','No se pudo copiar, copie el enlace','WhatsApp','Telegram','Facebook','X','Jannat Al-Quran: el Corán completo en escritura otomana, con tafsir, adhkar, ruqya y horarios de oración. Gratis y sin anuncios.'],
 hi:['जन्नत अल-क़ुरआन साझा करें','फ़ोन से साझा करें','लिंक कॉपी करें','लिंक कॉपी हो गया','कॉपी नहीं हुआ, लिंक खुद कॉपी करें','व्हाट्सऐप','टेलीग्राम','फ़ेसबुक','X','जन्नत अल-क़ुरआन: उस्मानी लिपि में पूरा क़ुरआन, तफ़सीर, अज़्कार, रुक़्या और नमाज़ के समय के साथ। मुफ़्त, बिना विज्ञापन।'],
 bn:['জান্নাত আল-কুরআন শেয়ার করুন','ফোন থেকে শেয়ার','লিংক কপি','লিংক কপি হয়েছে','কপি হয়নি, নিজে কপি করুন','হোয়াটসঅ্যাপ','টেলিগ্রাম','ফেসবুক','X','জান্নাত আল-কুরআন: উসমানী লিপিতে সম্পূর্ণ কুরআন, তাফসীর, আযকার, রুকইয়া ও নামাজের সময়সূচি। বিনামূল্যে, বিজ্ঞাপনমুক্ত।'],
 pt:['Compartilhar Jannat Al-Quran','Compartilhar pelo celular','Copiar link','Link copiado','Não foi possível copiar, copie o link','WhatsApp','Telegram','Facebook','X','Jannat Al-Quran: o Alcorão completo em escrita otomana, com tafsir, adhkar, ruqya e horários de oração. Grátis e sem anúncios.'],
 ru:['Поделиться Jannat Al-Quran','Поделиться с телефона','Копировать ссылку','Ссылка скопирована','Не удалось, скопируйте ссылку вручную','WhatsApp','Telegram','Facebook','X','Jannat Al-Quran: полный Коран в усманской графике, с тафсиром, азкарами, рукьей и временем намаза. Бесплатно, без рекламы.'],
 ja:['Jannat Al-Quran を共有','スマホで共有','リンクをコピー','リンクをコピーしました','コピーできません。手動でコピーしてください','WhatsApp','Telegram','Facebook','X','Jannat Al-Quran：ウスマーン体の完全なクルアーン、タフスィール、ズィクル、ルクヤ、礼拝時刻。無料・広告なし。'],
 zh:['分享 Jannat Al-Quran','通过手机分享','复制链接','链接已复制','复制失败，请手动复制链接','WhatsApp','Telegram','Facebook','X','Jannat Al-Quran：完整《古兰经》（奥斯曼体），附经注、祈祷词、鲁格叶和礼拜时间。免费、无广告。'],
 de:['Jannat Al-Quran teilen','Per Handy teilen','Link kopieren','Link kopiert','Kopieren nicht möglich, bitte manuell kopieren','WhatsApp','Telegram','Facebook','X','Jannat Al-Quran: der vollständige Koran in uthmanischer Schrift, mit Tafsir, Adhkar, Ruqya und Gebetszeiten. Kostenlos und werbefrei.'],
 sw:['Shiriki Jannat Al-Quran','Shiriki kwa simu','Nakili kiungo','Kiungo kimenakiliwa','Imeshindwa, nakili kiungo mwenyewe','WhatsApp','Telegram','Facebook','X','Jannat Al-Quran: Kurani kamili kwa maandishi ya Uthmani, pamoja na tafsiri, adhkari, ruqya na nyakati za swala. Bure, bila matangazo.'],
 fa:['اشتراک‌گذاری جنة القرآن','اشتراک با گوشی','کپی پیوند','پیوند کپی شد','کپی نشد، پیوند را دستی کپی کنید','واتس‌اپ','تلگرام','فیسبوک','ایکس','جنة القرآن: قرآن کریم کامل با رسم عثمانی، همراه تفسیر، اذکار، رقیه و اوقات نماز. رایگان و بدون تبلیغات.']
};
var SHORT={ar:'شارك',en:'Share',fr:'Partager',ur:'شیئر',id:'Bagikan',tr:'Paylaş',es:'Compartir',hi:'साझा',bn:'শেয়ার',pt:'Compartilhar',ru:'Поделиться',ja:'共有',zh:'分享',de:'Teilen',sw:'Shiriki',fa:'اشتراک'};
function curLang(){var l='ar';try{var t=(document.documentElement.getAttribute('lang')||'').toLowerCase().slice(0,2);if(D[t])l=t}catch(e){}return l}
function d(){return D[curLang()]}
var ICON='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 16.1c-.8 0-1.5.3-2 .8l-7.1-4.2c.1-.2.1-.5.1-.7s0-.5-.1-.7L16 7.2c.5.5 1.2.8 2 .8a3 3 0 1 0-3-3c0 .2 0 .5.1.7L8 9.8A3 3 0 1 0 8 14.2l7.1 4.2c-.1.2-.1.4-.1.6a3 3 0 1 0 3-2.9z"/></svg>';
var CSS='#shbtn,#shlb{cursor:pointer}#shov{position:fixed;inset:0;z-index:9999;background:#000b;display:none;align-items:center;justify-content:center;padding:14px}'
+'#shov.on{display:flex}#shbox{background:#fff;color:#17303a;border-radius:20px;width:100%;max-width:440px;max-height:94vh;overflow:auto;padding:14px 14px 12px;box-sizing:border-box;box-shadow:0 10px 40px #0008;font-family:"Amiri","Noto Naskh Arabic","Segoe UI",Tahoma,sans-serif}'
+'#shbox.rtl{direction:rtl}#shbox h3{margin:0 0 8px;font-size:22px;line-height:1.35;color:#0a5a66;display:flex;justify-content:space-between;align-items:center;gap:10px}'
+'#shx{flex:0 0 auto;width:48px;height:48px;border-radius:50%;border:1px solid #9cc7dc;background:#fff;color:#17303a;font-size:26px;line-height:1;cursor:pointer;margin:0;padding:0}'
+'#shbox .shu{display:block;width:100%;box-sizing:border-box;direction:ltr;text-align:left;font-size:16px;line-height:1.4;padding:8px 12px;border:1px solid #9cc7dc;border-radius:12px;background:#f2f9fd;color:#17303a;margin:4px 0 6px;cursor:default;overflow-wrap:anywhere}'
+'#shbox .shb{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;box-sizing:border-box;min-height:50px;margin:7px 0;padding:6px 14px;line-height:1.3;border:0;border-radius:14px;background:#1595a8;color:#fff;font:inherit;font-size:21px;text-decoration:none;cursor:pointer}'
+'#shbox .shb svg{width:26px;height:26px;fill:currentColor;flex:0 0 auto}#shbox .shb.w{background:#128c4a}#shbox .shb.t{background:#1c7fb8}#shbox .shb.f{background:#1a5fc2}#shbox .shb.x{background:#222}'
+'#shbox .shb:focus-visible,#shx:focus-visible{outline:3px solid #e2b13c;outline-offset:2px}#shmsg{min-height:28px;margin:6px 0 0;font-size:19px;line-height:1.4;font-weight:700;color:#0a5a66;text-align:center}'
+'body.dark #shbox{background:#0e2a38;color:#e6f1f5}body.dark #shbox h3{color:#7fdfe0}body.dark #shx{background:#0e2a38;color:#e6f1f5;border-color:#4a7d94}body.dark #shbox .shu{background:#14374a;color:#e6f1f5;border-color:#4a7d94}body.dark #shmsg{color:#7fdfe0}'
+'#shlb{display:inline-flex;align-items:center;gap:8px;min-height:44px;margin:10px 6px 2px;padding:4px 16px;border:2px solid #0e7490;border-radius:22px;background:#fff;color:#0e7490;font:inherit;font-size:19px;font-weight:700;line-height:1.2}'
+'#shlb svg{width:22px;height:22px;fill:currentColor}';
var CSS2='#shbtn{font:inherit;font-size:15px;margin:0;padding:4px 8px;border-radius:10px;border:1px solid #9cc7dc;background:#fff;color:var(--tx,#17303a);cursor:pointer;min-width:44px;min-height:42px;display:inline-flex;align-items:center;justify-content:center}'+'body.dark #shbtn{background:#0e2a38;color:#e6f1f5;border-color:#2b5a70}';
var built=0,lastFocus=null,cssDone=0;
function ensureCSS(){if(cssDone)return;cssDone=1;var st=document.createElement('style');st.textContent=CSS+CSS2;(document.head||document.documentElement).appendChild(st);}
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html)e.innerHTML=html;return e}
function build(){
 if(built)return;built=1;ensureCSS();
 var ov=el('div');ov.id='shov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-labelledby','sht');
 var box=el('div');box.id='shbox';
 var h=el('h3');var t=el('span');t.id='sht';var x=el('button');x.id='shx';x.type='button';x.innerHTML='&times;';x.onclick=shClose;
 h.appendChild(t);h.appendChild(x);box.appendChild(h);
 var u=el('div','shu');u.id='shu';box.appendChild(u);
 var sys=el('button','shb','<span>'+ICON.replace('viewBox','id="shic" viewBox')+'</span><span id="shsl"></span>');sys.type='button';sys.id='shsys';sys.onclick=shSys;box.appendChild(sys);
 var cp=el('button','shb','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z"/></svg><span id="shcl"></span>');cp.type='button';cp.id='shcp';cp.onclick=shCopy;box.appendChild(cp);
 box.appendChild(el('a','shb w','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 13.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 1-2.2.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z"/></svg><span></span>'));
 box.lastChild.id='shwa';box.lastChild.target='_blank';box.lastChild.rel='noopener noreferrer';
 box.appendChild(el('a','shb t','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.9 4.1 18.7 19.2c-.2 1-.9 1.3-1.7.8l-4.8-3.6-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 12.9 1.8 11.4c-1-.3-1-1 .2-1.5L20.4 2.8c.9-.3 1.6.2 1.5 1.3z"/></svg><span></span>'));
 box.lastChild.id='shtg';box.lastChild.target='_blank';box.lastChild.rel='noopener noreferrer';
 box.appendChild(el('a','shb f','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8V6.2c0-.8.2-1.2 1.4-1.2H17V2h-2.6C11.2 2 10 3.7 10 6.1V8H7.5v3H10v11h4V11h2.7l.4-3H14z"/></svg><span></span>'));
 box.lastChild.id='shfb';box.lastChild.target='_blank';box.lastChild.rel='noopener noreferrer';
 box.appendChild(el('a','shb x','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.8 2.5h3.1l-6.8 7.8L22 21.5h-6.2l-4.8-6.3-5.6 6.3H2.3l7.3-8.3L2 2.5h6.4l4.4 5.8 5-5.8zm-1.1 17.2h1.7L7.4 4.2H5.6l11.1 15.5z"/></svg><span></span>'));
 box.lastChild.id='shxl';box.lastChild.target='_blank';box.lastChild.rel='noopener noreferrer';
 var m=el('div');m.id='shmsg';m.setAttribute('role','status');m.setAttribute('aria-live','polite');box.appendChild(m);
 ov.appendChild(box);document.body.appendChild(ov);
 ov.onclick=function(e){if(e.target===ov)shClose()};
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.className.indexOf('on')>-1)shClose()});
}
function fill(){
 var a=d();var l=curLang();var box=document.getElementById('shbox');
 box.className=RTL[l]?'rtl':'';
 document.getElementById('sht').textContent=a[0];
 document.getElementById('shsl').textContent=a[1];
 document.getElementById('shcl').textContent=a[2];
 var spans=box.querySelectorAll('a.shb span');for(var i=0;i<spans.length;i++)spans[i].textContent=a[5+i];
 var e=encodeURIComponent,txt=a[9];
 document.getElementById('shu').textContent=SITE;
 document.getElementById('shwa').href='https://wa.me/?text='+e(txt+' '+SITE);
 document.getElementById('shtg').href='https://t.me/share/url?url='+e(SITE)+'&text='+e(txt);
 document.getElementById('shfb').href='https://www.facebook.com/sharer/sharer.php?u='+e(SITE);
 document.getElementById('shxl').href='https://twitter.com/intent/tweet?text='+e(txt)+'&url='+e(SITE);
 document.getElementById('shsys').style.display=navigator.share?'flex':'none';
 document.getElementById('shmsg').textContent='';
}
function shOpen(){build();lastFocus=document.activeElement;fill();
 document.getElementById('shov').className='on';
 setTimeout(function(){try{document.getElementById('shcp').focus()}catch(e){}},30)}
function shClose(){var o=document.getElementById('shov');if(o)o.className='';try{lastFocus&&lastFocus.focus()}catch(e){}}
function shSys(){var a=d();try{navigator.share({title:a[0],text:a[9],url:SITE}).catch(function(){})}catch(e){}}
function shCopy(){var a=d(),m=document.getElementById('shmsg');
 function ok(){m.textContent=a[3]}function no(){m.textContent=a[4]}
 function fb(){try{var t=document.createElement('textarea');t.value=SITE;t.setAttribute('readonly','');t.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(t);t.select();t.setSelectionRange(0,999);var r=document.execCommand('copy');document.body.removeChild(t);r?ok():no()}catch(e){no()}}
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(SITE).then(ok,fb)}else fb()}
window.shOpen=shOpen;window.shClose=shClose;window.shCopy=shCopy;window.shSys=shSys;
function install(){
 ensureCSS();
 if(document.getElementById('shbtn'))return;
 var a=d();var hd=document.querySelector('header')||document.querySelector('.wrap')||document.body;
 var b=el('button',null,ICON+'<span>'+(SHORT[curLang()]||'Share')+'</span>');b.id='shlb';b.type='button';
 b.setAttribute('aria-label',a[0]);b.title=a[0];b.onclick=shOpen;
 hd.appendChild(b);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install);else install();
})();
/* جنة القرءان — تثبيت التطبيق على صفحات الأقسام + أيقونة SVG بدل الإيموجي */
(function(){
try{
if(window.__jInst)return;window.__jInst=1;
var HEART='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.15em;margin-inline-end:4px"><path d="M12 21C7 16.5 3 13 3 8.8 3 5.9 5.2 4 7.5 4c1.8 0 3.4 1 4.5 2.6C13.1 5 14.7 4 16.5 4 18.8 4 21 5.9 21 8.8c0 4.2-4 7.7-9 12.2z"/></svg>';
var DL='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="width:1.15em;height:1.15em;vertical-align:-0.22em;margin-inline-end:6px"><path d="M12 3a1 1 0 0 1 1 1v9.6l3.3-3.3a1 1 0 0 1 1.4 1.4l-5 5a1 1 0 0 1-1.4 0l-5-5a1 1 0 0 1 1.4-1.4L11 13.6V4a1 1 0 0 1 1-1zM4 19a1 1 0 0 1 1-1h14a1 1 0 0 1 0 2H5a1 1 0 0 1-1-1z"/></svg>';
function fixEmoji(){
 var ds=document.querySelectorAll('.ded'),re=/[\u{1F54A}\u{FE0F}]/gu,test=/[\u{1F54A}\u{FE0F}]/u;
 for(var i=0;i<ds.length;i++){
  var d=ds[i];if(d.getAttribute('data-si'))continue;d.setAttribute('data-si','1');
  if(!test.test(d.innerHTML))continue;
  var t=d.innerHTML.replace(re,'').replace(/^\s+/,'');
  d.innerHTML=HEART+t;
 }
}
function loadMod(){
 if(window.SamiInstall)return Promise.resolve();
 if(window.__siP)return window.__siP;
 window.__siP=new Promise(function(res){
  if(!document.querySelector('link[href$="install-app.css"]')){var l=document.createElement('link');l.rel='stylesheet';l.href='install-app.css';document.head.appendChild(l)}
  if(!window.SAMI_INSTALL)window.SAMI_INSTALL={name:'جنة القرءان',apk:'https://github.com/jannat-alquran/jannat-alquran.github.io/releases/latest',web:'./',manifest:'manifest.webmanifest',sw:'sw.js'};
  var s=document.createElement('script');s.src='install-app.js';s.onload=function(){res()};s.onerror=function(){res()};document.head.appendChild(s);
 });
 return window.__siP;
}
function addBtn(){
 if(document.querySelector('script[src*="install-app.js"]'))return;
 var cta=document.querySelector('.cta');
 if(!cta||document.getElementById('si_btn'))return;
 var b=document.createElement('button');b.type='button';b.id='si_btn';b.className='cta';
 b.style.cssText='width:100%;border:0;cursor:pointer;font-family:inherit;background:linear-gradient(135deg,#1595a8,#0e7490);margin-top:10px';
 b.innerHTML=DL+'ثبّت التطبيق على جهازك';
 b.onclick=function(){b.disabled=true;loadMod().then(function(){b.disabled=false;if(window.SamiInstall){SamiInstall.open()}else{window.location.href='https://samisaleh875-ai.github.io/'}})};
 cta.parentNode.insertBefore(b,cta.nextSibling);
}
function hideNote(){
 var ps=document.querySelectorAll('main p,.wrap p');
 for(var i=0;i<ps.length;i++){if(/ويمكن تثبيته على هاتفك/.test(ps[i].textContent))ps[i].style.display='none'}
}
function biggerSmallText(){
 if(!document.querySelector('.wrap')&&!document.querySelector('header'))return;
 if(document.getElementById('si_css'))return;
 var st=document.createElement('style');st.id='si_css';
 st.textContent='.ded{font-size:14px!important;line-height:1.7}.wrap footer,footer{font-size:14.5px!important}';
 document.head.appendChild(st);
}
function go(){fixEmoji();addBtn();hideNote();biggerSmallText()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
}catch(e){}
})();
/* جنة القرءان — شريط أعلى صفحات الأقسام: أيقونة اللغة + عداد الزوار + عداد التحميلات */
(function(){
try{
if(window.__jBar)return;window.__jBar=1;
var GLOBE='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="width:20px;height:20px;vertical-align:-4px"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2c1.5 1.6 2.5 4.3 2.7 8H9.3c.2-3.7 1.2-6.4 2.7-8zM8 4.6C6.6 6 5.7 8.6 5.4 12H2.8A9.2 9.2 0 0 1 8 4.6zm8 0A9.2 9.2 0 0 1 21.2 12h-2.6c-.3-3.4-1.2-6-2.6-7.4zM2.8 14h2.6c.3 3.4 1.2 6 2.6 7.4A9.2 9.2 0 0 1 2.8 14zm6.5 0h5.4c-.2 3.7-1.2 6.4-2.7 8-1.5-1.6-2.5-4.3-2.7-8zm9.3 0h2.6a9.2 9.2 0 0 1-5.2 7.4c1.4-1.4 2.3-4 2.6-7.4z"/></svg>';
var EYE='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="width:20px;height:20px;vertical-align:-4px"><path d="M12 5C6.5 5 2.7 9.2 1.5 12c1.2 2.8 5 7 10.5 7s9.3-4.2 10.5-7C21.3 9.2 17.5 5 12 5zm0 11.5A4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 0 1 0 9zm0-7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"/></svg>';
var DL='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="width:20px;height:20px;vertical-align:-4px"><path d="M12 3a1 1 0 0 1 1 1v9.6l3.3-3.3a1 1 0 0 1 1.4 1.4l-5 5a1 1 0 0 1-1.4 0l-5-5a1 1 0 0 1 1.4-1.4L11 13.6V4a1 1 0 0 1 1-1zM4 19a1 1 0 0 1 1-1h14a1 1 0 0 1 0 2H5a1 1 0 0 1-1-1z"/></svg>';
var LANGS=[['ar','العربية'],['en','English'],['fr','Français'],['ur','اردو'],['id','Bahasa Indonesia'],['tr','Türkçe'],['es','Español'],['hi','हिन्दी'],['bn','বাংলা'],['pt','Português'],['ru','Русский'],['ja','日本語'],['zh','中文'],['de','Deutsch'],['sw','Kiswahili'],['fa','فارسی']];
function arNum(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function dlWord(n){var a=arNum(n);if(n===1)return 'تحميل واحد';if(n===2)return 'تحميلين';if(n>=3&&n<=10)return a+' تحميلات';return a+' تحميلًا'}
function pill(){var e=document.createElement('span');e.style.cssText='display:inline-flex;align-items:center;gap:6px;background:#fff;border:1px solid #9cc7dc;border-radius:999px;padding:6px 14px;font-size:15px;font-weight:700;color:#17303a;line-height:1.6';return e}
function openLang(btn){
 var old=document.getElementById('si_lgm');
 if(old){old.parentNode.removeChild(old);return}
 var m=document.createElement('div');m.id='si_lgm';
 m.style.cssText='position:absolute;z-index:9999;background:#fff;border:2px solid #9cc7dc;border-radius:14px;padding:8px;box-shadow:0 8px 24px rgba(15,92,74,.18);display:grid;grid-template-columns:1fr 1fr;gap:4px;min-width:240px;max-width:92vw';
 LANGS.forEach(function(l){
  var a=document.createElement('a');a.href='https://samisaleh875-ai.github.io/';a.textContent=l[1];
  a.style.cssText='display:block;padding:8px 10px;font-size:16px;text-decoration:none;color:#0e7490;border-radius:8px;text-align:center';
  a.onclick=function(){try{localStorage.setItem('lg',l[0])}catch(e){}};
  m.appendChild(a);
 });
 document.body.appendChild(m);
 var r=btn.getBoundingClientRect();
 var top=r.bottom+window.pageYOffset+6, left=Math.max(8,Math.min(r.left+window.pageXOffset, window.innerWidth-250));
 m.style.top=top+'px';m.style.left=left+'px';
 setTimeout(function(){document.addEventListener('click',function h(ev){if(!m.contains(ev.target)&&ev.target!==btn){if(m.parentNode)m.parentNode.removeChild(m);document.removeEventListener('click',h)}})},0);
}
function build(){
 if(!document.querySelector('.wrap')&&!document.querySelector('header'))return;
 if(document.getElementById('si_bar'))return;
 var hd=document.querySelector('header');
 if(!hd)return;
 var bar=document.createElement('div');bar.id='si_bar';
 bar.style.cssText='display:flex;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap;margin:10px auto 2px;max-width:96%;position:relative';
 var lg=document.createElement('button');lg.type='button';lg.id='si_lg';
 lg.style.cssText='display:inline-flex;align-items:center;gap:6px;background:#fff;border:1px solid #bcd9ea;border-radius:999px;padding:6px 14px;font-size:15px;font-weight:700;color:#0e7490;cursor:pointer;font-family:inherit';
 lg.innerHTML=GLOBE+' اللغة';
 lg.setAttribute('aria-label','اختيار لغة الموقع');
 lg.onclick=function(ev){ev.stopPropagation();openLang(lg)};
 bar.appendChild(lg);
 hd.parentNode.insertBefore(bar,hd.nextSibling);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
}catch(e){}
})();

/* ?owner=1 — يوقف عدّ الزوار على جهاز المالك وأجهزة الاختبار */
(function(){
try{
var p=new URLSearchParams(location.search);
if(p.get('owner')==='1'){
 try{localStorage.setItem('vc_owner','1')}catch(e){}
 p.delete('owner');var q=p.toString();
 try{history.replaceState(null,'',location.pathname+(q?'?'+q:'')+location.hash)}catch(e){}
}
}catch(e){}
})();

/* أحجام خط أساسية موحّدة في كل صفحات الموقع */
(function(){
try{
if(document.getElementById('jqc_type_shared'))return;
var st=document.createElement('style');st.id='jqc_type_shared';
st.textContent='body{font-size:17px;line-height:1.8}.card h2{font-size:20px}.b{font-size:18px;padding:8px 14px}.src{font-size:15px;line-height:1.75}.note{font-size:15px}';
(document.head||document.documentElement).appendChild(st);
}catch(e){}
})();

/* تكبير وتصغير الخط — في الصفحات اللي مفيهاش أزرار الموقع الأصلية، بنفس مفتاح الحفظ jq_z */
(function(){
try{
var K='jq_z';
function getZ(){var v=parseFloat(localStorage.getItem(K));return isNaN(v)?1:Math.min(1.8,Math.max(0.9,v))}
var z=getZ();
function applyZ(v,save){z=Math.min(1.8,Math.max(0.9,Math.round(v*10)/10));
 try{document.body.style.zoom=z}catch(e){}
 if(save){try{localStorage.setItem(K,String(z))}catch(e){}}
 var m=document.getElementById('si_fsm'),p=document.getElementById('si_fsp');
 if(m)m.disabled=(z<=0.9); if(p)p.disabled=(z>=1.8);
}
function buildFS(){
 /* The shared «أ» control (sami-a11y.js) owns text size across the site. */
 return;
 if(document.getElementById('fm'))return;
 var bar=document.getElementById('si_bar');
 if(!bar||document.getElementById('si_fs'))return;
 var g=document.createElement('div');g.id='si_fs';
 g.style.cssText='display:inline-flex;align-items:center;gap:4px;background:#fff;border:1px solid #bcd9ea;border-radius:999px;padding:3px;margin-inline-start:8px';
 g.innerHTML='<button type="button" id="si_fsm" aria-label="تصغير الخط" title="تصغير الخط" style="width:44px;height:44px;border:0;border-radius:50%;background:#eef7fd;color:#0e7490;font:inherit;font-size:19px;font-weight:800;line-height:1;cursor:pointer"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 19 8.5 5 14 19"/><path d="M5.2 14.5h6.6"/><path d="M18 15h5"/></svg></button>'
  +'<button type="button" id="si_fsp" aria-label="تكبير الخط" title="تكبير الخط" style="width:44px;height:44px;border:0;border-radius:50%;background:#eef7fd;color:#0e7490;font:inherit;font-size:21px;font-weight:800;line-height:1;cursor:pointer"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 19 8.5 5 14 19"/><path d="M5.2 14.5h6.6"/><path d="M18 15h5"/><path d="M20.5 12.5v5"/></svg></button>';
 bar.appendChild(g);
 document.getElementById('si_fsm').onclick=function(){applyZ(z-0.1,true)};
 document.getElementById('si_fsp').onclick=function(){applyZ(z+0.1,true)};
 applyZ(z,false);
}
/* body zoom retired in favour of sami-a11y.js */
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',buildFS);else buildFS();
var n=0;(function t(){n++;if(!document.getElementById('si_fs')&&!document.getElementById('fm')&&n<20){buildFS();setTimeout(t,300)}})();
}catch(e){}
})();

/* كل روابطي — أيقونة صغيرة في الفوتر */
(function(){
try{
function addLinks(){
 var ft=document.querySelector('footer');
 if(!ft||document.getElementById('si_links'))return;
 var a=document.createElement('a');
 a.id='si_links';a.href='https://rawabti.pages.dev/';a.target='_blank';a.rel='noopener';
 a.setAttribute('aria-label','روابطي');a.title='روابطي';
 a.style.cssText='display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;margin:6px auto 4px;border-radius:50%;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.35);color:inherit;text-decoration:none;opacity:.85';
 a.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.1 0l2.4-2.4a5 5 0 0 0-7.1-7.1L11 4.9"/><path d="M14 11a5 5 0 0 0-7.1 0L4.5 13.4a5 5 0 0 0 7.1 7.1L13 19.1"/></svg>';
 var wrap=document.createElement('div');wrap.style.cssText='text-align:center';
 wrap.appendChild(a);ft.appendChild(wrap);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addLinks);else addLinks();
var n=0;(function t(){n++;if(!document.getElementById('si_links')&&n<25){addLinks();setTimeout(t,300)}})();
}catch(e){}
})();

/* Jannat: load shared UI scripts on every page (i18n + fixed nav buttons) */
(function(){try{if(window.__jqLoader)return;window.__jqLoader=1;var a=['/i18n.js','/nav.js'];for(var i=0;i<a.length;i++){if(document.querySelector(a[i]==='/nav.js'?'script[src*="nav.js"]':'script[src="'+a[i]+'"]'))continue;var s=document.createElement('script');s.src=a[i];s.defer=1;document.head.appendChild(s)}}catch(e){}})();

/* Jannat: turquoise palette restored */
(function(){try{var s=document.createElement('style');s.id='jq_turq';s.textContent=":root{--g:#0e7490;--g2:#1595a8;--jq-green:#0e7490;--jq-green-d:#0a4f5c;--si:#0e7490;--si2:#1595a8}.brand,a.brand{color:#0e7490!important}.bprimary{background:#0e7490!important;border-color:#0e7490!important}.nav a{border-color:#cfe8ee!important}.nav a:hover{background:#eef8fa!important;color:#0e7490!important}.card h1,.card h2{color:#0e7490!important}footer a,.ded a{color:#0e7490!important}";document.head.appendChild(s)}catch(e){}})();

/* Jannat: turquoise page identity */
(function(){try{var s=document.createElement('style');s.id='jq_turq2';s.textContent="html body{background:linear-gradient(160deg,#cdeff7 0%,#a5dfec 55%,#7fd1e2 100%) fixed!important;background-attachment:fixed!important}header,#phd{background:rgba(255,255,255,.86)!important;box-shadow:0 2px 12px rgba(13,95,112,.22)!important;border-bottom:1px solid rgba(14,116,144,.20)!important}.card{background:#fffdf8!important}.ded,footer{color:#0a3f4b!important}";document.head.appendChild(s)}catch(e){}})();

/* Jannat: turquoise header */
(function(){try{var s=document.createElement('style');s.id='jq_turq3';s.textContent="header,#phd{background:linear-gradient(160deg,#0d6f85,#1293ad 70%,#17a5bd)!important;border-bottom:1px solid rgba(255,255,255,.25)!important;box-shadow:0 2px 12px rgba(8,60,72,.30)!important}header *,header svg,#phd *,#phd svg{color:#ffffff!important;fill:currentColor!important}header button,#phd button{background:rgba(255,255,255,.14)!important;border:1px solid rgba(255,255,255,.45)!important}header a.brand,#phd .brand{color:#fff!important}header .jq-lang{background:rgba(255,255,255,.16)!important;color:#fff!important;border-color:rgba(255,255,255,.55)!important}";document.head.appendChild(s)}catch(e){}})();

/* Jannat: header contrast fixes */
(function(){try{var s=document.createElement('style');s.id='jq_turq4';s.textContent="header select,#phd select{background:#ffffff!important;color:#0e7490!important;border:1px solid rgba(14,116,144,.35)!important}header select option{background:#fff!important;color:#0e7490!important}header .jq-lang{background:#ffffff!important;color:#0e7490!important;border-color:rgba(14,116,144,.45)!important}header .jq-lang svg{color:#0e7490!important}.shelf-h a{color:#0a3f4b!important}.hlabel{color:#0a3f4b!important}";document.head.appendChild(s)}catch(e){}})();

/* Jannat: lang button contrast */
(function(){try{var s=document.createElement('style');s.id='jq_turq5';s.textContent="header .jq-lang,header .jq-lang *,header .jq-lang svg{color:#0e7490!important;fill:none!important;stroke:currentColor!important}header .jq-lang span{color:#0e7490!important}";document.head.appendChild(s)}catch(e){}})();

/* Jannat: turquoise dark mode */
(function(){try{var s=document.createElement('style');s.id='jq_turq6';s.textContent="body:not(.dark) .card{background:#fffdf8!important}body.dark{background:linear-gradient(160deg,#06202a 0%,#0a3540 55%,#0d4c5c 100%) fixed!important;background-attachment:fixed!important}body.dark header,body.dark #phd{background:linear-gradient(160deg,#0a3b46,#0d5563 70%,#0f6474)!important;border-bottom:1px solid rgba(255,255,255,.16)!important}body.dark .ded,body.dark footer{color:#bfe6ee!important}body.dark .hlabel,body.dark .shelf-h a{color:#bfe6ee!important}";document.head.appendChild(s)}catch(e){}})();

;(function(){try{if(document.getElementById('jq_pagesA'))return;if(document.getElementById('dnav'))return;var st=document.createElement('style');st.id='jq_pagesA';st.textContent="html,body{overflow-x:hidden!important}html,body{background:linear-gradient(160deg,#cdeff7,#a5dfec 55%,#7fd1e2) fixed!important;background-image:linear-gradient(160deg,#cdeff7,#a5dfec 55%,#7fd1e2)!important;background-attachment:fixed!important}header{background:linear-gradient(160deg,#0d6f85,#1293ad 70%,#17a5bd)!important;border-bottom:0!important;box-shadow:0 2px 12px rgba(8,60,72,.3)!important}header .brand{color:#fff!important}header .nav{flex-wrap:wrap!important;overflow-x:visible!important;justify-content:center!important;row-gap:7px!important}header .nav a{background:#fff!important;border-color:#fff!important;color:#0d6f85!important;font-weight:700!important}header .nav a:hover{background:#eaf7fb!important;color:#0d6f85!important}footer{color:#0a3f4b!important}@media(max-width:480px){html body header{display:flex!important;flex-direction:column!important;align-items:center!important;gap:8px!important;padding:12px 10px!important}html body header .nav{display:none!important}html body header .brand{width:100%!important;text-align:center!important;font-size:20px!important}}";document.head.appendChild(st)}catch(e){}})();
