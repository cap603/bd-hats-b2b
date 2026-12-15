"use client";

import Link from "next/link";
import { ArrowRight, Check, Minus, Facebook, Linkedin, MessageCircle } from "lucide-react";
import { Breadcrumb } from "./Breadcrumb";
import { useLang } from "../lib/i18n";
import { COMPARISON_LINKS } from "../lib/comparison-links";
import { NavCompareMenu } from "./NavCompareMenu";
import { NavProductsMenu } from "./NavProductsMenu";
import { MobileStickyBar } from "./MobileStickyBar";
import { trackWhatsAppClick } from "../lib/tracking";
import { PLACEHOLDER_PRICES, priceConfigLabel } from "../lib/pricing";

/**
 * Shared shell for X-vs-Y comparison pages.
 *
 * Design notes (all deliberate, per the growth handbook §5.3 / §5.5):
 * - QuickAnswer renders a 40–60 word direct answer near the top: this is the
 *   block length AI Overviews and ChatGPT extract most often.
 * - ComparisonTable renders real <table> markup so the comparison is
 *   machine-extractable rather than styled div soup.
 * - ComparisonFaq emits FAQPage JSON-LD alongside the visible Q&A, so the
 *   same content is both human-readable and structured-data eligible.
 * - Every comparison page cross-links the whole comparison cluster.
 */

// Re-exported so existing pages can keep importing it from this module.
export { COMPARISON_LINKS };

/** 40–60 word direct-answer block. Rendered high on the page on purpose. */
export function QuickAnswer({
  label,
  children,
  crumb = "",
}: {
  label: string;
  children: React.ReactNode;
  crumb?: string;
}) {
  const lang = useLang();

  const handleWhatsApp = () => {
    trackWhatsAppClick({
      button: "compare_direct_answer",
      label: `Comparison: ${crumb}`,
    });
    const prefill =
      lang === "es"
        ? `¡Hola BD Hats! Estoy comparando ${crumb}. Cantidad: [ ], destino: [ ], bordado: [ ]. ¿Me ayudan a elegir y envían una cotización en 2h?`
        : `Hi BD Hats, I'm comparing ${crumb}. Qty: [ ], destination: [ ], embroidery: [ ]. Could you help me choose and send a 2h quote?`;
    window.open(
      `https://wa.me/8615933930830?text=${encodeURIComponent(prefill)}`,
      "_blank"
    );
  };

  return (
    <section id="tldr" data-direct-answer="true" className="scroll-mt-32 max-w-3xl mx-auto -mt-10 relative z-10 px-4">
      <div className="bg-white border-l-4 border-yellow-400 rounded-r-xl shadow-lg p-6 md:p-8">
        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
          {label}
        </span>
        <p className="mt-2 text-lg md:text-xl text-gray-900 leading-relaxed font-medium">
          {children}
        </p>
        {/* W1: price, reference configuration and a real CTA inside first screen. */}
        <p className="mt-4 text-xs font-bold leading-relaxed text-slate-500">
          {lang === "es" ? "Desde" : "From"} {PLACEHOLDER_PRICES.fobFrom}/pc · {priceConfigLabel(lang)} · MOQ 200 · {lang === "es" ? "cotización en 2 h" : "2h quote"}
        </p>
        <button
          type="button"
          onClick={handleWhatsApp}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
        >
          <MessageCircle size={16} />
          {lang === "es" ? "Elegir con ayuda · WhatsApp" : "Help me choose · WhatsApp"}
        </button>
      </div>
    </section>
  );
}

export type Column = { key: string; label: string };

