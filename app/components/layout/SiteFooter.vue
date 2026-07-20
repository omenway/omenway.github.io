<script setup lang="ts">
import { site } from "~/data/site";

const year = new Date().getFullYear();
</script>

<template>
  <footer class="border-hairline mt-32 border-t">
    <div
      class="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 sm:flex-row sm:items-start sm:justify-between"
    >
      <div>
        <p
          class="text-txt-muted font-mono text-xs tracking-[0.14em] uppercase"
        >
          {{ site.fullName }}
        </p>
        <a
          :href="`mailto:${site.email}`"
          class="text-accent mt-2 inline-block text-sm hover:underline"
        >
          {{ site.email }}
        </a>
      </div>

      <ul class="flex gap-6 text-sm sm:flex-col sm:gap-2 sm:text-right">
        <li>
          <a
            :href="site.links.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="text-txt-secondary hover:text-txt-primary transition-colors"
          >
            LinkedIn
          </a>
        </li>
        <li>
          <a
            :href="site.links.github"
            target="_blank"
            rel="noopener noreferrer"
            class="text-txt-secondary hover:text-txt-primary transition-colors"
          >
            GitHub
          </a>
        </li>
      </ul>
    </div>

    <div
      class="border-hairline text-txt-muted mx-auto flex max-w-6xl items-center justify-between border-t px-6 py-6 text-xs"
    >
      <span>© {{ year }} {{ site.fullName }}</span>
      <span class="font-mono">{{ site.location }}</span>
    </div>
  </footer>
</template>
