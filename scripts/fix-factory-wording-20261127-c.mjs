// Third-pass: first-person manufacture claims ("we manufacture/build/fabricamos").
// Two-phase: validate every replacement's occurrence count, then apply all.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = process.cwd(); // run from website/

const FIXES = {
  "messages/es.json": [
    [`"step4Desc": "Fabricamos el pedido al por mayor y enviamos actualizaciones periódicas con fotos y videos. Revisado antes del envío."`, `"step4Desc": "Coordinamos la producción al por mayor a través de nuestra red de socios verificada y compartimos actualizaciones periódicas de progreso. Revisado antes del envío."`, 1],
  ],
  "app/[locale]/page.tsx": [
    [`materialsTitle: "Materiales con los que Fabricamos",`, `materialsTitle: "Materiales con los que Trabajamos",`, 1],
    [`materialsTitle: "Materiais com os quais Fabricamos",`, `materialsTitle: "Materiais com os quais Trabalhamos",`, 1],
  ],
  "app/[locale]/custom-golf-performance-hats/page.tsx": [
    [`Así fabricamos cada modelo en nuestra factoría:`, `Así es como nuestro equipo construye cada modelo de alto rendimiento:`, 1],
  ],
  "app/[locale]/custom-corduroy-caps-manufacturer/page.tsx": [
    [`Así fabricamos cada pedido en nuestra planta:`, `Así es como nuestro equipo desarrolla cada pedido de pana:`, 1],
    [`"Complementary Factory Silhouettes"`, `"Complementary Silhouettes"`, 1],
  ],
  "app/[locale]/custom-dad-hats-manufacturer/page.tsx": [
    [`We build ours with lightweight buckram-free front panels`, `Ours are built with lightweight buckram-free front panels`, 1],
    [`Las fabricamos con paneles frontales ligeros sin buckram`, `Se fabrican con paneles frontales ligeros sin buckram`, 1],
  ],
  "app/[locale]/custom-5-panel-caps-manufacturer/page.tsx": [
    [`We build both the A-frame`, `We offer both the A-frame`, 1],
    [`Fabricamos tanto el A-frame`, `Ofrecemos tanto el A-frame`, 1],
  ],
  "app/[locale]/custom-bucket-hats-manufacturer/page.tsx": [
    [`featuresTitle: "How We Build a Bucket Hat",`, `featuresTitle: "How a Bucket Hat Is Built",`, 1],
    [`featuresTitle: "Cómo fabricamos un gorro bucket",`, `featuresTitle: "Cómo se fabrica un gorro bucket",`, 1],
  ],
  "app/[locale]/wholesale-snapbacks/page.tsx": [
    [`title: "Estilos de snapback que fabricamos",`, `title: "Estilos de snapback en nuestros programas",`, 1],
  ],
  "app/[locale]/custom-trucker-hats/page.tsx": [
    [`Below is how we build both versions on our own lines`, `Below is how both versions are produced on our partner lines`, 1],
    [`Así fabricamos ambas versiones en nuestras propias líneas`, `Así se producen ambas versiones en nuestras líneas asociadas`, 1],
    [`We build mesh backs in three constructions`, `Mesh backs come in three constructions`, 1],
    [`Fabricamos la malla trasera en tres construcciones`, `La malla trasera está disponible en tres construcciones`, 1],
  ],
  "app/[locale]/compare/merino-wool-vs-acrylic-beanies/page.tsx": [
    [`Both run on our computerized flat knitting machines in 5GG and 7GG gauges.`, `Both run on computerized flat knitting machines in 5GG and 7GG gauges.`, 1],
    [`fabricamos con frecuencia hilados con mezcla 50/50`, `se fabrican con frecuencia hilados con mezcla 50/50`, 1],
  ],
  "app/[locale]/private-label-hat-manufacturer/page.tsx": [
    [`factory: "We build your existing specs",`, `factory: "We produce to your existing specs",`, 1],
    [`factory: "Fabricamos según tus especificaciones actuales",`, `factory: "Producimos según tus especificaciones actuales",`, 1],
  ],
  "app/[locale]/guide/importing-custom-hats-from-china/page.tsx": [
    [`At Baoding Junyang, we sew a discreet woven 'Made in China' label into the interior sweatband seam alongside your custom brand tag.`, `At Baoding Junyang, a discreet woven 'Made in China' label is sewn into the interior sweatband seam alongside your custom brand tag.`, 1],
    [`En Baoding Junyang cosemos una etiqueta discreta 'Made in China' en la badana interior junto a la etiqueta de tu marca.`, `En Baoding Junyang, una etiqueta discreta 'Made in China' se cose en la badana interior junto a la etiqueta de tu marca.`, 1],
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

for (const [rel, reps] of Object.entries(FIXES)) {
  const p = resolve(ROOT, rel);
  let src = readFileSync(p, "utf8");
  let changed = 0;
  for (const [from, to, expected] of reps) {
    src = src.split(from).join(to);
    changed += expected;
  }
  writeFileSync(p, src, "utf8");
  changedFiles.push(`${rel} (+${changed})`);
  totalApplied += changed;
}

console.log(`DONE: ${totalApplied} replacements across ${changedFiles.length} files`);
changedFiles.forEach((f) => console.log("OK", f));
