// Static verification of the tech-pack takedown against build output.
import fs from "node:fs";
import path from "node:path";

const ROOT = ".next/server/app";
const RETIRED = "custom-hat-tech-pack-template";

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const files = walk(ROOT);
const routeDirs = new Set(
  files.filter((f) => f.includes(RETIRED)).map((f) => path.relative(ROOT, f))
);
console.log = console.log;
console.log("1. retired-route artifacts in build output: " + routeDirs.size + (routeDirs.size ? " -> " + [...routeDirs].join(", ") : " (clean)"));

let htmlRefs = 0;
const htmlFiles = files.filter((f) => f.endsWith(".html"));
for (const f of htmlFiles) {
  const src = fs.readFileSync(f, "utf8");
  const n = (src.match(new RegExp(RETIRED, "g")) || []).length;
  if (n) {
    htmlRefs += n;
    console.log("   LEAK " + path.relative(ROOT, f) + " x" + n);
  }
}
console.log("2. references inside prerendered HTML (" + htmlFiles.length + " pages): " + htmlRefs);

let smRefs = 0;
for (const f of files.filter((x) => x.includes("sitemap") && x.endsWith(".body"))) {
  const src = fs.readFileSync(f, "utf8");
  const n = (src.match(new RegExp(RETIRED, "g")) || []).length;
  smRefs += n;
  const locs = (src.match(/<loc>/g) || []).length;
  console.log("   " + path.basename(f) + ": " + locs + " <loc>, retired refs " + n);
}
console.log("3. retired URL occurrences across all sitemap files: " + smRefs);

// home.guides label count must stay aligned with GUIDE_LINKS entries.
const home = fs.readFileSync("app/[locale]/page.tsx", "utf8");
const block = home.match(/const GUIDE_LINKS = \[([\s\S]*?)\];/);
const links = block ? (block[1].match(/"\/[^"]+"/g) || []).length : -1;
console.log("4. GUIDE_LINKS entries: " + links);
for (const loc of ["en", "es", "fr", "de", "it", "pt", "ja"]) {
  const m = JSON.parse(fs.readFileSync("messages/" + loc + ".json", "utf8"));
  const g = m.home.guides || [];
  const flag = g.length === links ? "aligned" : "MISALIGNED";
  console.log("   " + loc + ": guides=" + g.length + " " + flag + (flag === "MISALIGNED" ? " first=" + g[0] : ""));
}

// Industry-term mentions that were intentionally kept.
function walkSrc(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name === ".next" || e.name === "scripts") continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkSrc(full, out);
    else if (/\.(tsx?|json|txt)$/.test(e.name)) out.push(full);
  }
  return out;
}
let term = 0;
for (const f of [...walkSrc("app"), ...walkSrc("messages"), "public/llms.txt"]) {
  term += (fs.readFileSync(f, "utf8").match(/tech.?pack/gi) || []).length;
}
console.log("5. retained industry-term mentions (tech pack): " + term);
