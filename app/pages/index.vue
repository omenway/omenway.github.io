<script setup lang="ts">
import { featuredProjects } from "~/data/projects";
import { site } from "~/data/site";

useHead({
  title: `${site.name} — ${site.role}`,
  meta: [{ name: "description", content: site.tagline }],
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

        <h1
          class="font-display text-4xl leading-[1.05] font-semibold tracking-tight sm:text-6xl"
        >
          I build interfaces that hold up
          <span class="text-accent">live</span>.
        </h1>

        <p class="text-txt-secondary max-w-lg text-lg leading-relaxed">
          Frontend developer working across realtime broadcast graphics and
          production web applications — overlays that render in front of a live
          audience, and platforms that take money on event day.
        </p>

        <div class="flex flex-wrap gap-3 pt-2">
          <NuxtLink
            to="/projects"
            class="bg-txt-primary text-surface inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
          >
            View work
            <span aria-hidden="true">→</span>
          </NuxtLink>
          <NuxtLink
            to="/about"
            class="border-hairline hover:border-hairline-strong inline-flex items-center rounded-full border px-5 py-2.5 text-sm font-medium transition-colors"
          >
            About me
          </NuxtLink>
        </div>
      </div>

      <div class="border-hairline overflow-hidden rounded-2xl border">
        <img
          src="/images/portrait.webp"
          alt="Marwan Shbeeb at a live production desk, working across multiple broadcast monitors"
          width="2000"
          height="1333"
          fetchpriority="high"
          class="h-full w-full object-cover"
        />
      </div>
    </section>

    <BaseSection eyebrow="About" class="py-16">
      <h2
        class="font-display max-w-3xl text-3xl leading-tight font-semibold sm:text-4xl"
      >
        Most of my work has one thing in common: it runs while people are
        watching.
      </h2>
      <p class="text-txt-secondary mt-6 max-w-2xl leading-relaxed">
        Broadcast overlays fail in public, and event platforms fail on the one
        day they matter. That shapes how I build — I care about what happens
        when the feed drops, the request retries, or the data arrives malformed
        halfway through a show.
      </p>
    </BaseSection>

    <BaseSection eyebrow="Selected work" class="py-16">
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ProjectCard
          v-for="project in featuredProjects"
          :key="project.slug"
          :project="project"
        />
      </div>

      <NuxtLink
        to="/projects"
        class="text-txt-primary hover:text-accent mt-10 inline-flex items-center gap-1 font-medium transition-colors"
      >
        All projects
        <span aria-hidden="true">→</span>
      </NuxtLink>
    </BaseSection>

    <BaseSection eyebrow="Tech" class="py-16">
      <ul class="flex flex-wrap gap-2">
        <li v-for="item in site.tech" :key="item">
          <BasePill :label="item" />
        </li>
      </ul>
    </BaseSection>
  </div>
</template>
