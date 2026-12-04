// One-shot removal of the /custom-hat-tech-pack-template page and every entry
// point that links to it. Each edit declares how many hits it must find; any
// mismatch is reported and that file is left untouched so nothing is lost.
// Patterns are RegExp sources: backticks are written as u0060 escapes.
import fs from "node:fs";

const B = "\\u0060"; // backtick as it must appear inside the RegExp source
const report = [];

function apply(label, file, pattern, replacement, expect = 1) {
  const re = new RegExp(pattern, "g");
  let src;
  try {
    src = fs.readFileSync(file, "utf8");
  } catch (e) {
    report.push({ label, file, status: "READ_FAIL", err: e.message });
    return;
  }
  const hits = src.match(re) || [];
  if (hits.length !== expect) {
    report.push({ label, file, status: "MISS", found: hits.length, expect });
    return;
  }
  fs.writeFileSync(file, src.replace(re, () => replacement), "utf8");
  report.push({ label, file, status: "OK", hits: hits.length });
}

const W = (p) => "app/" + p;

// ---------------------------------------------------------------- middleware
apply(
  "middleware: /techpack alias -> guide",
  "middleware.ts",
  "url\\.pathname = " + B + "/\\$\\{effectiveLocale\\}/custom-hat-tech-pack-template" + B + ";",
  "url.pathname = `/${effectiveLocale}/guide`;"
);
apply(
  "middleware: alias comment",
  "middleware.ts",
  "// Shortcut alias /techpack .{1,2}/custom-hat-tech-pack-template",
  "// Shortcut alias /techpack -> guide hub (tech pack template page retired 2026-12-02)"
);
apply(
  "middleware: 301 retired page -> same-locale guide",
  "middleware.ts",
  "  return NextResponse\\.next\\(\\);\\r?\\n\\}",
  "  // Tech pack template page retired (2026-12-02): 301 the previously indexed URL\r\n" +
    "  // to the same-locale guide hub so its crawl equity and inbound links are not\r\n" +
    "  // lost to a 404. Placed after locale consolidation to avoid redirect chains.\r\n" +
    "  if (pathWithoutLocale === \"/custom-hat-tech-pack-template\") {\r\n" +
    "    const url = request.nextUrl.clone();\r\n" +
    "    url.pathname = `/${effectiveLocale}/guide`;\r\n" +
    "    return NextResponse.redirect(url, 301);\r\n" +
    "  }\r\n\r\n" +
    "  return NextResponse.next();\r\n}"
);

// ------------------------------------------------------------------ sitemap
apply(
  "sitemap-data: drop route entry",
  W("lib/sitemap-data.ts"),
  "[ \\t]*\\{ path: \"/custom-hat-tech-pack-template\",[^\\n]*\\}\\r?\\n",
  ""
);

// ------------------------------------------------------- homepage (page.tsx)
apply(
  "home: GUIDE_LINKS drop first entry",
  W("[locale]/page.tsx"),
  "[ \\t]*\"/custom-hat-tech-pack-template\",\\r?\\n(?=\\s*\"/custom-hat-cost-index-2026\")",
  ""
);
apply(
  "home: footer guides column -> uniform list",
  W("[locale]/page.tsx"),
  "              <li>\\r?\\n                <a href=\\{" + B + "/\\$\\{lang\\}\\$\\{GUIDE_LINKS\\[0\\]\\}" + B + "\\}[\\s\\S]*?\\)\\}\\r?\\n              </ul>",
  "              {GUIDE_LINKS.map((href, i) => (\r\n" +
    "                <li key={href}><a href={`/${lang}${href}`} className=\"hover:text-white transition\">{t(`guides.${i}`)}</a></li>\r\n" +
    "              ))}\r\n" +
    "            </ul>"
);
apply(
  "home: assets grid single column",
  W("[locale]/page.tsx"),
  'grid grid-cols-1 md:grid-cols-2 gap-4">\\r?\\n            \\{/\\* Asset 1: Vector Tech Pack Templates \\*/',
  'grid grid-cols-1 gap-4">\r\n            {/* Asset 1: Vector Tech Pack Templates */}'
);
apply(
  "home: remove Asset 1 card",
  W("[locale]/page.tsx"),
  "            \\{/\\* Asset 1: Vector Tech Pack Templates \\*/\\}\\r?\\n            <div className=\"bg-slate-900[\\s\\S]*?</Link>\\r?\\n            </div>\\r?\\n\\r?\\n",
  ""
);

