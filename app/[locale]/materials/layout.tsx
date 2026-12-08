import type { Metadata } from "next";
import { getAlternateLanguages } from "../../lib/seo";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = await params;
  const path = "/materials";
  const canonical = `https://bdjunyang.com/${locale}${path}`;
  const languages = getAlternateLanguages(path);

  return {
    title:
      locale === "es"
        ? "Guía de Telas y Materiales para Gorras"
        : "Custom Hat Fabrics & Materials Guide",
    description:
      locale === "es"
        ? "Materiales para gorras personalizadas: sarga de algodón, algodón cepillado, lana, poliéster, nailon y lona. Cierres, gramaje y construcción de paneles."
        : "Custom hat materials compared: cotton twill, brushed cotton, wool, polyester, nylon and canvas, with GSM ranges, closures and panel construction.",
    alternates: { canonical, languages },
    openGraph: {
      type: "article",
      url: canonical,
      title:
        locale === "es"
          ? "Guía de Materiales y Opciones de Personalización de Gorras | BD Hats"
          : "Hat Materials & Customization Options Guide | BD Hats",
      description:
        locale === "es"
          ? "Todo sobre tejidos, cierres, paneles y opciones personalizadas de gorras. Sarga de algodón, snapback, hebilla, ajuste fijo: elige lo correcto para tu marca."
          : "Everything about cap fabrics, closures, panels, and custom options. Cotton twill, snapback, buckle, fitted — make the right choice for your brand.",
    },
  };
}

export default function MaterialsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
