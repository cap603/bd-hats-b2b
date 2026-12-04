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
console.log(`Found ${htmlFiles.length} HTML files in .next/server/app\n`);

// 1. Map all existing routes
const existingRoutes = new Set();
for (const file of htmlFiles) {
  const rel = path.relative(APP_DIR, file).replace(/\\/g, '/');
  // convert filename to route
  let route = '/' + rel.replace(/\.html$/, '');
  if (route.endsWith('/index')) route = route.slice(0, -6);
  if (route === '/_not-found') continue;
  existingRoutes.add(route);
}
console.log(`Total valid prerendered routes: ${existingRoutes.size}`);

// 2. Scan for internal links & check against existing routes
const internalLinks = [];
const externalLinks = new Map(); // url -> count
const incomingLinks = new Map(); // route -> Set of source routes
for (const r of existingRoutes) incomingLinks.set(r, new Set());

const brokenInternalLinks = [];
const longTitles = [];
const hreflangIssues = [];
const schemaIssues = [];
const textRatios = [];
const wordCounts = [];

for (const file of htmlFiles) {
  const rel = path.relative(APP_DIR, file).replace(/\\/g, '/');
  let currentRoute = '/' + rel.replace(/\.html$/, '');
  if (currentRoute === '/_not-found') continue;

  const html = fs.readFileSync(file, 'utf8');

  // Title check
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const title = titleMatch ? titleMatch[1] : '';
  if (title.length > 60) {
    longTitles.push({ route: currentRoute, length: title.length, title });
  }

  // Hreflang check
  const hreflangs = [...html.matchAll(/<link[^>]*rel=["']alternate["'][^>]*hreflang=["']([^"']+)["'][^>]*href=["']([^"']+)["'][^>]*>/gi)];
  const seenHreflangs = new Map();
  for (const m of hreflangs) {
    const lang = m[1].toLowerCase();
    const href = m[2];
    if (seenHreflangs.has(lang) && seenHreflangs.get(lang) !== href) {
      hreflangIssues.push({ route: currentRoute, conflict: `Duplicate hreflang ${lang} with different href: ${seenHreflangs.get(lang)} vs ${href}` });
    }
    seenHreflangs.set(lang, href);
  }
  // Also check if canonical matches hreflang self-reference
  const canonicalMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i);
  const canonical = canonicalMatch ? canonicalMatch[1] : '';

  // JSON-LD schema check
  const jsonLdMatches = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const jm of jsonLdMatches) {
    try {
      const data = JSON.parse(jm[1]);
      const checkSchema = (item) => {
        if (!item || typeof item !== 'object') return;
        const type = item['@type'];
        if (type === 'Product') {
          if (item.seller) {
            schemaIssues.push({ route: currentRoute, issue: 'Product has root seller property' });
          }
          if (item.offers) {
            const offers = item.offers;
            if (offers['@type'] === 'AggregateOffer') {
              if (!offers.lowPrice || offers.lowPrice === '' || isNaN(Number(offers.lowPrice))) {
                schemaIssues.push({ route: currentRoute, issue: `Product AggregateOffer missing valid lowPrice: ${offers.lowPrice}` });
              }
              if (offers.seller && typeof offers.seller !== 'object') {
                schemaIssues.push({ route: currentRoute, issue: 'offers.seller is not an object' });
              }
            } else if (offers['@type'] === 'Offer') {
              if (!offers.price) {
                schemaIssues.push({ route: currentRoute, issue: 'Offer missing price' });
              }
            }
          }
        }
        if (type === 'WebApplication') {
          schemaIssues.push({ route: currentRoute, issue: 'WebApplication schema present' });
        }
        // recurse
        for (const k of Object.keys(item)) {
          if (typeof item[k] === 'object') checkSchema(item[k]);
        }
      };
      checkSchema(data);
    } catch (e) {
      schemaIssues.push({ route: currentRoute, issue: `JSON.parse error: ${e.message}` });
    }
  }

  // Links check
  const hrefMatches = [...html.matchAll(/<a[^>]*href=["']([^"']+)["'][^>]*>/gi)];
  for (const hm of hrefMatches) {
    let href = hm[1].trim();
    if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) continue;

    if (href.startsWith('https://bdjunyang.com') || href.startsWith('/')) {
      let targetRoute = href.replace(/^https:\/\/bdjunyang\.com/, '');
      targetRoute = targetRoute.split('#')[0].split('?')[0];
      if (targetRoute.endsWith('/') && targetRoute.length > 1) targetRoute = targetRoute.slice(0, -1);
      if (!targetRoute) targetRoute = '/en'; // default

      // Record incoming internal link
      if (existingRoutes.has(targetRoute)) {
        incomingLinks.get(targetRoute)?.add(currentRoute);
      } else {
        brokenInternalLinks.push({ from: currentRoute, to: href, targetRoute });
      }
    } else if (href.startsWith('http://') || href.startsWith('https://')) {
      externalLinks.set(href, (externalLinks.get(href) || 0) + 1);
    }
  }

  // Text to HTML ratio
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const bodyContent = bodyMatch ? bodyMatch[1] : html;
  const noScript = bodyContent.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
                              .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
                              .replace(/<!--[\s\S]*?-->/g, '');
  const cleanText = noScript.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const ratio = cleanText.length / html.length;
  textRatios.push({ route: currentRoute, ratio, textLen: cleanText.length, htmlLen: html.length });

  // Word count
  const words = cleanText.split(/\s+/).filter(w => w.length > 0).length;
  wordCounts.push({ route: currentRoute, words, cleanText: cleanText.slice(0, 100) });
}

console.log('=== 1. BROKEN INTERNAL LINKS ===');
console.log(`Found ${brokenInternalLinks.length} broken internal links:`);
const uniqueBroken = [];
const seenBroken = new Set();
for (const b of brokenInternalLinks) {
  const k = `${b.from} -> ${b.to}`;
  if (!seenBroken.has(k)) {
    seenBroken.add(k);
    uniqueBroken.push(b);
  }
}
console.log(JSON.stringify(uniqueBroken, null, 2));

console.log('\n=== 2. HREFLANG ISSUES ===');
console.log(`Found ${hreflangIssues.length} hreflang conflict issues:`);
console.log(JSON.stringify(hreflangIssues, null, 2));

console.log('\n=== 3. STRUCTURED DATA SCHEMA ISSUES ===');
console.log(`Found ${schemaIssues.length} schema issues:`);
console.log(JSON.stringify(schemaIssues, null, 2));

console.log('\n=== 4. TITLE LENGTH > 60 ===');
longTitles.sort((a, b) => b.length - a.length);
console.log(`Found ${longTitles.length} titles > 60 chars. Top entries:`);
console.log(JSON.stringify(longTitles.slice(0, 10), null, 2));

console.log('\n=== 5. TEXT TO HTML RATIO (Lowest 15) ===');
textRatios.sort((a, b) => a.ratio - b.ratio);
console.log(JSON.stringify(textRatios.slice(0, 15), null, 2));

console.log('\n=== 6. WORD COUNT (Lowest 10) ===');
wordCounts.sort((a, b) => a.words - b.words);
console.log(JSON.stringify(wordCounts.slice(0, 10), null, 2));

console.log('\n=== 7. INCOMING INTERNAL LINKS COUNT ===');
const linkCounts = [];
for (const [route, sources] of incomingLinks.entries()) {
  linkCounts.push({ route, incomingCount: sources.size });
}
linkCounts.sort((a, b) => a.incomingCount - b.incomingCount);
const onlyOne = linkCounts.filter(l => l.incomingCount === 1);
console.log(`Pages with only 1 incoming internal link: ${onlyOne.length}`);
console.log(JSON.stringify(onlyOne.slice(0, 15), null, 2));

console.log('\n=== 8. EXTERNAL LINKS SAMPLE ===');
console.log(`Total unique external links: ${externalLinks.size}`);
for (const [url, count] of externalLinks.entries()) {
  if (url.includes('wa.me') || count > 1) {
    console.log(`[x${count}] ${url.slice(0, 100)}`);
  }
}
