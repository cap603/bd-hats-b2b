"use client";

import { LandingShell, ProductLinks } from "../../components/LandingShell";
import { useLang } from "../../lib/i18n";

const CONTENT = {
  en: {
    hero: {
      crumb: "Custom Dad Hats",
      badge: "Unstructured 6-Panel Caps · Direct Sourcing",
      title: "Custom",
      accent: "Dad Hats",
      subtitle:
        "Soft unstructured crowns, vintage enzyme wash, and clean custom branding — dad hats crafted for lifestyle and streetwear brands, straight from our vetted partner production lines.",
      pills: ["MOQ 200 Pcs (Split Colors)", "Unstructured 6-Panel", "7-Day Physical Samples", "Trade Assurance Supported"],
    },
    featuresTitle: "What Goes Into Every Dad Hat",
    featuresIntro:
      "Dad hats live or die on their softness and finish. These are the six things buyers ask about most — and how we handle each one across our vetted partner network.",
    features: [
      {
        title: "Unstructured 6-Panel Construction",
        desc: "The defining trait of a dad hat is a soft, unstructured crown that collapses flat when not worn. Ours are built with lightweight buckram-free front panels and a pre-curved visor, so the cap keeps a relaxed profile but still holds its shape on the shelf.",
      },
      {
        title: "Washed & Vintage Finishes",
        desc: "Acid wash, garment dye, enzyme wash, and stone wash are all executed across audited partner wash lines. Each treatment level is sampled first — you choose how heavy the fading, fraying, and seam contrast should be before bulk production starts.",
      },
      {
        title: "Hardware & Closures",
        desc: "Antique brass slide buckles with grommet tuck-in, self-fabric strapbacks, metal snapbacks, or clasps. We match finishes (brass, nickel, gunmetal, matte black) to your brand palette and can laser-engrave your logo on the buckle.",
      },
      {
        title: "Decoration Options",
        desc: "Flat embroidery, vintage washed-thread embroidery, 3D puff, woven patches, leather patches, and leather back straps. Small side hit or full front panel artwork — our digitizing team handles logos as small as 8mm.",
      },
      {
        title: "Fabric Choices",
        desc: "100% cotton twill (108*56), washed heavy chino cotton, brushed cotton, cotton-canvas blends, corduroy, and cotton-linen. Over 50 colors are stocked for fast turnaround; Pantone TPX matching is available on any order.",
      },
      {
        title: "Small-Brand Friendly & Transparent QC",
        desc: "MOQ is 200 pieces per style and color (split across up to 2 colorways). Sample fee is 100% credited back against bulk orders of 500+ pieces, and HD photo and video updates are provided at key production milestones.",
      },
    ],
    compareTitle: "Choosing the Right Silhouette & Construction",
    compareCols: ["Silhouette", "Crown Structure", "Visor Profile", "Typical Material", "Primary Use Case"],
    compare: [
      { style: "Dad Hat (This Page)", shape: "Soft crown, unstructured (collapses flat)", brim: "Curved (approx. 7cm)", fabric: "100% Washed Cotton Twill", fit: "Lifestyle, streetwear, casual brands" },
      { style: "5-Panel A-Frame", shape: "Structured A-frame, seam-free front", brim: "Curved or Flat", fabric: "Heavy Cotton Twill / Acrylic", fit: "Streetwear, bold 3D puff logos, branded drops" },
      { style: "Snapback", shape: "Rigid structured tall crown", brim: "Flat square visor", fabric: "100% Cotton or Acrylic (No wool)", fit: "Athletic teams, classic snapback drops" },
      { style: "Trucker Cap", shape: "Structured foam front or cotton front", brim: "Curved visor", fabric: "Cotton Front or Foam Front + Polyester Mesh", fit: "Outdoor, promo, beverage, lifestyle" },
    ],
    compareNote:
      "Not sure which one fits your line? Send us a reference cap or a photo — we will match the construction and quote it within 2 working hours.",
    pricingTitle: "Production Terms & Quality Assurance",
    stats: [
      { value: "200 Pcs", label: "MOQ per style / color" },
      { value: "7 / 15-20 Days", label: "Sample / bulk production" },
      { value: "Key Milestones", label: "HD photo & video logs" },
    ],
    pricingNote:
      "Every quotation is itemised and delivered within 2 hours. Physical pre-production samples are produced in 7 days, and your sample fee is 100% credited against bulk orders of 500+ pieces. Multi-color programs split evenly across up to 2 colorways without surcharges.",
    stylesTitle: "Dad Hat Styles From Our Catalog",
    products: [
      {
        href: "/product/vintage-acid-wash-6-panel-dad-hat",
        name: "Vintage Acid Wash 6 Panel Dad Hat",
        img: "/images/products/vintage-acid-wash-6-panel-dad-hat.webp",
        note: "Unstructured, antique brass buckle",
      },
      {
        href: "/product/personalised-two-tone-a-frame-cap",
        name: "Personalised Two-Tone A-Frame Cap",
        img: "/images/products/personalised-two-tone-a-frame-cap.webp",
        note: "Contrast styling, cotton canvas",
      },
      {
        href: "/product/structured-multi-color-baseball-cap",
        name: "Structured Multi-Color Baseball Cap",
        img: "/images/products/structured-multi-color-baseball-cap.webp",
        note: "30+ colors, 3D puff ready",
      },
    ],
  },
  es: {
    hero: {
      crumb: "Gorras Dad Personalizadas",
      badge: "Gorras sin estructura · Sourcing directo",
      title: "Gorras Dad",
      accent: "Personalizadas",
      subtitle:
        "Coronas suaves sin estructura, lavados vintage y branding limpio — gorras dad pensadas para marcas de lifestyle y streetwear, confeccionadas con líneas asociadas verificadas.",
      pills: ["MOQ 200 pcs (Colores divididos)", "6 paneles sin estructura", "Muestras en 7 días", "Trade Assurance"],
    },
    featuresTitle: "Lo que incorporamos en cada gorra dad",
    featuresIntro:
      "Las gorras dad se definen por su suavidad y su acabado. Estos son los seis puntos clave que gestionamos a través de nuestra red de producción asociada.",
    features: [
      {
        title: "Construcción sin estructura de 6 paneles",
        desc: "El rasgo que define a una gorra dad es su corona suave y sin estructura, que se aplasta cuando no se lleva puesta. Fabricadas con paneles frontales sin entretela rígida (buckram) y visera precurvada, mantienen un perfil relajado.",
      },
      {
        title: "Acabados lavados y vintage",
        desc: "Lavado ácido, teñido en prenda, lavado enzimático y a la piedra realizados en instalaciones especializadas. Cada nivel de desgaste y contraste de costura se muestra primero en muestra física para tu aprobación.",
      },
      {
        title: "Herrajes y cierres",
        desc: "Hebillas correderas de latón antiguo con ojal para guardar la tira, correas del mismo tejido o broches metálicos. Igualamos acabados (latón, níquel, gunmetal, negro mate) y grabamos tu marca con láser.",
      },
      {
        title: "Opciones de decoración",
        desc: "Bordado plano, bordado vintage con hilo lavado, bordado 3D puff, parches tejidos y parches de cuero grabados. Nuestro equipo de digitalización trabaja con precisión logotipos de hasta 8 mm.",
      },
      {
        title: "Opciones de tejido",
        desc: "Sarga 100% algodón (108*56), algodón pesado lavado, algodón cepillado, lona y pana. Mantenemos más de 50 colores en stock para entregas rápidas; igualación Pantone TPX disponible bajo pedido.",
      },
      {
        title: "Ideal para marcas emergentes y control de calidad",
        desc: "MOQ de 200 unidades por modelo y color (divisible en hasta 2 combinaciones). El coste de la muestra se acredita al 100% en pedidos de 500+ piezas, con fotos y vídeos HD en hitos clave de producción.",
      },
    ],
    compareTitle: "Comparativa de Siluetas y Construcción",
    compareCols: ["Silueta", "Estructura de Corona", "Visera", "Material Típico", "Uso Principal"],
    compare: [
      { style: "Gorra Dad (Esta página)", shape: "Corona suave sin estructura (colapsa plana)", brim: "Curva (aprox. 7cm)", fabric: "100% Algodón Lavado", fit: "Lifestyle, streetwear, marcas casuales" },
      { style: "5 Paneles A-Frame", shape: "A-frame estructurado, frente sin costura", brim: "Curva o Plana", fabric: "Sarga de Algodón Pesado / Acrílico", fit: "Streetwear, bordados 3D puff grandes, drops de marca" },
      { style: "Snapback", shape: "Corona alta rígida y estructurada", brim: "Plana cuadrada", fabric: "100% Algodón o Acrílico (Sin lana)", fit: "Equipos deportivos, drops clásicos snapback" },
      { style: "Gorra Camionera (Trucker)", shape: "Frente estructurado de foam o algodón", brim: "Curva", fabric: "Frente de Algodón o Foam + Malla de Poliéster", fit: "Outdoor, promocional, bebidas, lifestyle" },
    ],
    compareNote:
      "¿No sabes cuál encaja con tu línea? Envíanos una gorra de referencia o boceto: replicamos la construcción y te cotizamos en menos de 2 horas hábiles.",
    pricingTitle: "Condiciones de Producción y Control de Calidad",
    stats: [
      { value: "200 Pcs", label: "MOQ por modelo / color" },
      { value: "7 / 15-20 Días", label: "Muestra / producción en masa" },
      { value: "Hitos Clave", label: "Registro foto y vídeo HD" },
    ],
    pricingNote:
      "Cotización formal por escrito y desglosada en menos de 2 horas. Muestras físicas en 7 días con reembolso al 100% en pedidos de 500+ piezas. Posibilidad de dividir en hasta 2 combinaciones de color sin recargos.",
    stylesTitle: "Estilos de gorras dad de nuestro catálogo",
    products: [
      {
        href: "/product/vintage-acid-wash-6-panel-dad-hat",
        name: "Gorra Dad 6 Paneles Lavado Ácido Vintage",
        img: "/images/products/vintage-acid-wash-6-panel-dad-hat.webp",
        note: "Sin estructura, hebilla de latón antiguo",
      },
      {
        href: "/product/personalised-two-tone-a-frame-cap",
        name: "Gorra A-Frame Bicolor Personalizada",
        img: "/images/products/personalised-two-tone-a-frame-cap.webp",
        note: "Estilo contrastante, lona de algodón",
      },
      {
        href: "/product/structured-multi-color-baseball-cap",
        name: "Gorra de Béisbol Multicolor con Estructura",
        img: "/images/products/structured-multi-color-baseball-cap.webp",
        note: "Más de 30 colores, lista para bordado 3D puff",
      },
    ],
  },
};

