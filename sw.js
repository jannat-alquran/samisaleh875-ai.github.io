/* جنة القرءان — service worker
   القاعدة: صفحات HTML دائمًا من الشبكة (network-first) عشان أي تحديث يوصل فورًا،
   والكاش للملفات الثابتة بس (css/js/صور/خطوط)، والفشل بيرجع للكاش. */
const V = 'jannat-v422-20261219lang20261219radio2';
/* كل أسماء الكاشات المستخدمة في الموقع. أي كاش مش في القايمة دي بيتشال عند التحديث.
   قايمة صريحة بالمسموح، مش استثناءات — عشان محدش ينسى اسم ويتمسح تنزيل الزوار. */
const KEEP = [V, V + '-api', 'jq-audio-v1', 'jq-audio'];
const CORE = [
  './manifest.webmanifest', 'icon.svg', 'share.js', 'nav.js?v=2', 'i18n.js',
  'sami-a11y.js?v=2.2', 'app_vayah.js', 'adhkar.js?v=ak1', 'tasmi3.json',
  'js/app-core.js', 'index.html', 'quran.html', 'adhkar.html', 'tafsir.html', 'fonts/noto-naskh.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(V)
      .then(c => Promise.all(CORE.map(u => c.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => KEEP.indexOf(k) < 0).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isHtml(req, url) {
  if (req.mode === 'navigate') return true;
  if (/\.html?$/i.test(url.pathname)) return true;
  if (url.pathname.endsWith('/')) return true;
  return false;
}

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);

  /* ملفات الزحف ما تتخزنش في الكاش */
  if (/^\/(sitemap[^\/]*\.xml|robots\.txt)$/.test(u.pathname)) return;

  /* الصوت: كاش أولًا */
  if (/\.mp3$/i.test(u.pathname)) {
    e.respondWith(caches.match(r, { ignoreSearch: true }).then(m => m || fetch(r)));
    return;
  }
  if (/\.pdf$/i.test(u.pathname)) return;
  if (/stream|radio/i.test(u.pathname + u.hostname)) return;

  if (u.origin === location.origin) {
    if (isHtml(r, u)) {
      /* شبكة أولًا — الكاش للطوارئ بس */
      e.respondWith(
        fetch(r, { cache: 'no-store' })
          .then(x => { if (x && x.ok) caches.open(V).then(c => c.put(r, x.clone())); return x; })
          .catch(() => caches.match(r, { ignoreSearch: true })
            .then(m => m || caches.match('index.html')))
      );
      return;
    }
    /* كود وبيانات (js/css/json): شبكة أولًا — الموقع بيتغير كل يوم،
       والكاش احتياطي بس لو الشبكة قطعت. */
    if (/\.(js|css|json)$/i.test(u.pathname)) {
      e.respondWith(
        fetch(r, { cache: 'no-store' })
          .then(x => {
            if (x && x.ok) caches.open(V).then(c => c.put(r, x.clone()));
            return x;
          })
          .catch(() => caches.match(r, { ignoreSearch: true }))
      );
      return;
    }
    /* صور وخطوط: كاش أولًا مع تحديث في الخلفية */
    e.respondWith(
      caches.match(r, { ignoreSearch: true }).then(m => {
        const net = fetch(r).then(x => {
          if (x && x.ok) caches.open(V).then(c => c.put(r, x.clone()));
          return x;
        }).catch(() => m);
        return m || net;
      })
    );
    return;
  }

  /* مواقيت الصلاة: شبكة أولًا. الرقم الغلط في ميعاد الصلاة أخطر من أي تأخير،
     فالكاش هنا للطوارئ بس (وبيكون لنفس اليوم لأن التاريخ جزء من العنوان). */
  if (/aladhan/.test(u.hostname)) {
    /* شبكة أولًا، والكاش للطوارئ بنفس اليوم بس: مواقيت يوم فاتت = صلاة غلط */
    const today = new Date().toISOString().slice(0, 10);
    e.respondWith(caches.open(V + '-api').then(c =>
      fetch(r).then(x => {
        if (x && x.ok) {
          const h = new Headers(x.headers); h.set('x-cached-day', today);
          c.put(r, new Response(x.clone().body, { status: x.status, statusText: x.statusText, headers: h }));
        }
        return x;
      }).catch(() => c.match(r).then(m => {
        if (!m) return Response.error();
        return m.headers.get('x-cached-day') === today ? m : Response.error();
      }))
    ));
    return;
  }

  if (/alquran\.cloud|jsdelivr|open-meteo|mp3quran|quranenc|github/.test(u.hostname)) {
    e.respondWith(caches.open(V + '-api').then(c => c.match(r).then(m => {
      const n = fetch(r).then(x => { if (x.ok) c.put(r, x.clone()); return x; }).catch(() => m);
      return m || n;
    })));
  }
});


/* تحميل تفسير سورة للقراءة أوفلاين (بيتبعت من الصفحة بعد ما التفسير يفتح) */
self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type !== 'precache-tafsir' || !d.surah) return;
  const n = ('00' + d.surah).slice(-3);
  const urls = ['tafsir/m/' + n + '.json', 'tafsir/s/' + n + '.json', 'surah/' + d.surah + '.html'];
  e.waitUntil(caches.open(V).then(c => Promise.all(urls.map(u => c.add(u).catch(() => null)))));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => {
    for (const c of l) { if ('focus' in c) { c.navigate && c.navigate('./#adhkar').catch(() => {}); return c.focus(); } }
    return self.clients.openWindow('./#adhkar');
  }));
});