// ------------------------------------------------------------------ messages
const guides0 = {
  "messages/en.json": "Vector Tech Pack Guide",
  "messages/es.json": "Guía de Tech Pack Vectorial",
  "messages/fr.json": "Vector Tech Pack Guide",
  "messages/de.json": "Vector Tech Pack Guide",
  "messages/it.json": "Guida al Tech Pack Vettoriale",
  "messages/pt.json": "Guia de Tech Pack Vetorial",
  "messages/ja.json": "ベクター・テックパック・ガイド",
};
for (const [f, label] of Object.entries(guides0)) {
  apply("messages: drop guides[0] (" + f + ")", f, "[ \\t]*\"" + label + "\",\\r?\\n(?=[ \\t]*\"2026)", "");
}

// ----------------------------------------------------------------- not-found
apply(
  "not-found: reword copy",
  W("[locale]/not-found.tsx"),
  "Browse our current catalog or grab a free tech pack template\\.",
  "Browse our current catalog or open the B2B sourcing guides."
);
apply(
  "not-found: drop tech pack link",
  W("[locale]/not-found.tsx"),
  "\\r?\\n          <Link href=\"/en/custom-hat-tech-pack-template\"[\\s\\S]*?</Link>",
  ""
);

// ----------------------------------------------------------------- guide hub
apply(
  "guide hub: drop tech pack card",
  W("[locale]/guide/page.tsx"),
  "            <Link\\r?\\n              href=\\{" + B + "/\\$\\{lang\\}/custom-hat-tech-pack-template" + B + "\\}[\\s\\S]*?</Link>\\r?\\n\\r?\\n",
  ""
);

// ----------------------------------------------------------- cotton twill x2
apply(
  "cotton-twill: drop en interlink",
  W("[locale]/compare/cotton-twill-vs-brushed-cotton-vs-canvas/page.tsx"),
  "        \\{\\r?\\n          href: \"/custom-hat-tech-pack-template\",\\r?\\n          label: \"Free vector tech pack templates\",\\r?\\n[^\\n]*\\r?\\n        \\},\\r?\\n",
  ""
);
apply(
  "cotton-twill: drop es interlink",
  W("[locale]/compare/cotton-twill-vs-brushed-cotton-vs-canvas/page.tsx"),
  "        \\{\\r?\\n          href: \"/custom-hat-tech-pack-template\",\\r?\\n          label: \"Plantillas vectoriales de tech pack\",\\r?\\n[^\\n]*\\r?\\n        \\},\\r?\\n",
  ""
);

// --------------------------------------------------- shared nav tech pack link
const NAV = "            <Link href=\\{" + B + "/\\$\\{lang\\}/custom-hat-tech-pack-template" + B + "\\} className=\"hover:text-black transition\">\\r?\\n              Tech Pack Guide\\r?\\n            </Link>\\r?\\n";
for (const f of [
  W("[locale]/guide/custom-hat-logo-size-placement-guide/page.tsx"),
  W("[locale]/guide/importing-custom-hats-from-china/page.tsx"),
  W("[locale]/top-hat-manufacturers-in-china/page.tsx"),
  W("[locale]/blog/page.tsx"),
  W("[locale]/blog/[slug]/page.tsx"),
]) {
  apply("nav: drop Tech Pack Guide link (" + f + ")", f, NAV, "");
}

