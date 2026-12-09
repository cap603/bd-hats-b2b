import type { Metadata } from "next";
import { getAlternateLanguages } from "../../lib/seo";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = await params;
  const path = "/custom-beanies-manufacturer";
  const canonical = `https://bdjunyang.com/${locale}${path}`;
  const languages = getAlternateLanguages(path);

  return {
    title:
      locale === "es"
        ? "Gorros y Beanies Personalizados | Fabricante y Sourcing | BD Hats"
        : "Custom Beanies Manufacturer & Sourcing Partner | BD Hats",
    description:
      locale === "es"
        ? "Gorros de punto personalizados: estilos con vuelta, acrílico suave, bordado y parches tejidos. MOQ 200 uds, muestras en 7 días, cotización en 2h. Trade Assurance."
        : "Direct partner production for custom knit beanies: cuffed, ribbed, acrylic & woven patch styles. MOQ 200 pcs, 7-day samples, 2h quote, Trade Assurance supported.",
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      url: canonical,
      title:
        locale === "es"
          ? "Gorros de Punto Personalizados al por Mayor | BD Hats"
          : "Custom Beanies Wholesale — Direct Sourcing | BD Hats",
      description:
        locale === "es"
          ? "Gorros de invierno con tu marca: tejido acrílico suave, bordado y parches tejidos. MOQ 200 uds, garantía comercial Trade Assurance."
          : "Winter beanies for your brand: soft acrylic knits, embroidery and woven patches. MOQ 200 pcs, Trade Assurance supported.",
    },
  };
}

export default function BeaniesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
