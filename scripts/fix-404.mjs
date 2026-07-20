/**
 * Replaces the empty SPA fallback that Nuxt writes to .output/public/404.html
 * with the real prerendered error page.
 *
 * Why this exists: GitHub Pages serves 404.html for every unmatched URL. Nuxt's
 * default is a 1.4 KB shell with no title and no content, so a mistyped link
 * shows a blank white page until the JavaScript bundle loads and hydrates. The
 * error page is prerendered to /404/index.html (see nitro.prerender.routes in
 * nuxt.config.ts) because Nuxt overwrites anything written to 404.html directly.
 *
 * Runs automatically via the "postgenerate" npm script.
 */
import { existsSync } from "node:fs";
import { copyFile, rm } from "node:fs/promises";

const SOURCE = ".output/public/404/index.html";
const DESTINATION = ".output/public/404.html";

if (!existsSync(SOURCE)) {
    console.error(`fix-404: ${SOURCE} not found — was /404 prerendered?`);
    process.exit(1);
}

await copyFile(SOURCE, DESTINATION);
await rm(".output/public/404", { recursive: true, force: true });

console.log(`fix-404: wrote real error page to ${DESTINATION}`);
