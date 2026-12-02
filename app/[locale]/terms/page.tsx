"use client";

import Link from "next/link";
import { Breadcrumb } from "../../components/Breadcrumb";
import { useLang } from "../../lib/i18n";

export default function TermsPage() {
  const lang = useLang();
  const isEs = lang === "es";

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <Breadcrumb
          items={[
            { label: isEs ? "Inicio" : "Home", href: `/${lang}` },
            { label: isEs ? "Términos del Servicio" : "Terms of Service" },
          ]}
        />

        <article className="mt-8 prose prose-slate max-w-none">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 mb-4">
            {isEs ? "Términos del Servicio Comercial B2B" : "B2B Commercial Terms of Service"}
          </h1>
          <p className="text-sm text-slate-500 mb-8">
            {isEs ? "Última actualización: Diciembre 2026 · Baoding Junyang Import & Export Trade Co., Ltd." : "Last updated: December 2026 · Baoding Junyang Import & Export Trade Co., Ltd."}
          </p>

          <section className="space-y-8 text-sm sm:text-base leading-relaxed text-slate-700">
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "1. Alcance de los Servicios B2B y Modelo Operativo" : "1. Scope of B2B Sourcing Services & Operating Model"}
              </h2>
              <p>
                {isEs
                  ? "Baoding Junyang Import & Export Trading Co., Ltd. («la Compañía», fundada en 2014 en Baoding, provincia de Hebei, China) opera como socio integral de abastecimiento comercial, ingeniería de producto y control de calidad para programas de gorras y sombrerería personalizada. Coordinamos contratos de fabricación por proyecto con fábricas asociadas homologadas, auditadas bajo criterios de cumplimiento técnico, maquinaria especializada (como bordadoras japonesas Barudan y Tajima) y estándares rigurosos de entrega internacional."
                  : "Baoding Junyang Import & Export Trading Co., Ltd. ('the Company', established in 2014 in Baoding, Hebei Province, China) operates as an end-to-end commercial sourcing, product engineering, and quality assurance partner for custom headwear programs. We manage project-based manufacturing agreements with vetted partner facilities, audited for technical compliance, specialized machinery (including Japanese Barudan and Tajima multi-head embroidery equipment), and rigorous international delivery standards."}
              </p>
              <p className="mt-2">
                {isEs
                  ? "Estos Términos rigen todas las cotizaciones formales, pedidos de muestreo, órdenes de producción en masa y contratos de exportación celebrados entre la Compañía y compradores comerciales internacionales, distribuidores de ropa, marcas de moda urbana y clientes corporativos."
                  : "These Terms govern all formal written quotations, sample orders, bulk production contracts, and export agreements executed between the Company and international wholesale buyers, apparel distributors, streetwear labels, and corporate merchandising clients."}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "2. Especificaciones Técnicas, Fichas de Producto y Artes Gráficas" : "2. Technical Specifications, Tech Packs & Artwork Submissions"}
              </h2>
              <p>
                {isEs
                  ? "El cliente es responsable de proporcionar archivos de diseño vectorial en formatos estándar (.AI, .EPS o .PDF vectorial) junto con los códigos de color Pantone (PMS) correspondientes. Si el cliente requiere asistencia para desarrollar la ficha técnica (Tech Pack), nuestro departamento de patronaje y digitalización preparará un plano técnico 1:1 detallando la altura de corona, el arco de visera, el tipo de cierre, la composición textil y las coordenadas exactas de bordado o estampado antes de comenzar la producción."
                  : "Clients are responsible for providing vector artwork files in standard production formats (.AI, .EPS, or vector .PDF) along with designated Pantone Matching System (PMS) color codes. Where clients require technical assistance, our dedicated pattern-making and digitizing desk prepares 1:1 technical CAD mockups specifying crown apex height, visor curve projection, closure hardware, fabric composition, and exact embroidery or print coordinates prior to production."}
              </p>
              <p className="mt-2">
                {isEs
                  ? "Para aplicaciones de bordado en relieve 3D Puff, el grosor de trazo mínimo recomendado es de 5 mm para asegurar que la espuma de alta densidad quede completamente encapsulada por las puntadas de satén sin deshilacharse ni colapsar."
                  : "For 3D puff embroidery applications, a minimum vector stroke width of 5 mm is required to guarantee that high-density EVA foam remains fully encapsulated by satin column stitching without foam exposure or structural collapse."}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "3. Protocolo de Muestreo Físico y Reembolso de Muestras" : "3. Physical Sampling Protocol & Sample Fee Credit Policy"}
              </h2>
              <p>
                {isEs
                  ? "Para garantizar la máxima fidelidad dimensional y estética, no autorizamos el corte masivo de tejido basado únicamente en renders digitales 3D. Toda orden de producción masiva requiere la aprobación física o fotográfica de alta resolución de una muestra de preproducción (PPS)."
                  : "To ensure absolute dimensional and aesthetic fidelity, we do not authorize bulk fabric cutting based on 3D digital renders alone. Every bulk production run requires sign-off on a physical pre-production sample (PPS) or high-resolution multi-angle photo proof."}
              </p>
              <p className="mt-2">
                {isEs
                  ? "El plazo estándar de fabricación de muestras físicas es de 5 a 7 días hábiles. Los términos de muestreo y despacho se confirman por proyecto según los requisitos específicos de bordado, tejido y fornituras."
                  : "Standard physical sample development runs 5 to 7 business days. Sample prototyping terms and dispatch logistics are confirmed per project according to specific embroidery stitch density, fabric sourcing and trim requirements."}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "4. Cantidades Mínimas de Pedido (MOQ) y Escalas de Precios" : "4. Minimum Order Quantities (MOQ) & Volume Pricing Tiers"}
              </h2>
              <p>
                {isEs
                  ? "Nuestra cantidad mínima de pedido estándar es de 200 unidades por diseño y combinación de color. Este umbral permite optimizar el tintado de rollos de tela, el ajuste de bastidores en máquinas multi-cabezal y el moldeo por vapor en hormas de aluminio. Los precios unitarios FOB se estructuran en bandas escalonadas transparentes (200 uds, 500 uds, 1.000 uds y 5.000+ uds). Las cotizaciones para contenedores completos (20GP o 40HQ) reciben tarifas preferenciales dedicadas."
                  : "Our standard baseline Minimum Order Quantity (MOQ) is 200 pieces per style and colorway. This operational threshold optimizes fabric roll allocation, multi-head embroidery frame setups, and steam block molding over aluminum head forms. Unit FOB pricing is structured in transparent volume tiers (200 pcs, 500 pcs, 1,000 pcs, and 5,000+ pcs). Dedicated container-load contracts (20GP or 40HQ) receive volume-optimized quotes."}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "5. Incoterms 2020, Logística de Exportación y Despacho Aduanero" : "5. Incoterms 2020, International Freight & Customs Clearance"}
              </h2>
              <p>
                {isEs
                  ? "Las cotizaciones se emiten formalmente bajo términos Incoterms 2020 reconocidos internacionalmente: FOB (puertos de Tianjin o Qingdao, término por defecto), CIF (puerto de destino convenido) o EXW (fábrica en Baoding). Cada embarque internacional incluye la documentación aduanera obligatoria completa: Factura Comercial oficial detallando la composición de materiales y códigos arancelarios HTS (p. ej., 6505.00 para gorras), Lista de Empaque con cubicaje CBM exacto, y Certificados de Origen cuando el país de destino lo requiera."
                  : "Quotations are formally executed under recognized Incoterms 2020 rules: FOB (Tianjin or Qingdao seaport, standard baseline), CIF (designated port of destination), or EXW (Baoding facility). Every international shipment travels with complete export documentation: official Commercial Invoice detailing fabric construction and HTS classification codes (e.g., 6505.00), Packing List specifying exact CBM carton dimensions and weights, and Certificates of Origin where applicable."}
              </p>
              <p className="mt-2">
                {isEs
                  ? "El embalaje estándar de exportación emplea cajas maestras de cartón corrugado de doble pared de 5 capas (60×45×40 cm, 0,108 CBM) con capacidad para 100 gorras estructuradas en 4 cajas interiores de 25 piezas, con bolsas individuales de polietileno y protección desecante contra la humedad marina."
                  : "Standard export packaging utilizes heavy-duty 5-ply double-wall master cartons (60×45×40 cm, 0.108 CBM) carrying 100 structured caps packed into 4 inner boxes of 25 pieces, with individual polybags and moisture-absorbing desiccant packs engineered for ocean container humidity protection."}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "6. Seguridad en las Transacciones Comerciales y Formas de Pago" : "6. Transaction Security, Trade Assurance & Payment Framework"}
              </h2>
              <p>
                {isEs
                  ? "Para garantizar la seguridad de los fondos de nuestros clientes, respaldamos múltiples vías de pago seguras: Alibaba Trade Assurance con protección integral de pedidos, cuentas de custodia comercial internacional y transferencias bancarias directas T/T a nuestra cuenta corporativa oficial de Baoding Junyang Import & Export Trade Co., Ltd. Los términos y plazos de pago específicos se acuerdan por proyecto en la Factura Proforma (PI) y contrato de compraventa formal."
                  : "To guarantee buyer fund security, we support multiple audited payment methods: Alibaba Trade Assurance with complete order milestone protection, commercial escrow facilities, and direct corporate T/T wire transfers to our official company bank account at Baoding Junyang Import & Export Trade Co., Ltd. Specific commercial payment milestones and terms are confirmed per project upon issuance of the formal Proforma Invoice (PI) and sales contract."}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "7. Protocolo de Inspección de Calidad y Tolerancias de Fabricación" : "7. Multi-Stage Quality Assurance & Manufacturing Tolerances"}
              </h2>
              <p>
                {isEs
                  ? "Aplicamos un protocolo de control de calidad en múltiples etapas: inspección de tejido al recibir los rollos, verificación dimensional de puntadas DST tras el bordado frontal, prueba de fusiometría de entretela buckram en caliente, detección continua de fragmentos metálicos por túnel magnético, y revisión visual final de simetría y tensión de costuras antes del encajonado."
                  : "We operate a strict multi-stage quality assurance process: raw fabric roll inspection, DST embroidery stitch density verification, high-temperature buckram fusing tests, continuous electromagnetic tunnel needle detection, and final symmetry and seam-tension inspection prior to inner boxing."}
              </p>
              <p className="mt-2">
                {isEs
                  ? "Las tolerancias dimensionales estándar de la industria aplicables a pedidos comerciales son: circunferencia de cabeza ±0,5 cm; longitud de visera ±0,2 cm; altura de bordado 3D ±0,2 mm. Variaciones dentro de estas tolerancias técnicas se consideran conformes a norma industrial."
                  : "Standard commercial production tolerances are: head circumference ±0.5 cm; visor projection length ±0.2 cm; 3D puff embroidery loft ±0.2 mm. Variations within these recognized technical limits are deemed commercially conforming."}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "8. Recepción de Mercancía y Resolución de Calidad" : "8. Inspection Acceptance & Quality Resolution"}
              </h2>
              <p>
                {isEs
                  ? "Cada pedido de producción masiva se somete a inspección rigurosa antes del embarque (PSI). A la recepción de la mercancía en el almacén de destino, el cliente realiza la verificación de conformidad respecto a la muestra de preproducción aprobada. En caso de detectarse no conformidades graves atribuibles a fabricación que difieran de la muestra aprobada, el cliente presentará la notificación documentada con fotografías o video y datos de lote para su resolución mediante reposición prioritaria o ajuste comercial."
                  : "Every bulk production order undergoes rigorous multi-stage pre-shipment inspection (PSI) prior to dispatch. Upon delivery at the destination warehouse, clients inspect shipments against the signed pre-production sample. In the event of material defects or manufacturing deviations from the approved sample, the buyer submits documented notice with photographic or video evidence and carton batch markings for prompt resolution via priority replacement manufacturing or commercial credit adjustments."}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "9. Fuerza Mayor y Retrasos Portuarios Globales" : "9. Force Majeure & Global Ocean Carrier Delays"}
              </h2>
              <p>
                {isEs
                  ? "Ninguna de las partes será responsable por retrasos en el despacho o entrega causados por circunstancias de fuerza mayor fuera de su control razonable, incluyendo fenómenos meteorológicos extremos, disputas laborales portuarias, congestión de terminales marítimas internacionales, inspecciones aduaneras extraordinarias o suspensiones gubernamentales de rutas comerciales."
                  : "Neither party shall be liable for delivery or shipping delays resulting from force majeure circumstances beyond reasonable control, including extreme weather events, seaport labor stoppages, carrier container shortages, unexpected customs interdictions, or governmental trade route suspensions."}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "10. Mesa Comercial y Contacto Contractual" : "10. Commercial Desk & Contract Inquiries"}
              </h2>
              <p>
                {isEs
                  ? "Para acuerdos marco de suministro, auditorías de fábrica, solicitudes de acuerdos de confidencialidad (NDA) o consultas comerciales, contacte a nuestro equipo de comercio exterior en admin@bdjunyang.com o vía WhatsApp al +86 159 3393 0830."
                  : "For long-term supply framework contracts, factory audit requests, bilateral Non-Disclosure Agreements (NDA), or general commercial questions, reach our international trade desk at admin@bdjunyang.com or via WhatsApp at +86 159 3393 0830."}
              </p>
            </div>
          </section>

          <div className="mt-12 pt-6 border-t border-slate-200">
            <Link
              href={`/${lang}`}
              className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-800 transition"
            >
              ← {isEs ? "Volver a la página principal" : "Back to Home"}
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