// ------------------------------------- page-specific CTAs and footer entries
apply(
  "logo-size guide: drop hero download CTA",
  W("[locale]/guide/custom-hat-logo-size-placement-guide/page.tsx"),
  "            <Link\\r?\\n              href=\\{" + B + "/\\$\\{lang\\}/custom-hat-tech-pack-template" + B + "\\}[\\s\\S]*?Download Vector Tech Pack \\(\\.AI/\\.PDF\\)</span>\\r?\\n            </Link>\\r?\\n",
  ""
);
apply(
  "top-hat: drop footer guide link",
  W("[locale]/top-hat-manufacturers-in-china/page.tsx"),
  "                <li><Link href=\\{" + B + "/\\$\\{lang\\}/custom-hat-tech-pack-template" + B + "\\} className=\"hover:text-white\">Vector Tech Pack Guide</Link></li>\\r?\\n",
  ""
);
apply(
  "resources hub: drop footer link",
  W("[locale]/resources/page.tsx"),
  "                <li><Link href=\\{" + B + "/\\$\\{lang\\}/custom-hat-tech-pack-template" + B + "\\} className=\"hover:text-white\">Vector Tech Pack</Link></li>\\r?\\n",
  ""
);
apply(
  "resources article: drop download CTA",
  W("[locale]/resources/[slug]/page.tsx"),
  "              <Link\\r?\\n                href=\\{" + B + "/\\$\\{lang\\}/custom-hat-tech-pack-template" + B + "\\}[\\s\\S]*?Descargar Tech Pack\" : \"Download Tech Pack\"\\r?\\n              </Link>\\r?\\n",
  ""
);
apply(
  "carton-calculator: drop nav link",
  W("[locale]/tools/carton-calculator/page.tsx"),
  "            <Link href=\\{" + B + "/\\$\\{lang\\}/custom-hat-tech-pack-template" + B + "\\}[\\s\\S]*?Plantillas Tech Pack\" : \"Tech Pack Templates\"\\r?\\n            </Link>\\r?\\n",
  ""
);

// ------------------------------------------------------------------ PDP Tool 1
apply(
  "PDP: dev-tools grid single column",
  W("[locale]/product/[id]/page.tsx"),
  'grid grid-cols-1 lg:grid-cols-2 gap-3">\\r?\\n                \\{/\\* Tool 1: Blank Tech Pack Template \\*/',
  'grid grid-cols-1 gap-3">\r\n                {/* Tool 1: Blank Tech Pack Template */}'
);
apply(
  "PDP: drop Tool 1 card",
  W("[locale]/product/[id]/page.tsx"),
  "                \\{/\\* Tool 1: Blank Tech Pack Template \\*/\\}\\r?\\n                <div className=\"bg-slate-800/90[\\s\\S]*?</Link>\\r?\\n                  </div>\\r?\\n                </div>\\r?\\n\\r?\\n",
  ""
);

// ------------------------------------------------------------ resources-data
apply(
  "resources-data: drop en interlink",
  W("lib/resources-data.ts"),
  "\\r?\\n        \\{ href: \"/custom-hat-tech-pack-template\", label: \"Free Cap Tech Pack Templates\", desc: \"Download 1:1 vector flats in AI, PDF, and EPS formats\\.\" \\}",
  ""
);
apply(
  "resources-data: drop es interlink",
  W("lib/resources-data.ts"),
  "\\r?\\n        \\{ href: \"/custom-hat-tech-pack-template\", label: \"Plantillas de Tech Pack\", desc: \"Descarga de bocetos planos vectoriales 1:1\\.\" \\}",
  ""
);

const bad = report.filter((r) => r.status !== "OK");
console.log("OK: " + (report.length - bad.length) + "/" + report.length);
for (const r of bad) console.log("  " + r.status + "  " + r.label + "  found=" + (r.found ?? "-") + " expect=" + (r.expect ?? "-"));
