"use client";

import Link from "next/link";
import { MessageCircle, Play, Factory, Scissors, PackageCheck } from "lucide-react";
import { useLang } from "../../lib/i18n";
import { Breadcrumb } from "../../components/Breadcrumb";
import { NavProductsMenu } from "../../components/NavProductsMenu";
import { NavResourcesMenu } from "../../components/NavResourcesMenu";
import { MobileNav } from "../../components/MobileNav";
import { trackWhatsAppClick } from "../../lib/tracking";

const WHATSAPP_NUMBER = "8615933930830";

const COPY = {
  en: {
    nav: { cost: "2026 Cost Index", guide: "Guide", about: "About Us" },
    breadcrumb: "Videos",
    wa: "Get a quote on WhatsApp",
    eyebrow: "Inside BD Hats · Factory & Production",
    h1: "See how your custom caps",
    h1em: " actually get made",
    sub: "A look behind the scenes at our vetted partner-factory network — from embroidery digitizing to pre-shipment QC. MOQ 200 pcs, written quote in 2 hours.",
    videoLabel: "Factory tour",
    chaptersTitle: "What you'll see",
    chapters: [
      {
        icon: Factory,
        title: "Vetted partner factories",
        body: "Multi-head embroidery, cutting and sewing lines coordinated to your spec by our sourcing team.",
      },
      {
        icon: Scissors,
        title: "Customization in detail",
        body: "Flat and 3D puff embroidery, woven patches, Pantone-matched dyeing and private-label finishing.",
      },
      {
        icon: PackageCheck,
        title: "Pre-shipment QC",
        body: "Inline and final inspections, carton specs and export packing before your goods leave the factory.",
      },
    ],
    ctaBadge: "Ready to start your order?",
    ctaHeading: "Turn the video into your next collection",
    ctaBody:
      "Send us your style, logo and quantity. We'll return an itemized quote with specs, tiers and lead time — usually within 2 hours.",
    ctaPrimary: "Request a quote",
    ctaWhatsapp: "Chat on WhatsApp",
    quoteText:
      "Hi BD Hats, I watched your factory video and would like a custom cap quote. Style: [ ], quantity: [ ], destination: [ ].",
  },
  es: {
    nav: { cost: "Índice de Costes 2026", guide: "Guía", about: "Nosotros" },
    breadcrumb: "Vídeos",
    wa: "Cotizar por WhatsApp",
    eyebrow: "Dentro de BD Hats · Fábrica y Producción",
    h1: "Mira cómo se fabrican",
    h1em: " tus gorras personalizadas",
    sub: "Un vistazo detrás de cámaras de nuestra red verificada de fábricas asociadas — desde la digitalización del bordado hasta el QC antes del envío. MOQ 200 uds, cotización escrita en 2 horas.",
    videoLabel: "Recorrido de fábrica",
    chaptersTitle: "Qué verás",
    chapters: [
      {
        icon: Factory,
        title: "Fábricas asociadas verificadas",
        body: "Bordado multicabezal, corte y costura coordinados a tu especificación por nuestro equipo de abastecimiento.",
      },
      {
        icon: Scissors,
        title: "Personalización al detalle",
        body: "Bordado plano y 3D puff, parches tejidos, teñido a juego Pantone y acabado de marca privada.",
      },
      {
        icon: PackageCheck,
        title: "QC antes del envío",
        body: "Inspecciones en línea y finales, especificaciones de caja y empaque de exportación antes de la salida.",
      },
    ],
    ctaBadge: "¿Listo para empezar?",
    ctaHeading: "Convierte el video en tu próxima colección",
    ctaBody:
      "Envíanos el estilo, el logo y la cantidad. Te devolvemos una cotización detallada con especificaciones, tramos y plazos — normalmente en 2 horas.",
    ctaPrimary: "Solicitar cotización",
    ctaWhatsapp: "Chatear por WhatsApp",
    quoteText:
      "Hola BD Hats, vi su video de fábrica y quisiera una cotización de gorras personalizadas. Estilo: [ ], cantidad: [ ], destino: [ ].",
  },
};

export default function VideosPage() {
  const lang = useLang() === "es" ? "es" : "en";
  const c = COPY[lang];
  const whatsappText = encodeURIComponent(c.quoteText);

  const handleWhatsApp = (label: string) => {
    trackWhatsAppClick({ button: label, label });
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`, "_blank");
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Header — mirrors the blog hub white header */}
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
              onClick={() => handleWhatsApp("header_videos_whatsapp")}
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

      {/* Hero + video */}
      <section className="bg-slate-900 text-white py-12 md:py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block bg-yellow-400 text-black text-[11px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-5">
            {c.eyebrow}
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
            {c.h1} <span className="text-yellow-400">{c.h1em}</span>
          </h1>
          <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto mt-5 leading-relaxed">{c.sub}</p>
        </div>
        <div className="max-w-4xl mx-auto mt-10">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-700 shadow-2xl bg-black">
            <video
              className="absolute inset-0 h-full w-full object-cover"
              poster="/video/hero-factory-poster.webp"
              controls
              playsInline
              preload="metadata"
            >
              <source src="/video/hero-factory-wide.mp4" type="video/mp4" />
            </video>
            <span className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest backdrop-blur-sm">
              <Play size={12} className="text-yellow-400" /> {c.videoLabel}
            </span>
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="py-14 md:py-20 px-4 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900 text-center mb-10">
            {c.chaptersTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {c.chapters.map((ch) => {
              const Icon = ch.icon;
              return (
                <div key={ch.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <div className="w-11 h-11 rounded-xl bg-yellow-400/20 text-yellow-600 flex items-center justify-center mb-4">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-base font-black text-slate-900 mb-2">{ch.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{ch.body}</p>
                </div>
              );
            })}
          </div>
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
              onClick={() => handleWhatsApp("bottom_videos_whatsapp")}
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
