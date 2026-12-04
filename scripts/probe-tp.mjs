import fs from "node:fs";

const targets = [
  ["app/lib/sitemap-data.ts", "custom-hat-tech-pack-template", 1],
  ["app/[locale]/page.tsx", "GUIDE_LINKS[0]", 8],
  ["app/[locale]/page.tsx", "Asset 1: Vector Tech Pack", 2],
  ["app/[locale]/page.tsx", "max-w-6xl mx-auto mt-4", 2],
  ["messages/es.json", "Guía de Tech Pack Vectorial", 2],
  ["messages/it.json", "Guida al Tech Pack", 2],
  ["messages/pt.json", "Guia de Tech Pack", 2],
  ["app/[locale]/resources/[slug]/page.tsx", "Download Tech Pack", 7],
  ["app/[locale]/tools/carton-calculator/page.tsx", "Tech Pack Templates", 4],
  ["app/[locale]/product/[id]/page.tsx", "Tool 1: Blank Tech Pack", 24],
];

for (const [f, needle, before] of targets) {
  const src = fs.readFileSync(f, "utf8");
  const lines = src.split("\n");
  const i = lines.findIndex((l) => l.includes(needle));
  console.log("=== " + f + "  needle=" + needle + "  lineIndex=" + i);
  if (i < 0) continue;
  for (let k = Math.max(0, i - before); k <= Math.min(lines.length - 1, i + 2); k++) {
    console.log = console.log;
    console.log(String(k).padStart ? "" : "");
    console.log("  " + k + ": " + JSON.stringify(lines[k]).slice(0, 190));
  }
  console.log("  CRLF=" + src.includes("\r\n"));
}
