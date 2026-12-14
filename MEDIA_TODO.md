# Media to supply

Every card's media is filled in. What is left:

## 1. CV PDF (not media, but needed before deploy)

- Copy it to `public/cv/Marwan_Ahmed_Shbeeb.pdf`. Both "Download CV" buttons link
  there and return a 404 until it exists.

## Adding or replacing media later

**Videos** are YouTube embeds, not files in the repo: a video committed to git
stays in its history forever, and GitHub Pages has no adaptive streaming. Each
slot in `app/data/projects.ts` looks like:

```ts
{ kind: "youtube", label: "<what it shows>", videoId: "<ID>", start: 0 },
```

`start` is the offset in seconds, for pointing into a full broadcast VOD.

The exception is the homepage highlight roll: short silent clips built into
`public/video/highlights/` by `scripts/build-clips.mjs`, about 2.3 MB in total. To add
or change one, put the source in `raw/clips/<name>.mp4`, add its in-point and length
to `clips` in the script, run it, then add it to its card in `app/data/highlights.ts`.

**Photos** go through the image pipeline:

1. Put the source in `raw/` (`.jpg`, `.jpeg`, `.png` or `.webp`).
2. Add `{ name: "work/<name>", width: <w>, height: <h> },` to `photos` in
   `scripts/build-images.mjs`. Use the source's own size or smaller, capped at
   1200 px wide; never upscale.
3. Run `node scripts/build-images.mjs`.
4. Add the slot to the card's `media` in `app/data/projects.ts`:

   ```ts
   {
       kind: "image",
       label: "<what it shows>",
       image: {
           src: "/images/work/<name>.webp",
           width: <w>,
           height: <h>,
           alt: "<what the photo shows>",
       },
   },
   ```

A card's first media item is shown large; the rest sit two to a row beneath it.
