import type { Metadata } from "next";
import { getAlternateLanguages } from "../../lib/seo";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = await params;
  const path = "/corporate-custom-hats-supplier";
  const canonical = `https://bdjunyang.com/${locale}${path}`;
  const languages = getAlternateLanguages(path);

  return {
    title: {
      absolute:
        locale === "es"
          ? "Gorras Corporativas Personalizadas | JUNYANG"
          : "Corporate Custom Hats Supplier for Brands | JUNYANG",
    },
    description:
      locale === "es"
        ? "Gorras corporativas personalizadas, sourcing directo: bordado de logotipo, empaque individual y entregas por fases. MOQ 200uds, $4.50–$7.90 FOB."
        : "Corporate custom hats, direct sourcing: logo embroidery, individual packaging, phased delivery for events. MOQ 200pcs, $4.50–$7.90 FOB, samples in 7 days.",
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      url: canonical,
      title:
        locale === "es"
          ? "Gorras Corporativas Personalizadas — Sourcing Directo | JUNYANG"
          : "Corporate Custom Hats — Direct Sourcing | JUNYANG",
      description:
        locale === "es"
          ? "Gorras con logotipo para uniformes, eventos y regalos corporativos. Bordado o parche, empaque individual."
          : "Logo caps for uniforms, events and corporate gifts. Embroidery or patches, individual packaging.",
    },
  };
}

export default function CorporateHatsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
