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
  'app/[locale]/pricing/page.tsx',
  'app/[locale]/custom-hat-cost-index-2026/page.tsx'
];

let updatedCount = 0;

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let src = fs.readFileSync(f, 'utf8');
  let original = src;

  // Split into <a> tags
  src = src.replace(/<a\b([\s\S]*?)>/gi, (match, attrs) => {
    if (attrs.includes('wa.me')) {
      if (attrs.includes('rel="noopener noreferrer"')) {
        return `<a${attrs.replace('rel="noopener noreferrer"', 'rel="nofollow noopener noreferrer"')}>`;
      }
      if (attrs.includes("rel='noopener noreferrer'")) {
        return `<a${attrs.replace("rel='noopener noreferrer'", 'rel="nofollow noopener noreferrer"')}>`;
      }
      if (!attrs.includes('nofollow') && !attrs.includes('rel=')) {
        return `<a${attrs} rel="nofollow noopener noreferrer">`;
      }
    }
    return match;
  });

  if (src !== original) {
    fs.writeFileSync(f, src, 'utf8');
    console.log(`Updated WhatsApp links with nofollow in ${f}`);
    updatedCount++;
  }
}

console.log(`Total files updated: ${updatedCount}`);
