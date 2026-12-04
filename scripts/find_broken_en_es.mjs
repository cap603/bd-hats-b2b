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

const allHtml = getAllHtmlFiles(APP_DIR);
const validRoutes = new Set();
for (const f of allHtml) {
  const rel = path.relative(APP_DIR, f).replace(/\\/g, '/');
  let r = '/' + rel.replace(/\.html$/, '');
  if (r.endsWith('/index')) r = r.slice(0, -6);
  if (r === '/_not-found') continue;
  validRoutes.add(r);
}

// Check only en and es pages
const enEsFiles = allHtml.filter(f => {
  const rel = path.relative(APP_DIR, f).replace(/\\/g, '/');
  return rel.startsWith('en') || rel.startsWith('es');
});

console.log(`Checking ${enEsFiles.length} en/es files against ${validRoutes.size} valid routes...`);

const broken = [];
for (const f of enEsFiles) {
  const rel = path.relative(APP_DIR, f).replace(/\\/g, '/');
  let currentRoute = '/' + rel.replace(/\.html$/, '');
  const html = fs.readFileSync(f, 'utf8');

  const hrefs = [...html.matchAll(/<a[^>]*href=["']([^"']+)["'][^>]*>/gi)].map(m => m[1]);
  for (const href of hrefs) {
    if (!href.startsWith('/') && !href.startsWith('https://bdjunyang.com')) continue;
    let target = href.replace(/^https:\/\/bdjunyang\.com/, '').split('#')[0].split('?')[0];
    if (target.endsWith('/') && target.length > 1) target = target.slice(0, -1);
    if (!target) target = currentRoute.startsWith('/es') ? '/es' : '/en';

    if (!validRoutes.has(target)) {
      broken.push({ from: currentRoute, href, target });
    }
  }
}

console.log(`Total broken links in en/es pages: ${broken.length}`);
const unique = new Map();
for (const b of broken) {
  const k = `${b.from} -> ${b.target}`;
  if (!unique.has(k)) unique.set(k, b);
}
console.log('Unique broken links in en/es:');
console.log(JSON.stringify([...unique.values()], null, 2));
