"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useLang } from "../lib/i18n";
import { PLACEHOLDER_PRICES } from "../lib/pricing";
import { trackWhatsAppClick } from "../lib/tracking";

const WHATSAPP_NUMBER = "8615933930830";

/**
 * Direct answer block for the first 300px of a page.
 * Rules (from the W1 growth spec):
 *  - conclusion first, costs/terms second, CTA third — never an industry intro
 *  - at most three lines
 *  - every CTA is a real link (WhatsApp or a site route)
 */
export function DirectAnswer({
  verdict,
  detail,
  ctaLabel,
  ctaHref,
  whatsappPrefill,
  ctaPosition = "direct_answer",
}: {
  verdict: string;
  detail: string;
  ctaLabel: string;
  /** Internal route. Ignored when whatsappPrefill is provided. */
  ctaHref?: string;
  /** When set, the CTA opens WhatsApp with this prefilled message. */
  whatsappPrefill?: string;
  ctaPosition?: string;
}) {
  const lang = useLang();

  const handleWhatsApp = () => {
    trackWhatsAppClick({
      button: ctaPosition,
      label: `Direct answer: ${verdict.slice(0, 60)}`,
    });
    const text = encodeURIComponent(whatsappPrefill || "");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  };

  return (
    <section
      id="tldr"
      data-direct-answer="true"
      className="scroll-mt-32 relative z-10 mx-auto -mt-6 max-w-4xl px-4"
    >
      <div className="rounded-2xl border-l-4 border-yellow-400 bg-white p-6 shadow-lg md:p-8">
        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
          {lang === "es" ? "Respuesta directa · 30 segundos" : "Direct answer · 30 seconds"}
        </span>
        <p className="mt-3 text-lg font-bold leading-snug text-gray-900 md:text-xl">
          {verdict}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-gray-600 md:text-base">
          {detail}
        </p>
        <div className="mt-5">
          {whatsappPrefill ? (
            <button
              type="button"
              onClick={handleWhatsApp}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
            >
              <MessageCircle size={17} />
              {ctaLabel}
            </button>
          ) : (
            <Link
              href={ctaHref || `/${lang}/#inquiry`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
            >
              {ctaLabel}
              <ArrowRight size={17} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * Sticky table of contents. Anchors must exist on the page; target sections
 * should carry `scroll-mt-32` so sticky headers do not cover their titles.
 */
export function StickyToc({
  items,
}: {
  items: { id: string; label: string }[];
}) {
  if (!items.length) return null;
  return (
    <nav
      aria-label="On this page"
      className="sticky top-[72px] z-30 mt-8 flex gap-2 overflow-x-auto border-b border-gray-200 bg-white/95 px-4 py-3 backdrop-blur"
    >
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          onClick={() => {
            if (typeof window !== "undefined" && "gtag" in window) {
              (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.(
                "event",
                "toc_click",
                { target: item.id }
              );
            }
          }}
          className="shrink-0 rounded-full border border-gray-200 bg-gray-50 px-4 py-1.5 text-xs font-bold text-slate-700 transition hover:border-slate-900 hover:bg-white"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}

/** Default anchors shared by the pricing and cost-index pages. */
export function defaultToc(lang: string) {
  return lang === "es"
    ? [
        { id: "tldr", label: "Resumen" },
        { id: "cost", label: "Coste" },
        { id: "moq", label: "MOQ" },
        { id: "material", label: "Material" },
        { id: "faq", label: "Preguntas" },
      ]
    : [
        { id: "tldr", label: "TL;DR" },
        { id: "cost", label: "Cost" },
        { id: "moq", label: "MOQ" },
        { id: "material", label: "Material" },
        { id: "faq", label: "FAQ" },
      ];
}

/** Placeholder product-price block. Replace PLACEHOLDER_PRICES with real data. */
export function ProductPriceBlock({
  from = PLACEHOLDER_PRICES.fobFrom,
  name,
  tiers: tiersProp,
}: {
  from?: string;
  name: string;
  /** Per-product tiers once prices are confirmed; falls back to placeholders. */
  tiers?: { qty: string; price: string }[];
}) {
  const lang = useLang();
  const tiers = tiersProp?.length ? tiersProp : PLACEHOLDER_PRICES.tiers;
  const whatsappPrefill =
    lang === "es"
      ? `Hola BD Hats, me interesa ${name}. Cantidad: [ ], destino: [ ], bordado: [ ]. ¿Me envían una cotización en 2h?`
      : `Hi BD Hats, I'm interested in ${name}. Qty: [ ], destination: [ ], artwork: [ ]. Could you send a 2h quote?`;

  return (
    <section className="scroll-mt-32 rounded-2xl border border-slate-200 bg-white p-5 md:p-7">
      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
        {lang === "es" ? "Precio de fábrica" : "Factory pricing"}
      </span>
      <div className="mt-2 flex flex-wrap items-baseline gap-3">
        <span className="text-3xl font-black text-slate-900">
          {lang === "es" ? "Desde" : "From"} {from}
        </span>
        <span className="text-sm font-bold text-slate-500">
          /pc · {lang === "es" ? "bordado plano · 1.000 uds · FOB Tianjin" : "flat embroidery · 1,000 pcs · FOB Tianjin"} · MOQ 200
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-slate-600">
        {tiers.map((tier) => (
          <span key={tier.qty} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5">
            {tier.qty} {tier.price}
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => {
          trackWhatsAppClick({ button: "pdp_price_block", label: `Product: ${name}` });
          window.open(
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappPrefill)}`,
            "_blank"
          );
        }}
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
      >
        <MessageCircle size={16} />
        {lang === "es" ? "Cotizar por WhatsApp · 2h" : "Chat on WhatsApp · 2h quote"}
      </button>
    </section>
  );
}
