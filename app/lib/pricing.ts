/**
 * Single source of truth for PRICE PRESENTATION.
 *
 * TODO(before go-live): replace every PLACEHOLDER value below with the
 * factory-confirmed master price table (style × embroidery × quantity tier ×
 * FOB band × included/excluded). Do not hardcode prices in pages or components.
 *
 * The site deliberately does NOT publish the full master table. Each product
 * page publishes only its own derived From price and 2–4 quantity tiers.
 */

/** Flip to true only after the master price table is entered below. */
export const PRICES_CONFIRMED = true;

export const PLACEHOLDER_PRICES = {
  /** Lowest published From price, for the reference configuration below. */
  fobFrom: "$5.00",
  /** Per-product tiers; replace with each product's confirmed band. */
  tiers: [
    { qty: "200 pcs", price: "$7.90" },
    { qty: "500 pcs", price: "$5.50" },
    { qty: "1,000 pcs", price: "$5.00" },
    { qty: "3,000 pcs", price: "$4.70" },
  ],
} as const;

/**
 * Every "From" price on the site refers to exactly this configuration.
 * Keeping it global makes otherwise different product prices comparable.
 */
export const REFERENCE_CONFIG = {
  panels: "6-panel",
  fabric: "cotton twill",
  embroidery: "flat embroidery",
  quantity: "1,000 pcs",
  incoterm: "FOB Tianjin",
  moq: "200 pcs",
  sampleDays: "7 days",
  quoteHours: 2,
} as const;

export function referenceConfigLine(lang: string): string {
  const r = REFERENCE_CONFIG;
  if (lang === "es") {
    return `${r.panels} · sarga de algodón · bordado plano · ${r.quantity} · ${r.incoterm} · MOQ ${r.moq}`;
  }
  return `${r.panels} · ${r.fabric} · ${r.embroidery} · ${r.quantity} · ${r.incoterm} · MOQ ${r.moq}`;
}

/** Global footnote shown once in the footer; every page inherits it. */
export function priceFootnote(lang: string): string {
  return lang === "es"
    ? `Todos los precios «Desde» se basan en ${referenceConfigLine("es")}. El precio final varía según modelo, bordado y cantidad.`
    : `All "From" prices are based on ${referenceConfigLine("en")}. Final price varies by style, embroidery and quantity tier.`;
}

/** Short config label used next to a product card / product page price. */
export function priceConfigLabel(lang: string): string {
  return lang === "es"
    ? `bordado plano · ${REFERENCE_CONFIG.quantity} · ${REFERENCE_CONFIG.incoterm}`
    : `flat embroidery · ${REFERENCE_CONFIG.quantity} · ${REFERENCE_CONFIG.incoterm}`;
}
