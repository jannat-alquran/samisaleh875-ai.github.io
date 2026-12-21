/* Service Worker — بيتولّد آليًا. متعدّلوش بإيدك.
   اسم الكاش = بصمة SHA-256 لمحتوى كل ملفات الموقع. */
const CACHE = 'qapp2-20261221arabic';
const ASSETS = [
  './',
  './app.js',
  './audio/adhan-4.mp3',
  './contact.html',
  './css/alive.css',
  './css/extra2.css',
  './css/radio.css',
  './data/asbab.json',
  './data/asma.json',
  './data/azkar-index.js',
  './data/duas.json',
  './data/hadith-sunan.json',
  './data/hadith.json',
  './data/impactful.json',
  './data/mawsu.json',
  './data/meta.json',
  './data/prophets.json',
  './data/pickthall.json',
  './data/quran.json',
  './data/reciters.json',
  './data/seerah.json',
  './data/tafsir.json',
  './favicon.ico',
  './fonts/amiri-quran-ar.woff2',
  './fonts/noto-naskh-400.woff2',
  './fonts/scheherazade-new-ar.woff2',
  './fonts/tajawal-400.woff2',
  './fonts/tajawal-700.woff2',
  './icons/apple-touch-icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512-maskable.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './index.html',
  './js/alive.js',
  './js/badges.js',
  './js/dl.js',
  './js/extra.js',
  './js/finder.js',
  './js/hcal.js',
  './js/hifz.js',
  './js/i18n.js',
  './js/imgcard.js',
  './js/impactful.js',
  './js/juzhizb.js',
  './js/juzindex.js',
  './js/kids.js',
  './js/library.js',
  './js/links.js',
  './js/mem.js',
  './js/mutash.js',
  './js/player.js',
  './js/prayer.js',
  './js/pwa.js',
  './js/qibla-live.js',
  './js/quiz.js',
  './js/recite.js',
  './js/review.js',
  './js/stats2.js',
  './js/tasme.js',
  './js/tasmeui.js',
  './manifest.webmanifest',
  './privacy.html',
  './robots.txt',
  './styles.css'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.allSettled(ASSETS.map(a => c.add(a))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE && k.indexOf('qapp2-20261221arabic') !== 0).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(resp => {
      const copy = resp.clone();
      caches.open(CACHE).then(c => c.put('./index.html', copy)).catch(() => {});
      return resp;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request).then(resp => {
      if (resp && resp.ok) {
        const copy = resp.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      }
      return resp;
    }).catch(() => hit);
    return hit || net;
  }));
});
