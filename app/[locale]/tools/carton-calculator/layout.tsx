import type { Metadata } from "next";
import { getAlternateLanguages } from "../../../lib/seo";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = await params;
  const path = "/tools/carton-calculator";
  const canonical = `https://bdjunyang.com/${locale}${path}`;
  const languages = getAlternateLanguages(path);

  return {
    title:
      locale === "es"
        ? "Calculadora de Cajas y CBM para Gorras"
        : "Hat Master Carton & CBM Shipping Calculator",
    description:
      locale === "es"
        ? "Calcule cajas maestras, CBM, peso bruto y capacidad de contenedor 20GP/40HQ para pedidos de gorras al por mayor."
        : "Calculate master cartons, CBM volume, gross weight and 20GP/40HQ container capacity for wholesale custom cap orders.",
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      url: canonical,
      title:
        locale === "es"
          ? "Calculadora de Cajas y CBM para Gorras | BD Hats"
          : "Hat Master Carton & CBM Shipping Calculator | BD Hats",
      description:
        locale === "es"
          ? "Planificación logística y cubicaje de contenedores para importación de gorras personalizadas."
          : "Logistics planning and container volume calculations for custom headwear importing.",
    },
  };
}

export default function CartonCalculatorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
