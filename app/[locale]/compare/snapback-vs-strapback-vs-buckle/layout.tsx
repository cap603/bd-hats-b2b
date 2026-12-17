import type { Metadata } from "next";
import { getAlternateLanguages } from "../../../lib/seo";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = await params;
  const path = "/compare/snapback-vs-strapback-vs-buckle";
  const canonical = `https://bdjunyang.com/${locale}${path}`;
  const languages = getAlternateLanguages(path);

  return {
    title: {
      absolute:
        locale === "es"
          ? "Snapback vs Strapback vs Hebilla: Cuál Elegir (2026) | JUNYANG"
          : "Snapback vs Strapback vs Buckle: Which to Choose (2026) | JUNYANG",
    },
    description:
      locale === "es"
        ? "¿Qué cierre elegir para tus gorras? Comparamos snapback, strapback y hebilla por coste, rango de ajuste, durabilidad y riesgo de devolución, con una recomendación por mercado. MOQ 200 uds."
        : "Which cap closure to choose? Snapback vs strapback vs buckle compared on cost, adjustment range, durability and return risk — with a pick per market. MOQ 200pcs, quote in 2h.",
    alternates: { canonical, languages },
    openGraph: {
      type: "article",
      url: canonical,
      siteName: "JUNYANG",
      title:
        locale === "es"
          ? "Snapback vs Strapback vs Hebilla — Comparativa B2B"
          : "Snapback vs Strapback vs Buckle — A B2B Comparison",
      description:
        locale === "es"
          ? "Ajuste, aspecto, durabilidad y riesgo de devoluciones de los tres cierres traseros estándar."
          : "Fit, look, durability and return-rate risk across the three standard back closures.",
      images: [
        {
          url: "/images/products/vintage-acid-wash-6-panel-dad-hat.webp",
          width: 960,
          height: 960,
          alt: "Custom caps with snapback, strapback and buckle closures",
        },
      ],
    },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
