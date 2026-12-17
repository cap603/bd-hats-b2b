"use client";

/**
 * HeroV2 — video-first first screen (approved preview v4.2, 2026-12-17).
 * Self-contained: dark overlay nav + full-bleed video + 3-metric stat bar.
 * Scope is intentionally limited to the first screen; every other homepage
 * section stays untouched in page.tsx.
 *
 * Bilingual copy is inlined here (en/es) so messages/*.json and all other
 * translations remain unchanged.
 */
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useLang } from "../lib/i18n";
import { MobileNav } from "./MobileNav";

type Copy = {
  eyebrow: string;
  h1a: string;
  h1em: string;
  h1b: string;
  sub1: string;
  subStrong: string;
  sub2: string;
  who: string[];
  rangeLabel: string;
  range: string;
  caps: string[];
  cta: string;
  nav: string[];
  navQuote: string;
  stats: [string, string][];
  soundOff: string;
  soundOn: string;
};

const COPY: Record<"en" | "es", Copy> = {
  en: {
    eyebrow: "Custom Headwear Sourcing & Quality Partner · Est. 2014",
    h1a: "Custom caps, built ",
    h1em: "to your spec",
    h1b: " — from 200 pcs.",
    sub1: "We source and quality-control headwear for ",
    subStrong: "B2B wholesalers, brands & importers",
    sub2: " worldwide — OEM, ODM & private label, backed by a vetted partner-factory network.",
    who: [
      "B2B wholesalers & distributors",
      "Streetwear & lifestyle brands",
      "Corporate & promotional programs",
    ],
    rangeLabel: "Full range: ",
    range:
      "5-panel structured caps · Dad hats · Snapback caps · Beanies · Trucker hats · Bucket hats — custom embroidery, patches & Pantone matching.",
    caps: ["2h written quote", "7-day samples", "15–20 day bulk", "Pre-shipment QC", "Trade Assurance"],
    cta: "Request a quote →",
    nav: ["Products", "Advantage", "Guide", "Resources", "About us"],
    navQuote: "Request a quote",
    stats: [
      ["12+", "Years · Est. 2014"],
      ["200", "MOQ / style"],
      ["2h", "Written quote"],
    ],
    soundOff: "Sound off",
    soundOn: "Sound on",
  },
  es: {
    eyebrow: "Socio de Sourcing y Calidad en Gorras Personalizadas · Desde 2014",
    h1a: "Gorras personalizadas, hechas ",
    h1em: "a tu medida",
    h1b: " — desde 200 uds.",
    sub1: "Abastecemos y controlamos la calidad de gorras para ",
    subStrong: "mayoristas B2B, marcas e importadores",
    sub2: " de todo el mundo — OEM, ODM y marca privada, respaldados por una red verificada de fábricas asociadas.",
    who: [
      "Mayoristas y distribuidores B2B",
      "Marcas de streetwear y lifestyle",
      "Programas corporativos y promocionales",
    ],
    rangeLabel: "Gama completa: ",
    range:
      "Gorras estructuradas de 5 paneles · Dad hats · Snapbacks · Beanies · Trucker hats · Bucket hats — bordado, parches y combinación Pantone.",
    caps: ["Cotización en 2h", "Muestras en 7 días", "Producción en 15–20 días", "QC antes del envío", "Trade Assurance"],
    cta: "Solicitar cotización →",
    nav: ["Productos", "Ventajas", "Guía", "Recursos", "Nosotros"],
    navQuote: "Solicitar cotización",
    stats: [
      ["12+", "Años · Desde 2014"],
      ["200", "MOQ / estilo"],
      ["2h", "Cotización escrita"],
    ],
    soundOff: "Silenciar",
    soundOn: "Con sonido",
  },
};

/** Dark-styled EN/ES toggle, visually matching the preview's plain "EN ▾". */
function LangToggle({ lang }: { lang: "en" | "es" }) {
  const pathname = usePathname();
  const router = useRouter();
  const next = lang === "en" ? "es" : "en";
  const toggle = () => {
    const seg = pathname.split("/");
    if (seg.length > 1 && (seg[1] === "en" || seg[1] === "es")) seg[1] = next;
    else seg.splice(1, 0, next);
    router.replace(seg.join("/") || `/${next}`);
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={lang === "en" ? "Switch to Español" : "Cambiar a English"}
      className="hidden md:flex items-center gap-1 border-l border-white/30 pl-4 text-xs font-bold text-white/90 hover:text-white transition cursor-pointer"
    >
      {lang.toUpperCase()} ▾
    </button>
  );
}

