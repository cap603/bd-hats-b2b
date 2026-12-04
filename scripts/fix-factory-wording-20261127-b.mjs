// Second-pass residue cleanup for factory-wording audit (2026-11-27).
// Two-phase: validate every replacement's occurrence count, then apply all.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = process.cwd(); // run from website/

// file -> list of [from, to, expectedCount]
const FIXES = {
  "messages/de.json": [
    [`"title": "Sourcing Direkt ab Werk",`, `"title": "Sourcing Direkt",`, 1],
    [`"factoryDirect": "Direkt ab Werk",`, `"factoryDirect": "FOB-Preis",`, 1],
    [`"homeTitle": "BD Hats | Premium Kappenhersteller & B2B-Großhandel Direkt ab Werk",`, `"homeTitle": "BD Hats | Premium-Kappen & B2B-Großhandel · Sourcing Direkt",`, 1],
    [`"badge": "Direkt ab Werk · Gegr. 2014",`, `"badge": "Sourcing-Partner · Gegr. 2014",`, 1],
    [`"note": "Direkt ab Werk · Mehrstufige Qualitätskontrolle · Prüfung vor Versand"`, `"note": "Direktes Sourcing · Mehrstufige Qualitätskontrolle · Prüfung vor Versand"`, 1],
  ],
  "messages/pt.json": [
    [`"programsSub": "Programas de manufatura sob encomenda direto da fábrica para fundadores de marcas, distribuidores e importadores em grandes volumes. MOQ 200 peças.",`, `"programsSub": "Programas de manufatura sob encomenda para fundadores de marcas, distribuidores e importadores em grandes volumes. MOQ 200 peças.",`, 1],
    [`"sectorsSub": "Soluções de produção direto da fábrica, otimizadas para os requisitos específicos e curvas de volume de cada setor de compras.",`, `"sectorsSub": "Soluções de produção otimizadas para os requisitos específicos e curvas de volume de cada setor de compras.",`, 1],
  ],
  "app/[locale]/custom-golf-performance-hats/layout.tsx": [
    [`Fabricante de gorras de golf personalizadas. Tejido DWR`, `Gorras de golf personalizadas. Tejido DWR`, 1],
  ],
  "app/[locale]/custom-corduroy-caps-manufacturer/layout.tsx": [
    [`Fabricante de gorras de pana personalizadas en China. Pana vintage`, `Gorras de pana personalizadas en China. Pana vintage`, 1],
  ],
  "app/[locale]/compare/snapback-vs-strapback-vs-buckle/layout.tsx": [
    [`— Comparativa de Fábrica"`, `— Comparativa B2B"`, 1],
    [`— A Factory Comparison"`, `— A B2B Comparison"`, 1],
  ],
  "app/[locale]/compare/5-panel-vs-6-panel-caps/layout.tsx": [
    [`— Comparativa de Fábrica"`, `— Comparativa B2B"`, 1],
    [`— A Factory Comparison"`, `— A B2B Comparison"`, 1],
    [`Datos de fábrica, MOQ 200 uds.`, `Datos de producción, MOQ 200 uds.`, 1],
    [`Factory data, MOQ 200 pcs, samples in 7 days.`, `Production data, MOQ 200 pcs, samples in 7 days.`, 1],
  ],
  "app/[locale]/compare/flat-embroidery-vs-3d-puff/layout.tsx": [
    [`— Comparativa de Fábrica"`, `— Comparativa B2B"`, 1],
    [`— A Factory Comparison"`, `— A B2B Comparison"`, 1],
  ],
  "app/[locale]/compare/cotton-twill-vs-brushed-cotton-vs-canvas/layout.tsx": [
    [`— Comparativa de Fábrica"`, `— Comparativa B2B"`, 1],
    [`— A Factory Comparison"`, `— A B2B Comparison"`, 1],
    [`MOQ 200 uds directas de fábrica.`, `MOQ 200 uds con sourcing directo.`, 1],
  ],
  "app/[locale]/compare/merino-wool-vs-acrylic-beanies/layout.tsx": [
    [`Guía de fábrica para marcas de streetwear y outdoor.`, `Guía para marcas de streetwear y outdoor.`, 1],
    [`Factory guide for winter streetwear and outdoor knitwear drops.`, `Guide for winter streetwear and outdoor knitwear drops.`, 1],
  ],
  "app/[locale]/custom-hat-tech-pack-template/page.tsx": [
    [`{ label: "Factory Review", value: "Free in 2 Hours" },`, `{ label: "Spec Review", value: "Free in 2 Hours" },`, 1],
    [`What is your factory Minimum Order Quantity (MOQ) for custom hats?`, `What is the Minimum Order Quantity (MOQ) for custom hats?`, 1],
    [`>Factory Contact</h4>`, `>Direct Contact</h4>`, 1],
  ],
  "app/components/ShippingCalculator.tsx": [
    [`Testen Sie unsere Fabrikqualität ohne Risiko.`, `Testen Sie unsere Qualität ohne Risiko.`, 1],
  ],
};

function countOccurrences(haystack, needle) {
  if (!needle) return 0;
  let n = 0;
  let idx = 0;
  while ((idx = haystack.indexOf(needle, idx)) !== -1) {
    n++;
    idx += needle.length;
  }
  return n;
}

let totalApplied = 0;
const changedFiles = [];
const errors = [];

// Phase 1: validate
for (const [rel, reps] of Object.entries(FIXES)) {
  const p = resolve(ROOT, rel);
  let src;
  try {
    src = readFileSync(p, "utf8");
  } catch (e) {
    errors.push(`MISSING FILE: ${rel}`);
    continue;
  }
  for (const [from, _to, expected] of reps) {
    const actual = countOccurrences(src, from);
    if (actual !== expected) {
      errors.push(`COUNT MISMATCH in ${rel}: expected ${expected}, got ${actual} for: ${from.slice(0, 80)}`);
    }
  }
}

if (errors.length) {
  console.error("VALIDATION FAILED:\n" + errors.join("\n"));
  process.exit(1);
}

// Phase 2: apply
for (const [rel, reps] of Object.entries(FIXES)) {
  const p = resolve(ROOT, rel);
  let src = readFileSync(p, "utf8");
  let changed = 0;
  for (const [from, to, expected] of reps) {
    const before = src.length;
    src = src.split(from).join(to);
    if (src.length === before && src.includes(from)) {
      errors.push(`APPLY FAILED: ${rel}: ${from.slice(0, 60)}`);
      continue;
    }
    changed += expected;
  }
  if (changed > 0) {
    writeFileSync(p, src, "utf8");
    changedFiles.push(`${rel} (+${changed})`);
    totalApplied += changed;
  }
}

if (errors.length) {
  console.error("ERRORS:\n" + errors.join("\n"));
  process.exit(1);
}

console.log(`DONE: ${totalApplied} replacements across ${changedFiles.length} files`);
changedFiles.forEach((f) => console.log("OK", f));