export default function DadHatsPage() {
  const lang = useLang();
  const c = CONTENT[lang === "es" ? "es" : "en"];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Custom Dad Hats — Manufacturer & Sourcing Partner",
    description:
      "Custom dad hats: unstructured 6-panel construction, vintage enzyme wash, brass buckles, MOQ 200pcs, 7-day samples, Trade Assurance supported.",
    author: { "@type": "Organization", name: "Baoding Junyang Import and Export Trade Co., Ltd." },
    publisher: { "@type": "Organization", name: "Baoding Junyang Import and Export Trade Co., Ltd." },
    datePublished: "2026-09-10",
    dateModified: "2026-12-07",
    mainEntityOfPage: "https://bdjunyang.com/custom-dad-hats-manufacturer",
  };

  return (
    <LandingShell
      crumb={c.hero.crumb}
      badge={c.hero.badge}
      title={c.hero.title}
      accent={c.hero.accent}
      subtitle={c.hero.subtitle}
      pills={c.hero.pills}
      answer={{
        verdict: lang === "es"
          ? "¿Busca un ajuste relajado y vintage? Dad hats a medida: 6 paneles sin estructura, corona suave y cierre ajustable. MOQ 200 uds, muestra en 7 días."
          : "Want a relaxed, vintage fit? Custom dad hats — unstructured 6-panel crown, soft front and adjustable back closure. MOQ 200 pcs, 7-day samples.",
      }}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 text-center">
            {c.featuresTitle}
          </h2>
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-10">
            {c.featuresIntro}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {c.features.map((f) => (
              <div key={f.title} className="bg-gray-50 rounded-2xl p-6 md:p-8 border border-gray-100">
                <h3 className="font-black text-lg text-black mb-3">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50 border-y border-gray-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-10 text-center">
            {c.compareTitle}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm bg-white rounded-2xl overflow-hidden border border-gray-100">
              <thead className="bg-black text-white">
                <tr>
                  <th className="text-left p-4 font-black">{c.compareCols[0]}</th>
                  <th className="text-left p-4 font-black">{c.compareCols[1]}</th>
                  <th className="text-left p-4 font-black">{c.compareCols[2]}</th>
                  <th className="text-left p-4 font-black">{c.compareCols[3]}</th>
                  <th className="text-left p-4 font-black">{c.compareCols[4]}</th>
                </tr>
              </thead>
              <tbody>
                {c.compare.map((row) => (
                  <tr key={row.style} className="border-t border-gray-100">
                    <td className="p-4 font-bold text-black">{row.style}</td>
                    <td className="p-4 text-gray-600">{row.shape}</td>
                    <td className="p-4 text-gray-600">{row.brim}</td>
                    <td className="p-4 text-gray-600">{row.fabric}</td>
                    <td className="p-4 text-gray-600">{row.fit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-4 text-center">
            {c.compareNote}
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-10 text-center">
            {c.pricingTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center">
              <p className="text-3xl font-black text-black mb-1">{c.stats[0].value}</p>
              <p className="text-xs uppercase tracking-wider text-gray-500 font-bold">{c.stats[0].label}</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center">
              <p className="text-3xl font-black text-black mb-1">{c.stats[1].value}</p>
              <p className="text-xs uppercase tracking-wider text-gray-500 font-bold">{c.stats[1].label}</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center">
              <p className="text-3xl font-black text-black mb-1">{c.stats[2].value}</p>
              <p className="text-xs uppercase tracking-wider text-gray-500 font-bold">{c.stats[2].label}</p>
            </div>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed mt-8 max-w-3xl mx-auto text-center">
            {c.pricingNote}
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-10 text-center">
            {c.stylesTitle}
          </h2>
          <ProductLinks items={c.products} />
        </div>
      </section>
    </LandingShell>
  );
}
