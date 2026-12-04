// Move the retired-page 301 above locale consolidation so retired / frozen
// locales reach their final target in one hop instead of chaining through
// /en/custom-hat-tech-pack-template.
import fs from "node:fs";

const f = "middleware.ts";
let src = fs.readFileSync(f, "utf8");
const eol = src.includes("\r\n") ? "\r\n" : "\n";
const log = [];

const lateBlock = [
  "  // Tech pack template page retired (2026-12-02): 301 the previously indexed URL",
  "  // to the same-locale guide hub so its crawl equity and inbound links are not",
  "  // lost to a 404. Placed after locale consolidation to avoid redirect chains.",
  '  if (pathWithoutLocale === "/custom-hat-tech-pack-template") {',
  "    const url = request.nextUrl.clone();",
  "    url.pathname = `/${effectiveLocale}/guide`;",
  "    return NextResponse.redirect(url, 301);",
  "  }",
  "",
  "",
].join(eol);

if (!src.includes(lateBlock)) {
  console.log("MISS late block");
} else {
  src = src.replace(lateBlock, "");
  log.push("removed late block");
}

const anchor = "  if (!hasLocale) {";
const earlyBlock = [
  "  // Tech pack template page retired (2026-12-02): 301 straight to the guide hub.",
  "  // Runs before locale consolidation so de/fr/ja/pt/it copies land on /en/guide in",
  "  // one hop rather than chaining through the retired /en URL.",
  '  if (pathWithoutLocale === "/custom-hat-tech-pack-template") {',
  '    const retiredLocale = ["de", "fr", "ja", "pt", "it"].includes(effectiveLocale);',
  "    const url = request.nextUrl.clone();",
  "    url.pathname = `/${retiredLocale ? \"en\" : effectiveLocale}/guide`;",
  "    return NextResponse.redirect(url, 301);",
  "  }",
  "",
  "",
  anchor,
].join(eol);

const count = src.split(anchor).length - 1;
if (count !== 1) {
  console.log("MISS anchor, count=" + count);
} else {
  src = src.replace(anchor, earlyBlock);
  log.push("inserted early block");
  fs.writeFileSync(f, src, "utf8");
}

console.log(log.join(" | ") || "no change");
const after = fs.readFileSync(f, "utf8");
console.log = console.log;
console.log("occurrences of retired path in middleware: " + (after.match(/custom-hat-tech-pack-template/g) || []).length);
