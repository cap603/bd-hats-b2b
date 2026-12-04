// One-shot cleanup: remove Factory/Manufacturer self-identification wording.
// Two-phase: validate every (file, from, count) first, then apply all.
// CRLF-tolerant: \n in `from` matches \r?\n. Rerun fails loudly (idempotent-safe).
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// [relFile, from, to, expectedCount]
const E = [
  // ---------- messages/en.json ----------
  ["messages/en.json", '"title": "Factory-Direct Sourcing",', '"title": "Direct Sourcing",', 1],
  ["messages/en.json", '"step4Desc": "We manufacture bulk orders and send regular progress media updates. Checked before shipping."', '"step4Desc": "We coordinate bulk production through our vetted partner network and share regular progress media updates. Checked before shipping."', 1],
  // ---------- messages/es.json ----------
  ["messages/es.json", '"factory": "Nuestra Fábrica",', '"factory": "Abastecimiento y Calidad",', 1],
  ["messages/es.json", '"label": "Soluciones B2B Directo de Fábrica",', '"label": "Soluciones B2B de Sourcing Directo",', 2],
  ["messages/es.json", '"title": "Abastecimiento Directo de Fábrica",', '"title": "Abastecimiento Directo",', 1],
  ["messages/es.json", '"programsSub": "Programas de manufactura por encargo directos de fábrica para fundadores', '"programsSub": "Programas de manufactura por encargo con sourcing directo para fundadores', 1],
  ["messages/es.json", '"sectorsSub": "Soluciones de producción directas de fábrica, optimizadas', '"sectorsSub": "Soluciones de producción con sourcing directo, optimizadas', 1],
  ["messages/es.json", '"factoryDirect": "Super Fábrica Directa · OEM/ODM",', '"factoryDirect": "Socio de Abastecimiento Directo · Programas OEM/ODM",', 1],
  ["messages/es.json", '"factoryDirect": "Directo de Fábrica",', '"factoryDirect": "Precio FOB",', 1],
  ["messages/es.json", '"urgencyStrip": "Fabricación Directa de Fábrica · MOQ 200 Uds', '"urgencyStrip": "Abastecimiento Directo · MOQ 200 Uds', 1],
  ["messages/es.json", '"badge": "Directo de Fábrica · Desde 2014",', '"badge": "Socio de Abastecimiento · Est. 2014",', 1],
  // ---------- messages/pt.json ----------
  ["messages/pt.json", '"factory": "Nossa Fábrica",', '"factory": "Abastecimento e Qualidade",', 1],
  ["messages/pt.json", '"label": "Soluções B2B Direto da Fábrica",', '"label": "Soluções B2B de Sourcing Direto",', 2],
  ["messages/pt.json", '"title": "Sourcing Direto da Fábrica",', '"title": "Sourcing Direto",', 1],
  ["messages/pt.json", '"factoryDirect": "Super Fábrica Direta · OEM/ODM",', '"factoryDirect": "Parceiro de Sourcing Direto · Programas OEM/ODM",', 1],
  ["messages/pt.json", '"factoryDirect": "Direto da Fábrica",', '"factoryDirect": "Preço FOB",', 1],
  // ---------- messages/it.json ----------
  ["messages/it.json", '"factory": "La Nostra Fabbrica",', '"factory": "Approvvigionamento e Qualità",', 1],
  ["messages/it.json", '"factoryDirect": "Super Fabbrica Diretta · OEM/ODM",', '"factoryDirect": "Partner di Sourcing Diretto · Programmi OEM/ODM",', 1],
  ["messages/it.json", '"factoryDirect": "Diretto di Fabbrica",', '"factoryDirect": "Prezzo FOB",', 1],
  // ---------- messages/ja.json ----------
  ["messages/ja.json", '"factoryDirect": "直結スーパーファクトリー · OEM/ODM",', '"factoryDirect": "ダイレクトソーシング · OEM/ODM",', 1],
  ["messages/ja.json", '"factoryDirect": "工場直販",', '"factoryDirect": "FOB価格",', 1],
  // ---------- messages/de.json (dormant, sync) ----------
  ["messages/de.json", '"factory": "Unsere Fabrik",', '"factory": "Beschaffung & Qualität",', 1],
  ["messages/de.json", '"factoryDirect": "Direct Super Factory · OEM/ODM",', '"factoryDirect": "Direkter Sourcing-Partner · OEM/ODM",', 1],
  ["messages/de.json", '"submit": "Anfrage an Fabrik senden",', '"submit": "Anfrage senden",', 1],
  ["messages/de.json", '"about": "Über unsere Fabrik",', '"about": "Über uns",', 1],
  ["messages/de.json", '"homeDesc": "Hochwertige individuelle Kappen direkt ab Fabrik.', '"homeDesc": "Hochwertige individuelle Kappen — Direct Sourcing.', 1],
  ["messages/de.json", '"aboutTitle": "Über BD Hats | 12 Jahre Kappenfabrik in Baoding, China",', '"aboutTitle": "Über BD Hats | 12 Jahre Hut-Sourcing in Baoding, China",', 1],
  // ---------- messages/fr.json (dormant, sync) ----------
  ["messages/fr.json", '"factory": "Notre Usine",', '"factory": "Approvisionnement & Qualité",', 1],
  ["messages/fr.json", '"label": "Solutions B2B Direct Usine",', '"label": "Solutions B2B de Sourcing Direct",', 2],
  ["messages/fr.json", '"title": "Sourcing Direct Usine",', '"title": "Sourcing Direct",', 1],
  ["messages/fr.json", '"factoryDirect": "Direct Super Factory · OEM/ODM",', '"factoryDirect": "Partenaire de Sourcing Direct · OEM/ODM",', 1],
  ["messages/fr.json", '"factoryDirect": "Direct Usine",', '"factoryDirect": "Prix FOB",', 1],
  ["messages/fr.json", '"privacyNote": "Votre demande est transmise directement au bureau commercial de notre usine (admin@bdjunyang.com).', '"privacyNote": "Votre demande est transmise directement à notre bureau commercial (admin@bdjunyang.com).', 1],
  ["messages/fr.json", '"submit": "Envoyer la Demande à l\'Usine",', '"submit": "Envoyer la Demande",', 1],
  ["messages/fr.json", '"about": "Notre Usine",', '"about": "À propos",', 1],
  ["messages/fr.json", '"homeTitle": "BD Hats | Fabricant de Casquettes Haut de Gamme & Vente en Gros Direct Usine",', '"homeTitle": "BD Hats | Casquettes Haut de Gamme & Vente en Gros · Sourcing Direct",', 1],
  ["messages/fr.json", '"homeDesc": "Casquettes personnalisées de qualité supérieure direct usine.', '"homeDesc": "Casquettes personnalisées de qualité supérieure — sourcing direct.', 1],
  ["messages/fr.json", '"badge": "Direct Usine · Fondé en 2014",', '"badge": "Partenaire de Sourcing · Est. 2014",', 1],
  ["messages/fr.json", '"sub": "Recevez votre chiffrage usine sous 2 heures', '"sub": "Recevez votre devis sous 2 heures', 1],
];

