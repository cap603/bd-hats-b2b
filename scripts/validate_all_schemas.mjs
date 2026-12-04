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

const errors = [];

for (const file of htmlFiles) {
  const rel = path.relative(APP_DIR, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  const scripts = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const s of scripts) {
    try {
      const data = JSON.parse(s[1]);
      const checkNode = (node) => {
        if (!node || typeof node !== 'object') return;

        if (node['@type'] === 'Product') {
          // Google requirement: Product must have offers, review, or aggregateRating
          if (!node.offers && !node.review && !node.aggregateRating) {
            errors.push({ file: rel, type: 'Product', issue: 'Missing offers, review, or aggregateRating' });
          }
          if (node.offers) {
            const off = node.offers;
            if (off['@type'] === 'AggregateOffer') {
              if (!off.lowPrice) errors.push({ file: rel, type: 'AggregateOffer', issue: 'Missing lowPrice' });
              if (!off.priceCurrency) errors.push({ file: rel, type: 'AggregateOffer', issue: 'Missing priceCurrency' });
            }
          }
        }

        if (node['@type'] === 'FAQPage') {
          if (!Array.isArray(node.mainEntity) || node.mainEntity.length === 0) {
            errors.push({ file: rel, type: 'FAQPage', issue: 'Empty mainEntity' });
          }
        }

        if (node['@type'] === 'BreadcrumbList') {
          if (!Array.isArray(node.itemListElement) || node.itemListElement.length === 0) {
            errors.push({ file: rel, type: 'BreadcrumbList', issue: 'Empty itemListElement' });
          }
        }

        if (node['@type'] === 'Article') {
          if (!node.headline) errors.push({ file: rel, type: 'Article', issue: 'Missing headline' });
        }

        for (const k of Object.keys(node)) {
          if (typeof node[k] === 'object') checkNode(node[k]);
        }
      };

      checkNode(data);
    } catch (e) {
      errors.push({ file: rel, type: 'JSON', issue: `Parse error: ${e.message}` });
    }
  }
}

console.log(`Schema check complete. Found ${errors.length} errors:`);
console.log(JSON.stringify(errors, null, 2));
