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
          ? "Snapback vs Strapback vs Hebilla: Costos y Ajuste | BD Hats"
          : "Snapback vs Strapback vs Buckle: Cap Closures | BD Hats",
    },
    description:
      locale === "es"
        ? "Comparativa de cierres para gorras: coste de herrajes, ajuste, durabilidad y riesgos de devoluciones entre snapback, strapback y hebilla. MOQ 200 uds."
        : "Cap closure comparison: hardware cost, adjustment range, durability and return risks across snapback, strapback and metal buckle. MOQ 200pcs.",
    alternates: { canonical, languages },
    openGraph: {
      type: "article",
      url: canonical,
      siteName: "BD Hats",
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
