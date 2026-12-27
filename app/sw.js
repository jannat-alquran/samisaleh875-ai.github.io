/* service worker — نسخة ٥ (٢٧ ديسمبر ٢٠٢٦)
   الهدف: التطبيق يفتح ويشتغل كامل من غير نت بعد أول فتحة، ومن غير ما المستخدم يدوس أي زرار.

   ١) القوقعة كلها في الكاش: الصفحة، الستايلات، السكربتات، الخطوط، الأيقونات.
   ٢) نصوص التشغيل (الفهرس + المصحف + التفسير + الأدعية + الأسماء) بتتحمّل في الخلفية
      أول ما الصفحة تتفتح، وبتتخزن في IndexedDB بنفس المفتاح والشكل اللي
      js/offline-pack.js وapp.js بيقراوا بيه (qapp2-off / files / {done, got, total, text}).
   ٣) المكتبة (الحديث والسنن والأسباب والترجمة...) بتتحمّل بعدها في الخلفية لو الشبكة تسمح.
   ٤) أي طلب تاني من نفس الموقع بيتكاش أول ما يتفتح، ولو النت مقفول وملف مش في الكاش
      بنرد عليه من IndexedDB.

   ممنوع يتكاش: العدّادات، وأي طلب Range (الصوت)، وأي حاجة مش من نفس الموقع. */

const CACHE = 'qapp5-20261227a';
const OLD = /^qapp[1-4]-/;

const SHELL = [
  './',
  './index.html',
  './build.json',
  './styles.css',
  './janna-theme.css',
  './css/alive.css',
  './css/extra2.css',
  './css/radio.css',
  './css/hdr-20261225.css',
  './app.js',
  './js/b1.js',
  './js/b2.js',
  './js/offline-pack.js',
  './js/site-nav.js',
  './manifest.webmanifest',
  './fonts/tajawal-400.woff2',
  './fonts/tajawal-700.woff2',
  './fonts/scheherazade-new-ar.woff2',
  './fonts/noto-naskh-400.woff2',
  './fonts/amiri-quran-ar.woff2',
  './icons/logo-64.png',
  './icons/icon-16.png',
  './icons/icon-32.png',
  './icons/icon-48.png',
  './icons/icon-192.png',
  './icons/icon-192-maskable.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon-180.png',
  './favicon.ico',
  './data/day-ayah.js',
  './fresh-check.js',
  './download/app-update.js',
  './contact.html',
  './privacy.html'
];

/* الأساسي: من غيره التطبيق مش شغال (نص المصحف والتفسير والذكر والمواقيت) */
const DATA1 = [
  'data/meta.json',
  'data/quran.json',
  'data/tafsir.json',
  'data/duas.json',
  'data/asma.json'
];

/* المكتبة: بتتحمّل بعد الأساسي لو الشبكة مش موفّرة بيانات */
const DATA2 = [
  'data/hadith.json',
  'data/hadith-sunan.json',
  'data/asbab.json',
  'data/pickthall.json',
  'data/prophets.json',
  'data/mawsu.json',
  'data/impactful.json',
  'data/seerah.json',
  'data/reciters.json'
];

const ALL = DATA1.concat(DATA2);
const NO_CACHE = /(^|\/)(counters?|stats|visits?|hit)(\.|\/|$)|^\/api\//i;

const SCOPE = new URL(self.registration.scope).pathname;

/* ---------- IndexedDB (نفس مخزن offline-pack.js) ---------- */
const DB = 'qapp2-off', ST = 'files';
let dbp = null;
function db() {
  if (dbp) return dbp;
  dbp = new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(ST)) r.result.createObjectStore(ST); };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  return dbp;
}
function idbGet(k) {
  return db().then((d) => new Promise((res, rej) => {
    const t = d.transaction(ST, 'readonly').objectStore(ST).get(k);
    t.onsuccess = () => res(t.result || null);
    t.onerror = () => rej(t.error);
  })).catch(() => null);
}
function idbPut(k, v) {
  return db().then((d) => new Promise((res, rej) => {
    const t = d.transaction(ST, 'readwrite').objectStore(ST).put(v, k);
    t.onsuccess = () => res(true);
    t.onerror = () => rej(t.error);
  })).catch(() => false);
}

