<script setup lang="ts">
import { highlights } from "~/data/highlights";
import { site } from "~/data/site";

useSeo({
  title: `${site.name} — ${site.role}`,
  description:
    "Live broadcast and event production based in Giza, Egypt: producing, screen direction and vision mixing, observing and replay, and the graphics and automation behind the show.",
});
</script>

<template>
  <div class="mx-auto max-w-6xl px-6">
    <section class="grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
      <div class="flex flex-col gap-6">
        <p
          class="border-hairline text-txt-secondary w-fit rounded-full border px-3 py-1 font-mono text-xs"
        >
          {{ site.location }}
        </p>

        <h1 class="font-display text-4xl leading-[1.05] font-semibold tracking-tight sm:text-6xl">
          I build and run
          <span class="text-accent">live</span> shows.
        </h1>

        <p class="text-txt-secondary font-mono text-xs leading-relaxed">
          {{ site.disciplines }}
        </p>

        <p class="text-txt-secondary max-w-lg text-lg leading-relaxed">
          Live broadcast and event production based in Giza, Egypt, with credits across MPL MENA,
          Road to VCL, Red Bull and Samsung events, from esports broadcasts and opening ceremonies,
          including ESS 25 with 10,000+ attendees, to a 1,000-person Grand Finals watch party. I
          also build and operate the vMix shows, data-driven graphics and player-cam automation
          behind them.
        </p>

        <div class="flex flex-wrap gap-3 pt-2">
          <NuxtLink
            to="/projects"
            class="bg-txt-primary text-surface inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
          >
            View work
            <span aria-hidden="true">→</span>
          </NuxtLink>
          <a
            :href="site.cvPath"
            download
            class="border-hairline hover:border-hairline-strong inline-flex items-center rounded-full border px-5 py-2.5 text-sm font-medium transition-colors"
          >
            Download CV
          </a>
        </div>
      </div>

      <div class="border-hairline overflow-hidden rounded-2xl border">
        <img
          src="/images/portrait.webp"
          alt="Marwan Shbeeb at a live production desk, working across multiple broadcast monitors"
          width="1200"
          height="800"
          fetchpriority="high"
          class="h-full w-full object-cover"
        />
      </div>
    </section>

    <BaseSection eyebrow="Highlights" class="pb-16">
      <ProjectHighlightRoll :highlights="highlights">
        <NuxtLink
          to="/projects"
          class="text-txt-primary hover:text-accent inline-flex items-center gap-1 font-medium transition-colors"
        >
          All work
          <span aria-hidden="true">→</span>
        </NuxtLink>
      </ProjectHighlightRoll>
    </BaseSection>

    <BaseSection eyebrow="About" class="py-16">
      <h2 class="font-display max-w-3xl text-3xl leading-tight font-semibold sm:text-4xl">
        Most of my work happens while people are watching.
      </h2>
      <p class="text-txt-secondary mt-6 max-w-2xl leading-relaxed">
        From the observer seat, the replay machine, the FOH desk, or the producer's chair. Because
        I've worked most seats in the gallery, I also build tools for the people in them: HUDs,
        data pipelines and automation that keep a show running when the feed drops, the request
        retries, or the data arrives malformed halfway through a show.
      </p>
    </BaseSection>

    <BaseSection eyebrow="Worked directly with" class="py-16">
      <ul class="border-hairline grid grid-cols-2 border-t border-l sm:grid-cols-3">
        <li
          v-for="brand in site.brands"
          :key="brand.name"
          class="border-hairline flex items-center justify-center border-r border-b p-8 sm:p-12"
        >
          <!-- Height is fixed inline and width is auto, so the cell height is
               deterministic and nothing shifts as the logos load.
               In dark mode the logos are inverted (Samsung and Riot are near-
               black marks that would vanish otherwise) and stay monochrome —
               the light-mode hover-to-colour is dropped because a black wordmark
               shown in "true colour" is invisible on a dark background. -->
          <img
            :src="brand.logo"
            :alt="brand.name"
            :style="{ height: `${brand.height}px` }"
            loading="lazy"
            decoding="async"
            class="w-auto max-w-[80%] object-contain opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 dark:invert dark:hover:grayscale"
          />
        </li>
      </ul>
    </BaseSection>

    <BaseSection eyebrow="Skills">
      <div class="flex flex-col gap-6">
        <div
          v-for="group in site.skills"
          :key="group.label"
          class="grid gap-3 sm:grid-cols-[8rem_1fr] sm:gap-8"
        >
          <p class="font-display font-semibold sm:pt-1">{{ group.label }}</p>
          <ul class="flex flex-wrap gap-2">
            <li v-for="item in group.items" :key="item">
              <BasePill :label="item" />
            </li>
          </ul>
        </div>
      </div>
    </BaseSection>
  </div>
</template>
