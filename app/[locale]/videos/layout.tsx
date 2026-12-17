import type { Metadata } from "next";
import { getAlternateLanguages } from "../../lib/seo";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = await params;
  const path = "/videos";
  const canonical = `https://bdjunyang.com/${locale}${path}`;
  const languages = getAlternateLanguages(path);

  const title =
    locale === "es"
      ? "Vídeos de Fábrica de Gorras Personalizadas | JUNYANG"
      : "Custom Cap Factory Videos & Production Tour | JUNYANG";
  const description =
    locale === "es"
      ? "Mira cómo fabricamos gorras personalizadas: recorrido de fábrica, bordado, control de calidad y empaque. Socio B2B de abastecimiento desde 2014."
      : "Watch how custom caps are made: factory tour, embroidery, quality control and packing. Your B2B headwear sourcing partner since 2014.";

  return {
    title: { absolute: title },
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      images: ["/video/hero-factory-poster.webp"],
    },
  };
}

export default function VideosLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
