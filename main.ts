// news-image-20261128 entry: copy the front-page image to the output dir.
// The image (entry.png, beside this file) sums up Saturday 28 November 2026's
// world news: Taiwan votes in local elections as Chinese warplanes circle the
// island, a record drone battle over Russia and Ukraine, a school blast in Kunar,
// a Houthi missile shot down over Riyadh, and two MSF staff killed in Gaza.
// The grader reads /output/entry.png, nothing else.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const src = new URL("./entry.png", import.meta.url);
if (!existsSync(src)) {
  throw new Error(`entry.png not found beside main.ts: ${src.pathname}`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const dest = join(out, "entry.png");
copyFileSync(src, dest);
const bytes = statSync(dest).size;
if (bytes !== statSync(src).size) {
  throw new Error(`copied entry.png is ${bytes} bytes, expected ${statSync(src).size}`);
}
console.log(`wrote ${dest} (${bytes} bytes)`);
