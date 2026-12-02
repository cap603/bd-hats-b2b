"use client";

import Link from "next/link";
import { Breadcrumb } from "../../components/Breadcrumb";
import { useLang } from "../../lib/i18n";

export default function PrivacyPage() {
  const lang = useLang();
  const isEs = lang === "es";

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <Breadcrumb
          items={[
            { label: isEs ? "Inicio" : "Home", href: `/${lang}` },
            { label: isEs ? "Política de Privacidad" : "Privacy Policy" },
          ]}
        />

        <article className="mt-8 prose prose-slate max-w-none">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 mb-4">
            {isEs ? "Política de Privacidad Comercial B2B" : "B2B Commercial Privacy Policy"}
          </h1>
          <p className="text-sm text-slate-500 mb-8">
            {isEs ? "Última actualización: Diciembre 2026 · Baoding Junyang Import & Export Trade Co., Ltd." : "Last updated: December 2026 · Baoding Junyang Import & Export Trade Co., Ltd."}
          </p>

          <section className="space-y-8 text-sm sm:text-base leading-relaxed text-slate-700">
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "1. Entidad Responsable y Ámbito de Aplicación" : "1. Data Controller & Scope of Application"}
              </h2>
              <p>
                {isEs
                  ? "Baoding Junyang Import & Export Trading Co., Ltd. («la Compañía», «nosotros», constituida legalmente en 2014 en Baoding, provincia de Hebei, China) es el responsable del tratamiento de los datos comerciales y de contacto recopilados a través del sitio web bdjunyang.com y de nuestras comunicaciones comerciales directas (correo corporativo y canales de mensajería empresarial)."
                  : "Baoding Junyang Import & Export Trading Co., Ltd. ('the Company', 'we', legally incorporated in 2014 in Baoding, Hebei Province, China) is the data controller responsible for the processing of commercial inquiry and contact data collected via bdjunyang.com and our direct business communications (corporate email and enterprise messaging channels)."}
              </p>
              <p className="mt-2">
                {isEs
                  ? "Esta política aplica a todos los compradores mayoristas, marcas de moda urbana, importadores textiles, agencias de merchandising y distribuidores internacionales que solicitan cotizaciones, desarrollos de muestras o contratos de fabricación de gorras personalizadas."
                  : "This policy governs all interactions with wholesale buyers, streetwear brands, apparel importers, promotional merchandising distributors, and international clients requesting formal quotations, prototyping, or custom headwear production agreements."}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "2. Categorías de Datos Recopilados" : "2. Categories of Commercial Data Collected"}
              </h2>
              <p>
                {isEs
                  ? "Recopilamos únicamente los datos indispensables para formular presupuestos técnicos precisos y gestionar la producción y exportación internacional:"
                  : "We collect only the business data strictly necessary to prepare accurate technical quotations and coordinate international manufacturing and logistics:"}
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1.5">
                <li>
                  <strong>{isEs ? "Datos de contacto empresarial:" : "Business Contact Details:"}</strong>{" "}
                  {isEs ? "Nombre del representante comercial, correo corporativo, número telefónico o WhatsApp de negocios, y país de origen." : "Client representative name, corporate email address, business telephone/WhatsApp handle, and country of origin."}
                </li>
                <li>
                  <strong>{isEs ? "Información de la marca o empresa:" : "Brand & Company Identity:"}</strong>{" "}
                  {isEs ? "Razón social, URL del sitio web o catálogo digital, perfil de distribución y volumen estimado de compra." : "Company registered name, website or social storefront, distribution profile, and projected annual sourcing volumes."}
                </li>
                <li>
                  <strong>{isEs ? "Archivos técnicos de diseño:" : "Technical Design Assets:"}</strong>{" "}
                  {isEs ? "Archivos gráficos vectoriales (.AI, .EPS, .PDF), hojas de especificaciones, códigos de color Pantone Matching System (PMS) y requisitos dimensionales de bordado o estampación." : "Vector artwork files (.AI, .EPS, .PDF), tech specification sheets, Pantone Matching System (PMS) color references, and dimensional placement requirements."}
                </li>
                <li>
                  <strong>{isEs ? "Parámetros logísticos y de aduanas:" : "Logistics & Clearance Parameters:"}</strong>{" "}
                  {isEs ? "Puerto de destino, Incoterm solicitado (FOB Tianjin/Qingdao, CIF o EXW) y requisitos aduaneros específicos para el cálculo de flete." : "Destination seaport/airport, preferred Incoterm (FOB Tianjin/Qingdao, CIF, or EXW), and regional customs import documentation requirements."}
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "3. Finalidad del Tratamiento de Datos" : "3. Commercial Purposes of Data Processing"}
              </h2>
              <p>
                {isEs
                  ? "Los datos suministrados se procesan con las siguientes finalidades legítimas de comercio internacional:"
                  : "Data submitted is processed strictly for the following legitimate international trade purposes:"}
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1.5">
                <li>{isEs ? "Elaboración de cotizaciones formales FOB por escalas en un plazo máximo garantizado de 2 horas hábiles." : "Preparing formal tiered FOB price quotations within a guaranteed 2-hour business response window."}</li>
                <li>{isEs ? "Digitalización de archivos de bordado DST/EMB y elaboración de muestras físicas de preproducción en taller." : "Embroidery DST digitizing and physical pre-production sample fabrication in our partner workshops."}</li>
                <li>{isEs ? "Gestión de contratos de producción, compra de tejidos a granel y programación de líneas de confección." : "Execution of bulk production agreements, fabric roll allocation, and assembly line scheduling."}</li>
                <li>{isEs ? "Emisión de documentación de aduanas obligatoria (Factura Comercial, Lista de Empaque con cubicaje CBM y Certificados de Origen)." : "Issuance of mandatory export documentation (Commercial Invoices, CBM Packing Lists, and Certificates of Origin)."}</li>
                <li>{isEs ? "Transmisión de reportes fotográficos y audiovisuales de control de calidad en cada fase del proceso de fabricación." : "Transmission of quality inspection photo and video reports at each multi-stage manufacturing checkpoint."}</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "4. Protección Estricta de la Propiedad Intelectual y Acuerdo de Confidencialidad (NDA)" : "4. Intellectual Property Protection & Bilateral NDA Commitment"}
              </h2>
              <p>
                {isEs
                  ? "Entendemos que los logotipos, diseños de viseras, etiquetas tejidas y archivos gráficos de nuestros clientes representan activos de alto valor comercial. Garantizamos que ningún diseño, archivo vectorial o muestra física personalizada será publicado, exhibido en catálogos de terceros ni revendido a otros clientes bajo ninguna circunstancia."
                  : "We recognize that custom headwear designs, private label trademarks, woven tags, and vector artwork represent valuable brand assets. We formally guarantee that proprietary client designs and tech files will never be published, displayed to third parties, or commercially reproduced for unauthorized buyers under any circumstance."}
              </p>
              <p className="mt-2">
                {isEs
                  ? "Ponemos a disposición un Acuerdo de Confidencialidad Bilateral (Mutual Non-Disclosure Agreement, NDA) ejecutable antes de la entrega de cualquier material gráfico o archivo de diseño exclusivo."
                  : "We provide an enforceable bilateral Mutual Non-Disclosure Agreement (NDA) upon request prior to the submission of proprietary design assets or unreleased collection mockups."}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "5. Divulgación Limitada a Proveedores de Servicios Esenciales" : "5. Limited Disclosures to Essential Service Providers"}
              </h2>
              <p>
                {isEs
                  ? "No comercializamos, alquilamos ni cedemos bases de datos comerciales a agencias de publicidad ni a intermediarios ajenos. Los datos solo se comparten con proveedores de servicios estrictamente necesarios para la ejecución contractual:"
                  : "We do not sell, rent, or trade client commercial data to marketing agencies or unrelated third parties. Data is shared exclusively with audited service providers essential for contract execution:"}
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>{isEs ? "Líneas navieras internacionales y transitarios de carga para la reserva de contenedores y emisión de Conocimientos de Embarque (B/L)." : "International ocean carriers and freight forwarders for container space booking and Bill of Lading (B/L) issuance."}</li>
                <li>{isEs ? "Agentes de aduanas autorizados para la declaración formal de exportación en los puertos de Tianjin o Qingdao." : "Licensed customs brokers for formal export clearance filings at Tianjin or Qingdao ports."}</li>
                <li>{isEs ? "Plataformas de pago asegurado (como Alibaba Trade Assurance o entidades bancarias corporativas) para la verificación de fondos y garantías comerciales." : "Secure trade payment platforms (such as Alibaba Trade Assurance or corporate banking institutions) for transaction verification and escrow guarantees."}</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "6. Transferencias Internacionales de Datos y Cumplimiento Normativo" : "6. Cross-Border Data Transfers & International Compliance"}
              </h2>
              <p>
                {isEs
                  ? "Dado que operamos como exportador directo desde China hacia mercados de América del Norte, Europa, América Latina y Asia-Pacífico, sus datos comerciales se transfieren y almacenan en nuestros servidores corporativos seguros en China continental, implementando medidas de protección acordes con estándares internacionales de privacidad y directivas de ciberseguridad industrial."
                  : "As an international headwear exporter coordinating direct shipments from China to North America, Europe, Latin America, and Asia-Pacific, commercial records are transferred to and stored on secure servers located in mainland China, implementing security protocols aligned with international data privacy standards and enterprise network safeguards."}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "7. Medidas de Seguridad Técnicas y Organizativas" : "7. Technical & Organizational Data Security"}
              </h2>
              <p>
                {isEs
                  ? "Mantenemos protocolos de seguridad rigurosos: cifrado SSL/TLS de 256 bits para todas las comunicaciones web, almacenamiento segregado de archivos de diseño en servidores protegidos por cortafuegos, copias de seguridad redundantes y acceso restringido exclusivamente al personal técnico y de comercio exterior asignado a su cuenta."
                  : "We maintain strict technical and operational safeguards: end-to-end 256-bit SSL/TLS encryption across all web sessions, segmented server storage for digital embroidery DST files behind corporate firewalls, encrypted backup routines, and role-based access limited solely to foreign trade representatives assigned to your account."}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "8. Período de Conservación de Datos" : "8. Data Retention Policies"}
              </h2>
              <p>
                {isEs
                  ? "Los registros contables y aduaneros de exportación se conservan durante el período legal exigido por las autoridades comerciales internacionales. Los archivos de diseño y digitalización de bordado se archivan de forma segura para facilitar la reproducción inmediata en pedidos recurrentes del mismo cliente, salvo solicitud expresa de destrucción o borrado definitivo."
                  : "Export and customs accounting documentation is retained for the mandatory statutory period required under international trade laws. Digital pattern files, embroidery digitizing programs, and tech specifications are archived securely to expedite seamless repeat production runs for the same client, unless an explicit request for permanent erasure is submitted."}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "9. Derechos del Cliente y Solicitudes de Supresión" : "9. Client Rights & Data Management Requests"}
              </h2>
              <p>
                {isEs
                  ? "Cualquier cliente comercial puede ejercer sus derechos de acceso, rectificación, limitación del tratamiento o supresión de sus archivos de diseño y datos de contacto en cualquier momento enviando una comunicación formal a nuestro oficial de cumplimiento."
                  : "Commercial clients maintain the right to access, review, modify, restrict processing, or request the permanent deletion of their archived artwork and contact information by submitting a written notice to our commercial desk."}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {isEs ? "10. Mesa de Cumplimiento y Contacto de Privacidad" : "10. Compliance Desk & Contact Information"}
              </h2>
              <p>
                {isEs
                  ? "Para consultas relativas a esta política de privacidad, solicitudes de acuerdos NDA o gestión de activos confidenciales, contacte a nuestro equipo de comercio exterior en admin@bdjunyang.com o vía WhatsApp comercial al +86 159 3393 0830."
                  : "For inquiries concerning this commercial privacy policy, formal NDA requests, or technical data handling, please contact our international foreign trade desk at admin@bdjunyang.com or via WhatsApp at +86 159 3393 0830."}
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
