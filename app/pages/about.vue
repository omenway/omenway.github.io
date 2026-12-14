<script setup lang="ts">
import { site } from "~/data/site";
import { workHistory } from "~/data/work-history";

useSeo({
  title: `About — ${site.name}`,
  description:
    "Live broadcast and event production: producing, screen direction, observing and replay, and the graphics and automation behind the show.",
});

const fullEntries = workHistory.filter((entry) => !entry.compact);
const compactEntries = workHistory.filter((entry) => entry.compact);
</script>

<template>
  <div class="mx-auto max-w-6xl px-6">
    <section class="py-16 lg:py-24">
      <h1
        class="font-display max-w-3xl text-4xl leading-[1.1] font-semibold tracking-tight sm:text-5xl"
      >
        From the observer seat to the producer's chair.
      </h1>

      <div class="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div class="text-txt-secondary flex flex-col gap-5 leading-relaxed">
          <p>
            I started at FWZ on the production side, first as an observer, then as Screen Director,
            running the main in-game coverage and the FOH screens to the producer and run of show.
            Since then I've cut live replays for VCL MENA, directed and vision-mixed the opening
            ceremonies at Red Bull Home Ground and ESS 25 (10,000+ attendees), and worked as
            associate producer on MPL MENA Season 10 with HERO Productions, including a 1,000-person
            Grand Finals watch party.
          </p>
          <p>
            Alongside the production work I build the tools behind it: vMix show builds, live HUDs
            and data-driven graphics, and the player-cam automation that links the observer to a
            Blackmagic ATEM.
          </p>
          <p>
            The through-line is failure modes. Having operated the systems before writing them, I
            tend to reach for the question most people leave until code review: what does this do
            when the feed drops, the request retries, or the payload arrives half-formed? Trust me,
            it happens. ALOT. more than you think.
          </p>
          <p>
            I hold a BSc in Computer Science from the Faculty of Computers and Artificial
            Intelligence, Cairo University.
          </p>
          <p>
            I'm a huge gaming geek, esports enthusiast, and a lifelong fan of interactive
            experiences, I also have a soft spot for GPU programming and real-time graphics, and I
            love to explore the intersection of art and technology in my work.
          </p>
        </div>

        <div class="border-hairline overflow-hidden rounded-2xl border">
          <img
            src="/images/about.webp"
            alt="Live broadcast control position at a Red Bull Home Ground event, facing the arena and monitor wall"
            width="1200"
            height="800"
            loading="lazy"
            decoding="async"
            class="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>

    <BaseSection eyebrow="Experience" class="py-16">
      <ol class="flex flex-col">
        <li
          v-for="entry in fullEntries"
          :key="`${entry.company}-${entry.period}`"
          class="border-hairline grid gap-2 border-t py-8 sm:grid-cols-[1fr_2fr] sm:gap-8"
        >
          <div>
            <p class="font-display font-semibold">{{ entry.role }}</p>
            <p class="text-txt-muted font-mono text-xs">{{ entry.company }}</p>
          </div>
          <div>
            <p class="text-txt-muted mb-2 font-mono text-xs">
              {{ entry.period }}
            </p>
            <p class="text-txt-secondary leading-relaxed">{{ entry.summary }}</p>
          </div>
        </li>
      </ol>
    </BaseSection>

    <BaseSection eyebrow="Earlier" class="pb-16">
      <ul class="flex flex-col gap-3">
        <li
          v-for="entry in compactEntries"
          :key="`${entry.company}-${entry.period}`"
          class="text-txt-secondary flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm"
        >
          <span class="text-txt-primary font-medium">{{ entry.role }}</span>
          <span class="text-txt-muted font-mono text-xs">
            {{ entry.company }} · {{ entry.period }}
          </span>
          <span>{{ entry.summary }}</span>
        </li>
      </ul>
    </BaseSection>
  </div>
</template>
