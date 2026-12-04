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

const routes = new Set();
for (const f of htmlFiles) {
  const rel = path.relative(APP_DIR, f).replace(/\\/g, '/');
  let r = '/' + rel.replace(/\.html$/, '');
  routes.add(r);
}

const incoming = new Map();
for (const r of routes) incoming.set(r, new Set());

for (const f of htmlFiles) {
  const rel = path.relative(APP_DIR, f).replace(/\\/g, '/');
  let currentRoute = '/' + rel.replace(/\.html$/, '');
  const html = fs.readFileSync(f, 'utf8');

  const hrefs = [...html.matchAll(/<a[^>]*href=["']([^"']+)["'][^>]*>/gi)].map(m => m[1]);
  for (const h of hrefs) {
    let target = h.replace(/^https:\/\/bdjunyang\.com/, '').split('#')[0].split('?')[0];
    if (target.endsWith('/') && target.length > 1) target = target.slice(0, -1);
    if (incoming.has(target)) {
      incoming.get(target).add(currentRoute);
    }
  }
}

const results = [];
for (const [r, sources] of incoming.entries()) {
  results.push({ route: r, count: sources.size, sources: [...sources] });
}

results.sort((a, b) => a.count - b.count);
console.log('Routes with <= 2 incoming links:');
for (const res of results.filter(r => r.count <= 2)) {
  console.log(`[x${res.count}] ${res.route} (from: ${res.sources.join(', ')})`);
}
