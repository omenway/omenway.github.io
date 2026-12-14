<script setup lang="ts">
import type { HighlightItem } from "#shared/types/project";

defineProps<{ highlights: HighlightItem[] }>();

const track = useTemplateRef<HTMLUListElement>("track");

/** Card and clip elements by position, filled by the function refs in the template. */
const cards: HTMLElement[] = [];
const videos: HTMLVideoElement[][] = [];

function setCard(element: unknown, card: number) {
  if (element instanceof HTMLElement) cards[card] = element;
}

function setVideo(element: unknown, card: number, clip: number) {
  if (element instanceof HTMLVideoElement) (videos[card] ??= [])[clip] = element;
}

/**
 * Whether the clips may play. Off from the start for visitors who asked their
 * OS for reduced motion; they still get the posters and can opt in. The toggle
 * is also what satisfies WCAG 2.2.2: anything moving for more than 5 s needs a
 * way to stop it.
 */
const playing = ref(true);
const reducedMotion = ref(false);

/**
 * Whose turn it is. One clip plays at a time: a card plays its clips in order,
 * then hands over to the next card on screen. Every other card rests on its
 * first clip.
 */
const turn = ref({ card: 0, clip: 0 });

/** Cards at least half on screen. The turn only passes between these. */
const onScreen = new Set<number>();
let observer: IntersectionObserver | null = null;

function shownClip(card: number) {
  return turn.value.card === card ? turn.value.clip : 0;
}

function sync() {
  videos.forEach((clips, card) => {
    clips.forEach((video, clip) => {
      const active = turn.value.card === card && turn.value.clip === clip;
      if (active && playing.value && onScreen.has(card)) {
        // Rejects with AbortError when a pause lands before playback starts, and
        // with NotAllowedError if the browser blocks autoplay. Either way the
        // poster stays up, which is the right fallback.
        video.play().catch(() => {});
        return;
      }
      video.pause();
      // Rewound so the clip starts from its first frame on its next turn.
      if (!active && video.currentTime !== 0) video.currentTime = 0;
    });
  });
}

/** The next card on screen after `from`, wrapping round; `from` itself if it is the only one. */
function nextCard(from: number) {
  for (let offset = 1; offset <= cards.length; offset++) {
    const card = (from + offset) % cards.length;
    if (onScreen.has(card)) return card;
  }
  return from;
}

function onEnded(card: number, clip: number, clipCount: number) {
  turn.value = clip + 1 < clipCount ? { card, clip: clip + 1 } : { card: nextCard(card), clip: 0 };
}

onMounted(() => {
  reducedMotion.value = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  playing.value = !reducedMotion.value;

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const card = cards.indexOf(entry.target as HTMLElement);
        if (entry.isIntersecting) onScreen.add(card);
        else onScreen.delete(card);
      }
      // The playing card scrolled away: the first card still on screen takes over.
      if (!onScreen.has(turn.value.card) && onScreen.size > 0) {
        turn.value = { card: Math.min(...onScreen), clip: 0 };
      } else {
        sync();
      }
    },
    { threshold: 0.5 },
  );
  for (const card of cards) observer.observe(card);
});

onBeforeUnmount(() => observer?.disconnect());

watch([turn, playing], sync);

/** Moves by one card, so the snap lands cleanly on the next one. */
function step(direction: 1 | -1) {
  const element = track.value;
  const card = element?.firstElementChild as HTMLElement | null;
  if (!element || !card) return;
  const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
  element.scrollBy({
    left: direction * (card.offsetWidth + gap),
    behavior: reducedMotion.value ? "auto" : "smooth",
  });
}
</script>

<template>
  <div>
    <ul
      ref="track"
      class="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <li
        v-for="(item, cardIndex) in highlights"
        :key="item.title"
        :ref="(element) => setCard(element, cardIndex)"
        class="w-[85%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
      >
        <NuxtLink
          :to="item.href"
          class="group bg-surface flex h-full flex-col overflow-hidden rounded-xl border transition-colors"
          :class="item.signature ? 'border-accent' : 'border-hairline hover:border-hairline-strong'"
        >
          <div class="bg-page relative aspect-video overflow-hidden">
            <!-- Decorative: the caption below names what each clip shows. Only the
                 playing card's clips preload; the rest wait for their turn. -->
            <video
              v-for="(clip, clipIndex) in item.clips"
              :key="clip.name"
              :ref="(element) => setVideo(element, cardIndex, clipIndex)"
              :poster="clip.poster"
              muted
              playsinline
              :preload="turn.card === cardIndex ? 'auto' : 'none'"
              disablepictureinpicture
              aria-hidden="true"
              class="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-500 group-hover:scale-[1.02]"
              :class="shownClip(cardIndex) === clipIndex ? 'opacity-100' : 'opacity-0'"
              @ended="onEnded(cardIndex, clipIndex, item.clips.length)"
            >
              <source :src="clip.video" type="video/mp4" />
            </video>
          </div>

          <!-- Each clip's lines are stacked in one grid cell, so the card keeps the
               height of its longest caption and nothing shifts as clips change. -->
          <div class="flex flex-col gap-1.5 p-5">
            <div class="grid">
              <p
                v-for="(clip, clipIndex) in item.clips"
                :key="clip.name"
                class="text-accent font-mono text-[10px] tracking-[0.14em] uppercase transition-opacity duration-500 [grid-area:1/1]"
                :class="shownClip(cardIndex) === clipIndex ? 'opacity-100' : 'opacity-0'"
              >
                {{ clip.event }}
              </p>
            </div>
            <h3 class="font-display text-lg leading-snug font-semibold">
              {{ item.title }}
            </h3>
            <div class="grid">
              <p
                v-for="(clip, clipIndex) in item.clips"
                :key="clip.name"
                class="text-txt-secondary text-sm transition-opacity duration-500 [grid-area:1/1]"
                :class="shownClip(cardIndex) === clipIndex ? 'opacity-100' : 'opacity-0'"
              >
                {{ clip.skill }}
              </p>
            </div>
          </div>
        </NuxtLink>
      </li>
    </ul>

    <div class="mt-6 flex items-center justify-between gap-4">
      <button
        type="button"
        class="border-hairline hover:border-hairline-strong text-txt-secondary inline-flex min-h-11 items-center gap-2 rounded-full border px-4 font-mono text-xs tracking-[0.14em] uppercase transition-colors"
        @click="playing = !playing"
      >
        <span aria-hidden="true">{{ playing ? "❚❚" : "▶" }}</span>
        {{ playing ? "Pause" : "Play" }}
      </button>

      <div class="flex items-center gap-4">
        <!-- Page-level links sit in the same row as the controls. -->
        <slot />

        <!-- All three cards fit from lg up, so the arrows only show in between. -->
        <div class="hidden gap-2 sm:flex lg:hidden">
          <button
            type="button"
            aria-label="Previous highlight"
            class="border-hairline hover:border-hairline-strong inline-flex size-11 items-center justify-center rounded-full border transition-colors"
            @click="step(-1)"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            aria-label="Next highlight"
            class="border-hairline hover:border-hairline-strong inline-flex size-11 items-center justify-center rounded-full border transition-colors"
            @click="step(1)"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
