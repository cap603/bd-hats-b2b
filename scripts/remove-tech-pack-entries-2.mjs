// Second pass: whitespace-tolerant patterns for the entry points the first
// pass missed (indentation / line-ending variance). Same hit-count guard.
import fs from "node:fs";

const B = "\\u0060"; // regex-source backtick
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
const HREF = "[ \\t]*href=" + B + "/\\$\\{lang\\}/custom-hat-tech-pack-template" + B;

apply(
  "sitemap-data: drop route entry",
  W("lib/sitemap-data.ts"),
  '[ \\t]*\\{ path: "/custom-hat-tech-pack-template",[^\\n]*\\n',
  ""
);

apply(
  "home: footer guides column -> uniform list",
  W("[locale]/page.tsx"),
  "[ \\t]*<li>\\r?\\n[ \\t]*<a href=" + B + "/\\$\\{lang\\}\\$\\{GUIDE_LINKS\\[0\\]\\}" + B + "[\\s\\S]*?\\)\\)\\}\\r?\\n",
  "              {GUIDE_LINKS.map((href, i) => (\r\n" +
    "                <li key={href}><a href={`/${lang}${href}`} className=\"hover:text-white transition\">{t(`guides.${i}`)}</a></li>\r\n" +
    "              ))}\r\n"
);

apply(
  "home: assets grid single column",
  W("[locale]/page.tsx"),
  "mx-auto mt-4 sm:mt-8 px-4 grid grid-cols-1 md:grid-cols-2 gap-4",
  "mx-auto mt-4 sm:mt-8 px-4 grid grid-cols-1 gap-4"
);

apply(
  "home: remove Asset 1 card",
  W("[locale]/page.tsx"),
  "[ \\t]*\\{/\\* Asset 1: Vector Tech Pack Templates \\*/\\}\\r?\\n[ \\t]*<div className=\"bg-slate-900[\\s\\S]*?</Link>\\r?\\n[ \\t]*</div>\\r?\\n\\r?\\n",
  ""
);

for (const [f, label] of [
  ["messages/es.json", "Guía de Tech Pack Vectorial"],
  ["messages/it.json", "Guida al Tech Pack Vettoriale"],
  ["messages/pt.json", "Guia de Tech Pack Vetorial"],
]) {
  apply("messages: drop guides[0] (" + f + ")", f, "[ \\t]*\"" + label + "\",\\r?\\n", "");
}

apply(
  "resources article: drop download CTA",
  W("[locale]/resources/[slug]/page.tsx"),
  "[ \\t]*<Link\\r?\\n" + HREF + "[\\s\\S]*?Download Tech Pack\"\\r?\\n[ \\t]*</Link>\\r?\\n",
  ""
);

apply(
  "carton-calculator: drop nav link",
  W("[locale]/tools/carton-calculator/page.tsx"),
  "[ \\t]*<Link href=" + B + "/\\$\\{lang\\}/custom-hat-tech-pack-template" + B + "[\\s\\S]*?\"Tech Pack Templates\"\\r?\\n[ \\t]*</Link>\\r?\\n",
  ""
);

apply(
  "PDP: drop Tool 1 card",
  W("[locale]/product/[id]/page.tsx"),
  "[ \\t]*\\{/\\* Tool 1: Blank Tech Pack Template \\*/\\}\\r?\\n[ \\t]*<div className=\"bg-slate-800/90[\\s\\S]*?</Link>\\r?\\n[ \\t]*</div>\\r?\\n[ \\t]*</div>\\r?\\n\\r?\\n",
  ""
);

const bad = report.filter((r) => r.status !== "OK");
console.log("OK: " + (report.length - bad.length) + "/" + report.length);
for (const r of bad) console.log("  " + r.status + "  " + r.label + "  found=" + (r.found ?? "-") + " expect=" + (r.expect ?? "-"));
