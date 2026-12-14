<script setup lang="ts">
import { site } from "~/data/site";

useSeo({
  title: `Contact — ${site.name}`,
  description: `Get in touch with ${site.fullName}: live broadcast and event production, based in Giza and open to relocation.`,
});

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "LinkedIn", value: "in/marwan-shbeeb", href: site.links.linkedin },
  { label: "GitHub", value: "omenway", href: site.links.github },
];
</script>

<template>
  <div class="mx-auto max-w-6xl px-6">
    <section class="py-16 lg:py-24">
      <h1
        class="font-display max-w-2xl text-4xl leading-tight font-semibold tracking-tight sm:text-6xl"
      >
        Get in touch
      </h1>
      <p class="text-txt-secondary mt-5 max-w-xl text-lg leading-relaxed">
        Open to live broadcast and event production work: producing, screen direction and vision
        mixing, observing and replay, and graphics and technical operations. Based in Giza, Egypt,
        and open to relocation.
      </p>

      <a
        :href="site.cvPath"
        download
        class="bg-txt-primary text-surface mt-8 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
      >
        Download CV
        <span aria-hidden="true">↓</span>
      </a>

      <ul class="mt-12 flex flex-col">
        <li v-for="channel in channels" :key="channel.label" class="border-hairline border-t">
          <a
            :href="channel.href"
            :target="channel.label === 'Email' ? undefined : '_blank'"
            :rel="channel.label === 'Email' ? undefined : 'noopener noreferrer'"
            class="group flex items-baseline justify-between gap-6 py-6 transition-colors"
          >
            <span class="text-txt-muted font-mono text-xs tracking-[0.14em] uppercase">
              {{ channel.label }}
            </span>
            <span
              class="font-display group-hover:text-accent text-lg font-medium transition-colors sm:text-2xl"
            >
              {{ channel.value }}
            </span>
          </a>
        </li>
      </ul>
    </section>
  </div>
</template>
