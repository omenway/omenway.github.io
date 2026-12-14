/**
 * Builds every image the site serves, from sources in raw/.
 *
 *   node scripts/build-images.mjs
 *
 * Three groups:
 *   1. Photography  — resized to the dimensions declared in app/data/projects.ts,
 *                     with a labelled placeholder when the source is missing.
 *   2. Brand logos  — trimmed of transparent padding so they optically align.
 *   3. og.png       — the 1200x630 social preview card.
 *
 * Re-run after dropping a real file into raw/. Real sources always win over
 * placeholders. Commit public/images/ afterwards; raw/ is git-ignored.
 */
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const RAW = "raw";
const OUT = "public/images";
const SOURCE_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"];

/**
 * Output dimensions are capped at roughly 2x the largest size any of these is
 * ever displayed at (~600 CSS px in a project row). Shipping the original 1920px
 * screenshot to fill a 350px card wastes bandwidth for no visible gain.
 *
 * These must stay in sync with the width/height in app/data/projects.ts — those
 * attributes are what reserve layout space before the image loads.
 */
const photos = [
    { name: "projects/fwzesports", width: 1200, height: 750 },
    { name: "projects/valorant-hud", width: 1200, height: 675 },
    { name: "projects/lol-hud", width: 1200, height: 675 },
    { name: "projects/ess", width: 1200, height: 800 },
    // Portrait poster (source is 1080x1350); keep the aspect ratio, do not crop.
    { name: "projects/arena", width: 900, height: 1125 },
    // Native resolution of the only sources that exist. Never upscaled.
    { name: "projects/virtual-restaurant", width: 480, height: 270 },
    { name: "projects/red-bull-arcade", width: 480, height: 270 },
    // Work media. The 800px-wide sources are kept at native size, never upscaled.
    { name: "work/watch-party-crowd", width: 800, height: 450 },
    { name: "work/watch-party-cheer", width: 800, height: 450 },
    { name: "work/watch-party-interview", width: 800, height: 450 },
    { name: "work/venue-ess25", width: 800, height: 533 },
    { name: "work/venue-redbull-home-ground", width: 800, height: 533 },
    { name: "work/mpl-s10-broadcast", width: 1200, height: 666 },
    { name: "portrait", width: 1200, height: 800 },
    { name: "about", width: 1200, height: 800 },
];

const brands = ["samsung", "riot-games", "redbull", "ea", "tencent", "watchit"];

function findSource(name) {
    const base = path.basename(name);
    for (const extension of SOURCE_EXTENSIONS) {
        const candidate = path.join(RAW, `${base}${extension}`);
        if (existsSync(candidate)) return candidate;
    }
    return null;
}

function placeholder(label, width, height) {
    return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <rect width="100%" height="100%" fill="#eae7e2"/>
    <text x="50%" y="50%" fill="#8a847a" font-family="monospace"
          font-size="${Math.round(width / 28)}" text-anchor="middle" dominant-baseline="middle">
      ${label}
    </text>
  </svg>`);
}

let missing = 0;

for (const photo of photos) {
    const destination = path.join(OUT, `${photo.name}.webp`);
    await mkdir(path.dirname(destination), { recursive: true });

    const source = findSource(photo.name);
    if (!source) missing += 1;

    const input =
        source ?? placeholder(path.basename(photo.name), photo.width, photo.height);

    await sharp(input)
        .resize(photo.width, photo.height, { fit: "cover" })
        .webp({ quality: 82 })
        .toFile(destination);

    console.log(`${source ? "built      " : "PLACEHOLDER"} ${destination}`);
}

for (const brand of brands) {
    const source = findSource(`${brand}-logo`);
    if (!source) {
        console.log(`MISSING     raw/${brand}-logo.*`);
        missing += 1;
        continue;
    }

    const destination = path.join(OUT, "brands", `${brand}.webp`);
    await mkdir(path.dirname(destination), { recursive: true });

    await sharp(source)
        // Strips transparent padding baked into the source. Without it, a logo
        // sitting on a large empty canvas (Riot's is 4096x4096) renders visibly
        // smaller than the others even though every grid cell is identical.
        .trim()
        // Height only, so each logo keeps its natural aspect ratio. Padding them
        // all into one fixed box would letterbox the square marks and undo the
        // per-logo optical sizing applied in app/data/site.ts.
        .resize({ height: 160 })
        .webp({ quality: 90, alphaQuality: 100 })
        .toFile(destination);

    console.log(`built       ${destination}`);
}

// Social preview card. Generated rather than hand-designed so it always matches
// the site's tokens, and so a missing photograph can never break it.
const og = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#f7f5f2"/>
  <rect x="0" y="0" width="1200" height="8" fill="#c2410c"/>
  <text x="80" y="270" font-family="Inter Tight, Inter, sans-serif" font-size="82"
        font-weight="600" fill="#141414">Marwan Shbeeb</text>
  <text x="80" y="345" font-family="Inter, sans-serif" font-size="36" fill="#5c5850">
    Live Broadcast &amp; Event Production
  </text>
  <text x="80" y="420" font-family="Inter, sans-serif" font-size="30" fill="#8a847a">
    Producing · Screen direction · Observing &amp; replay · Graphics
  </text>
  <text x="80" y="545" font-family="monospace" font-size="24" fill="#c2410c"
        letter-spacing="3">GIZA, EGYPT</text>
</svg>`);

await sharp(og).png().toFile("public/og.png");
console.log("built       public/og.png");

if (missing > 0) {
    console.log(`\n${missing} asset(s) missing from raw/ — placeholders used where possible.`);
}
