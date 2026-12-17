"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronRight, MessageCircle, Layers, Tag, BookOpen, ShieldCheck, Factory, Info } from "lucide-react";
import { useLang, useT } from "../lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { trackWhatsAppClick } from "../lib/tracking";
import {
  PRODUCT_NAV_ITEMS,
  RESOURCE_BLOG,
  RESOURCE_VIDEOS,
  RESOURCE_COMPARE_LABEL,
  RESOURCE_COMPARE_ITEMS,
  navLabel,
} from "../lib/nav-data";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const lang = useLang();
  const tNav = useT("nav");
  const pathname = usePathname();
  const drawerRef = useRef<HTMLDivElement>(null);

  // React 18 does not support the `inert` prop natively (React 19+ does).
  // Set the DOM property directly so the closed drawer is truly non-interactive.
  useEffect(() => {
    if (drawerRef.current) {
      (drawerRef.current as any).inert = !isOpen;
    }
  }, [isOpen]);

  // Close drawer on navigation
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Portals need document.body, which only exists after hydration.
  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleWhatsApp = () => {
    trackWhatsAppClick({
      button: "mobile_drawer",
      label: "Mobile Drawer Navigation WhatsApp Button",
    });
    const isEs = lang === "es";
    const text = encodeURIComponent(
      isEs
        ? "¡Hola Baoding Junyang! Estoy navegando desde el móvil y me gustaría recibir el catálogo de fábrica y cotización para gorras personalizadas (MOQ 200 uds)."
        : "Hi Baoding Junyang! I'm browsing on mobile and would like to get a custom hat quote and catalog (MOQ 200pcs)."
    );
    window.open(`https://wa.me/8615933930830?text=${text}`, "_blank");
  };

  return (
    <div className="md:hidden">
      {/* Hamburger Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close Menu" : "Open Menu"}
        className="p-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 transition active:scale-95 flex items-center justify-center cursor-pointer"
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Backdrop + drawer are portalled to <body>: the header's backdrop-filter
          would otherwise become their containing block and squash the fixed
          drawer to the header's height. */}
      {mounted &&
        createPortal(
          <>
            {isOpen && (
              <div
                onClick={() => setIsOpen(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[70] transition-opacity duration-300"
              />
            )}

      {/* Slide-in Drawer from Right */}
      <div
        ref={drawerRef}
        className={`fixed top-0 right-0 bottom-0 w-[85vw] max-w-[360px] bg-white z-[80] shadow-2xl flex flex-col justify-between transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0 visible pointer-events-auto" : "translate-x-full invisible pointer-events-none hidden"
        }`}
        aria-hidden={!isOpen}
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/brand/junyang-logo.webp"
              alt="JUNYANG"
              width="36"
              height="36"
              className="h-9 w-auto object-contain" loading="lazy" />
            <div>
              <span className="block font-black text-slate-900 text-sm tracking-tight leading-none">
                JUNYANG
              </span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
                Sourcing Partner
              </span>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close Menu"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/50 transition cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Navigation Body */}
        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6">
          {/* Quick WhatsApp Action Banner */}
          <button
            onClick={handleWhatsApp}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 active:scale-98 transition cursor-pointer"
          >
            <MessageCircle size={18} />
            <span>{lang === "es" ? "Cotización rápida por WhatsApp" : "Fast WhatsApp Quote"}</span>
          </button>

          {/* Product Categories */}
          <div>
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-400 mb-3">
              <Layers size={14} />
              <span>Headwear Lines</span>
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {PRODUCT_NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={`/${lang}${item.href}`}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between p-2.5 rounded-lg text-slate-800 hover:bg-slate-50 font-bold text-xs group transition"
                >
                  <span>{navLabel(item, lang)}</span>
                  <ChevronRight size={14} className="text-slate-300" />
                </Link>
              ))}
              <Link
                href={`/${lang}#catalog`}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center p-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 font-black text-xs transition mt-1"
              >
                <span>View Full 2026 Catalog →</span>
              </Link>
            </div>
          </div>

          {/* Core Business Links */}
          <div>
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-400 mb-3">
              <Tag size={14} />
              <span>Buyer Essentials</span>
            </div>
            <div className="space-y-1">
              <Link
                href={`/${lang}/pricing`}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between p-2.5 rounded-lg text-slate-800 hover:bg-slate-50 font-bold text-xs transition"
              >
                <span className="flex items-center gap-2.5">
                  <Tag size={14} className="text-amber-600" />
                  <span>Wholesale Pricing & MOQ</span>
                </span>
                <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                  $4.50 Floor
                </span>
              </Link>
              <Link
                href={`/${lang}/guide`}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between p-2.5 rounded-lg text-slate-800 hover:bg-slate-50 font-bold text-xs transition"
              >
                <span className="flex items-center gap-2.5">
                  <BookOpen size={14} className="text-blue-600" />
                  <span>{tNav("guide")}</span>
                </span>
                <ChevronRight size={14} className="text-slate-300" />
              </Link>
              <Link
                href={`/${lang}/about`}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between p-2.5 rounded-lg text-slate-800 hover:bg-slate-50 font-bold text-xs transition"
              >
                <span className="flex items-center gap-2.5">
                  <Factory size={14} className="text-slate-600" />
                  <span>About Sourcing Partner</span>
                </span>
                <ChevronRight size={14} className="text-slate-300" />
              </Link>
            </div>
          </div>

          {/* Resources — Blog / Videos / Compare (unified 2026-12-17) */}
          <div>
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-400 mb-3">
              <BookOpen size={14} />
              <span>{lang === "es" ? "Recursos" : "Resources"}</span>
            </div>
            <div className="space-y-1">
              <Link
                href={`/${lang}${RESOURCE_BLOG.href}`}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between p-2.5 rounded-lg text-slate-800 hover:bg-slate-50 font-bold text-xs transition"
              >
                <span className="flex items-center gap-2.5">
                  <BookOpen size={14} className="text-yellow-600" />
                  <span>{navLabel(RESOURCE_BLOG, lang)}</span>
                </span>
                <ChevronRight size={14} className="text-slate-300" />
              </Link>
              <Link
                href={`/${lang}${RESOURCE_VIDEOS.href}`}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between p-2.5 rounded-lg text-slate-800 hover:bg-slate-50 font-bold text-xs transition"
              >
                <span className="flex items-center gap-2.5">
                  <BookOpen size={14} className="text-red-500" />
                  <span>{navLabel(RESOURCE_VIDEOS, lang)}</span>
                </span>
                <ChevronRight size={14} className="text-slate-300" />
              </Link>
              <p className="px-2.5 pt-3 pb-1 text-[10px] font-black uppercase tracking-widest text-slate-400">
                {navLabel(RESOURCE_COMPARE_LABEL, lang)}
              </p>
              {RESOURCE_COMPARE_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={`/${lang}${item.href}`}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between p-2.5 rounded-lg text-slate-700 hover:bg-slate-50 font-medium text-xs transition"
                >
                  <span className="flex items-center gap-2.5">
                    <ShieldCheck size={14} className="text-purple-600" />
                    <span>{navLabel(item, lang)}</span>
                  </span>
                  <ChevronRight size={14} className="text-slate-300" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="p-5 border-t border-slate-100 bg-slate-50 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Language:</span>
            <LanguageSwitcher />
          </div>
            <div className="text-[10px] text-slate-400 text-center">
              Est. 2014 · Sourcing & Quality Partner · MOQ 200pcs
            </div>
          </div>
        </div>
          </>,
        document.body
      )}
      </div>
    );
  }
