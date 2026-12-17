import type { Metadata } from "next";
import { getAlternateLanguages } from "../../lib/seo";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = await params;
  const path = "/products";
  const canonical = `https://bdjunyang.com/${locale}${path}`;
  const languages = getAlternateLanguages(path);

  const title =
    locale === "es"
      ? "Catálogo de Gorras Personalizadas al Por Mayor | JUNYANG"
      : "Custom Hat Catalog — All Wholesale Styles | JUNYANG";
  const description =
    locale === "es"
      ? "Explora las 20 gorras personalizadas: gorras de 5 paneles, dad hats, snapbacks, trucker, beanies y más. MOQ 200 uds, cotización escrita en 2 horas."
      : "Browse all 20 custom hat styles: 5-panel, dad hats, snapbacks, truckers, beanies and more. Filter by category, panel and price. MOQ 200 pcs, quote in 2 hours.";

  return {
    title: { absolute: title },
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
    },
  };
}

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
