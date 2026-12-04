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

console.log(`Checking hreflangs in ${htmlFiles.length} files...`);

const conflicts = [];

for (const file of htmlFiles) {
  const rel = path.relative(APP_DIR, file).replace(/\\/g, '/');
  let currentRoute = '/' + rel.replace(/\.html$/, '');
  if (currentRoute === '/_not-found') continue;

  const html = fs.readFileSync(file, 'utf8');

  // canonical
  const canonicalMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i);
  const canonical = canonicalMatch ? canonicalMatch[1] : '';

  // hreflangs
  const hreflangTags = [...html.matchAll(/<link[^>]*rel=["']alternate["'][^>]*hreflang=["']([^"']+)["'][^>]*href=["']([^"']+)["'][^>]*>/gi)];
  // Also check reverse attribute order
  const hreflangTagsRev = [...html.matchAll(/<link[^>]*href=["']([^"']+)["'][^>]*hreflang=["']([^"']+)["'][^>]*rel=["']alternate["'][^>]*>/gi)]
    .map(m => [m[0], m[2], m[1]]);
  
  const allHreflangs = [...hreflangTags.map(m => ({ lang: m[1], href: m[2] })), ...hreflangTagsRev.map(m => ({ lang: m[1], href: m[2] }))];

  // Check 1: multiple hreflang with same lang
  const langMap = new Map();
  for (const h of allHreflangs) {
    const l = h.lang.toLowerCase();
    if (langMap.has(l) && langMap.get(l) !== h.href) {
      conflicts.push({
        file: rel,
        route: currentRoute,
        type: 'duplicate_hreflang_different_href',
        lang: l,
        href1: langMap.get(l),
        href2: h.href
      });
    }
    langMap.set(l, h.href);
  }

  // Check 2: self-reference mismatch
  // If route is /en/... canonical should be https://bdjunyang.com/en/...
  // and hreflang="en" should match canonical
  if (currentRoute.startsWith('/en')) {
    const enHref = langMap.get('en');
    if (enHref && canonical && enHref !== canonical) {
      conflicts.push({
        file: rel,
        route: currentRoute,
        type: 'canonical_hreflang_mismatch',
        canonical,
        hreflangEn: enHref
      });
    }
  }
  if (currentRoute.startsWith('/es')) {
    const esHref = langMap.get('es');
    if (esHref && canonical && esHref !== canonical) {
      conflicts.push({
        file: rel,
        route: currentRoute,
        type: 'canonical_hreflang_mismatch',
        canonical,
        hreflangEs: esHref
      });
    }
  }

  // Check 3: If hreflang contains x-default or other codes
  // Let's inspect all hreflangs present on this route
  if (allHreflangs.length > 0 && currentRoute.includes('blog') || currentRoute.includes('carton-calculator') || currentRoute.includes('about')) {
    // sample
  }
}

console.log('Total conflicts found:', conflicts.length);
console.log(JSON.stringify(conflicts, null, 2));
