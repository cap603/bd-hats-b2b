import { HATS } from "./products";

// Shared sitemap data for the hand-rolled sitemap routes.
//
// Why hand-rolled: Next.js 14.2's `generateSitemaps` produced working shard
// files but its /sitemap.xml index route threw
// `Cannot find module './sitemap.xml.json'` (MODULE_NOT_FOUND) — the index
// manifest is never emitted. Route handlers below build the index and shards
// directly, so the entry point Google reads from robots.txt stays healthy.
//
// Scope (2026-12-16): en/es full site only. Every other locale (de/fr/pt/it/ja)
// 301s to /en in middleware, and /resources (hub + articles) 301s to /blog, so
// none of them may appear here — a sitemap must only list 200, self-canonical
// URLs.
//
// lastmod discipline: each URL carries its last *real* content update
// (CONTENT_UPDATED). Unlisted pages fall back to the 2026-11-20 baseline
// deploy — not new Date(), which made every URL look freshly updated on every
// build and trained Google to ignore the signal.
export const SITE = "https://bdjunyang.com";
export const BASELINE = "2026-11-20";

// Single date stamp for the latest site-wide content release (pricing tiers +
// DirectAnswer blocks) and for the sitemap index <lastmod>.
export const LATEST = "2026-12-15";

export const CONTENT_UPDATED: Record<string, string> = {
  // --- 2026-12-04 SEO P0 fix batch: meta description lengths, about title ---
  // --- 2026-12-15 pricing tiers + DirectAnswer rollout (eb90177, 73fc0c4) ---
  // Landing pages
  "/en/custom-trucker-hats": LATEST,
  "/es/custom-trucker-hats": LATEST,
  "/en/oem-hat-manufacturer": LATEST,
  "/es/oem-hat-manufacturer": LATEST,
  "/en/custom-beanies-manufacturer": LATEST,
  "/es/custom-beanies-manufacturer": LATEST,
  "/en/custom-bucket-hats-manufacturer": LATEST,
  "/es/custom-bucket-hats-manufacturer": LATEST,
  "/en/custom-corduroy-caps-manufacturer": LATEST,
  "/es/custom-corduroy-caps-manufacturer": LATEST,
  "/en/custom-dad-hats-manufacturer": LATEST,
  "/es/custom-dad-hats-manufacturer": LATEST,
  "/en/custom-5-panel-caps-manufacturer": LATEST,
  "/es/custom-5-panel-caps-manufacturer": LATEST,
  "/en/custom-golf-performance-hats": LATEST,
  "/es/custom-golf-performance-hats": LATEST,
  "/en/corporate-custom-hats-supplier": LATEST,
  "/es/corporate-custom-hats-supplier": LATEST,
  "/en/bulk-custom-hats-manufacturer": LATEST,
  "/es/bulk-custom-hats-manufacturer": LATEST,
  "/en/wholesale-blank-caps-supplier": LATEST,
  "/es/wholesale-blank-caps-supplier": LATEST,
  "/en/private-label-hat-manufacturer": LATEST,
  "/es/private-label-hat-manufacturer": LATEST,
  "/en/wholesale-snapbacks": LATEST,
  "/es/wholesale-snapbacks": LATEST,
  // Pricing + cost index
  "/en/pricing": LATEST,
  "/es/pricing": LATEST,
  "/en/custom-hat-cost-index-2026": LATEST,
  "/es/custom-hat-cost-index-2026": LATEST,
  // Comparison pages (titles/descriptions rewritten to question-led SERP copy)
  "/en/compare/5-panel-vs-6-panel-caps": LATEST,
  "/es/compare/5-panel-vs-6-panel-caps": LATEST,
  "/en/compare/flat-embroidery-vs-3d-puff": LATEST,
  "/es/compare/flat-embroidery-vs-3d-puff": LATEST,
  "/en/compare/cotton-twill-vs-brushed-cotton-vs-canvas": LATEST,
  "/es/compare/cotton-twill-vs-brushed-cotton-vs-canvas": LATEST,
  "/en/compare/snapback-vs-strapback-vs-buckle": LATEST,
  "/es/compare/snapback-vs-strapback-vs-buckle": LATEST,
  "/en/compare/china-vs-vietnam-vs-bangladesh-hat-sourcing": LATEST,
  "/es/compare/china-vs-vietnam-vs-bangladesh-hat-sourcing": LATEST,
  "/en/compare/merino-wool-vs-acrylic-beanies": LATEST,
  "/es/compare/merino-wool-vs-acrylic-beanies": LATEST,
  // Guides + about
  "/en/guide": LATEST,
  "/es/guide": LATEST,
  "/en/guide/custom-hat-logo-size-placement-guide": "2026-11-25",
  "/es/guide/custom-hat-logo-size-placement-guide": "2026-11-25",
  "/en/guide/importing-custom-hats-from-china": "2026-11-25",
  "/es/guide/importing-custom-hats-from-china": "2026-11-25",
  "/en/top-hat-manufacturers-in-china": "2026-11-25",
  "/es/top-hat-manufacturers-in-china": "2026-11-25",
  "/en/about": "2026-12-04",
  "/es/about": "2026-12-04",
  // Blog posts — publish/update dates
  "/en/blog/puff-foam-vs-silicone-heat-transfer-trucker-hats": "2026-11-26",
  "/es/blog/puff-foam-vs-silicone-heat-transfer-trucker-hats": "2026-11-26",
  "/en/blog/hat-sample-approval-guide": "2026-11-26",
  "/es/blog/hat-sample-approval-guide": "2026-11-26",
  "/en/blog/vet-hat-manufacturer-checklist": "2026-11-26",
  "/es/blog/vet-hat-manufacturer-checklist": "2026-11-26",
  "/en/blog/custom-hat-moq-guide": "2026-11-26",
  "/es/blog/custom-hat-moq-guide": "2026-11-26",
  "/en/blog/import-hats-us-compliance": "2026-11-26",
  "/es/blog/import-hats-us-compliance": "2026-11-26",
  "/en/blog/safe-sourcing-trade-assurance": "2026-11-26",
  "/es/blog/safe-sourcing-trade-assurance": "2026-11-26",
  "/en/blog/hat-master-carton-specs-20gp-40hq-freight": "2026-11-27",
  "/es/blog/hat-master-carton-specs-20gp-40hq-freight": "2026-11-27",
  "/en/blog/acid-wash-caps-zero-needle-marks-sourcing-case": "2026-11-30",
  "/es/blog/acid-wash-caps-zero-needle-marks-sourcing-case": "2026-11-30",
  "/en/blog/custom-hat-sweatband-materials-cotton-terry-coolmax": "2026-12-02",
  "/es/blog/custom-hat-sweatband-materials-cotton-terry-coolmax": "2026-12-02",
  "/en/blog/us-section-301-tariffs-headwear-lower-landed-duty": "2026-12-04",
  "/es/blog/us-section-301-tariffs-headwear-lower-landed-duty": "2026-12-04",
  "/en/blog/8-wale-corduroy-caps-18-day-london-streetwear-run": "2026-12-07",
  "/es/blog/8-wale-corduroy-caps-18-day-london-streetwear-run": "2026-12-07",
  "/en/blog/structured-vs-unstructured-caps-buckram-embroidery": "2026-12-09",
  "/es/blog/structured-vs-unstructured-caps-buckram-embroidery": "2026-12-09",
  "/en/blog/verify-bsci-sedex-audit-reports-china-supplier": "2026-12-11",
  "/es/blog/verify-bsci-sedex-audit-reports-china-supplier": "2026-12-11",
  "/en/blog/5-panel-a-frame-caps-seam-free-3d-puff-engineering": "2026-12-14",
  "/es/blog/5-panel-a-frame-caps-seam-free-3d-puff-engineering": "2026-12-14",
  "/en/blog/woven-patches-vs-debossed-leather-beanies": "2026-12-17",
  "/es/blog/woven-patches-vs-debossed-leather-beanies": "2026-12-17",
  "/en/blog/fob-vs-ddp-demurrage-fees-us-ports": "2026-12-18",
  "/es/blog/fob-vs-ddp-demurrage-fees-us-ports": "2026-12-18",
  // New factory-videos page (navigation unification 2026-12-17)
  "/en/videos": "2026-12-17",
  "/es/videos": "2026-12-17",
  // Dedicated full catalog page (homepage product module trimmed to 5, 2026-12-17)
  "/en/products": "2026-12-17",
  "/es/products": "2026-12-17",
};

