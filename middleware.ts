import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales, defaultLocale } from "./i18n";

// Legacy product URL redirects: old numeric IDs (from pre-slug era) → new SEO slugs.
// Keeps previously indexed Google URLs working and preserves SEO equity.
const LEGACY_PRODUCT_REDIRECTS: Record<string, string> = {
  "1": "two-tone-3d-embroidery-a-frame-cap",
  "1601670043022": "custom-3d-embroidered-5-panel-gorras",
  "1601021501358": "vintage-acid-wash-6-panel-dad-hat",
  "1601709883793": "outdoor-performance-5-panel-cap",
  "1601674075270": "structured-multi-color-baseball-cap",
  "1601440937602": "ladies-plain-blank-cotton-sports-cap",
  "1601796700808": "personalised-two-tone-a-frame-cap",
  "1601198883417": "breathable-custom-embroidered-6-panel",
  "cotton-front-5-panel-mesh-trucker-cap": "custom-foam-front-trucker-hat",
  "curved-brim-6-panel-mesh-trucker-cap": "custom-foam-front-trucker-hat",
};

// Canonical domain: all traffic must land on https://bdjunyang.com
// b2b.bdjunyang.com and www.bdjunyang.com → 301 to the apex domain (preserves path & query).
const CANONICAL_HOST = "bdjunyang.com";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hostname = request.nextUrl.hostname;

  // Enforce canonical host (skip preview deployments like xxx.vercel.app)
  if (hostname !== CANONICAL_HOST && hostname.endsWith("bdjunyang.com")) {
    const url = request.nextUrl.clone();
    url.protocol = "https";
    url.hostname = CANONICAL_HOST;
    return NextResponse.redirect(url, 301);
  }

  // /index.html → canonical /en is handled in next.config.mjs redirects(),
  // because the middleware matcher excludes paths containing a dot.

  // Skip static files, API, etc.
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Check if pathname already has a locale prefix
  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );
  const effectiveLocale = hasLocale ? pathname.split("/")[1] : defaultLocale;

  // Extract the non-locale path for matching
  const pathWithoutLocale = hasLocale
    ? pathname.replace(`/${effectiveLocale}`, "") || "/"
    : pathname;

  // Shortcut alias /techpack -> guide hub (tech pack template page retired 2026-12-02)
  if (pathWithoutLocale === "/techpack") {
    const url = request.nextUrl.clone();
    url.pathname = `/${effectiveLocale}/guide`;
    return NextResponse.redirect(url, 301);
  }

  // Legacy product URL redirect (301)
  const legacyMatch = pathWithoutLocale.match(/^\/product\/([^/]+)$/);
  if (legacyMatch) {
    const legacyId = legacyMatch[1];
    const newSlug = LEGACY_PRODUCT_REDIRECTS[legacyId];
    if (newSlug) {
      const url = request.nextUrl.clone();
      url.pathname = `/${effectiveLocale}/product/${newSlug}`;
      return NextResponse.redirect(url, 301);
    }
    // Removed products (e.g. slides) → catalog
    if (/^\d+$/.test(legacyId)) {
      const url = request.nextUrl.clone();
      url.pathname = `/${effectiveLocale}`;
      url.hash = "catalog";
      return NextResponse.redirect(url, 301);
    }
  }

  // Tech pack template page retired (2026-12-02): 301 straight to the guide hub.
  // Runs before locale consolidation so de/fr/ja/pt/it copies land on /en/guide in
  // one hop rather than chaining through the retired /en URL.
  if (pathWithoutLocale === "/custom-hat-tech-pack-template") {
    const retiredLocale = ["de", "fr", "ja", "pt", "it"].includes(effectiveLocale);
    const url = request.nextUrl.clone();
    url.pathname = `/${retiredLocale ? "en" : effectiveLocale}/guide`;
    return NextResponse.redirect(url, 301);
  }


  // Duplicate article URLs retired (2026-12-08): the same 11 articles were built
  // at BOTH /blog/<slug> and /resources/<slug>, each returning 200 with a
  // self-referencing canonical pointing at itself (conflicting canonicals, no
  // cross-canonicalisation). Evidence: live GET probe on 2026-12-08 —
  // /en/blog/vet-hat-manufacturer-checklist and /en/resources/vet-hat-manufacturer-checklist
  // both 200 with byte-identical title/description, plus 10 such pairs were being
  // submitted together inside sitemap-en.xml / sitemap-es.xml. GSC already shows
  // the split: /en/blog/vet-hat-manufacturer-checklist pos 6 vs /en/resources/... pos 16.
  // /blog wins (31 impressions vs 10, better average positions). The /resources hub
  // itself is untouched — only its article children redirect.
  // Declared before locale consolidation so de/fr/ja/pt/it copies redirect in a
  // single hop instead of chaining through /en/resources (same pattern as the
  // tech-pack rule above).
  const resourceArticle = pathWithoutLocale.match(/^\/resources\/([^/]+)\/?$/);
  if (resourceArticle) {
    const retiredLocale = ["de", "fr", "ja", "pt", "it"].includes(effectiveLocale);
    const url = request.nextUrl.clone();
    url.pathname = `/${retiredLocale ? "en" : effectiveLocale}/blog/${resourceArticle[1]}`;
    return NextResponse.redirect(url, 301);
  }

  if (!hasLocale) {
    // Redirect to default locale (301 Permanent Redirect for SEO equity)
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url, 301);
  }

  // Locale consolidation (2026-11-24), replacing the 11-20 noindex-header
  // approach. Evidence: GSC 11-24 shows 23 canonical conflicts (22 of them
  // de/fr/ja/pt/it copies) and 249 "discovered - not indexed" URLs whose first
  // 42 sample entries are all /de/*. The noindex header left those URLs
  // returning 200 with a self-canonical, so Google kept crawling them and
  // reporting duplicates instead of dropping them.
  //
  // 301 to the English equivalent consolidates the signal, removes the
  // duplicate URL from the crawl queue, and matches the site's en/es-only
  // hreflang + sitemap policy. ja/pt/it homepages stay live (already indexed,
  // localized UI) — only their inner pages redirect.
  const frozenHomeLocale =
    effectiveLocale === "ja" || effectiveLocale === "pt" ||
    effectiveLocale === "it";
  const retiredLocale = effectiveLocale === "de" || effectiveLocale === "fr";
  if (retiredLocale || (frozenHomeLocale && pathWithoutLocale !== "/")) {
    const url = request.nextUrl.clone();
    url.pathname = `/en${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`;
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|.*\\..*).*)"],
};