E.push(
  // ---------- components ----------
  ["app/components/MobileNav.tsx", "Super Factory", "Sourcing Partner", 2],
  ["app/components/MobileStickyBar.tsx", '{isEs ? "Fábrica Directa" : "Direct Factory"}', '{isEs ? "Sourcing Directo" : "Direct Sourcing"}', 1],
  ["app/components/WhatsAppFloat.tsx", "He visto su perfil de fábrica.", "He visto su perfil de sourcing.", 1],
  ["app/components/WhatsAppFloat.tsx", "I saw your factory profile.", "I saw your sourcing profile.", 1],
  ["app/components/InquiryForm.tsx", "New B2B Factory RFQ", "New B2B RFQ", 1],
  ["app/components/InquiryForm.tsx", "Standard Factory Review", "Standard Spec Review", 1],
  ["app/components/LandingShell.tsx", '{lang === "es" ? "Solicite su Cotización de Fábrica Hoy" : "Get Your Factory Quote Today"}', '{lang === "es" ? "Solicite su Cotización Hoy" : "Get Your Quote Today"}', 1],
  ["app/components/LandingShell.tsx", "and we manufacture to spec.", "and we produce to spec.", 1],
  ["app/components/HatCatalog.tsx", "`${hat.name} Wholesale Manufacturer`", "`${hat.name} Wholesale`", 1],
  ["app/components/InquiryModal.tsx", '? "⚡ Enviar Consulta a Fábrica"', '? "⚡ Enviar Consulta"', 1],
  ["app/components/InquiryModal.tsx", '? "⚡ Anfrage an Fabrik senden"', '? "⚡ Anfrage senden"', 1],
  ["app/components/InquiryModal.tsx", "? \"⚡ Envoyer la Demande à l'Usine\"", "? \"⚡ Envoyer la Demande\"", 1],
  ["app/components/InquiryModal.tsx", '? "⚡ Enviar Consulta para a Fábrica"', '? "⚡ Enviar Consulta"', 1],
  ["app/components/InquiryModal.tsx", ': "⚡ Send Inquiry to Factory";', ': "⚡ Send Inquiry";', 1],
  ["app/components/InquiryModal.tsx", '? "Enviando a Fábrica..."', '? "Enviando..."', 1],
  ["app/components/InquiryModal.tsx", '? "Wird an Fabrik gesendet..."', '? "Wird gesendet..."', 1],
  ["app/components/InquiryModal.tsx", ': "Sending to Factory..."', ': "Sending..."', 1],
  ["app/components/InquiryModal.tsx", '"100% confidential factory quote"', '"100% confidential quote"', 1],
  ["app/components/InquiryModal.tsx", "秘密厳守・直接工場見積り", "秘密厳守・直接見積り", 1],
  // ---------- lib ----------
  ["app/lib/products.ts", "Samples dispatch from our Baoding factory in 3-5 working days.", "Samples dispatch from our Baoding production partners in 3-5 working days.", 1],
  ["app/lib/resources-data.ts", 'label: "Custom Trucker Hats Manufacturer"', 'label: "Custom Trucker Hats"', 2],
  ["app/lib/resources-data.ts", 'label: "Fabricante de Gorras Trucker"', 'label: "Gorras Trucker Personalizadas"', 2],
  // ---------- homepage ----------
  ["app/[locale]/page.tsx", "This section summarises how we manufacture, which materials we work with", "This section summarises how our production runs, which materials we work with", 1],
  ["app/[locale]/page.tsx", 'materialsTitle: "Materials We Manufacture With",', 'materialsTitle: "Materials We Work With",', 1],
  ["app/[locale]/page.tsx", "Esta sección resume cómo fabricamos, con qué materiales trabajamos", "Esta sección resume cómo organizamos la producción, con qué materiales trabajamos", 1],
  ["app/[locale]/page.tsx", "Esta seção resume como fabricamos, com quais materiais trabalhamos", "Esta seção resume como organizamos a produção, com quais materiais trabalhamos", 1],
  // ---------- compare/china-vs ----------
  ["app/[locale]/compare/china-vs-vietnam-vs-bangladesh-hat-sourcing/page.tsx", '"Our factory term is 200 pcs per style / colour, which keeps small trial runs viable",', '"Our MOQ term is 200 pcs per style / colour, which keeps small trial runs viable",', 1],
  ["app/[locale]/compare/china-vs-vietnam-vs-bangladesh-hat-sourcing/page.tsx", '"Physical samples in 7 days at our factory, because fabric, embroidery and assembly are all local",', '"Physical samples in 7 days, because fabric, embroidery and assembly are coordinated within one vetted production belt",', 1],
  ["app/[locale]/compare/china-vs-vietnam-vs-bangladesh-hat-sourcing/page.tsx", '"Direct contact with the factory; artwork feedback and quotes in English",', '"Direct contact with our sourcing team; artwork feedback and quotes in English",', 1],
  ["app/[locale]/compare/china-vs-vietnam-vs-bangladesh-hat-sourcing/page.tsx", '"Inland factory (Baoding, Hebei): truck to port, then sea or air;', '"Inland production base (Baoding, Hebei): truck to port, then sea or air;', 1],
  ["app/[locale]/compare/china-vs-vietnam-vs-bangladesh-hat-sourcing/page.tsx", "Baoding Junyang is a Chinese manufacturer with an MOQ of 200 pcs per style and colour", "Baoding Junyang is a China-based sourcing partner with an MOQ of 200 pcs per style and colour", 1],
  ["app/[locale]/compare/china-vs-vietnam-vs-bangladesh-hat-sourcing/page.tsx", "At our factory: 7 days for a physical sample and 15–20 days for bulk production", "With our partner lines: 7 days for a physical sample and 15–20 days for bulk production", 1],
  ["app/[locale]/compare/china-vs-vietnam-vs-bangladesh-hat-sourcing/page.tsx", '"Muestra física en 7 días en nuestra fábrica, porque tela, bordado y ensamble son locales",', '"Muestra física en 7 días, porque tela, bordado y ensamble se coordinan en una misma red de producción seleccionada",', 1],
  ["app/[locale]/compare/china-vs-vietnam-vs-bangladesh-hat-sourcing/page.tsx", '"Contacto directo con la fábrica; comentarios de arte y cotizaciones en inglés",', '"Contacto directo con nuestro equipo de sourcing; comentarios de arte y cotizaciones en inglés",', 1],
  ["app/[locale]/compare/china-vs-vietnam-vs-bangladesh-hat-sourcing/page.tsx", '"Fábrica en el interior (Baoding, Hebei): camión al puerto', '"Base productiva en el interior (Baoding, Hebei): camión al puerto', 1],
  ["app/[locale]/compare/china-vs-vietnam-vs-bangladesh-hat-sourcing/page.tsx", "Baoding Junyang es un fabricante chino con un MOQ de 200 uds", "Baoding Junyang es un socio de sourcing con base en China y un MOQ de 200 uds", 1],
  ["app/[locale]/compare/china-vs-vietnam-vs-bangladesh-hat-sourcing/page.tsx", "En nuestra fábrica: 7 días para una muestra física", "Con nuestras líneas asociadas: 7 días para una muestra física", 1],
  ["app/[locale]/compare/china-vs-vietnam-vs-bangladesh-hat-sourcing/page.tsx", 'button: "Get Factory Quote",', 'button: "Get Quote",', 1],
  ["app/[locale]/compare/china-vs-vietnam-vs-bangladesh-hat-sourcing/layout.tsx", "Factory direct MOQ 200pcs.", "Direct sourcing MOQ 200pcs.", 1],
  ["app/[locale]/compare/china-vs-vietnam-vs-bangladesh-hat-sourcing/layout.tsx", 'siteName: "BD Hats Factory"', 'siteName: "BD Hats"', 1],
  // ---------- compare/merino ----------
  ["app/[locale]/compare/merino-wool-vs-acrylic-beanies/page.tsx", "Our factory uses premium core-spun acrylic yarns", "Our partner lines use premium core-spun acrylic yarns", 1],
  ["app/[locale]/compare/merino-wool-vs-acrylic-beanies/page.tsx", "Our factory exclusively sources extra-fine Merino wool", "Our partner lines exclusively source extra-fine Merino wool", 1],
  ["app/[locale]/compare/merino-wool-vs-acrylic-beanies/page.tsx", "En nuestra fábrica utilizamos hilo acrílico peinado", "Nuestras líneas asociadas utilizan hilo acrílico peinado", 1],
  ["app/[locale]/compare/merino-wool-vs-acrylic-beanies/page.tsx", "Nuestra fábrica utiliza exclusivamente lana merino", "Nuestra red productiva utiliza exclusivamente lana merino", 1],
  ["app/[locale]/compare/merino-wool-vs-acrylic-beanies/page.tsx", '{lang === "es" ? "Producción Directa de Fábrica" : "Direct Factory Production"}', '{lang === "es" ? "Producción Directa" : "Direct Production"}', 1],
  ["app/[locale]/compare/merino-wool-vs-acrylic-beanies/page.tsx", 'ctaButton={lang === "es" ? "Solicitar Cotización de Fábrica" : "Get Factory Quote"}', 'ctaButton={lang === "es" ? "Solicitar Cotización" : "Get Quote"}', 1],
  // ---------- other compare pages ----------
  ["app/[locale]/compare/snapback-vs-strapback-vs-buckle/page.tsx", 'button: "Get Factory Quote",', 'button: "Get Quote",', 1],
  ["app/[locale]/compare/snapback-vs-strapback-vs-buckle/layout.tsx", 'siteName: "BD Hats Factory"', 'siteName: "BD Hats"', 1],
  ["app/[locale]/compare/5-panel-vs-6-panel-caps/page.tsx", 'button: "Get Factory Quote",', 'button: "Get Quote",', 1],
  ["app/[locale]/compare/5-panel-vs-6-panel-caps/layout.tsx", 'siteName: "BD Hats Factory"', 'siteName: "BD Hats"', 1],
  ["app/[locale]/compare/flat-embroidery-vs-3d-puff/page.tsx", 'button: "Get Factory Quote",', 'button: "Get Quote",', 1],
  ["app/[locale]/compare/flat-embroidery-vs-3d-puff/layout.tsx", 'siteName: "BD Hats Factory"', 'siteName: "BD Hats"', 1],
  ["app/[locale]/compare/flat-embroidery-vs-3d-puff/layout.tsx", 'alt: "BD Hats · JUNYANG custom cap factory"', 'alt: "BD Hats · JUNYANG custom caps"', 1],
  ["app/[locale]/compare/cotton-twill-vs-brushed-cotton-vs-canvas/page.tsx", 'button: "Get Factory Quote",', 'button: "Get Quote",', 1],
  ["app/[locale]/compare/cotton-twill-vs-brushed-cotton-vs-canvas/layout.tsx", 'siteName: "BD Hats Factory"', 'siteName: "BD Hats"', 1],
  ["app/[locale]/compare/cotton-twill-vs-brushed-cotton-vs-canvas/layout.tsx", 'alt: "BD Hats · JUNYANG custom cap factory"', 'alt: "BD Hats · JUNYANG custom caps"', 1],
);

