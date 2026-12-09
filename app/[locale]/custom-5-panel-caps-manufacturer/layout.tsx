import type { Metadata } from "next";
import { getAlternateLanguages } from "../../lib/seo";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = await params;
  const path = "/custom-5-panel-caps-manufacturer";
  const canonical = `https://bdjunyang.com/${locale}${path}`;
  const languages = getAlternateLanguages(path);

  return {
    title: {
      absolute:
        locale === "es"
          ? "Gorras de 5 Paneles A-Frame Personalizadas | Fabricante y Sourcing | BD Hats"
          : "Custom 5-Panel A-Frame Caps Manufacturer & Sourcing Partner | BD Hats",
    },
    description:
      locale === "es"
        ? "Gorras de 5 paneles A-frame sin costura frontal para bordado 3D puff. 50+ colores, MOQ 200 uds, muestras en 7 días, cotización en 2h. Trade Assurance."
        : "Direct partner production for custom 5-panel A-frame caps. Seam-free front canvas for 3D puff embroidery. MOQ 200 pcs, 7-day samples, 2h quote, Trade Assurance.",
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      url: canonical,
      title:
        locale === "es"
          ? "Gorras de 5 Paneles A-Frame al por Mayor — Sourcing Directo | BD Hats"
          : "Custom 5-Panel A-Frame Caps Wholesale — Direct Sourcing | BD Hats",
      description:
        locale === "es"
          ? "A-frame de 5 paneles con frente sin costura para bordado 3D puff. MOQ 200 uds, muestras en 7 días, garantía comercial Trade Assurance."
          : "Structured 5-panel A-frames with seam-free front panel for 3D puff embroidery. MOQ 200 pcs, 7-day samples, Trade Assurance supported.",
    },
  };
}

export default function FivePanelLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
