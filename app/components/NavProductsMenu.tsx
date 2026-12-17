"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useLang, useT } from "../lib/i18n";
import { PRODUCT_NAV_ITEMS, navLabel } from "../lib/nav-data";

/**
 * Top-navigation "Products" dropdown — unified 8-style menu.
 *
 * Single source of truth is nav-data.ts, shared by the homepage dark nav,
 * this white header variant, and the mobile drawer (approved 2026-12-17).
 */
export function NavProductsMenu({ label = "Products" }: { label?: string }) {
  const lang = useLang();
  const t = useT("nav");
  const [open, setOpen] = useState(false);
  const displayLabel = label === "Products" && lang === "es" ? "Productos" : label;

  return (
    <div className="relative group" onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className="flex items-center gap-1 hover:text-black transition cursor-pointer"
      >
        {displayLabel}
        <ChevronDown size={14} className={`transition ${open ? "rotate-180" : ""}`} />
      </button>

      {/* pt-3 keeps the hover bridge so the panel does not close in the gap */}
      <div
        className={`absolute left-0 top-full pt-3 z-50 w-64 ${
          open
            ? "visible opacity-100"
            : "invisible opacity-0 group-hover:visible group-hover:opacity-100"
        } transition`}
      >
        <div className="bg-white border border-gray-100 rounded-2xl shadow-2xl p-2">
          <p className="px-3 pt-2 pb-1 text-[10px] font-black uppercase tracking-widest text-gray-400">
            {t("categories")}
          </p>

          <div className="space-y-0.5">
            {PRODUCT_NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={`/${lang}${item.href}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-gray-50 transition group/item"
              >
                <span className="text-sm font-bold text-gray-800 group-hover/item:text-black">
                  {navLabel(item, lang)}
                </span>
                <ChevronDown size={13} className="-rotate-90 text-gray-300" />
              </Link>
            ))}
          </div>

          <div className="border-t border-gray-100 mt-2 pt-2 px-3 pb-1">
            <Link
              href={`/${lang}#catalog`}
              onClick={() => setOpen(false)}
              className="block text-xs font-bold text-gray-500 hover:text-black transition py-1"
            >
              {t("viewAllProducts")} →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
