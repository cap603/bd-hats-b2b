"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import {
  PRODUCT_NAV_ITEMS,
  RESOURCE_BLOG,
  RESOURCE_VIDEOS,
  RESOURCE_COMPARE_LABEL,
  RESOURCE_COMPARE_ITEMS,
  navLabel,
  type NavItem,
} from "../lib/nav-data";

/**
 * Dark-styled dropdowns for the homepage overlay nav (HeroV2).
 * Data is shared with the white inner-page nav and the mobile drawer via
 * nav-data.ts, so all three surfaces stay identical (approved 2026-12-17).
 */

type Lang = "en" | "es";

function DarkLink({
  item,
  lang,
  onNavigate,
  strong = false,
}: {
  item: NavItem;
  lang: Lang;
  onNavigate: () => void;
  strong?: boolean;
}) {
  return (
    <Link
      href={`/${lang}${item.href}`}
      onClick={onNavigate}
      className={`block rounded-lg px-3 py-2 text-[13px] transition hover:bg-white/10 hover:text-white ${
        strong ? "font-bold text-white" : "font-medium text-[#cfe0e8]"
      }`}
    >
      {navLabel(item, lang)}
    </Link>
  );
}

export function HeroProductsMenu({ label, lang }: { label: string; lang: Lang }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative group" onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className="flex items-center gap-1 text-[#e8eef2] transition hover:text-white cursor-pointer"
      >
        {label}
        <ChevronDown size={14} className={`transition ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        className={`absolute left-0 top-full pt-3 z-50 w-72 ${
          open ? "visible opacity-100" : "invisible opacity-0 group-hover:visible group-hover:opacity-100"
        } transition`}
      >
        <div className="rounded-2xl border border-white/10 bg-[#0f1d28] p-2 shadow-2xl">
          <p className="px-3 pb-1 pt-2 text-[10px] font-black uppercase tracking-widest text-[#7fa3b5]">
            {lang === "es" ? "Categorías" : "Categories"}
          </p>
          {PRODUCT_NAV_ITEMS.map((item) => (
            <DarkLink key={item.href} item={item} lang={lang} onNavigate={() => setOpen(false)} strong />
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeroResourcesMenu({ label, lang }: { label: string; lang: Lang }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative group" onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className="flex items-center gap-1 text-[#e8eef2] transition hover:text-white cursor-pointer"
      >
        {label}
        <ChevronDown size={14} className={`transition ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50 w-80 ${
          open ? "visible opacity-100" : "invisible opacity-0 group-hover:visible group-hover:opacity-100"
        } transition`}
      >
        <div className="rounded-2xl border border-white/10 bg-[#0f1d28] p-2 shadow-2xl">
          <DarkLink item={RESOURCE_BLOG} lang={lang} onNavigate={() => setOpen(false)} strong />
          <DarkLink item={RESOURCE_VIDEOS} lang={lang} onNavigate={() => setOpen(false)} strong />
          <p className="px-3 pb-1 pt-3 text-[10px] font-black uppercase tracking-widest text-[#7fa3b5]">
            {navLabel(RESOURCE_COMPARE_LABEL, lang)}
          </p>
          {RESOURCE_COMPARE_ITEMS.map((item) => (
            <DarkLink key={item.href} item={item} lang={lang} onNavigate={() => setOpen(false)} />
          ))}
        </div>
      </div>
    </div>
  );
}
