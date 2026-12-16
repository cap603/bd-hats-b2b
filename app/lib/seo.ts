export const SITE_URL = "https://bdjunyang.com";

/**
 * Locales with fully translated, indexable content.
 * Only en/es are served with 200; de/fr/pt/it/ja all 301 to the English copy
 * (see middleware.ts). This list is the single source for hreflang alternates
 * and sitemap scope — the homepage metadata, sitemap shards and hreflang must
 * never declare a locale that is not in here.
 */
export const indexableLocales = ["en", "es"] as const;

export function getAlternateLanguages(path: string): Record<string, string> {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const languages: Record<string, string> = {};
  for (const locale of indexableLocales) {
    languages[locale] = `${SITE_URL}/${locale}${cleanPath}`;
  }
  languages["x-default"] = `${SITE_URL}/en${cleanPath}`;
  return languages;
}
