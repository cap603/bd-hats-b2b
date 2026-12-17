"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useLang } from "../../lib/i18n";
import { Breadcrumb } from "../../components/Breadcrumb";
import { NavProductsMenu } from "../../components/NavProductsMenu";
import { NavResourcesMenu } from "../../components/NavResourcesMenu";
import { MobileNav } from "../../components/MobileNav";
import { HatCatalog } from "../../components/HatCatalog";
import { trackWhatsAppClick } from "../../lib/tracking";

const WHATSAPP_NUMBER = "8615933930830";

const COPY = {
  en: {
    nav: { cost: "2026 Cost Index", guide: "Guide", about: "About Us" },
    breadcrumb: "All Products",
    wa: "Get a quote on WhatsApp",
    eyebrow: "Full Catalog · 20 Styles",
    h1: "Every hat style,",
    h1em: " one place",
    sub: "Filter the full range by category, panel count and price. Every style is made to your spec with MOQ 200 pcs and a written quote in 2 hours.",
    ctaBadge: "Can't find your style?",
    ctaHeading: "We build to your tech pack",
    ctaBody:
      "Send us your style reference, logo and quantity. We'll return an itemized quote with specs, tiers and lead time — usually within 2 hours.",
    ctaPrimary: "Request a quote",
    ctaWhatsapp: "Chat on WhatsApp",
    quoteText:
      "Hi BD Hats, I browsed your full catalog and would like a custom cap quote. Style: [ ], quantity: [ ], destination: [ ].",
  },
  es: {
    nav: { cost: "Índice de Costes 2026", guide: "Guía", about: "Nosotros" },
    breadcrumb: "Todos los Productos",
    wa: "Cotizar por WhatsApp",
    eyebrow: "Catálogo Completo · 20 Estilos",
    h1: "Todos los estilos de gorras,",
    h1em: " en un solo lugar",
    sub: "Filtra la gama completa por categoría, número de paneles y precio. Cada estilo se fabrica a tu especificación con MOQ 200 uds y cotización escrita en 2 horas.",
    ctaBadge: "¿No encuentras tu estilo?",
    ctaHeading: "Fabricamos según tu ficha técnica",
    ctaBody:
      "Envíanos la referencia de tu estilo, logotipo y cantidad. Te devolveremos una cotización detallada con especificaciones, escalas y plazos — normalmente en 2 horas.",
    ctaPrimary: "Solicitar cotización",
    ctaWhatsapp: "Chatear por WhatsApp",
    quoteText:
      "Hola BD Hats, revisé vuestro catálogo completo y me gustaría una cotización de gorras personalizadas. Estilo: [ ], cantidad: [ ], destino: [ ].",
  },
};

export default function ProductsPage() {
  const lang = useLang() === "es" ? "es" : "en";
  const c = COPY[lang];
  const whatsappText = encodeURIComponent(c.quoteText);

  const handleWhatsApp = (label: string) => {
    trackWhatsAppClick({ button: label, label });
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Header — mirrors the blog/videos hub white header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 py-4 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href={`/${lang}`} className="flex items-center gap-2.5">
            <img
              src="/images/brand/junyang-logo.webp"
              alt="JUNYANG"
              className="h-10 w-auto object-contain"
              loading="lazy"
            />
            <span className="hidden lg:block text-lg font-black text-black tracking-wider">JUNYANG</span>
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-xs font-bold uppercase tracking-wider text-gray-700">
            <Link href={`/${lang}/custom-hat-cost-index-2026`} className="hover:text-black transition">
              {c.nav.cost}
            </Link>
            <NavProductsMenu />
            <Link href={`/${lang}/guide`} className="hover:text-black transition">
              {c.nav.guide}
            </Link>
            <NavResourcesMenu />
            <Link href={`/${lang}/about`} className="hover:text-black transition">
              {c.nav.about}
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`}
              target="_blank"
              rel="nofollow noopener noreferrer"
              onClick={() => handleWhatsApp("header_products_whatsapp")}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded-full text-xs transition flex items-center gap-1.5"
            >
              <MessageCircle size={14} />
              <span className="hidden sm:inline">{c.wa}</span>
            </a>
            <span className="md:hidden">
              <MobileNav />
            </span>
          </div>
        </div>
      </header>

      <Breadcrumb items={[{ label: "Home", href: `/${lang}` }, { label: c.breadcrumb }]} />

      {/* Hero */}
      <section className="bg-slate-900 text-white py-12 md:py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block bg-yellow-400 text-black text-[11px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-5">
            {c.eyebrow}
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
            {c.h1} <span className="text-yellow-400">{c.h1em}</span>
          </h1>
          <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto mt-5 leading-relaxed">{c.sub}</p>
        </div>
      </section>

      {/* Full catalog (all 20 styles + filters) */}
      <section className="py-10 md:py-16 px-4 md:px-8 bg-slate-50/80">
        <div className="w-full max-w-[1720px] mx-auto">
          <HatCatalog />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 px-4 md:px-8 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <span className="bg-yellow-400 text-black text-[11px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full inline-block mb-4">
            {c.ctaBadge}
          </span>
          <h2 className="text-2xl sm:text-4xl font-black mb-4">{c.ctaHeading}</h2>
          <p className="text-gray-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed mb-8">{c.ctaBody}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={`/${lang}#inquiry`}
              className="w-full sm:w-auto bg-yellow-400 hover:bg-yellow-500 text-black font-extrabold py-3.5 px-8 rounded-full text-xs transition"
            >
              {c.ctaPrimary}
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`}
              target="_blank"
              rel="nofollow noopener noreferrer"
              onClick={() => handleWhatsApp("bottom_products_whatsapp")}
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-8 rounded-full text-xs transition flex items-center justify-center gap-2"
            >
              <MessageCircle size={15} />
              <span>{c.ctaWhatsapp}</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
