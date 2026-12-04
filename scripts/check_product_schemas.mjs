import fs from 'node:fs';
import path from 'node:path';

const APP_DIR = path.resolve('.next/server/app');

for (const lang of ['en', 'es']) {
  const pdir = path.join(APP_DIR, lang, 'product');
  if (!fs.existsSync(pdir)) continue;
  const files = fs.readdirSync(pdir).filter(f => f.endsWith('.html'));
  for (const f of files) {
    const html = fs.readFileSync(path.join(pdir, f), 'utf8');
    const scripts = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    for (const s of scripts) {
      try {
        const json = JSON.parse(s[1]);
        if (json['@type'] === 'Product') {
          console.log(`[${lang}] ${f.replace('.html', '')}: hasOffers=${!!json.offers}, offersType=${json.offers ? json.offers['@type'] : 'none'}, lowPrice=${json.offers ? json.offers.lowPrice : 'none'}`);
        }
      } catch (e) {
        console.error(`Error parsing JSON-LD in ${lang}/${f}:`, e.message);
      }
    }
  }
}
