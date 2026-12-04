import fs from 'node:fs';
import path from 'node:path';

const APP_DIR = path.resolve('.next/server/app');

function getAllHtmlFiles(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      getAllHtmlFiles(filePath, fileList);
    } else if (file.endsWith('.html')) {
      fileList.push(filePath);
    }
  }
  return fileList;
}

const htmlFiles = getAllHtmlFiles(APP_DIR);
console.log(`Found ${htmlFiles.length} HTML files in ${APP_DIR}`);

const validRoutes = new Set();
for (const f of htmlFiles) {
  const rel = path.relative(APP_DIR, f).replace(/\\/g, '/');
  let r = '/' + rel.replace(/\.html$/, '');
  if (r.endsWith('/index')) r = r.slice(0, -6);
  if (r === '/_not-found') continue;
  validRoutes.add(r);
}

const enEsHtmlFiles = htmlFiles.filter(f => {
  const rel = path.relative(APP_DIR, f).replace(/\\/g, '/');
  return rel.startsWith('en') || rel.startsWith('es');
});
console.log(`Auditing ${enEsHtmlFiles.length} EN and ES pages...`);

const report = {
  brokenInternalLinks: [],
  hreflangConflicts: [],
  schemaErrors: [],
  longTitles: [],
  lowWordCount: [],
  lowTextRatio: [],
  singleIncomingLink: [],
  unfollowedWhatsAppLinks: [],
  downloadTechpackPromises: []
};

const incoming = new Map();
for (const r of validRoutes) incoming.set(r, new Set());

for (const f of enEsHtmlFiles) {
  const rel = path.relative(APP_DIR, f).replace(/\\/g, '/');
  let currentRoute = '/' + rel.replace(/\.html$/, '');
  const html = fs.readFileSync(f, 'utf8');

  // 1. Title length
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const title = titleMatch ? titleMatch[1] : '';
  if (title.length > 65) {
    report.longTitles.push({ route: currentRoute, length: title.length, title });
  }

  // 2. Canonical & Hreflang
  const canonicalMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i);
  const canonical = canonicalMatch ? canonicalMatch[1] : '';
  const hreflangs = [...html.matchAll(/<link[^>]*hreflang=["']([^"']+)["'][^>]*href=["']([^"']+)["'][^>]*>/gi)];
  
  const isRoot = currentRoute === '/en' || currentRoute === '/es';
  if (!isRoot && canonical.match(/https:\/\/bdjunyang\.com\/[a-z]{2}$/)) {
    report.hreflangConflicts.push({ route: currentRoute, issue: 'Canonical points to root instead of subpage', canonical });
  }
  for (const m of hreflangs) {
    const lang = m[1];
    const href = m[2];
    if (!isRoot && href.match(/https:\/\/bdjunyang\.com\/[a-z]{2}$/)) {
      report.hreflangConflicts.push({ route: currentRoute, issue: `Hreflang(${lang}) points to root`, href });
    }
  }

  // 3. Schema JSON-LD
  const scripts = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const s of scripts) {
    try {
      const data = JSON.parse(s[1]);
      const checkNode = (node) => {
        if (!node || typeof node !== 'object') return;
        if (node['@type'] === 'Product') {
          if (!node.offers && !node.review && !node.aggregateRating) {
            report.schemaErrors.push({ route: currentRoute, issue: 'Product missing offers/review/aggregateRating' });
          }
          if (node.offers) {
            const off = node.offers;
            if (off['@type'] === 'AggregateOffer') {
              if (!off.lowPrice) report.schemaErrors.push({ route: currentRoute, issue: 'AggregateOffer missing lowPrice' });
              if (!off.priceCurrency) report.schemaErrors.push({ route: currentRoute, issue: 'AggregateOffer missing priceCurrency' });
            }
          }
        }
        for (const k of Object.keys(node)) {
          if (typeof node[k] === 'object') checkNode(node[k]);
        }
      };
      checkNode(data);
    } catch (e) {
      report.schemaErrors.push({ route: currentRoute, issue: `JSON-LD parse error: ${e.message}` });
    }
  }

  // 4. Links & Inbound links
  const aTags = [...html.matchAll(/<a\s+([^>]*?)href=["']([^"']+)["']([^>]*?)>/gi)];
  for (const m of aTags) {
    const fullAttrs = m[1] + ' ' + m[3];
    const href = m[2].trim();
    if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) continue;

    if (href.startsWith('/') || href.startsWith('https://bdjunyang.com')) {
      let target = href.replace(/^https:\/\/bdjunyang\.com/, '').split('#')[0].split('?')[0];
      if (target.endsWith('/') && target.length > 1) target = target.slice(0, -1);
      if (!target) target = currentRoute.startsWith('/es') ? '/es' : '/en';

      if (validRoutes.has(target)) {
        incoming.get(target)?.add(currentRoute);
      } else {
        report.brokenInternalLinks.push({ from: currentRoute, href, target });
      }
    } else if (href.includes('wa.me')) {
      if (!/rel=["'][^"']*nofollow[^"']*["']/i.test(fullAttrs)) {
        report.unfollowedWhatsAppLinks.push({ from: currentRoute, href });
      }
    }
  }

  // 5. Text / HTML ratio & Word count
  const noScript = html.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
                       .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
                       .replace(/<!--[\s\S]*?-->/g, '');
  const cleanText = noScript.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const ratio = cleanText.length / html.length;
  const words = cleanText.split(/\s+/).filter(w => w.length > 0).length;

  if (words < 250) {
    report.lowWordCount.push({ route: currentRoute, words, ratio: Math.round(ratio * 1000) / 1000 });
  }
  if (ratio < 0.08) {
    report.lowTextRatio.push({ route: currentRoute, ratio: Math.round(ratio * 1000) / 1000, words, textLen: cleanText.length });
  }

  // 6. Check for download tech pack promises
  if (/download.*tech.*pack/i.test(cleanText) || /descargar.*tech.*pack/i.test(cleanText)) {
    report.downloadTechpackPromises.push({ route: currentRoute });
  }
}

