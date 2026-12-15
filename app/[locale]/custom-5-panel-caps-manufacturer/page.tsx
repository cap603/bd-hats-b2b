"use client";

import { LandingShell, ProductLinks } from "../../components/LandingShell";
import { useLang } from "../../lib/i18n";

const CONTENT = {
  en: {
    hero: {
      crumb: "Custom 5-Panel A-Frame Caps",
      badge: "5-Panel · A-Frame Baseball Caps",
      title: "Custom 5-Panel",
      accent: "A-Frame Caps",
      subtitle:
        "Seam-free front panels built for oversized 3D puff embroidery and structured streetwear silhouettes — A-frame profiles, crafted with vetted partner production lines.",
      pills: ["MOQ 200 Pcs", "Seam-Free Front Canvas", "7-Day Physical Samples", "Trade Assurance Supported"],
    },
    featuresTitle: "Built Around the Unbroken Front Panel",
    featuresIntro:
      "Every design decision on a 5-panel A-frame serves one goal: giving your branding the cleanest, uninterrupted surface possible without a center seam split.",
    features: [
      {
        title: "One Unbroken Front Panel",
        desc: "A 5-panel cap has no centre seam across the front, providing an uninterrupted canvas for your logo. There is no seam tape cutting through artwork, so large 3D puff logos stay perfectly symmetrical and flat.",
      },
      {
        title: "A-Frame Crown Architecture",
        desc: "Structured with reinforced buckram backing for a high, tapered crown. Retains its sharp streetwear silhouette on the shelf and throughout extended wear, available with curved or flat visor.",
      },
      {
        title: "The Ideal 3D Puff Canvas",
        desc: "High-density foam underlay plus a seam-free panel allows embroidery to reach 4-6mm of relief without thread distortion. We digitise your logo specifically for the curve of the front panel.",
      },
      {
        title: "Fabric Options",
        desc: "108*56 heavy cotton twill, brushed cotton, durable acrylic, and canvas. Contrast crowns, contrast visors, and top-stitching are standard options. Over 50 stock colors held for fast sampling.",
      },
      {
        title: "Closures & Hardware",
        desc: "Color-matched plastic snapback, metal buckle with tuck-in grommet, or matching self-fabric strap with antique brass slide. Custom laser engraving on buckles is available.",
      },
      {
        title: "Low MOQ & Sample Credit",
        desc: "MOQ is 200 pieces per style and color (split across up to 2 colorways). Sample fee is 100% credited against your bulk order of 500+ pieces.",
      },
    ],
    compareTitle: "Choosing the Right Silhouette & Construction",
    compareCols: ["Silhouette", "Front Structure", "Visor Profile", "Typical Material", "Primary Use Case"],
    compare: [
      { style: "5-Panel A-Frame (This Page)", shape: "Structured A-frame, seam-free front", brim: "Curved or Flat", fabric: "Heavy Cotton Twill / Acrylic", fit: "Streetwear, bold 3D puff logos, branded drops" },
      { style: "Dad Hat", shape: "Unstructured soft crown (collapses flat)", brim: "Curved (approx. 7cm)", fabric: "100% Washed Cotton Twill", fit: "Casual, vintage, relaxed lifestyle" },
      { style: "Snapback", shape: "Rigid structured tall crown", brim: "Flat square visor", fabric: "100% Cotton or Acrylic (No wool)", fit: "Athletic teams, classic snapback drops" },
      { style: "Trucker Cap", shape: "Structured foam front or cotton front", brim: "Curved visor", fabric: "Cotton Front or Foam Front + Polyester Mesh", fit: "Outdoor, promo, beverage, lifestyle" },
    ],
    compareNote:
      "Still deciding on the right construction? Send us your logo or reference cap — our engineering sales team will quote both options within 2 working hours.",
    pricingTitle: "Production Terms & Quality Assurance",
    stats: [
      { value: "200 Pcs", label: "MOQ per style / color" },
      { value: "7 / 15-20 Days", label: "Sample / bulk production" },
      { value: "Key Milestones", label: "HD photo & video logs" },
    ],
    pricingNote:
      "Every quotation is itemised and delivered within 2 hours. Physical pre-production samples are dispatched in 7 days, and your sample fee is 100% credited against bulk orders of 500+ pieces. Multi-color programs split evenly across up to 2 colorways without surcharges.",
    stylesTitle: "5-Panel A-Frame Styles From Our Catalog",
    products: [
      {
        href: "/product/custom-3d-embroidered-5-panel-gorras",
        name: "Custom 3D Embroidered 5 Panel Gorras",
        img: "/images/products/custom-3d-embroidered-5-panel-gorras.webp",
        note: "Best seller, 108*56 cotton twill",
      },
      {
        href: "/product/two-tone-3d-embroidery-a-frame-cap",
        name: "Two-Tone 3D Embroidery A-Frame Cap",
        img: "/images/products/two-tone-3d-embroidery-a-frame-cap.webp",
        note: "Contrast visor, structured A-frame",
      },
      {
        href: "/product/heavyweight-cotton-a-frame-5-panel-cap",
        name: "Heavyweight Cotton A-Frame 5-Panel Cap",
        img: "/images/products/heavyweight-cotton-a-frame-5-panel-cap.webp",
        note: "Heavyweight cotton twill, premium A-frame",
      },
    ],
  },
  es: {
    hero: {
      crumb: "Gorras 5 Paneles A-Frame",
      badge: "5 paneles · Gorras A-frame",
      title: "Gorras de 5 Paneles",
      accent: "A-Frame Personalizadas",
      subtitle:
        "Paneles frontales sin costura diseñados para bordados 3D puff de gran formato y siluetas streetwear estructuradas — confeccionadas con líneas de producción asociadas verificadas.",
      pills: ["MOQ 200 pcs", "Frente sin costura", "Muestras en 7 días", "Trade Assurance"],
    },
    featuresTitle: "Diseñada en torno al panel frontal sin cortes",
    featuresIntro:
      "Cada detalle en una gorra 5 paneles A-frame busca darle a tu marca una superficie limpia y continua, sin costura central que divida tu logotipo.",
    features: [
      {
        title: "Un panel frontal continuo sin cortes",
        desc: "No tiene costura central frontal, ofreciendo un lienzo continuo para tu logo. No hay cinta de costura que corte el diseño, manteniendo los bordados 3D puff perfectamente simétricos.",
      },
      {
        title: "Arquitectura y corona A-frame",
        desc: "Estructurada con entretela reforzada (buckram) para una corona cónica de perfil alto o medio. Mantiene su silueta impecable en anaquel y en uso continuo, con visera curva o plana.",
      },
      {
        title: "El lienzo ideal para bordado 3D puff",
        desc: "Base de espuma de alta densidad combinada con el panel sin costuras permite bordados de 4-6 mm de relieve sin deformaciones. Digitalizamos el diseño para la curvatura de la gorra.",
      },
      {
        title: "Opciones de tejido",
        desc: "Sarga pesada de algodón 108*56, algodón cepillado, acrílico resistente y lona. Coronas y viseras en contraste disponibles, con más de 50 colores en stock.",
      },
      {
        title: "Cierres y herrajes",
        desc: "Broche snapback de plástico en color a juego, hebilla metálica o correa de tejido propio con pasador de latón antiguo. Grabado láser disponible en hebillas.",
      },
      {
        title: "MOQ accesible y crédito de muestra",
        desc: "MOQ de 200 unidades por modelo y color (repartibles en hasta 2 combinaciones). El coste de la muestra física se reembolsa al 100% en pedidos de 500+ unidades.",
      },
    ],
    compareTitle: "Comparativa de Siluetas y Construcción",
    compareCols: ["Silueta", "Estructura Frontal", "Visera", "Material Típico", "Uso Principal"],
    compare: [
      { style: "5 Paneles A-Frame (Esta página)", shape: "A-frame estructurado, frente sin costura", brim: "Curva o Plana", fabric: "Sarga de Algodón Pesado / Acrílico", fit: "Streetwear, bordados 3D puff grandes, drops de marca" },
      { style: "Gorra Dad", shape: "Corona suave sin estructura (colapsa plana)", brim: "Curva (aprox. 7cm)", fabric: "100% Algodón Lavado", fit: "Casual, estilo vintage, lifestyle relajado" },
      { style: "Snapback", shape: "Corona alta rígida y estructurada", brim: "Plana cuadrada", fabric: "100% Algodón o Acrílico (Sin lana)", fit: "Equipos deportivos, drops clásicos snapback" },
      { style: "Gorra Camionera (Trucker)", shape: "Frente estructurado de foam o algodón", brim: "Curva", fabric: "Frente de Algodón o Foam + Malla de Poliéster", fit: "Outdoor, promocional, bebidas, lifestyle" },
    ],
    compareNote:
      "¿Dudas entre la silueta A-frame y otra construcción? Envíanos tu logotipo o muestra de referencia: cotizamos ambas opciones en menos de 2 horas hábiles.",
    pricingTitle: "Condiciones de Producción y Control de Calidad",
    stats: [
      { value: "200 Pcs", label: "MOQ por modelo / color" },
      { value: "7 / 15-20 Días", label: "Muestra / producción en masa" },
      { value: "Hitos Clave", label: "Registro foto y vídeo HD" },
    ],
    pricingNote:
      "Cotización formal por escrito y desglosada en menos de 2 horas. Muestras físicas en 7 días con reembolso al 100% en pedidos de 500+ piezas. Posibilidad de dividir en hasta 2 combinaciones de color sin recargos.",
    stylesTitle: "Modelos 5 Paneles A-Frame de Nuestro Catálogo",
    products: [
      {
        href: "/product/custom-3d-embroidered-5-panel-gorras",
        name: "Gorras 5 Paneles con Bordado 3D Personalizado",
        img: "/images/products/custom-3d-embroidered-5-panel-gorras.webp",
        note: "Más vendida, sarga de algodón 108*56",
      },
      {
        href: "/product/two-tone-3d-embroidery-a-frame-cap",
        name: "Gorra A-Frame Bicolor con Bordado 3D",
        img: "/images/products/two-tone-3d-embroidery-a-frame-cap.webp",
        note: "Visera contrastante, A-frame con estructura",
      },
      {
        href: "/product/heavyweight-cotton-a-frame-5-panel-cap",
        name: "Gorra A-Frame 5 Paneles de Algodón Pesado",
        img: "/images/products/heavyweight-cotton-a-frame-5-panel-cap.webp",
        note: "Sarga pesada de algodón, A-frame premium",
      },
    ],
  },
};

export default function FivePanelPage() {
  const lang = useLang();
  const c = CONTENT[lang === "es" ? "es" : "en"];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Custom 5-Panel A-Frame Caps — Manufacturer & Sourcing Partner",
    description:
      "Custom 5-panel A-frame baseball caps: seamless front panel for 3D puff embroidery, 50+ colors, MOQ 200pcs, samples in 7 days, Trade Assurance supported.",
    author: { "@type": "Organization", name: "Baoding Junyang Import and Export Trade Co., Ltd." },
    publisher: { "@type": "Organization", name: "Baoding Junyang Import and Export Trade Co., Ltd." },
    datePublished: "2026-09-10",
    dateModified: "2026-12-07",
    mainEntityOfPage: "https://bdjunyang.com/custom-5-panel-caps-manufacturer",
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
          ? "¿Bordado 3D estructurado? Elija la gorra 5-panel A-Frame: frente sin costura, ideal para logos 3D puff. MOQ 200 uds, muestra en 7 días."
          : "Need structured 3D embroidery? Choose a 5-panel A-frame cap — seamless front panel, best for 3D puff logos. MOQ 200 pcs, 7-day samples.",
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
