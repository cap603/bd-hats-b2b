"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useLang, useT } from "../lib/i18n";

/**
 * "Guide" dropdown on the About page.
 *
 * Sourcing-network and quality-control protocol links lead to the About page,
 * which houses that content. Comparison pages were moved into the unified
 * "Resources" dropdown on 2026-12-17, so they no longer appear here —
 * comparisons live in exactly one place site-wide.
 *
 * Opens on hover (desktop) and on click (touch/keyboard, where hover is absent).
 */
export function NavGuideMenu() {
  const lang = useLang();
  const tNav = useT("nav");
  const [open, setOpen] = useState(false);

  return (
    <div className="relative group" onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className="flex items-center gap-1 hover:text-black transition cursor-pointer"
      >
        {tNav("guideMenu")}
        <ChevronDown size={14} className={`transition ${open ? "rotate-180" : ""}`} />
      </button>

      {/* pt-3 keeps the hover bridge so the panel does not close in the gap */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50 w-96 ${
          open
            ? "visible opacity-100"
            : "invisible opacity-0 group-hover:visible group-hover:opacity-100"
        } transition`}
      >
        <div className="bg-white border border-gray-100 rounded-2xl shadow-2xl p-2">
          <Link
            href={`/${lang}/about`}
            onClick={() => setOpen(false)}
            className="block px-4 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-black transition"
          >
            {tNav("factory")}
          </Link>
          <Link
            href={`/${lang}/about#quality-control`}
            onClick={() => setOpen(false)}
            className="block px-4 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-black transition"
          >
            {tNav("qualityControl")}
          </Link>
        </div>
      </div>
    </div>
  );
}
