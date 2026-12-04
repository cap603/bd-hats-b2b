// Index arithmetic instead of regex: locate the Tech Pack <Link> line in the
// carton-calculator nav and cut through to the </Link> line that closes it.
import fs from "node:fs";

const f = "app/[locale]/tools/carton-calculator/page.tsx";
const marker = "<Link href={`/${lang}/custom-hat-tech-pack-template`}";
let src = fs.readFileSync(f, "utf8");

const at = src.indexOf(marker);
if (at < 0) {
  console.log = console.log;
  console.log("ALREADY ABSENT");
} else {
  const lineStart = src.lastIndexOf("\n", at) + 1;
  const close = src.indexOf("</Link>", at);
  const lineEnd = src.indexOf("\n", close) + 1;
  const removed = src.slice(lineStart, lineEnd);
  src = src.slice(0, lineStart) + src.slice(lineEnd);
  fs.writeFileSync(f, src, "utf8");
  console.log = console.log;
  console.log("OK removed " + removed.split("\n").filter(Boolean).length + " lines");
  console.log(removed.trim());
}
console.log("still present: " + fs.readFileSync(f, "utf8").includes("custom-hat-tech-pack-template"));
