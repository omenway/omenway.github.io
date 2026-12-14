<script setup lang="ts">
import type { ProjectMedia } from "#shared/types/project";

const props = defineProps<{ media: ProjectMedia }>();

const image = computed(() => (props.media.kind === "image" ? props.media.image : null));

/**
 * The ID is author-controlled data, but it is still encoded rather than
 * trusted to be URL-safe.
 */
const videoId = computed(() =>
  props.media.kind === "youtube" && props.media.videoId
    ? encodeURIComponent(props.media.videoId)
    : null,
);

/**
 * A YouTube embed boots the whole player (around 1 MB of script per embed)
 * before it shows anything, and the Work page has fifteen. Until the visitor
 * presses play the slot is only the video's thumbnail, and the player loads
 * on that click. `sddefault` (640x480) is the largest size YouTube serves for
 * every video; `maxresdefault` is missing on some.
 */
const started = ref(false);

const thumbnailUrl = computed(() =>
  videoId.value ? `https://i.ytimg.com/vi/${videoId.value}/sddefault.jpg` : null,
);

/**
 * youtube-nocookie keeps YouTube from setting tracking cookies until the visitor
 * presses play. `autoplay` is safe here: the iframe only exists after that press.
 */
const embedUrl = computed(() => {
  if (props.media.kind !== "youtube" || !videoId.value) return null;
  const start = props.media.start > 0 ? `&start=${props.media.start}` : "";
  return `https://www.youtube-nocookie.com/embed/${videoId.value}?rel=0&autoplay=1${start}`;
});

/**
 * The two 480x270 assets are never shown full-bleed — at row width they would
 * be upscaled and visibly soft. Framing them smaller keeps them near their
 * native resolution. The cut-off sits below the 800px work photos: a row's
 * media column is about 550 CSS px wide, so those are never upscaled, and
 * insetting them would shrink them to thumbnails inside the two-up grid.
 */
const isLowResolution = computed(() => !!image.value && image.value.width < 640);

/**
 * Arena's asset is a portrait poster; every other image is landscape. Left at
 * w-full it would tower over its row, so a portrait image is height-capped and
 * centred to read as a framed poster rather than a broken layout.
 */
const isPortrait = computed(() => !!image.value && image.value.height > image.value.width);
</script>

<template>
  <!-- Every slot is captioned. Clips cut from the same broadcast VOD share one
       YouTube thumbnail, so without a visible label they are indistinguishable
       until played. -->
  <figure v-if="image" class="flex flex-col gap-2">
    <div :class="[isLowResolution ? 'lg:px-12' : '', isPortrait ? 'flex justify-center' : '']">
      <img
        :src="image.src"
        :alt="image.alt"
        :width="image.width"
        :height="image.height"
        loading="lazy"
        decoding="async"
        class="border-hairline bg-page rounded-xl border object-cover shadow-sm"
        :class="isPortrait ? 'max-h-[520px] w-auto' : 'w-full'"
      />
    </div>
    <figcaption class="text-txt-muted font-mono text-[11px] leading-snug">
      {{ media.label }}
    </figcaption>
  </figure>

  <figure v-else-if="embedUrl" class="flex flex-col gap-2">
    <div class="bg-page border-hairline aspect-video overflow-hidden rounded-xl border shadow-sm">
      <button
        v-if="!started"
        type="button"
        :aria-label="`Play video: ${media.label}`"
        class="group relative block h-full w-full"
        @click="started = true"
      >
        <!-- Letterboxed 4:3; object-cover crops the bars off. -->
        <img
          :src="thumbnailUrl ?? undefined"
          alt=""
          width="640"
          height="480"
          loading="lazy"
          decoding="async"
          class="h-full w-full object-cover"
        />
        <span
          aria-hidden="true"
          class="bg-page/85 text-txt-primary group-hover:bg-accent group-hover:text-page absolute inset-0 m-auto flex size-14 items-center justify-center rounded-full ps-1 text-lg shadow-sm transition-colors"
        >
          ▶
        </span>
      </button>
      <iframe
        v-else
        :src="embedUrl"
        :title="media.label"
        allow="
          accelerometer;
          autoplay;
          clipboard-write;
          encrypted-media;
          gyroscope;
          picture-in-picture;
          web-share;
        "
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
        class="h-full w-full"
      />
    </div>
    <figcaption class="text-txt-muted font-mono text-[11px] leading-snug">
      {{ media.label }}
    </figcaption>
  </figure>

  <!-- Source not supplied yet: a labelled slot, listed in MEDIA_TODO.md. -->
  <div
    v-else
    role="img"
    :aria-label="`${media.label} (coming soon)`"
    class="bg-txt-muted/10 border-hairline-strong flex aspect-video flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-6 text-center"
  >
    <span class="text-txt-muted font-mono text-[10px] tracking-[0.18em] uppercase">
      {{ media.kind === "youtube" ? "Video" : "Photo" }} · Coming soon
    </span>
    <span class="font-display text-txt-secondary text-sm font-medium">
      {{ media.label }}
    </span>
  </div>
</template>
