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

const htmlFiles = getAllHtmlFiles(APP_DIR).filter(f => {
  const rel = path.relative(APP_DIR, f).replace(/\\/g, '/');
  return rel.startsWith('en') || rel.startsWith('es');
});

const extLinks = new Map();

for (const file of htmlFiles) {
  const rel = path.relative(APP_DIR, file).replace(/\\/g, '/');
  let currentRoute = '/' + rel.replace(/\.html$/, '');
  const html = fs.readFileSync(file, 'utf8');

  const aTags = [...html.matchAll(/<a\s+([^>]*?)href=["']([^"']+)["']([^>]*?)>/gi)];
  for (const m of aTags) {
    const fullAttrs = m[1] + ' ' + m[3];
    const href = m[2];
    if (href.startsWith('http://') || href.startsWith('https://')) {
      if (!href.startsWith('https://bdjunyang.com')) {
        const hasNofollow = /rel=["'][^"']*nofollow[^"']*["']/i.test(fullAttrs);
        const relAttr = (fullAttrs.match(/rel=["']([^"']+)["']/i) || [])[1] || 'none';
        if (!extLinks.has(href)) {
          extLinks.set(href, { count: 0, pages: [], rel: relAttr });
        }
        const item = extLinks.get(href);
        item.count++;
        if (!item.pages.includes(currentRoute)) item.pages.push(currentRoute);
      }
    }
  }
}

console.log(`Found ${extLinks.size} unique external links across EN/ES:`);
for (const [url, data] of extLinks.entries()) {
  console.log(`[x${data.count}] rel="${data.rel}" ${url.slice(0, 80)} (on ${data.pages.length} pages)`);
}
