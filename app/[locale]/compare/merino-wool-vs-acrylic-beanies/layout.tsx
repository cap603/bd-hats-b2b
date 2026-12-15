import type { Metadata } from "next";
import { getAlternateLanguages } from "../../../lib/seo";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = await params;
  const path = "/compare/merino-wool-vs-acrylic-beanies";
  const canonical = `https://bdjunyang.com/${locale}${path}`;
  const languages = getAlternateLanguages(path);

  return {
    title: {
      absolute:
        locale === "es"
          ? "Lana Merina vs Acrílico: Cuál Elegir (2026) | BD Hats"
          : "Merino Wool vs Acrylic Beanies: Which to Choose (2026) | BD Hats",
    },
    description:
      locale === "es"
        ? "¿Lana merina o acrílico para tus gorros? Comparamos micrones, calidez, pilling, lavado y coste de hilo, con una recomendación por canal de retail. MOQ 200 uds."
        : "Merino wool or acrylic for your beanies? Compare micron count, warmth, pilling, washability and yarn cost — with a pick per retail tier. MOQ 200pcs, quote in 2h.",
    alternates: { canonical, languages },
    openGraph: {
      type: "article",
      url: canonical,
      title: "Merino Wool vs Acrylic Beanies | BD Hats Sourcing Guide",
      description: "Yarn cost, thermal performance, and factory MOQ comparison for custom knit beanies.",
    },
  };
}

export default function MerinoComparisonLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