E.push(
  // ---------- corduroy ----------
  ["app/[locale]/custom-corduroy-caps-manufacturer/page.tsx", 'accent: "Corduroy Caps Manufacturer",', 'accent: "Corduroy Caps",', 1],
  ["app/[locale]/custom-corduroy-caps-manufacturer/page.tsx", "Factory-direct MOQ 200 pcs", "Direct MOQ 200 pcs", 1],
  ["app/[locale]/custom-corduroy-caps-manufacturer/page.tsx", 'featuresTitle: "Why Brands Choose Our Factory for Custom Corduroy Caps",', 'featuresTitle: "Why Brands Choose BD Hats for Custom Corduroy Caps",', 1],
  ["app/[locale]/custom-corduroy-caps-manufacturer/page.tsx", "Here is how our factory engineers every corduroy order:", "Here is how our team engineers every corduroy order:", 1],
  ["app/[locale]/custom-corduroy-caps-manufacturer/page.tsx", 'title: "Fabricante de",', 'title: "Gorras de Pana",', 1],
  ["app/[locale]/custom-corduroy-caps-manufacturer/page.tsx", 'accent: "Gorras de Pana Personalizadas",', 'accent: "Personalizadas",', 1],
  ["app/[locale]/custom-corduroy-caps-manufacturer/page.tsx", "Directo de fábrica, pedido mínimo 200 piezas", "Sourcing directo, pedido mínimo 200 piezas", 1],
  ["app/[locale]/custom-corduroy-caps-manufacturer/page.tsx", 'featuresTitle: "Por qué las Marcas Eligen Nuestra Fábrica para Gorras de Pana",', 'featuresTitle: "Por qué las Marcas Eligen BD Hats para Gorras de Pana",', 1],
  ["app/[locale]/custom-corduroy-caps-manufacturer/layout.tsx", "Custom Corduroy Caps Manufacturer & Wholesale | BD Hats", "Custom Corduroy Caps & Wholesale | BD Hats", 1],
  ["app/[locale]/custom-corduroy-caps-manufacturer/layout.tsx", "Custom corduroy caps manufacturer in China.", "Custom corduroy caps sourced in China.", 1],
  ["app/[locale]/custom-corduroy-caps-manufacturer/layout.tsx", 'title: "Custom Corduroy Caps Manufacturer | BD Hats",', 'title: "Custom Corduroy Caps | BD Hats",', 1],
  ["app/[locale]/custom-corduroy-caps-manufacturer/layout.tsx", "Direct-to-factory custom corduroy hats.", "Direct-sourced custom corduroy hats.", 1],
  // ---------- golf ----------
  ["app/[locale]/custom-golf-performance-hats/page.tsx", 'accent: "Performance Golf Hats Manufacturer",', 'accent: "Performance Golf Hats",', 1],
  ["app/[locale]/custom-golf-performance-hats/page.tsx", "Factory-direct MOQ 200 pcs.", "Direct MOQ 200 pcs.", 1],
  ["app/[locale]/custom-golf-performance-hats/page.tsx", "Here is how our factory builds tour-grade active caps:", "Here is how our team builds tour-grade active caps:", 1],
  ["app/[locale]/custom-golf-performance-hats/page.tsx", 'title: "Fabricante de",', 'title: "Gorras de Golf",', 1],
  ["app/[locale]/custom-golf-performance-hats/page.tsx", 'accent: "Gorras de Golf de Alto Rendimiento",', 'accent: "de Alto Rendimiento",', 1],
  ["app/[locale]/custom-golf-performance-hats/page.tsx", "Venta directa de fábrica con pedido mínimo de 200 piezas.", "Sourcing directo con pedido mínimo de 200 piezas.", 1],
  ["app/[locale]/custom-golf-performance-hats/layout.tsx", "Custom Performance Golf Hats Manufacturer | BD Hats", "Custom Performance Golf Hats | BD Hats", 2],
  ["app/[locale]/custom-golf-performance-hats/layout.tsx", "Custom performance golf hats manufacturer.", "Custom performance golf hats.", 1],
  ["app/[locale]/custom-golf-performance-hats/layout.tsx", "factory direct. MOQ 200 pcs.", "direct sourcing. MOQ 200 pcs.", 1],
  // ---------- trucker ----------
  ["app/[locale]/custom-trucker-hats/page.tsx", 'h1Post: ", Wholesale from the Factory",', 'h1Post: ", Wholesale · Direct Sourcing",', 1],
  ["app/[locale]/custom-trucker-hats/page.tsx", "made in our factory.", "made by our vetted partner lines.", 1],
  ["app/[locale]/custom-trucker-hats/page.tsx", 'ctaPrimary: "Request Factory Quote",', 'ctaPrimary: "Request Quote",', 1],
  ["app/[locale]/custom-trucker-hats/page.tsx", 'h1Post: ", al por mayor directo de fábrica",', 'h1Post: ", al por mayor · sourcing directo",', 1],
  ["app/[locale]/custom-trucker-hats/page.tsx", "fabricadas en nuestra fábrica.", "producidas por nuestras líneas asociadas.", 1],
  ["app/[locale]/custom-trucker-hats/page.tsx", 'ctaPrimary: "Solicite cotización de fábrica",', 'ctaPrimary: "Solicite cotización",', 1],
  ["app/[locale]/custom-trucker-hats/page.tsx", '"Custom Trucker Hats Wholesale — Mesh Back Caps Factory Direct",', '"Custom Trucker Hats Wholesale — Mesh Back Caps",', 1],
  ["app/[locale]/custom-trucker-hats/page.tsx", "materials, pricing and MOQ from a Chinese factory.", "materials, pricing and MOQ from our China sourcing partner.", 1],
  ["app/[locale]/custom-trucker-hats/layout.tsx", "Gorras Trucker Personalizadas al por Mayor | Fábrica de Malla", "Gorras Trucker Personalizadas al por Mayor | Malla Transpirable", 1],
  ["app/[locale]/custom-trucker-hats/layout.tsx", ": \"Custom Trucker Hats Wholesale | Factory Direct\",", ": \"Custom Trucker Hats Wholesale | Direct Sourcing\",", 1],
  ["app/[locale]/custom-trucker-hats/layout.tsx", "Gorras trucker personalizadas directo de fábrica en China.", "Gorras trucker personalizadas con sourcing directo en China.", 1],
  ["app/[locale]/custom-trucker-hats/layout.tsx", "Custom trucker hats factory direct from China.", "Custom trucker hats, direct sourcing from China.", 1],
  ["app/[locale]/custom-trucker-hats/layout.tsx", "Gorras Trucker Personalizadas: Fábrica al por Mayor de Espalda de Malla | BD Hats", "Gorras Trucker Personalizadas: Mayorista de Espalda de Malla | BD Hats", 1],
  ["app/[locale]/custom-trucker-hats/layout.tsx", "Custom Trucker Hats — Mesh Back Wholesale Factory | BD Hats", "Custom Trucker Hats — Mesh Back Wholesale | BD Hats", 1],
  // ---------- dad hats ----------
  ["app/[locale]/custom-dad-hats-manufacturer/page.tsx", 'badge: "Unstructured Caps · Factory Direct",', 'badge: "Unstructured Caps · Direct Sourcing",', 1],
  ["app/[locale]/custom-dad-hats-manufacturer/page.tsx", "straight from our factory.", "straight from our partner production lines.", 1],
  ["app/[locale]/custom-dad-hats-manufacturer/page.tsx", 'badge: "Gorras sin estructura · directo de fábrica",', 'badge: "Gorras sin estructura · sourcing directo",', 1],
  ["app/[locale]/custom-dad-hats-manufacturer/page.tsx", "directo de nuestra fábrica.", "directo de nuestras líneas asociadas.", 1],
  ["app/[locale]/custom-dad-hats-manufacturer/page.tsx", '"Custom Dad Hats Manufacturer — Wholesale Unstructured Caps",', '"Custom Dad Hats — Wholesale Unstructured Caps",', 1],
  ["app/[locale]/custom-dad-hats-manufacturer/page.tsx", "Factory-direct custom dad hats:", "Custom dad hats:", 1],
  ["app/[locale]/custom-dad-hats-manufacturer/layout.tsx", "Fabricante de Gorras Dad Personalizadas | BD Hats", "Gorras Dad Personalizadas | BD Hats", 1],
  ["app/[locale]/custom-dad-hats-manufacturer/layout.tsx", "Custom Dad Hats Manufacturer & Wholesale | BD Hats", "Custom Dad Hats & Wholesale | BD Hats", 1],
  ["app/[locale]/custom-dad-hats-manufacturer/layout.tsx", "Gorras dad personalizadas directo de fábrica:", "Gorras dad personalizadas, sourcing directo:", 1],
  ["app/[locale]/custom-dad-hats-manufacturer/layout.tsx", "Custom dad hats factory direct:", "Custom dad hats, direct sourcing:", 1],
  ["app/[locale]/custom-dad-hats-manufacturer/layout.tsx", "— Directo de Fábrica | BD Hats", "— Sourcing Directo | BD Hats", 1],
  ["app/[locale]/custom-dad-hats-manufacturer/layout.tsx", "— Factory Direct | BD Hats", "— Direct Sourcing | BD Hats", 1],
  // ---------- beanie ----------
  ["app/[locale]/custom-beanies-manufacturer/page.tsx", 'accent: "Beanies Manufacturer",', 'accent: "Beanies",', 1],
  ["app/[locale]/custom-beanies-manufacturer/page.tsx", "factory-direct wholesale pricing from $3.50.", "direct wholesale pricing from $3.50.", 1],
  ["app/[locale]/custom-beanies-manufacturer/page.tsx", '"MOQ 200 pcs · factory direct"', '"MOQ 200 pcs · direct sourcing"', 1],
  ["app/[locale]/custom-beanies-manufacturer/page.tsx", 'title: "Fabricante de",', 'title: "Gorros de Punto",', 1],
  ["app/[locale]/custom-beanies-manufacturer/page.tsx", 'accent: "Gorros de Punto",', 'accent: "Personalizados",', 1],
  ["app/[locale]/custom-beanies-manufacturer/page.tsx", "desde $3.50 FOB directo de fábrica.", "desde $3.50 FOB, sourcing directo.", 1],
  ["app/[locale]/custom-beanies-manufacturer/page.tsx", '"MOQ 200 uds · directo de fábrica"', '"MOQ 200 uds · sourcing directo"', 1],
  ["app/[locale]/custom-beanies-manufacturer/page.tsx", '"Custom Beanies Manufacturer — Wholesale Knit Hats China",', '"Custom Beanies — Wholesale Knit Hats China",', 1],
  ["app/[locale]/custom-beanies-manufacturer/page.tsx", "Custom knit beanies direct from the factory:", "Custom knit beanies:", 1],
  ["app/[locale]/custom-beanies-manufacturer/page.tsx", "<span>Q4 Direct Factory Fast Track</span>", "<span>Q4 Direct Fast Track</span>", 1],
  ["app/[locale]/custom-beanies-manufacturer/layout.tsx", "Fabricante de Gorros de Punto | Beanies al por Mayor", "Gorros de Punto Personalizados | Beanies al por Mayor", 1],
  ["app/[locale]/custom-beanies-manufacturer/layout.tsx", "Custom Beanies Manufacturer | Wholesale Knit Hats China", "Custom Beanies | Wholesale Knit Hats China", 1],
  ["app/[locale]/custom-beanies-manufacturer/layout.tsx", "Gorros de punto personalizados directo de fábrica:", "Gorros de punto personalizados, sourcing directo:", 1],
  ["app/[locale]/custom-beanies-manufacturer/layout.tsx", "Custom knit beanies direct from factory:", "Custom knit beanies, direct sourcing:", 1],
  ["app/[locale]/custom-beanies-manufacturer/layout.tsx", "Custom Beanies Wholesale — Factory Direct | BD Hats", "Custom Beanies Wholesale — Direct Sourcing | BD Hats", 1],
  // ---------- bucket ----------
  ["app/[locale]/custom-bucket-hats-manufacturer/page.tsx", "patches or print at the factory.", "patches or print at our partner lines.", 1],
  ["app/[locale]/custom-bucket-hats-manufacturer/page.tsx", "impresión en fábrica.", "impresión en nuestras líneas asociadas.", 1],
  ["app/[locale]/custom-bucket-hats-manufacturer/page.tsx", '"Custom Bucket Hats Manufacturer — Wholesale Fisherman Hats",', '"Custom Bucket Hats — Wholesale Fisherman Hats",', 1],
  ["app/[locale]/custom-bucket-hats-manufacturer/page.tsx", "Custom bucket hats direct from the factory:", "Custom bucket hats:", 1],
  ["app/[locale]/custom-bucket-hats-manufacturer/layout.tsx", "Fabricante de Gorros Bucket al por Mayor | BD Hats", "Gorros Bucket al por Mayor | BD Hats", 1],
  ["app/[locale]/custom-bucket-hats-manufacturer/layout.tsx", "Custom Bucket Hats Manufacturer & Wholesale | BD Hats", "Custom Bucket Hats & Wholesale | BD Hats", 1],
  ["app/[locale]/custom-bucket-hats-manufacturer/layout.tsx", "Gorros bucket personalizados directo de fábrica:", "Gorros bucket personalizados, sourcing directo:", 1],
  ["app/[locale]/custom-bucket-hats-manufacturer/layout.tsx", "Custom bucket hats direct from the factory:", "Custom bucket hats, direct sourcing:", 1],
  ["app/[locale]/custom-bucket-hats-manufacturer/layout.tsx", "— Factory Direct | BD Hats", "— Direct Sourcing | BD Hats", 1],
  // ---------- corporate ----------
  ["app/[locale]/corporate-custom-hats-supplier/page.tsx", "Corporate custom hats direct from the factory:", "Corporate custom hats:", 1],
  ["app/[locale]/corporate-custom-hats-supplier/layout.tsx", "Gorras corporativas personalizadas directo de fábrica:", "Gorras corporativas personalizadas, sourcing directo:", 1],
  ["app/[locale]/corporate-custom-hats-supplier/layout.tsx", "Corporate custom hats direct from the factory:", "Corporate custom hats, direct sourcing:", 1],
  ["app/[locale]/corporate-custom-hats-supplier/layout.tsx", "— Directo de Fábrica | BD Hats", "— Sourcing Directo | BD Hats", 1],
  ["app/[locale]/corporate-custom-hats-supplier/layout.tsx", "— Factory Direct | BD Hats", "— Direct Sourcing | BD Hats", 1],
  // ---------- blank caps ----------
  ["app/[locale]/wholesale-blank-caps-supplier/page.tsx", 'featuresTitle: "Why Buy Blank Caps From the Factory",', 'featuresTitle: "Why Buy Blank Caps From BD Hats",', 1],
  ["app/[locale]/wholesale-blank-caps-supplier/page.tsx", '"No-Logo Pricing, Factory Direct",', '"No-Logo Pricing, Direct Sourcing",', 1],
  ["app/[locale]/wholesale-blank-caps-supplier/page.tsx", 'featuresTitle: "Por qué comprar gorras blank directo de fábrica",', 'featuresTitle: "Por qué comprar gorras blank a precio de fábrica",', 1],
  ["app/[locale]/wholesale-blank-caps-supplier/page.tsx", '"Precio sin logo, directo de fábrica",', '"Precio sin logo, sourcing directo",', 1],
  ["app/[locale]/wholesale-blank-caps-supplier/page.tsx", '"Wholesale Blank Caps Supplier — Plain Hat Manufacturer China",', '"Wholesale Blank Caps Supplier — Plain Hats China",', 1],
  ["app/[locale]/wholesale-blank-caps-supplier/page.tsx", "Bulk blank caps direct from the factory:", "Bulk blank caps direct from BD Hats:", 1],
  ["app/[locale]/wholesale-blank-caps-supplier/layout.tsx", "Gorras lisas al por mayor directo de fábrica:", "Gorras lisas al por mayor, sourcing directo:", 1],
  ["app/[locale]/wholesale-blank-caps-supplier/layout.tsx", "Bulk blank caps direct from factory:", "Bulk blank caps, direct sourcing:", 1],
  ["app/[locale]/wholesale-blank-caps-supplier/layout.tsx", "— Directo de Fábrica | BD Hats", "— Sourcing Directo | BD Hats", 1],
  ["app/[locale]/wholesale-blank-caps-supplier/layout.tsx", "— Factory Direct | BD Hats", "— Direct Sourcing | BD Hats", 1],
);