// Single incoming link
for (const [route, sources] of incoming.entries()) {
  if (enEsHtmlFiles.some(f => f.includes(route.slice(1)))) {
    if (sources.size === 1) {
      report.singleIncomingLink.push({ route, from: [...sources][0] });
    }
  }
}

console.log('\n================ AUDIT SUMMARY ================');
console.log(`1. Broken Internal Links: ${report.brokenInternalLinks.length}`);
if (report.brokenInternalLinks.length) console.log(report.brokenInternalLinks);

console.log(`2. Hreflang Conflicts: ${report.hreflangConflicts.length}`);
if (report.hreflangConflicts.length) console.log(report.hreflangConflicts);

console.log(`3. Schema Markup Errors: ${report.schemaErrors.length}`);
if (report.schemaErrors.length) console.log(report.schemaErrors);

console.log(`4. Long Titles (>65 chars): ${report.longTitles.length}`);
if (report.longTitles.length) console.log(report.longTitles);

console.log(`5. Low Word Count (<250 words): ${report.lowWordCount.length}`);
if (report.lowWordCount.length) console.log(report.lowWordCount);

console.log(`6. Low Text-to-HTML Ratio (<0.08): ${report.lowTextRatio.length}`);
if (report.lowTextRatio.length) console.log(report.lowTextRatio);

console.log(`7. Single Incoming Links: ${report.singleIncomingLink.length}`);
if (report.singleIncomingLink.length) console.log(report.singleIncomingLink);

console.log(`8. Unfollowed WhatsApp Links: ${report.unfollowedWhatsAppLinks.length}`);

console.log(`9. Download Tech Pack Promises: ${report.downloadTechpackPromises.length}`);
if (report.downloadTechpackPromises.length) console.log(report.downloadTechpackPromises);
