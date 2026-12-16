import type { Metadata } from "next";
import { HATS } from "../../../lib/products";
import { priceLabel } from "../../../lib/price";
import { getAlternateLanguages } from "../../../lib/seo";

// Pre-render en/es product pages at build time; other locales are 301'd to /en
// by middleware (only en/es are served with 200).
export function generateStaticParams() {
  return ["en", "es"].flatMap((locale) =>
    HATS.map((h) => ({ locale, id: String(h.id) }))
  );
}

export async function generateMetadata({ params }: { params: { locale: string; id: string } }): Promise<Metadata> {
  const { locale, id } = await params;
  const hat = HATS.find((h) => String(h.id) === String(id));
  if (!hat) return { title: "Product Not Found | BD Hats" };

  const isEs = locale === "es";
  const path = `/product/${hat.id}`;
  const canonical = `https://bdjunyang.com/${locale}${path}`;
  const languages = getAlternateLanguages(path);
  // es pages used to reuse the English product title/description verbatim
  // (20 en/es pairs with byte-identical <title>), which hurts the Spanish
  // page's own relevance and feeds GSC "duplicate, different canonical".
  const description = isEs
    ? `Gorras personalizadas al por mayor: ${hat.name}. Bordado 3D, MOQ ${hat.moq} uds, ${priceLabel(hat.price)}. Muestras en 7 días y QC antes del envío.`
    : `Custom wholesale ${hat.name}. High-density 3D embroidery, MOQ ${hat.moq}pcs, ${priceLabel(hat.price)}. 7-day samples & pre-shipment QC.`;
  // Full product name (the old 36-char hard cut produced titles like
  // "Breathable Custom Embroidered 6 Pane | BD Hats").
  const title = isEs ? `${hat.name} | Gorras BD Hats` : `${hat.name} | BD Hats`;
  const ogDescription = isEs
    ? `Gorras personalizadas al por mayor: ${hat.name}. ${priceLabel(hat.price)} · MOQ ${hat.moq} uds · Abastecimiento directo por Baoding Junyang.`
    : `Custom wholesale ${hat.name}. ${priceLabel(hat.price)} · MOQ ${hat.moq}pcs · Direct sourcing by Baoding Junyang.`;

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: { canonical, languages },
    openGraph: {
      title,
      description: ogDescription,
      images: [hat.img],
      type: "website",
      url: canonical,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [hat.img],
    },
  };
}

export default async function ProductLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string; id: string };
}) {
  // Product JSON-LD is emitted exactly once by page.tsx (single schema source).
  // The duplicate hardcoded 3.50–7.00 schema that used to live here conflicted
  // with the page schema (different SKU/brand/price) and weakened rich-results.
  return <>{children}</>;
}