E.push(
  // ---------- private label ----------
  ["app/[locale]/private-label-hat-manufacturer/page.tsx", "we produce and apply at the factory.", "we produce and apply at our partner lines.", 1],
  ["app/[locale]/private-label-hat-manufacturer/page.tsx", "FNSKU labels at the factory, so", "FNSKU labels at our partner lines, so", 1],
  ["app/[locale]/private-label-hat-manufacturer/page.tsx", "There is zero trace of our factory name.", "There is zero trace of our production partners' names.", 1],
  ["app/[locale]/private-label-hat-manufacturer/page.tsx", "producimos y aplicamos en la fábrica.", "producimos y aplicamos en nuestras líneas asociadas.", 1],
  ["app/[locale]/private-label-hat-manufacturer/page.tsx", "FNSKU de Amazon en la fábrica, para que", "FNSKU de Amazon en nuestras líneas asociadas, para que", 1],
  ["app/[locale]/private-label-hat-manufacturer/page.tsx", '"Private Label Hat Manufacturer — Custom Branded Caps China",', '"Private Label Hats — Custom Branded Caps China",', 1],
  ["app/[locale]/private-label-hat-manufacturer/layout.tsx", "Fabricante de Gorras Marca Privada | BD Hats", "Gorras de Marca Privada | BD Hats", 1],
  ["app/[locale]/private-label-hat-manufacturer/layout.tsx", "Private Label Hat Manufacturer in China | BD Hats", "Private Label Hats in China | BD Hats", 1],
  ["app/[locale]/private-label-hat-manufacturer/layout.tsx", "Custom hat factory partner in China.", "Custom hat sourcing partner in China.", 1],
  ["app/[locale]/private-label-hat-manufacturer/layout.tsx", "— Fábrica Directa | BD Hats", "— Sourcing Directo | BD Hats", 1],
  ["app/[locale]/private-label-hat-manufacturer/layout.tsx", "— Factory Direct | BD Hats", "— Direct Sourcing | BD Hats", 1],
  // ---------- oem ----------
  ["app/[locale]/oem-hat-manufacturer/page.tsx", 'h1Highlight: "Hat Manufacturer",', 'h1Highlight: "Hat Sourcing Partner",', 1],
  ["app/[locale]/oem-hat-manufacturer/layout.tsx", "Fabricante OEM de Gorras en China | Fábrica Directa", "Sourcing OEM de Gorras en China | Sourcing Directo", 1],
  ["app/[locale]/oem-hat-manufacturer/layout.tsx", ": \"OEM Hat Manufacturer China | Factory Direct\",", ": \"OEM Hat Manufacturing China | Direct Sourcing\",", 1],
  ["app/[locale]/oem-hat-manufacturer/layout.tsx", "Fabricante OEM/ODM de gorras en China.", "Socio OEM/ODM de gorras en China.", 1],
  ["app/[locale]/oem-hat-manufacturer/layout.tsx", "OEM/ODM hat manufacturer in China.", "OEM/ODM hat manufacturing in China.", 1],
  ["app/[locale]/oem-hat-manufacturer/layout.tsx", "Fabricante OEM de Gorras en China: Fábrica de Marca Propia | BD Hats", "OEM de Gorras en China: Marca Propia | BD Hats", 1],
  ["app/[locale]/oem-hat-manufacturer/layout.tsx", "OEM Hat Manufacturer China — Private Label Factory | BD Hats", "OEM Hat Manufacturing China — Private Label Programs | BD Hats", 1],
  ["app/[locale]/oem-hat-manufacturer/layout.tsx", "Directo de fábrica desde 2014.", "Sourcing directo desde 2014.", 1],
  ["app/[locale]/oem-hat-manufacturer/layout.tsx", "Factory-direct since 2014.", "Direct sourcing since 2014.", 1],
  // ---------- bulk ----------
  ["app/[locale]/bulk-custom-hats-manufacturer/page.tsx", 'accent: "Hats Manufacturer",', 'accent: "Hats",', 1],
  ["app/[locale]/bulk-custom-hats-manufacturer/page.tsx", 'title: "Fabricante de Gorras",', 'title: "Gorras",', 1],
  ["app/[locale]/bulk-custom-hats-manufacturer/page.tsx", '"Bulk Custom Hats Manufacturer — Large Volume Cap Production",', '"Bulk Custom Hats — Large Volume Cap Production",', 1],
  ["app/[locale]/bulk-custom-hats-manufacturer/layout.tsx", "Fabricante de Gorras en Grandes Volúmenes | BD Hats", "Gorras al por Mayor en Grandes Volúmenes | BD Hats", 1],
  ["app/[locale]/bulk-custom-hats-manufacturer/layout.tsx", "Bulk Custom Hats Manufacturer & Wholesale | BD Hats", "Bulk Custom Hats & Wholesale | BD Hats", 1],
  // ---------- 5-panel ----------
  ["app/[locale]/custom-5-panel-caps-manufacturer/page.tsx", '"Custom 5-Panel Caps Manufacturer — Wholesale 5 Panel Hats",', '"Custom 5-Panel Caps — Wholesale 5 Panel Hats",', 1],
  ["app/[locale]/custom-5-panel-caps-manufacturer/page.tsx", "Custom 5-panel caps from the factory:", "Custom 5-panel caps:", 1],
  ["app/[locale]/custom-5-panel-caps-manufacturer/layout.tsx", "Fabricante de Gorras de 5 Paneles | BD Hats", "Gorras de 5 Paneles Personalizadas | BD Hats", 1],
  ["app/[locale]/custom-5-panel-caps-manufacturer/layout.tsx", "Custom 5-Panel Caps Manufacturer & Wholesale | BD Hats", "Custom 5-Panel Caps & Wholesale | BD Hats", 1],
  ["app/[locale]/custom-5-panel-caps-manufacturer/layout.tsx", "Gorras de 5 paneles directo de fábrica:", "Gorras de 5 paneles, sourcing directo:", 1],
  ["app/[locale]/custom-5-panel-caps-manufacturer/layout.tsx", "Custom 5-panel caps direct from factory:", "Custom 5-panel caps, direct sourcing:", 1],
  ["app/[locale]/custom-5-panel-caps-manufacturer/layout.tsx", "— Directo de Fábrica | BD Hats", "— Sourcing Directo | BD Hats", 1],
  ["app/[locale]/custom-5-panel-caps-manufacturer/layout.tsx", "— Factory Direct | BD Hats", "— Direct Sourcing | BD Hats", 1],
  // ---------- snapbacks ----------
  ["app/[locale]/wholesale-snapbacks/page.tsx", 'badge: "Wholesale Snapbacks · Factory Direct",', 'badge: "Wholesale Snapbacks · Direct Sourcing",', 1],
  ["app/[locale]/wholesale-snapbacks/page.tsx", 'h1Post: " — Custom, From the Factory",', 'h1Post: " — Custom, Direct Sourcing",', 1],
  ["app/[locale]/wholesale-snapbacks/page.tsx", 'title: "Snapback Styles We Manufacture",', 'title: "Snapback Styles in Our Programs",', 1],
  ["app/[locale]/wholesale-snapbacks/page.tsx", 'ctaPrimary: "Request Factory Quote",', 'ctaPrimary: "Request Quote",', 1],
  ["app/[locale]/wholesale-snapbacks/page.tsx", 'badge: "Snapbacks al por mayor · Directo de fábrica",', 'badge: "Snapbacks al por mayor · Sourcing directo",', 1],
  ["app/[locale]/wholesale-snapbacks/page.tsx", 'h1Post: " — personalizados, directo de fábrica",', 'h1Post: " — personalizados, sourcing directo",', 1],
  ["app/[locale]/wholesale-snapbacks/page.tsx", '"Wholesale Snapback Hats from Factory — Custom Snapback Manufacturer",', '"Wholesale Snapback Hats — Custom Snapbacks",', 1],
  ["app/[locale]/wholesale-snapbacks/page.tsx", "Factory-direct wholesale snapbacks:", "Wholesale snapbacks:", 1],
  ["app/[locale]/wholesale-snapbacks/page.tsx", "Custom snapback manufacturer in China.", "Custom snapback programs in China.", 1],
  ["app/[locale]/wholesale-snapbacks/layout.tsx", "Gorras Snapback al por Mayor | Fabricante de Snapbacks", "Gorras Snapback al por Mayor | Snapbacks Personalizados", 1],
  ["app/[locale]/wholesale-snapbacks/layout.tsx", ": \"Wholesale Snapback Hats | Custom Manufacturer\",", ": \"Wholesale Snapback Hats | Custom Programs\",", 1],
  ["app/[locale]/wholesale-snapbacks/layout.tsx", "Gorras snapback al por mayor directo de fábrica en China.", "Gorras snapback al por mayor con sourcing directo en China.", 1],
  ["app/[locale]/wholesale-snapbacks/layout.tsx", "Factory-direct custom snapbacks", "Custom snapbacks, direct sourcing", 1],
  ["app/[locale]/wholesale-snapbacks/layout.tsx", "Fábrica Directa | BD Hats", "Sourcing Directo | BD Hats", 1],
  ["app/[locale]/wholesale-snapbacks/layout.tsx", "Custom Snapback Factory | BD Hats", "Custom Snapback Sourcing | BD Hats", 1],
  // ---------- guide ----------
  ["app/[locale]/guide/page.tsx", "Factory Direct FAQs", "Direct Sourcing FAQs", 1],
  ["app/[locale]/guide/page.tsx", "factory-direct FOB pricing", "direct FOB pricing", 2],
  ["app/[locale]/guide/page.tsx", ': "Factory Engineering & Sourcing Hub"}', ': "Engineering & Sourcing Hub"}', 1],
  ["app/[locale]/guide/layout.tsx", "Consejos de una fábrica con 12 años de experiencia.", "Consejos de un socio con 12 años de experiencia.", 1],
  ["app/[locale]/guide/layout.tsx", "Expert advice from a 12-year factory.", "Expert advice from a 12-year sourcing partner.", 1],
  ["app/[locale]/guide/layout.tsx", "Guía de Fábrica de Gorras Personalizadas para Compradores B2B | BD Hats", "Guía de Gorras Personalizadas para Compradores B2B | BD Hats", 1],
  ["app/[locale]/guide/layout.tsx", "Custom Hat Factory Guide for B2B Buyers | BD Hats", "Custom Hat Sourcing Guide for B2B Buyers | BD Hats", 1],
  ["app/[locale]/guide/importing-custom-hats-from-china/page.tsx", "Sourcing Intelligence · Direct Factory Export", "Sourcing Intelligence · Direct Export", 1],
  ["app/[locale]/guide/importing-custom-hats-from-china/page.tsx", "Logística 2026 · Exportación Directa de Fábrica", "Logística 2026 · Exportación Directa", 1],
  ["app/[locale]/guide/importing-custom-hats-from-china/page.tsx", 'label: "Factory Floor Handover Only",', 'label: "Ex-Works Handover Only",', 1],
  ["app/[locale]/guide/importing-custom-hats-from-china/page.tsx", "You take legal responsibility from our Baoding factory gate.", "You take legal responsibility from the ex-works point in Baoding, China.", 1],
  ["app/[locale]/guide/importing-custom-hats-from-china/page.tsx", "Asumes la responsabilidad desde las puertas de nuestra fábrica en Baoding.", "Asumes la responsabilidad desde la puerta de nuestras líneas asociadas en Baoding.", 1],
  ["app/[locale]/guide/importing-custom-hats-from-china/page.tsx", "About Factory", "About Us", 1],
  ["app/[locale]/guide/custom-hat-logo-size-placement-guide/page.tsx", "Our Baoding factory digitizers", "Our Baoding-based digitizers", 1],
  ["app/[locale]/guide/custom-hat-logo-size-placement-guide/page.tsx", "About Factory", "About Us", 1],
);

