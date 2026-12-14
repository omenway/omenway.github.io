/**
 * Builds the silent clips in the homepage highlight roll, from sources in raw/clips/.
 *
 *   node scripts/build-clips.mjs
 *
 * Needs ffmpeg on PATH. For each clip below it writes:
 *   public/video/highlights/<name>.mp4   the clip: 960x540, 30 fps, H.264, no audio
 *   public/images/highlights/<name>.webp its first frame, used as the poster so
 *                                        nothing jumps when playback starts
 *
 * Clips are grouped here as they are on the cards (app/data/highlights.ts).
 * Each runs as long as its skill takes to read, not a fixed length.
 * Re-run after changing a clip or its source. Commit the outputs; raw/ is
 * git-ignored.
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const RAW = "raw/clips";
const VIDEO_OUT = "public/video/highlights";
const POSTER_OUT = "public/images/highlights";

/** 16:9, matching the aspect-video frame each card reserves before the poster loads. */
const WIDTH = 960;
const HEIGHT = 540;

/**
 * `crop` (optional, in source pixels, 16:9) is applied before scaling, for a
 * clip whose subject is too small to read at card size.
 */
const clips = [
    // Producer card.
    // MPL MENA S10 show open: title card into the falcon over Diriyah.
    { name: "associate-producer", start: 0.3, duration: 5 },
    // "Live from Cairo watch party" broadcast layout, host on site with the crowd.
    { name: "watch-party", start: 2, duration: 4 },

    // Broadcast developer card.
    // Both auto cams switch at 18.2 s when the observer changes target. Cropped
    // to the cams' outer edges (x 290-1632, bottom of frame), so both cams and
    // both nameplates stay in, about 1.4x larger than the full frame.
    {
        name: "player-cam",
        start: 16.5,
        duration: 3.5,
        crop: { width: 1384, height: 778, x: 268, y: 302 },
    },
    // The Valorant HUD live, with the player cam following the POV change at
    // 11.8 s. Starts after the 7.7 s change so the poster is not mid-blur.
    { name: "valorant-hud", start: 7.9, duration: 4.5 },

    // FOH director card.
    // ESS25 arena in green, phone lights across the crowd; the shot cuts at 29.8 s.
    { name: "ess-opening", start: 25.5, duration: 4 },
    // The arena countdown "1, 0", the blackout, then the opening film opens on
    // Cairo (12.2 s) and holds until its next cut at 14.1 s.
    { name: "redbull-opening", start: 8.5, duration: 5.5 },
];

function ffmpeg(args, encoding = "utf8") {
    const result = spawnSync("ffmpeg", ["-nostdin", "-hide_banner", "-y", ...args], {
        encoding,
        maxBuffer: 64 * 1024 * 1024,
    });
    if (result.status !== 0) {
        const stderr = Buffer.isBuffer(result.stderr) ? result.stderr.toString() : result.stderr;
        throw new Error(stderr.split("\n").slice(-10).join("\n"));
    }
    return result.stdout;
}

await mkdir(VIDEO_OUT, { recursive: true });
await mkdir(POSTER_OUT, { recursive: true });

let missing = 0;

for (const clip of clips) {
    const source = path.join(RAW, `${clip.name}.mp4`);
    if (!existsSync(source)) {
        console.log(`MISSING     ${source}`);
        missing += 1;
        continue;
    }

    const video = path.join(VIDEO_OUT, `${clip.name}.mp4`);
    const crop = clip.crop
        ? `crop=${clip.crop.width}:${clip.crop.height}:${clip.crop.x}:${clip.crop.y},`
        : "";
    // Flag and value kept on one line each, which Prettier would split apart.
    // prettier-ignore
    ffmpeg([
        // Input seeking before -i is frame-accurate when re-encoding.
        "-ss", `${clip.start}`,
        "-t", `${clip.duration}`,
        "-i", source,
        "-an",
        "-vf", `${crop}scale=${WIDTH}:${HEIGHT}:flags=lanczos,fps=30`,
        "-c:v", "libx264",
        "-preset", "slow",
        "-crf", "27",
        "-profile:v", "high",
        "-pix_fmt", "yuv420p",
        // Puts the index first so the browser can start playing before the file ends.
        "-movflags", "+faststart",
        video,
    ]);

    const frame = ffmpeg(
        ["-i", video, "-frames:v", "1", "-f", "image2pipe", "-c:v", "png", "-"],
        "buffer",
    );
    const poster = path.join(POSTER_OUT, `${clip.name}.webp`);
    await sharp(frame).webp({ quality: 75 }).toFile(poster);

    console.log(`built       ${video} + poster`);
}

if (missing > 0) {
    console.log(`\n${missing} clip source(s) missing from ${RAW}/.`);
}
