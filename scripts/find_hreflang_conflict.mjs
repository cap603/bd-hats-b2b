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

for (const file of htmlFiles) {
  const rel = path.relative(APP_DIR, file).replace(/\\/g, '/');
  let currentRoute = '/' + rel.replace(/\.html$/, '');
  if (currentRoute === '/_not-found') continue;

  const html = fs.readFileSync(file, 'utf8');

  const canonicalMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i);
  const canonical = canonicalMatch ? canonicalMatch[1] : '';

  const hreflangs = [...html.matchAll(/<link[^>]*hreflang=["']([^"']+)["'][^>]*href=["']([^"']+)["'][^>]*>/gi)];
  
  // Check if canonical is root but page is not root
  const isRoot = currentRoute === '/en' || currentRoute === '/es' || currentRoute === '/de' || currentRoute === '/fr' || currentRoute === '/it' || currentRoute === '/ja' || currentRoute === '/pt';
  
  if (!isRoot && canonical.match(/https:\/\/bdjunyang\.com\/[a-z]{2}$/)) {
    console.log(`[CANONICAL_POINTS_TO_ROOT] Route: ${currentRoute} -> Canonical: ${canonical}`);
  }

  // Check all hreflangs
  for (const m of hreflangs) {
    const lang = m[1];
    const href = m[2];
    if (!isRoot && href.match(/https:\/\/bdjunyang\.com\/[a-z]{2}$/)) {
      console.log(`[HREFLANG_POINTS_TO_ROOT] Route: ${currentRoute} -> Hreflang(${lang}): ${href}`);
    }
  }
}
