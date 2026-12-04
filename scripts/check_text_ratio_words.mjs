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
  // Check en and es
  return rel.startsWith('en') || rel.startsWith('es');
});

const pageStats = [];

for (const file of htmlFiles) {
  const rel = path.relative(APP_DIR, file).replace(/\\/g, '/');
  let currentRoute = '/' + rel.replace(/\.html$/, '');
  const html = fs.readFileSync(file, 'utf8');

  // Semrush Text to HTML ratio: visible text characters / total HTML characters
  // Visible text excludes scripts, styles, comments
  const noScript = html.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
                       .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
                       .replace(/<!--[\s\S]*?-->/g, '');
  const cleanText = noScript.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const ratio = cleanText.length / html.length;

  // Words count (English space-separated, or basic word boundaries)
  const words = cleanText.split(/\s+/).filter(w => w.length > 0).length;

  pageStats.push({
    route: currentRoute,
    ratio: Math.round(ratio * 1000) / 1000,
    textLen: cleanText.length,
    htmlLen: html.length,
    words
  });
}

pageStats.sort((a, b) => a.ratio - b.ratio);
console.log('=== LOWEST TEXT TO HTML RATIO (EN & ES) ===');
console.log(JSON.stringify(pageStats.slice(0, 15), null, 2));

pageStats.sort((a, b) => a.words - b.words);
console.log('\n=== LOWEST WORD COUNT (EN & ES) ===');
console.log(JSON.stringify(pageStats.slice(0, 10), null, 2));
