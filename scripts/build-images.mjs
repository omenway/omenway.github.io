/**
 * Converts everything in raw/ to WebP in public/images/, and generates a
 * labelled placeholder for any asset that has not been supplied yet.
 *
 * Run: node scripts/build-images.mjs
 * Re-run after dropping a real file into raw/ — real sources always win.
 */
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const RAW = "raw";
const OUT = "public/images";

/** Every image the site references, with the dimensions declared in the data. */
const assets = [
    { name: "projects/fwzesports", width: 1440, height: 900 },
    { name: "projects/valorant-hud", width: 1920, height: 1080 },
    { name: "projects/lol-hud", width: 1920, height: 1080 },
    { name: "projects/ess", width: 2000, height: 1333 },
    { name: "projects/virtual-restaurant", width: 480, height: 270 },
    { name: "projects/red-bull-arcade", width: 480, height: 270 },
    { name: "portrait", width: 2000, height: 1333 },
    { name: "about", width: 2000, height: 1333 },
];

const SOURCE_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"];

function findSource(name) {
    const base = path.basename(name);
    for (const extension of SOURCE_EXTENSIONS) {
        const candidate = path.join(RAW, `${base}${extension}`);
        if (existsSync(candidate)) return candidate;
    }
    return null;
}

function placeholder(label, width, height) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <rect width="100%" height="100%" fill="#eae7e2"/>
    <text x="50%" y="50%" fill="#8a847a" font-family="monospace"
          font-size="${Math.round(width / 28)}" text-anchor="middle" dominant-baseline="middle">
      ${label}
    </text>
  </svg>`;
    return Buffer.from(svg);
}

for (const asset of assets) {
    const destination = path.join(OUT, `${asset.name}.webp`);
    await mkdir(path.dirname(destination), { recursive: true });

    const source = findSource(asset.name);
    const input = source ?? placeholder(path.basename(asset.name), asset.width, asset.height);

    await sharp(input)
        .resize(asset.width, asset.height, { fit: "cover" })
        .webp({ quality: 82 })
        .toFile(destination);

    console.log(`${source ? "built  " : "PLACEHOLDER"}  ${destination}`);
}