/** Real table markup — AI systems extract tables, not div grids. */
export function ComparisonTable({
  caption,
  columns,
  rows,
  note,
}: {
  caption: string;
  columns: Column[];
  rows: { label: string; values: (string | boolean)[] }[];
  note?: string;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <caption className="text-left text-xs font-bold uppercase tracking-widest text-gray-400 pb-3">
          {caption}
        </caption>
        <thead>
          <tr className="bg-gray-900 text-white">
            <th className="text-left p-4 font-bold">{columns[0].label}</th>
            {columns.slice(1).map((col) => (
              <th key={col.key} className="text-left p-4 font-bold">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.label} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
              <td className="p-4 font-bold text-gray-900 border-b border-gray-100">{row.label}</td>
              {row.values.map((v, j) => (
                <td key={j} className="p-4 text-gray-700 border-b border-gray-100 align-top">
                  {v === true ? (
                    <Check size={16} className="text-green-600" />
                  ) : v === false ? (
                    <Minus size={16} className="text-gray-300" />
                  ) : (
                    v
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {note && <p className="text-xs text-gray-500 mt-3">{note}</p>}
    </div>
  );
}

/** Visible FAQ + FAQPage JSON-LD generated from the same source array. */
export function ComparisonFaq({
  heading,
  items,
}: {
  heading: string;
  items: { q: string; a: string }[];
}) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section className="py-16 bg-gray-50 border-t border-gray-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-8">{heading}</h2>
        <div className="space-y-6">
          {items.map((item) => (
            <div key={item.q} className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="font-bold text-lg text-gray-900 mb-2">{item.q}</h3>
              <p className="text-gray-600 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ComparisonShell({
  crumb,
  badge,
  title,
  accent,
  subtitle,
  quickAnswerLabel,
  quickAnswer,
  crossLinksLabel = "More headwear comparisons",
  crossLinksTitle = "Related comparisons",
  ctaTitle,
  ctaText,
  ctaButton,
  children,
}: {
  crumb: string;
  badge: string;
  title: string;
  accent: string;
  subtitle: string;
  quickAnswerLabel: string;
  quickAnswer: string;
  crossLinksLabel?: string;
  crossLinksTitle?: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  children: React.ReactNode;
}) {
  const lang = useLang();
  const others = COMPARISON_LINKS;

  return (
    <main className="min-h-screen bg-white">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 py-4 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href={`/${lang}`} className="flex items-center gap-4">
            <img
              src="/images/brand/junyang-logo.webp"
              alt="JUNYANG"
              className="h-12 w-auto object-contain" loading="lazy" />
            <span className="hidden lg:block text-xl font-black text-black">JUNYANG</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
            <NavProductsMenu />
            <Link href={`/${lang}/guide`} className="hover:text-black transition">
              Buyer&apos;s Guide
            </Link>
            <NavCompareMenu />
            <Link href={`/${lang}/#inquiry`} className="hover:text-black transition">
              Inquiry
            </Link>
          </nav>
          <Link
            href={`/${lang}/#inquiry`}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-2.5 px-5 rounded-full text-xs md:text-sm"
          >
            {ctaButton}
          </Link>
        </div>
      </header>

      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: crumb }]} />

      <section className="bg-black text-white pt-20 pb-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-yellow-400 font-extrabold tracking-widest uppercase text-xs md:text-sm">
            {badge}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold mt-6 mb-6 tracking-tight leading-tight">
            {title} <span className="text-yellow-400">{accent}</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>
      </section>

      <QuickAnswer label={quickAnswerLabel} crumb={crumb}>{quickAnswer}</QuickAnswer>

      {children}

      <section className="py-16 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4">
          <span className="text-xs font-black uppercase tracking-widest text-gray-400">
            {crossLinksLabel}
          </span>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight mt-2 mb-8">
            {crossLinksTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {others.map((link) => (
              <Link
                key={link.href}
                href={`/${lang}${link.href}`}
                className="group flex items-center justify-between gap-4 border border-gray-200 rounded-xl p-5 hover:border-black hover:bg-gray-50 transition"
              >
                <span className="font-bold text-gray-900 text-sm md:text-base">{link.label}</span>
                <ArrowRight
                  size={16}
                  className="text-gray-400 group-hover:text-black group-hover:translate-x-1 transition"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-black text-white px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4">{ctaTitle}</h2>
          <p className="text-gray-300 text-lg mb-8">{ctaText}</p>
          <Link
            href={`/${lang}/#inquiry`}
            className="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-10 rounded-full transition"
          >
            {ctaButton}
          </Link>
        </div>
      </section>

      <footer className="bg-gray-950 text-gray-400 py-12 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div>
            <p className="text-white font-black mb-3">BD Hats · JUNYANG</p>
            <p className="leading-relaxed">
              Baoding Junyang Import and Export Trade Co., Ltd. — custom headwear sourcing partner since 2014. MOQ
              200 pcs · Samples in 7 days · Pre-shipment QC.
            </p>
          </div>
          <div>
            <p className="text-white font-bold mb-3">{crossLinksTitle}</p>
            <ul className="space-y-2">
              {others.map((link) => (
                <li key={link.href}>
                  <Link href={`/${lang}${link.href}`} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-white font-bold mb-3">Contact</p>
            <ul className="space-y-2">
              <li>
                <a
                  href={`https://wa.me/8615933930830?text=${encodeURIComponent(
                    lang === "es"
                      ? "¡Hola Baoding Junyang! Me gustaría solicitar información técnica y cotización de fábrica (MOQ 200 uds)."
                      : "Hi Baoding Junyang! I would like to inquire about specifications and factory quotation (MOQ 200pcs)."
                  )}`}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick({
                      button: "comparison_footer_whatsapp",
                      label: "Comparison Page Footer Contact",
                    })
                  }
                  className="hover:text-white"
                >
                  WhatsApp: +86 15933930830
                </a>
              </li>
              <li>
                <a href="mailto:admin@bdjunyang.com" className="hover:text-white">
                  Email: admin@bdjunyang.com
                </a>
              </li>
              <li>Baoding, Hebei, China</li>
            </ul>
            <div className="mt-4 pt-3 flex items-center gap-3">
              <a
                href="https://www.facebook.com/p/Baoding-Junyang-Import-And-Export-Trade-Co-Ltd-100079978783412/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-blue-600/20 hover:text-blue-400 text-gray-400 flex items-center justify-center transition border border-white/10"
                aria-label="Facebook Page"
                title="Follow us on Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://www.linkedin.com/company/146738106/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-blue-500/20 hover:text-blue-300 text-gray-400 flex items-center justify-center transition border border-white/10"
                aria-label="LinkedIn Company Page"
                title="Connect on LinkedIn"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-gray-800 text-xs">
          © 2026 Baoding Junyang Import and Export Trade Co., Ltd.
        </div>
      </footer>
      <MobileStickyBar pageName="Comparison Guide" />
    </main>
  );
}
