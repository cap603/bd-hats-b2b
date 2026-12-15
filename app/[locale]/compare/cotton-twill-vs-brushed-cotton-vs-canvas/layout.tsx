import type { Metadata } from "next";
import { getAlternateLanguages } from "../../../lib/seo";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = await params;
  const path = "/compare/cotton-twill-vs-brushed-cotton-vs-canvas";
  const canonical = `https://bdjunyang.com/${locale}${path}`;
  const languages = getAlternateLanguages(path);

  return {
    title: {
      absolute:
        locale === "es"
          ? "Sarga vs Algodón Cepillado vs Lona: Cuál Elegir (2026) | BD Hats"
          : "Cotton Twill vs Brushed vs Canvas: Which to Choose (2026) | BD Hats",
    },
    description:
      locale === "es"
        ? "¿Qué tela elegir para gorras personalizadas? Comparamos GSM, tacto, estructura y precio FOB de sarga, algodón cepillado y canvas, con una recomendación clara por estilo. MOQ 200 uds."
        : "Which fabric for custom caps? We compare GSM, hand feel, structure and FOB cost of cotton twill vs brushed cotton vs canvas — with a clear pick for each style. MOQ 200pcs, quote in 2h.",
    alternates: { canonical, languages },
    openGraph: {
      type: "article",
      url: canonical,
      siteName: "BD Hats",
      title:
        locale === "es"
          ? "Sarga de Algodón vs Algodón Cepillado vs Canvas — Comparativa B2B"
          : "Cotton Twill vs Brushed Cotton vs Canvas — A B2B Comparison",
      description:
        locale === "es"
          ? "Diferencias reales de tacto, estructura, envejecimiento y precio entre las tres telas de algodón más usadas en gorras."
          : "Real hand-feel, structure, ageing and price differences between the three most-used cotton cap fabrics.",
      images: [
        {
          url: "/images/brand/junyang-logo.png",
          alt: "BD Hats · JUNYANG custom caps",
        },
      ],
    },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
