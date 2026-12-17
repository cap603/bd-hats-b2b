"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useLang } from "../lib/i18n";
import {
  RESOURCE_BLOG,
  RESOURCE_VIDEOS,
  RESOURCE_COMPARE_LABEL,
  RESOURCE_COMPARE_ITEMS,
  navLabel,
} from "../lib/nav-data";

/**
 * Unified "Resources" dropdown — Blog + Videos + the 6 comparison pages
 * grouped under Compare. Compare no longer appears as a standalone top-level
 * menu item anywhere (approved 2026-12-17).
 *
 * Data lives in nav-data.ts so this menu matches the homepage dark nav and
 * the mobile drawer exactly.
 */
export function NavResourcesMenu({ label }: { label?: string }) {
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const title = label ?? (lang === "es" ? "Recursos" : "Resources");

  return (
    <div className="relative group" onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className="flex items-center gap-1 hover:text-black transition cursor-pointer"
      >
        {title}
        <ChevronDown size={14} className={`transition ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50 w-96 ${
          open
            ? "visible opacity-100"
            : "invisible opacity-0 group-hover:visible group-hover:opacity-100"
        } transition`}
      >
        <div className="bg-white border border-gray-100 rounded-2xl shadow-2xl p-2">
          <Link
            href={`/${lang}${RESOURCE_BLOG.href}`}
            onClick={() => setOpen(false)}
            className="block px-4 py-2.5 rounded-lg text-sm font-bold text-gray-800 hover:bg-gray-50 hover:text-black transition"
          >
            {navLabel(RESOURCE_BLOG, lang)}
          </Link>
          <Link
            href={`/${lang}${RESOURCE_VIDEOS.href}`}
            onClick={() => setOpen(false)}
            className="block px-4 py-2.5 rounded-lg text-sm font-bold text-gray-800 hover:bg-gray-50 hover:text-black transition"
          >
            {navLabel(RESOURCE_VIDEOS, lang)}
          </Link>

          <p className="px-4 pt-3 pb-1 text-[10px] font-black uppercase tracking-widest text-gray-400">
            {navLabel(RESOURCE_COMPARE_LABEL, lang)}
          </p>
          {RESOURCE_COMPARE_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={`/${lang}${item.href}`}
              onClick={() => setOpen(false)}
              className="block px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-black transition"
            >
              {navLabel(item, lang)}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
