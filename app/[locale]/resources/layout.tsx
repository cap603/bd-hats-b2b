import type { Metadata } from "next";
import { getAlternateLanguages } from "../../lib/seo";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = await params;
  const path = "/resources";
  const canonical = `https://bdjunyang.com/${locale}${path}`;
  const languages = getAlternateLanguages(path);

  return {
    title:
      locale === "es"
        ? "Centro de Recursos y Guías Técnicas"
        : "B2B Headwear Engineering & Sourcing Hub",
    description:
      locale === "es"
        ? "Especificaciones directas de fábrica, protocolos de muestreo, guías de aranceles y normativas comerciales para compradores internacionales."
        : "Direct factory specifications, sampling protocols, US tariff classifications, and safe sourcing frameworks for global apparel brands.",
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      url: canonical,
      title:
        locale === "es"
          ? "Centro de Recursos y Guías Técnicas | BD Hats"
          : "B2B Headwear Engineering & Sourcing Hub | BD Hats",
      description:
        locale === "es"
          ? "Recursos técnicos y estándares de fabricación para marcas de gorras."
          : "Technical headwear engineering and direct factory sourcing guides.",
    },
  };
}

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