E.push(
  // ---------- tech pack ----------
  ["app/[locale]/custom-hat-tech-pack-template/page.tsx", "Vector Flats · Direct Factory Specs", "Vector Flats · Direct Production Specs", 1],
  ["app/[locale]/custom-hat-tech-pack-template/page.tsx", 'reviewTitle: "5. Free 2-Hour Factory Tech Pack Review Service",', 'reviewTitle: "5. Free 2-Hour Tech Pack Review Service",', 1],
  ["app/[locale]/custom-hat-tech-pack-template/page.tsx", "Our strict factory-direct MOQ is 200 pieces", "Our standard MOQ is 200 pieces", 1],
  ["app/[locale]/custom-hat-tech-pack-template/page.tsx", "Archivos Vectoriales AI / PDF / EPS · Especificaciones Directas de Fábrica", "Archivos Vectoriales AI / PDF / EPS · Especificaciones Directas de Producción", 1],
  ["app/[locale]/custom-hat-tech-pack-template/page.tsx", 'reviewTitle: "5. Servicio Gratuito de Revisión Técnica de Fábrica en 2 Horas",', 'reviewTitle: "5. Servicio Gratuito de Revisión Técnica en 2 Horas",', 1],
  ["app/[locale]/custom-hat-tech-pack-template/page.tsx", "Nuestro MOQ estricto directo de fábrica es de 200 unidades", "Nuestro MOQ estándar es de 200 unidades", 1],
  ["app/[locale]/custom-hat-tech-pack-template/page.tsx", "About Factory", "About Us", 1],
  ["app/[locale]/custom-hat-tech-pack-template/page.tsx", "Submit Design for 2-Hour Factory Review", "Submit Design for 2-Hour Review", 1],
  ["app/[locale]/custom-hat-tech-pack-template/page.tsx", "Factory Requirement: ", "Production Requirement: ", 1],
  ["app/[locale]/custom-hat-tech-pack-template/page.tsx", "Factory Engineering Rule", "Engineering Rule", 1],
  ["app/[locale]/custom-hat-tech-pack-template/page.tsx", "Submit via Factory Form", "Submit via Inquiry Form", 1],
  // ---------- cost index ----------
  ["app/[locale]/custom-hat-cost-index-2026/page.tsx", "Direct Factory Data", "Direct Sourcing Data", 1],
  ["app/[locale]/custom-hat-cost-index-2026/page.tsx", "manufacturing costs at our Baoding facility", "manufacturing costs across our Baoding partner lines", 1],
  ["app/[locale]/custom-hat-cost-index-2026/page.tsx", "Métricas de Costos 2026 · Datos Reales Directos de Fábrica", "Métricas de Costos 2026 · Datos Reales de Producción", 1],
  ["app/[locale]/custom-hat-cost-index-2026/page.tsx", '{lang === "es" ? "WhatsApp Directo" : "WhatsApp Factory"}', '{lang === "es" ? "WhatsApp Directo" : "WhatsApp Us"}', 1],
  ["app/[locale]/custom-hat-cost-index-2026/layout.tsx", "Índice de Costes de Gorras 2026 | Guía de Fábrica B2B", "Índice de Costes de Gorras 2026 | Guía B2B", 1],
  // ---------- top hat manufacturers ----------
  ["app/[locale]/top-hat-manufacturers-in-china/page.tsx", '"Agile Factory MOQ"', '"Agile Production MOQ"', 1],
  ["app/[locale]/top-hat-manufacturers-in-china/page.tsx", "specialized headwear manufacturers in China like Baoding Junyang (Hebei cluster) provide the optimal balance", "specialized headwear manufacturers in China's Hebei cluster — coordinated by sourcing partners like Baoding Junyang — provide the optimal balance", 1],
  ["app/[locale]/top-hat-manufacturers-in-china/page.tsx", "4. Por Qué Baoding Junyang (BD Hats) es la Fábrica Elegida por Marcas Ágiles", "4. Por Qué Baoding Junyang (BD Hats) es el Socio de Sourcing Elegido por Marcas Ágiles", 1],
  ["app/[locale]/top-hat-manufacturers-in-china/page.tsx", "combina la precisión de una gran fábrica con la flexibilidad", "combina la precisión industrial con la flexibilidad", 1],
  ["app/[locale]/top-hat-manufacturers-in-china/page.tsx", "Manufacturer / Hub", "Supplier / Hub", 1],
  ["app/[locale]/top-hat-manufacturers-in-china/page.tsx", "About Factory", "About Us", 1],
  ["app/[locale]/top-hat-manufacturers-in-china/page.tsx", "Request Factory Quote", "Request Quote", 1],
  ["app/[locale]/top-hat-manufacturers-in-china/page.tsx", "Connect with Factory Engineering", "Connect with Our Sourcing Team", 1],
  ["app/[locale]/top-hat-manufacturers-in-china/page.tsx", "Get Direct Factory Pricing (MOQ 200)", "Get Direct Sourcing Pricing (MOQ 200)", 1],
  ["app/[locale]/top-hat-manufacturers-in-china/page.tsx", "Direct Factory Advantage", "Direct Sourcing Advantage", 1],
  ["app/[locale]/top-hat-manufacturers-in-china/page.tsx", "Factory Contact", "Contact", 1],
  // ---------- materials ----------
  ["app/[locale]/materials/page.tsx", "Request Factory Quote", "Request Quote", 1],
  ["app/[locale]/materials/page.tsx", "About Our Factory", "About Our Team", 1],
  ["app/[locale]/materials/layout.tsx", "Guía de Materiales y Opciones de Personalización de Gorras | Fábrica BD Hats", "Guía de Materiales y Opciones de Personalización de Gorras | BD Hats", 1],
  ["app/[locale]/materials/layout.tsx", "Hat Materials & Customization Options Guide | BD Hats Factory", "Hat Materials & Customization Options Guide | BD Hats", 1],
  // ---------- pricing ----------
  ["app/[locale]/pricing/page.tsx", 'badge: "Factory Direct Floor",', 'badge: "Direct Floor Pricing",', 1],
  ["app/[locale]/pricing/page.tsx", "Direct-to-factory container load production", "Direct container-load production programs", 1],
  ["app/[locale]/pricing/page.tsx", "Direct factory floor price from $3.50/pc FOB", "Direct floor price from $3.50/pc FOB", 1],
  ["app/[locale]/pricing/page.tsx", "Factory-Direct Wholesale Matrix", "Direct Wholesale Matrix", 1],
  ["app/[locale]/pricing/page.tsx", "Request Factory Quote", "Request Quote", 1],
  ["app/[locale]/pricing/page.tsx", "About Our Factory", "About Our Team", 1],
  ["app/[locale]/pricing/layout.tsx", "Directo de fábrica desde China.", "Sourcing directo desde China.", 1],
  ["app/[locale]/pricing/layout.tsx", "Factory-direct from China.", "Direct sourcing from China.", 1],
  ["app/[locale]/pricing/layout.tsx", "Guía de Precios y Envío de Gorras Personalizadas | Fábrica BD Hats", "Guía de Precios y Envío de Gorras Personalizadas | BD Hats", 1],
  ["app/[locale]/pricing/layout.tsx", "Custom Hat Pricing & Shipping Guide | BD Hats Factory", "Custom Hat Pricing & Shipping Guide | BD Hats", 1],
  // ---------- blog ----------
  ["app/[locale]/blog/page.tsx", 'lang === "es" ? "Blog de Fábrica B2B · Datos 2026" : "Factory Technical Blog · 2026 Edition"', 'lang === "es" ? "Blog Técnico B2B · Datos 2026" : "Technical Blog · 2026 Edition"', 1],
  ["app/[locale]/blog/page.tsx", "About Factory", "About Us", 1],
  ["app/[locale]/blog/page.tsx", "Our Baoding factory pattern makers", "Our Baoding-based pattern makers", 1],
  ["app/[locale]/blog/page.tsx", "Submit Factory RFQ", "Submit RFQ", 1],
  ["app/[locale]/blog/[slug]/page.tsx", "About Factory", "About Us", 1],
  ["app/[locale]/blog/[slug]/page.tsx", "Factory Q&A on This Topic", "Q&A on This Topic", 1],
  ["app/[locale]/blog/[slug]/page.tsx", "Request Factory FOB Quote", "Request FOB Quote", 1],
  ["app/[locale]/blog/[slug]/layout.tsx", 'siteName: "BD Hats Factory"', 'siteName: "BD Hats"', 1],
  // ---------- resources ----------
  ["app/[locale]/resources/page.tsx", ': "Factory Knowledge Hub"', ': "Sourcing Knowledge Hub"', 1],
  ["app/[locale]/resources/page.tsx", 'lang === "es" ? "Publicado por el Equipo de Fábrica Baoding Junyang" : "Published by Baoding Junyang Factory Engineering Team"', 'lang === "es" ? "Publicado por el Equipo Baoding Junyang" : "Published by the Baoding Junyang Team"', 1],
  ["app/[locale]/resources/page.tsx", '{ label: lang === "es" ? "Recursos de Fábrica" : "Engineering Resources" }', '{ label: lang === "es" ? "Recursos Técnicos" : "Engineering Resources" }', 1],
  ["app/[locale]/resources/[slug]/page.tsx", '{lang === "es" ? "Por el Equipo de Fábrica Baoding Junyang" : "By Baoding Junyang Factory Team"}', '{lang === "es" ? "Por el Equipo Baoding Junyang" : "By the Baoding Junyang Team"}', 1],
  ["app/[locale]/resources/[slug]/page.tsx", ': "Related Factory Engineering Guides"}', ': "Related Engineering Guides"}', 1],
  ["app/[locale]/resources/[slug]/page.tsx", '{lang === "es" ? "Contacto Directo con Fábrica" : "Direct Factory Inquiry"}', '{lang === "es" ? "Contacto Directo" : "Direct Inquiry"}', 1],
  ["app/[locale]/resources/[slug]/page.tsx", ': "Request Factory Quote"}', ': "Request FOB Quote"}', 1],
  ["app/[locale]/resources/[slug]/layout.tsx", 'siteName: "BD Hats Factory"', 'siteName: "BD Hats"', 1],
  // ---------- tools ----------
  ["app/[locale]/tools/carton-calculator/page.tsx", '{isEs ? "WhatsApp Fábrica" : "WhatsApp Factory"}', '{isEs ? "WhatsApp Directo" : "WhatsApp Us"}', 1],
  ["app/[locale]/tools/carton-calculator/page.tsx", "Direct Factory B2B Export Solutions", "Direct B2B Export Solutions", 1],
  // ---------- product ----------
  ["app/[locale]/product/[id]/layout.tsx", "${hat.name} | BD Hats Factory", "${hat.name} | BD Hats", 1],
  ["app/[locale]/product/[id]/layout.tsx", "· Factory direct from Baoding Junyang.", "· Direct sourcing by Baoding Junyang.", 1],
  ["app/[locale]/product/[id]/layout.tsx", "Get factory quote.", "Get a quote.", 1],
  ["app/[locale]/product/[id]/page.tsx", '    "manufacturer": {\n      "@type": "Organization",\n      "name": "Baoding Junyang Import and Export Trade Co., Ltd."\n    },\n', "", 1],
  ["app/[locale]/product/[id]/page.tsx", "Direct Factory Review", "Direct Spec Review", 1],
  ["app/[locale]/product/[id]/page.tsx", "Revisión Directa de Fábrica", "Revisión Directa de Especificaciones", 1],
);

