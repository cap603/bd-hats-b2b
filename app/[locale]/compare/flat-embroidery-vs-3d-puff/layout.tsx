import type { Metadata } from "next";
import { getAlternateLanguages } from "../../../lib/seo";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = await params;
  const path = "/compare/flat-embroidery-vs-3d-puff";
  const canonical = `https://bdjunyang.com/${locale}${path}`;
  const languages = getAlternateLanguages(path);

  return {
    title: {
      absolute:
        locale === "es"
          ? "Bordado Plano vs 3D Puff: Cuál Elegir (2026) | BD Hats"
          : "Flat vs 3D Puff Embroidery: Which to Choose (2026) | BD Hats",
    },
    description:
      locale === "es"
        ? "¿Bordado plano o 3D puff para tu logo? Comparamos densidad de puntadas, límite de trazo (1mm vs 3mm), durabilidad y coste FOB, con una recomendación clara. MOQ 200 uds."
        : "Flat or 3D puff embroidery for your logo? Compare stitch density, stroke limits (1mm vs 3mm), foam durability and FOB cost — with a clear pick per logo type. MOQ 200pcs, quote in 2h.",
    alternates: { canonical, languages },
    openGraph: {
      type: "article",
      url: canonical,
      siteName: "BD Hats",
      title:
        locale === "es"
          ? "Bordado Plano vs Bordado 3D Puff — Comparativa B2B"
          : "Flat Embroidery vs 3D Puff — A B2B Comparison",
      description:
        locale === "es"
          ? "Diferencias reales de costo, relieve y durabilidad entre bordado plano y bordado 3D puff."
          : "Real cost, relief and durability differences between flat embroidery and 3D puff.",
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
