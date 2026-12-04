import fs from 'node:fs';

const files = [
  'app/components/ComparisonShell.tsx',
  'app/components/LandingShell.tsx',
  'app/components/InquiryForm.tsx',
  'app/[locale]/about/page.tsx',
  'app/[locale]/guide/importing-custom-hats-from-china/page.tsx',
  'app/[locale]/blog/page.tsx',
  'app/[locale]/blog/[slug]/page.tsx',
  'app/[locale]/guide/custom-hat-logo-size-placement-guide/page.tsx',
  'app/[locale]/top-hat-manufacturers-in-china/page.tsx',
  'app/[locale]/page.tsx',
  'app/[locale]/pricing/page.tsx'
];

let updatedCount = 0;

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let src = fs.readFileSync(f, 'utf8');
  let original = src;

  // Replace rel="noopener noreferrer" with rel="nofollow noopener noreferrer" ONLY on tags containing wa.me
  src = src.replace(/(<a[^>]*href=["'`][^"'`]*wa\.me[^"'`]*["'`][^>]*?)rel=["']noopener noreferrer["']/gi, '$1rel="nofollow noopener noreferrer"');
  // Also handle where rel comes before href
  src = src.replace(/rel=["']noopener noreferrer["']([^>]*?href=["'`][^"'`]*wa\.me)/gi, 'rel="nofollow noopener noreferrer"$1');

  if (src !== original) {
    fs.writeFileSync(f, src, 'utf8');
    console.log(`Updated WhatsApp links with nofollow in ${f}`);
    updatedCount++;
  }
}

console.log(`Total files updated: ${updatedCount}`);