const CORE_PAGES: Array<{
  path: string;
  priority: number;
  freq: "weekly" | "monthly";
}> = [
  { path: "/about", priority: 0.8, freq: "monthly" },
  { path: "/guide", priority: 0.8, freq: "monthly" },
  { path: "/videos", priority: 0.7, freq: "monthly" },
  { path: "/products", priority: 0.8, freq: "weekly" },
  { path: "/materials", priority: 0.7, freq: "monthly" },
  { path: "/pricing", priority: 0.7, freq: "monthly" },
  { path: "/wholesale-snapbacks", priority: 0.8, freq: "monthly" },
  { path: "/custom-trucker-hats", priority: 0.8, freq: "monthly" },
  { path: "/oem-hat-manufacturer", priority: 0.8, freq: "monthly" },
  { path: "/custom-dad-hats-manufacturer", priority: 0.8, freq: "monthly" },
  { path: "/wholesale-blank-caps-supplier", priority: 0.8, freq: "monthly" },
  { path: "/private-label-hat-manufacturer", priority: 0.8, freq: "monthly" },
  { path: "/custom-5-panel-caps-manufacturer", priority: 0.8, freq: "monthly" },
  { path: "/corporate-custom-hats-supplier", priority: 0.8, freq: "monthly" },
  { path: "/bulk-custom-hats-manufacturer", priority: 0.8, freq: "monthly" },
  { path: "/custom-beanies-manufacturer", priority: 0.8, freq: "monthly" },
  { path: "/custom-bucket-hats-manufacturer", priority: 0.8, freq: "monthly" },
  { path: "/custom-corduroy-caps-manufacturer", priority: 0.9, freq: "weekly" },
  { path: "/custom-golf-performance-hats", priority: 0.9, freq: "weekly" },
  { path: "/compare/5-panel-vs-6-panel-caps", priority: 0.7, freq: "monthly" },
  { path: "/compare/flat-embroidery-vs-3d-puff", priority: 0.7, freq: "monthly" },
  { path: "/compare/cotton-twill-vs-brushed-cotton-vs-canvas", priority: 0.7, freq: "monthly" },
  { path: "/compare/snapback-vs-strapback-vs-buckle", priority: 0.7, freq: "monthly" },
  { path: "/compare/china-vs-vietnam-vs-bangladesh-hat-sourcing", priority: 0.7, freq: "monthly" },
  { path: "/compare/merino-wool-vs-acrylic-beanies", priority: 0.85, freq: "weekly" },
  { path: "/custom-hat-cost-index-2026", priority: 0.95, freq: "weekly" },
  { path: "/top-hat-manufacturers-in-china", priority: 0.95, freq: "weekly" },
  { path: "/guide/custom-hat-logo-size-placement-guide", priority: 0.9, freq: "weekly" },
  { path: "/guide/importing-custom-hats-from-china", priority: 0.9, freq: "weekly" },
  { path: "/blog", priority: 0.9, freq: "weekly" },
  { path: "/blog/hat-sample-approval-guide", priority: 0.85, freq: "monthly" },
  { path: "/blog/vet-hat-manufacturer-checklist", priority: 0.85, freq: "monthly" },
  { path: "/blog/custom-hat-moq-guide", priority: 0.85, freq: "monthly" },
  { path: "/blog/import-hats-us-compliance", priority: 0.85, freq: "monthly" },
  { path: "/blog/safe-sourcing-trade-assurance", priority: 0.85, freq: "monthly" },
  { path: "/blog/puff-foam-vs-silicone-heat-transfer-trucker-hats", priority: 0.85, freq: "monthly" },
  { path: "/blog/hat-master-carton-specs-20gp-40hq-freight", priority: 0.85, freq: "monthly" },
  { path: "/blog/acid-wash-caps-zero-needle-marks-sourcing-case", priority: 0.85, freq: "monthly" },
  { path: "/blog/custom-hat-sweatband-materials-cotton-terry-coolmax", priority: 0.85, freq: "monthly" },
  { path: "/blog/us-section-301-tariffs-headwear-lower-landed-duty", priority: 0.85, freq: "monthly" },
  { path: "/blog/8-wale-corduroy-caps-18-day-london-streetwear-run", priority: 0.85, freq: "monthly" },
  { path: "/blog/structured-vs-unstructured-caps-buckram-embroidery", priority: 0.85, freq: "monthly" },
  { path: "/blog/verify-bsci-sedex-audit-reports-china-supplier", priority: 0.85, freq: "monthly" },
  { path: "/blog/5-panel-a-frame-caps-seam-free-3d-puff-engineering", priority: 0.85, freq: "monthly" },
  { path: "/blog/woven-patches-vs-debossed-leather-beanies", priority: 0.85, freq: "monthly" },
  { path: "/blog/fob-vs-ddp-demurrage-fees-us-ports", priority: 0.85, freq: "monthly" },
  // Linked from 25 pages per locale but previously missing from the sitemap.
  { path: "/tools/carton-calculator", priority: 0.7, freq: "monthly" },
  { path: "/privacy", priority: 0.3, freq: "monthly" },
  { path: "/terms", priority: 0.3, freq: "monthly" },
];

export interface SitemapUrl {
  loc: string;
  lastmod: string;
  changefreq: string;
  priority: number;
}

export function localeUrls(locale: "en" | "es"): SitemapUrl[] {
  const updated = (path: string) => CONTENT_UPDATED[`/${locale}${path}`] ?? BASELINE;
  const urls: SitemapUrl[] = [
    { loc: `${SITE}/${locale}`, lastmod: LATEST, changefreq: "weekly", priority: 1 },
  ];
  for (const p of CORE_PAGES) {
    urls.push({
      loc: `${SITE}/${locale}${p.path}`,
      lastmod: updated(p.path),
      changefreq: p.freq,
      priority: p.priority,
    });
  }
  for (const hat of HATS) {
    urls.push({
      loc: `${SITE}/${locale}/product/${hat.id}`,
      // All product pages got per-product FOB tiers + DirectAnswer block on
      // 2026-12-15 (eb90177 / 73fc0c4).
      lastmod: updated(`/product/${hat.id}`) === BASELINE ? LATEST : updated(`/product/${hat.id}`),
      changefreq: "monthly",
      priority: 0.9,
    });
  }
  return urls;
}
