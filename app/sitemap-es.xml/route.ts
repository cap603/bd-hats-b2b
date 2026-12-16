import { urlsetXml, XML_HEADERS } from "../lib/sitemap-xml";
import { localeUrls } from "../lib/sitemap-data";

export const dynamic = "force-static";

export function GET() {
  // en + es only. ja/pt/it homepages were removed 2026-12-16: all three
  // locales 301 to /en now, and a sitemap must never submit redirecting URLs.
  const urls = localeUrls("es");
  return new Response(urlsetXml(urls), { headers: XML_HEADERS });
}
