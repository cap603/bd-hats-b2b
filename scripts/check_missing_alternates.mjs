import fs from 'node:fs';
import path from 'node:path';

const APP_LOCALE = path.resolve('app/[locale]');

function findPages(dir, list = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      findPages(full, list);
    } else if (e.name === 'page.tsx' || e.name === 'page.jsx') {
      list.push(dir);
    }
  }
  return list;
}

const pageDirs = findPages(APP_LOCALE);
console.log(`Found ${pageDirs.length} page directories under app/[locale]`);

const missingAlternates = [];

for (const dir of pageDirs) {
  const rel = path.relative(APP_LOCALE, dir).replace(/\\/g, '/');
  if (!rel) continue; // root [locale] page

  // Check if layout.tsx exists in this dir
  const layoutPath = path.join(dir, 'layout.tsx');
  const pagePath = path.join(dir, 'page.tsx');

  let hasAlternates = false;

  if (fs.existsSync(layoutPath)) {
    const layoutContent = fs.readFileSync(layoutPath, 'utf8');
    if (layoutContent.includes('alternates') || layoutContent.includes('getAlternateLanguages')) {
      hasAlternates = true;
    }
  }

  if (fs.existsSync(pagePath)) {
    const pageContent = fs.readFileSync(pagePath, 'utf8');
    if (pageContent.includes('generateMetadata') && pageContent.includes('alternates')) {
      hasAlternates = true;
    }
  }

  if (!hasAlternates) {
    missingAlternates.push(rel);
  }
}

console.log('Directories missing alternates/layout metadata:', missingAlternates);