/* ---------- تنزيل النصوص في الخلفية ---------- */
function storeOne(key) {
  return idbGet(key).then((rec) => {
    if (rec && rec.done && rec.text) return 'have';
    return fetch(new URL(key, self.registration.scope).href, { cache: 'reload' }).then((r) => {
      if (!r || !r.ok) return 'miss';
      return r.text().then((text) => {
        if (!text || text.length < 20) return 'miss';
        return idbPut(key, { done: true, got: text.length, total: text.length, text }).then(() => 'saved');
      });
    }).catch(() => 'offline');
  });
}
function series(list) {
  return list.reduce((p, u) => p.then((acc) => storeOne(u).then((s) => { acc[u] = s; return acc; })), Promise.resolve({}));
}
function lightNet() {
  try {
    const c = navigator.connection || {};
    if (c.saveData) return true;
    return /(^|-)2g$/.test(String(c.effectiveType || ''));
  } catch (e) { return false; }
}

let running = null;
function ensureData() {
  if (running) return running;
  running = series(DATA1)
    .then((acc) => lightNet() ? acc : series(DATA2).then((b) => Object.assign(acc, b)))
    .catch(() => ({}))
    .then((acc) => { running = null; return acc; });
  return running;
}

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(SHELL.map((u) =>
        c.add(new Request(u, { cache: 'reload' })).catch(() => null)
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.map((k) => (OLD.test(k) && k !== CACHE) ? caches.delete(k) : null)))
      .then(() => self.clients.claim())
      .then(() => ensureData())
      .catch(() => null)
  );
});

/* الصفحة تقدر تطلب التنزيل صريح (زرار «نزّل للقراءة من غير نت») */
self.addEventListener('message', (e) => {
  const d = e.data;
  if (d === 'ensure' || d === 'qapp-ensure' || (d && (d.type === 'ensure' || d === 'ensure'))) {
    e.waitUntil(ensureData());
  }
});

function norm(u) { return u.origin + u.pathname; }
function keyOf(pathname) {
  if (SCOPE && SCOPE !== '/' && pathname.indexOf(SCOPE) === 0) return pathname.slice(SCOPE.length);
  return pathname.replace(/^\//, '');
}

function fromIDB(key) {
  return idbGet(key).then((rec) => {
    if (!rec || !rec.done || !rec.text) return null;
    return new Response(rec.text, {
      status: 200,
      headers: { 'Content-Type': /\.json$/i.test(key) ? 'application/json; charset=utf-8' : 'text/plain; charset=utf-8' }
    });
  });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  let u;
  try { u = new URL(req.url); } catch (err) { return; }
  /* http/https بس: بلوب وداتا (الصوت المحمّل) مايتلمسوش */
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return;
  if (u.origin !== location.origin) return;
  if (NO_CACHE.test(u.pathname)) return;
  if (req.headers.get('range')) return;

  const key = keyOf(u.pathname);
  const isData = ALL.indexOf(key) >= 0;

  if (req.mode === 'navigate') {
    e.waitUntil(ensureData());
    e.respondWith(
      fetch(req).then((r) => {
        if (r && r.ok) {
          const copy = r.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy)).catch(() => {});
        }
        return r;
      }).catch(async () => {
        const hit = await caches.match('./index.html', { ignoreSearch: true })
          || await caches.match('./', { ignoreSearch: true })
          || await caches.match(req, { ignoreSearch: true });
        return hit || Response.error();
      })
    );
    return;
  }

  const ck = norm(u);
  e.respondWith(
    caches.match(ck, { ignoreSearch: true }).then((hit) => {
      const net = fetch(req).then((r) => {
        if (r && r.ok && r.type === 'basic') {
          const copy = r.clone();
          caches.open(CACHE).then((c) => c.put(ck, copy)).catch(() => {});
        }
        return r;
      }).catch(async () => {
        if (hit) return hit;
        if (isData) {
          const fromStore = await fromIDB(key);
          if (fromStore) return fromStore;
        }
        return Response.error();
      });
      return hit || net;
    })
  );
});