export function HeroV2() {
  const lang = useLang() === "es" ? "es" : "en";
  const c = COPY[lang];
  const [muted, setMuted] = useState(true);
  const navHrefs = ["#catalog", "#advantages", `/${lang}/guide`, `/${lang}/blog`, `/${lang}/about`];

  return (
    <>
      <section className="relative w-full overflow-hidden bg-[#0b1620]">
        <div className="relative w-full min-h-[640px] md:h-[min(92vh,860px)] md:min-h-[600px] md:max-h-[860px]">
          {/* Video: desktop wide recut / mobile vertical, both muted autoplay loop */}
          <video
            className="absolute inset-0 hidden h-full w-full object-cover md:block"
            poster="/video/hero-factory-poster.webp"
            autoPlay
            muted={muted}
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source src="/video/hero-factory-wide.mp4" type="video/mp4" />
          </video>
          <video
            className="absolute inset-0 block h-full w-full object-cover md:hidden"
            poster="/video/hero-factory-poster.webp"
            autoPlay
            muted={muted}
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source src="/video/hero-factory-h264.mp4" type="video/mp4" />
          </video>

          {/* Readability overlays */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg,rgba(6,16,24,.94) 0%,rgba(6,16,24,.86) 30%,rgba(6,16,24,.45) 58%,rgba(6,16,24,.12) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(0deg,rgba(6,16,24,.75) 0%,transparent 30%)" }}
          />

          {/* Dark overlay nav */}
          <nav className="absolute inset-x-0 top-0 z-30 flex h-[72px] items-center justify-between px-5 text-white md:px-16">
            <Link href={`/${lang}`} className="flex items-center gap-2.5">
              <img
                src="/images/brand/junyang-logo.webp"
                alt="JUNYANG"
                className="h-[38px] w-[38px] rounded-[9px] bg-white object-contain p-[3px]"
              />
              <span className="text-[19px] font-black tracking-[.14em]">JUNYANG</span>
            </Link>
            <div className="hidden items-center gap-[26px] text-[13.5px] font-semibold md:flex">
              {c.nav.map((label, i) => (
                <Link key={label} href={navHrefs[i]} className="text-[#e8eef2] transition hover:text-white">
                  {label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-3.5">
              <LangToggle lang={lang} />
              <a
                href="#inquiry"
                className="hidden rounded-3xl border-0 bg-gradient-to-br from-[#10b981] to-[#059669] px-5 py-2.5 text-sm font-black tracking-wide text-white shadow-[0_3px_12px_rgba(4,150,105,.5)] transition hover:-translate-y-px hover:shadow-[0_6px_18px_rgba(4,150,105,.7)] md:inline-flex"
              >
                {c.navQuote}
              </a>
              <span className="md:hidden">
                <MobileNav />
              </span>
            </div>
          </nav>

          {/* Left copy block */}
          <div className="relative z-10 flex h-full items-center px-5 pb-[200px] pt-[92px] md:px-16 md:pb-0 md:pt-0">
            <div className="max-w-[640px] text-white">
              <span className="inline-flex items-center gap-2 rounded-[20px] border border-[#8fd6ea]/45 px-3.5 py-[7px] text-[11.5px] font-extrabold uppercase tracking-[.16em] text-[#8fd6ea]">
                {c.eyebrow}
              </span>
              <h1 className="my-5 text-[clamp(34px,4.6vw,60px)] font-black leading-[1.1] tracking-[-.02em]">
                {c.h1a}
                <em className="not-italic text-[#ffd166]">{c.h1em}</em>
                {c.h1b}
              </h1>
              <p className="max-w-[560px] text-[clamp(15px,1.4vw,18px)] leading-[1.6] text-[#d5e0e6]">
                {c.sub1}
                <b className="text-white">{c.subStrong}</b>
                {c.sub2}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {c.who.map((w) => (
                  <span
                    key={w}
                    className="rounded-[14px] border border-white/20 bg-white/10 px-[11px] py-1.5 text-[11.5px] font-bold text-[#dce9ef]"
                  >
                    {w}
                  </span>
                ))}
              </div>
              <div className="mt-3.5 text-xs leading-[1.6] text-[#a9c2ce]">
                <b className="text-[#ffd166]">{c.rangeLabel}</b>
                {c.range}
              </div>
              <div className="mb-1.5 mt-5 flex flex-wrap gap-x-[18px] gap-y-2 text-[13px] font-semibold text-[#cfe0e8]">
                {c.caps.map((cap) => (
                  <span key={cap}>
                    <b className="mr-1.5 font-black text-[#5ee09a]">✓</b>
                    {cap}
                  </span>
                ))}
              </div>
              <a
                href="#inquiry"
                className="mt-[22px] inline-flex items-center gap-2.5 rounded-[28px] bg-[#16a34a] px-[26px] py-3.5 text-[15px] font-extrabold text-white shadow-[0_8px_24px_rgba(22,163,74,.35)] transition hover:bg-[#15803d]"
              >
                {c.cta}
              </a>
            </div>
          </div>

          {/* Sound toggle (controls the vertical/mobile track audio) */}
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? c.soundOff : c.soundOn}
            className="absolute bottom-5 right-5 z-20 hidden rounded-[20px] border border-white/35 bg-black/45 px-[13px] py-[7px] text-[11.5px] font-bold text-white backdrop-blur-sm md:block"
          >
            {muted ? `🔇 ${c.soundOff}` : `🔊 ${c.soundOn}`}
          </button>
        </div>
      </section>

      {/* 3-metric stat bar (7d sample removed, enlarged type) */}
      <section id="advantages" className="relative z-10 grid grid-cols-3 border-t border-white/10 bg-[#0b1620] scroll-mt-20">
        {c.stats.map(([value, label]) => (
          <div key={label} className="border-r border-white/10 px-2.5 py-5 text-center text-white last:border-r-0">
            <b className="block text-[27px] font-black text-[#ffd166] md:text-[34px]">{value}</b>
            <span className="mt-1 block text-[10.5px] font-bold uppercase tracking-[.08em] text-[#9fb4bf] md:text-[13px]">
              {label}
            </span>
          </div>
        ))}
      </section>
    </>
  );
}
