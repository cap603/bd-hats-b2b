import { RESOURCES } from './app/lib/resources-data.js';

for (const lang of ['en', 'es']) {
  console.log(`=== ${lang.toUpperCase()} ARTICLES ===`);
  for (const [slug, art] of Object.entries(RESOURCES[lang])) {
    const full = `${art.title} | BD Hats`;
    console.log(`[${full.length} chars] ${slug}: "${full}"`);
  }
}
