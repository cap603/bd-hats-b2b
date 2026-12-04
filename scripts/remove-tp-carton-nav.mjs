// Final entry point: the Tech Pack link in the carton-calculator top nav.
// Tolerant on trailing text; prints the raw region if the match still misses.
import fs from "node:fs";

const f = "app/[locale]/tools/carton-calculator/page.tsx";
const src = fs.readFileSync(f, "utf8");
const re = new RegExp(
  "[ \\t]*<Link href=\\u0060/\\$\\{lang\\}/custom-hat-tech-pack-template\\u0060" +
    "[^\\n]*\\r?\\n[ \\t]*\\{isEs \\? \"Plantillas Tech Pack\" : \"Tech Pack Templates\"\\}\\r?\\n[ \\t]*</Link>\\r?\\n",
  "g"
);
const hits = src.match(re) || [];
if (hits.length !== 1) {
  console.log("MISS found=" + hits.length);
  const i = src.indexOf("custom-hat-tech-pack-template");
  console.log = console.log;
  console.log(JSON.stringify(src.slice(i - 120, i + 320)));
} else {
  fs.writeFileSync(f, src.replace(re, ""), "utf8");
  console.log = console.log;
  console.log("OK removed carton-calculator nav link");
}
