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

// Only en/es are fully translated and indexable (matches app/lib/seo.ts +
// sitemap + hreflang). Every other locale is retired: de/fr inner pages were
// unindexed on 2026-11-24; ja/pt/it homepages still returned 200 with
// localized UI but English body copy and 108 internal links each pointing at
// inner URLs that 301 back to /en — a self-feeding redirect loop for crawlers.
// 2026-12-16: all 5 non-active locales now 301 in ONE hop to the English copy.
const ACTIVE_LOCALES = ["en", "es"] as const;
const isActiveLocale = (locale: string) =>
  (ACTIVE_LOCALES as readonly string[]).includes(locale);

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Prefer the Host header: nextUrl.hostname reflects the deployment URL on
  // Vercel but the local listener in other environments.
  const hostname = (
    request.headers.get("host") ||
    request.nextUrl.hostname ||
    ""
  )
    .split(":")[0]
    .toLowerCase();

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

  // Redirects always land on an ACTIVE locale, so retired URLs never chain
  // through a second hop (e.g. /de/techpack → /en/guide, not → /de/guide → /en/guide).
  const targetLocale = isActiveLocale(effectiveLocale)
    ? effectiveLocale
    : defaultLocale;

  const redirect = (path: string, hash?: string) => {
    const url = request.nextUrl.clone();
    url.pathname = path;
    if (hash) url.hash = hash;
    return NextResponse.redirect(url, 301);
  };

  // Shortcut alias /techpack -> guide hub (tech pack template page retired 2026-12-02)
  if (pathWithoutLocale === "/techpack") {
    return redirect(`/${targetLocale}/guide`);
  }

  // Tech pack template page retired (2026-12-02): 301 straight to the guide hub.
  if (pathWithoutLocale === "/custom-hat-tech-pack-template") {
    return redirect(`/${targetLocale}/guide`);
  }

  // Quote / contact entry points that previously returned 404 (GSC reported
  // 4 not-found URLs; GA4 showed real visits to /en/quote). Send them to the
  // inquiry form on the homepage instead of a dead end.
  if (
    pathWithoutLocale === "/quote" ||
    pathWithoutLocale === "/quote/" ||
    pathWithoutLocale === "/contact" ||
    pathWithoutLocale === "/contact/"
  ) {
    return redirect(`/${targetLocale}`, "inquiry");
  }

  // /resources/<slug> retired 2026-12-08 (duplicate of /blog/<slug>).
  // /resources hub retired 2026-12-16: it listed the same 14 articles as /blog
  // and every card still linked to the 301'd /resources/<slug> URLs.
  // /blog is the single article archive — hub and articles both land there in
  // one hop.
  const resourceArticle = pathWithoutLocale.match(/^\/resources\/([^/]+)\/?$/);
  if (resourceArticle) {
    return redirect(`/${targetLocale}/blog/${resourceArticle[1]}`);
  }
  if (pathWithoutLocale === "/resources" || pathWithoutLocale === "/resources/") {
    return redirect(`/${targetLocale}/blog`);
  }

  // Legacy product URL redirect (301)
  const legacyMatch = pathWithoutLocale.match(/^\/product\/([^/]+)$/);
  if (legacyMatch) {
    const legacyId = legacyMatch[1];
    const newSlug = LEGACY_PRODUCT_REDIRECTS[legacyId];
    if (newSlug) {
      return redirect(`/${targetLocale}/product/${newSlug}`);
    }
    // Removed products (e.g. slides) → catalog
    if (/^\d+$/.test(legacyId)) {
      return redirect(`/${targetLocale}`, "catalog");
    }
  }

  if (!hasLocale) {
    // Redirect to default locale (301 Permanent Redirect)
    return redirect(`/${defaultLocale}${pathname === "/" ? "" : pathname}`);
  }

  // Retired locales: de/fr (2026-11-24) + ja/pt/it (2026-12-16) → 301 to the
  // English equivalent in a single hop.
  if (!isActiveLocale(effectiveLocale)) {
    return redirect(`/en${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|.*\\..*).*)"],
};
