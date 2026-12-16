/* فحص الأوفلاين — بيزور كل صفحات sitemap.xml أونلاين (تسخين الكاش)، بعدين بيقطع الشبكة ويقيس كل صفحة.
   التشغيل: node tests/offline-check.mjs   (محتاج puppeteer-core + كروم، مش جزء من تشغيل الموقع) */
import fs from 'fs';
import puppeteer from 'puppeteer-core';
const SITE = 'https://samisaleh875-ai.github.io';
const xml = fs.readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8');
const urls = [...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(SITE, '')))];
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', userDataDir: '/tmp/jq-offline-profile', args: ['--no-sandbox', '--lang=ar'] });
const p = await b.newPage(); await p.setViewport({ width: 390, height: 844 });
await p.goto(SITE + '/', { waitUntil: 'networkidle2' });
await new Promise(r => setTimeout(r, 4000));
for (const u of urls) { try { await p.goto(SITE + u, { waitUntil: 'domcontentloaded', timeout: 20000 }); await new Promise(r => setTimeout(r, 350)); } catch {} }
await p.setOfflineMode(true);
let ok = 0, bad = [];
for (const u of urls) {
  try {
    const resp = await p.goto(SITE + u, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await new Promise(r => setTimeout(r, 400));
    const len = await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim().length);
    if (resp && resp.status() === 200 && len > 200) ok++; else bad.push({ u, status: resp && resp.status(), len });
  } catch (e) { bad.push({ u, err: e.message.split('\n')[0] }); }
}
await p.setOfflineMode(false);
await b.close();
console.log(`أوفلاين: ${ok}/${urls.length} صفحة شغالة`);
if (bad.length) console.log('فشلت:', JSON.stringify(bad, null, 1));
process.exit(bad.length ? 1 : 0);
