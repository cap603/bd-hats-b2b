/**
 * Unified navigation data — SINGLE SOURCE OF TRUTH.
 *
 * All three nav surfaces (homepage dark nav, inner-page white nav, mobile
 * drawer) render from this module so the Products and Resources menus stay
 * identical site-wide (approved 2026-12-17).
 *
 * `href` is locale-neutral and gets the active locale prefixed at render time.
 */
import { COMPARISON_LINKS } from "./comparison-links";

export type NavItem = { href: string; label: string; labelEs?: string };

/** Returns the locale-appropriate label, falling back to English. */
export function navLabel(item: NavItem, lang: string): string {
  return lang === "es" && item.labelEs ? item.labelEs : item.label;
}

/** Products dropdown — 8 styles, fixed order (user-approved 2026-12-17). */
export const PRODUCT_NAV_ITEMS: NavItem[] = [
  { href: "/custom-5-panel-caps-manufacturer", label: "Custom Baseball cap", labelEs: "Gorras de Béisbol Personalizadas" },
  { href: "/custom-dad-hats-manufacturer", label: "Custom Dad Hats", labelEs: "Gorras Dad Personalizadas" },
  { href: "/custom-beanies-manufacturer", label: "Custom Beanies", labelEs: "Beanies Personalizados" },
  { href: "/wholesale-snapbacks", label: "Custom Snapback Cap", labelEs: "Gorras Snapback Personalizadas" },
  { href: "/custom-trucker-hats", label: "Custom Trucker Hat", labelEs: "Gorras Trucker Personalizadas" },
  { href: "/custom-golf-performance-hats", label: "Custom Golf Hat", labelEs: "Gorras de Golf Personalizadas" },
  { href: "/custom-bucket-hats-manufacturer", label: "Custom Bucket Hat", labelEs: "Gorras Bucket Personalizadas" },
  { href: "/custom-corduroy-caps-manufacturer", label: "Custom Corduroy Cap", labelEs: "Gorras de Pana Personalizadas" },
];

/** Resources dropdown — Blog + Compare (6 pages) + Videos. */
export const RESOURCE_BLOG: NavItem = { href: "/blog", label: "Blog" };
export const RESOURCE_VIDEOS: NavItem = { href: "/videos", label: "Videos", labelEs: "Vídeos" };
export const RESOURCE_COMPARE_LABEL: NavItem = { href: "/compare", label: "Compare", labelEs: "Comparar" };
export const RESOURCE_COMPARE_ITEMS: NavItem[] = COMPARISON_LINKS.map((l) => ({
  href: l.href,
  label: l.label,
}));
