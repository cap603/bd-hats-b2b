import type { Metadata } from "next";
import { getAlternateLanguages } from "../../lib/seo";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = await params;
  const path = "/about";
  const canonical = `https://bdjunyang.com/${locale}${path}`;
  const languages = getAlternateLanguages(path);

  return {
    title:
      locale === "es"
        ? "Acerca de BD Hats | Sourcing y Calidad en China"
        : "About BD Hats | Sourcing & Quality Partner",
    description:
      locale === "es"
        ? "Baoding Junyang Import and Export Trade Co., Ltd.: socio de sourcing de gorras desde 2014, red de fábricas verificadas y QC pre-embarque."
        : "Baoding Junyang Import and Export Trade Co., Ltd. — 12-year headwear sourcing partner: vetted maker network, pre-shipment QC and export hub since 2014.",
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      url: canonical,
      title:
        locale === "es"
          ? "Acerca de BD Hats | Historia y Compromiso de Calidad"
          : "About BD Hats | Sourcing Partner Story & Quality Mission",
      description:
        locale === "es"
          ? "Socio integral de abastecimiento de gorras personalizadas desde 2014. Más de 300 marcas atendidas en 50+ países con control de calidad riguroso."
          : "Dedicated headwear sourcing partner since 2014. Serving 300+ brands across 50+ countries with pre-shipment QC.",
    },
  };
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
