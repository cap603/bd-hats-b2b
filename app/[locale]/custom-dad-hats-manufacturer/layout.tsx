import type { Metadata } from "next";
import { getAlternateLanguages } from "../../lib/seo";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = await params;
  const path = "/custom-dad-hats-manufacturer";
  const canonical = `https://bdjunyang.com/${locale}${path}`;
  const languages = getAlternateLanguages(path);

  return {
    title: {
      absolute:
        locale === "es"
          ? "Gorras Dad Personalizadas | Fabricante y Sourcing | BD Hats"
          : "Custom Dad Hats Manufacturer & Sourcing Partner | BD Hats",
    },
    description:
      locale === "es"
        ? "Gorras dad personalizadas: 6 paneles sin estructura, lavado vintage y hebillas de latón. MOQ 200 uds, muestras en 7 días, cotización en 2h. Trade Assurance."
        : "Direct partner production for custom dad hats. 6-panel unstructured crowns, vintage enzyme wash, brass buckles. MOQ 200 pcs, 7-day samples, Trade Assurance.",
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      url: canonical,
      title:
        locale === "es"
          ? "Gorras Dad Personalizadas al por Mayor — Sourcing Directo | BD Hats"
          : "Custom Dad Hats Wholesale — Direct Sourcing | BD Hats",
      description:
        locale === "es"
          ? "Gorras dad sin estructura, lavado vintage y parches de cuero. Bordado personalizado, MOQ 200 uds, garantía comercial Trade Assurance."
          : "Unstructured dad hats, vintage washed finishes and leather patches. Custom embroidery, MOQ 200 pcs, Trade Assurance supported.",
    },
  };
}

export default function DadHatsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
