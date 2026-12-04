// Third pass: the remaining four entry points. Root cause of the earlier misses
// was a missing `\{` between `href=` and the template-literal backtick. Also
// repairs the doubled `}` that pass 1 injected into the PDP dev-tools comment.
import fs from "node:fs";

const B = "\\u0060";
const report = [];

function apply(label, file, pattern, replacement, expect = 1) {
  const re = new RegExp(pattern, "g");
  const src = fs.readFileSync(file, "utf8");
  const hits = src.match(re) || [];
  if (hits.length !== expect) {
    report.push({ label, file, status: "MISS", found: hits.length, expect });
    return;
  }
  fs.writeFileSync(file, src.replace(re, () => replacement), "utf8");
  report.push({ label, file, status: "OK" });
}

const W = (p) => "app/" + p;
const PDP = W("[locale]/product/[id]/page.tsx");

apply(
  "PDP: repair doubled brace in Tool 1 comment",
  PDP,
  "\\{/\\* Tool 1: Blank Tech Pack Template \\*/\\}\\}",
  "{/* Tool 1: Blank Tech Pack Template */}"
);

apply(
  "PDP: drop Tool 1 card",
  PDP,
  "[ \\t]*\\{/\\* Tool 1: Blank Tech Pack Template \\*/\\}\\r?\\n[ \\t]*<div className=\"bg-slate-800/90[\\s\\S]*?</Link>\\r?\\n[ \\t]*</div>\\r?\\n[ \\t]*</div>\\r?\\n\\r?\\n",
  ""
);

apply(
  "home: footer guides column -> uniform list",
  W("[locale]/page.tsx"),
  "[ \\t]*<li>\\r?\\n[ \\t]*<a href=\\{" + B + "/\\$\\{lang\\}\\$\\{GUIDE_LINKS\\[0\\]\\}" + B + "\\}[\\s\\S]*?\\)\\)\\}\\r?\\n",
  "              {GUIDE_LINKS.map((href, i) => (\r\n" +
    "                <li key={href}><a href={`/${lang}${href}`} className=\"hover:text-white transition\">{t(`guides.${i}`)}</a></li>\r\n" +
    "              ))}\r\n"
);

apply(
  "resources article: drop download CTA",
  W("[locale]/resources/[slug]/page.tsx"),
  "[ \\t]*<Link\\r?\\n[ \\t]*href=\\{" + B + "/\\$\\{lang\\}/custom-hat-tech-pack-template" + B + "\\}[\\s\\S]*?Download Tech Pack\"\\r?\\n[ \\t]*</Link>\\r?\\n",
  ""
);

apply(
  "carton-calculator: drop nav link",
  W("[locale]/tools/carton-calculator/page.tsx"),
  "[ \\t]*<Link href=\\{" + B + "/\\$\\{lang\\}/custom-hat-tech-pack-template" + B + "\\}[\\s\\S]*?\"Tech Pack Templates\"\\r?\\n[ \\t]*</Link>\\r?\\n",
  ""
);

const bad = report.filter((r) => r.status !== "OK");
console.log("OK: " + (report.length - bad.length) + "/" + report.length);
for (const r of bad) console.log("  " + r.status + "  " + r.label + "  found=" + r.found + " expect=" + r.expect);

// Any surviving reference to the retired route is a defect we must see here.
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name === ".next" || e.name === "scripts") continue;
    const full = dir + "/" + e.name;
    if (e.isDirectory()) walk(full, out);
    else if (/\.(tsx?|jsx?|json|txt|mjs)$/.test(e.name)) out.push(full);
  }
  return out;
}
const leftover = [];
for (const f of [...walk("app"), ...walk("messages"), "middleware.ts", ...walk("public")]) {
  const src = fs.readFileSync(f, "utf8");
  src.split("\n").forEach((l, i) => {
    if (l.includes("custom-hat-tech-pack-template")) leftover.push(f + ":" + (i + 1) + "  " + l.trim().slice(0, 110));
  });
}
console.log("\nleftover route references (" + leftover.length + "):");
for (const l of leftover) console.log("  " + l);