function esc(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\n/g, "\\r?\\n");
}

const byFile = new Map();
const failures = [];
for (const [rel, from, to, count] of E) {
  const abs = path.join(root, ...rel.split("/"));
  let content;
  try {
    content = readFileSync(abs, "utf8");
  } catch {
    failures.push(`MISSING FILE ${rel}`);
    continue;
  }
  const re = new RegExp(esc(from), "g");
  const m = content.match(re);
  if (!m || m.length !== count) {
    failures.push(`${rel}: expected ${count}, found ${m ? m.length : 0} -> ${from.slice(0, 70)}`);
    continue;
  }
  if (!byFile.has(rel)) byFile.set(rel, { abs, ops: [] });
  byFile.get(rel).ops.push([re, to]);
}

if (failures.length) {
  console.error("VALIDATION FAILED:\n" + failures.join("\n"));
  process.exit(1);
}

let applied = 0;
for (const [rel, { abs, ops }] of byFile) {
  let content = readFileSync(abs, "utf8");
  for (const [re, to] of ops) {
    content = content.replace(re, to.replace(/\$/g, "$$"));
    applied++;
  }
  writeFileSync(abs, content);
  console.log(`OK ${rel} (${ops.length} ops)`);
}
console.log(`DONE: ${applied} replacements across ${byFile.size} files`);
