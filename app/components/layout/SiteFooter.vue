<script setup lang="ts">
import { site } from "~/data/site";

const year = new Date().getFullYear();
</script>

<template>
  <footer class="border-hairline mt-16 border-t">
    <div
      class="mx-auto flex max-w-6xl flex-col px-6 py-10 sm:flex-row sm:items-start sm:justify-between"
    >
      <div>
        <p class="text-txt-muted font-mono text-xs tracking-[0.14em] uppercase">
          {{ site.fullName }}
        </p>
        <a
          :href="`mailto:${site.email}`"
          class="text-accent mt-1 flex min-h-11 w-fit items-center text-sm hover:underline sm:mt-2 sm:min-h-0"
        >
          {{ site.email }}
        </a>
      </div>

      <ul class="flex gap-6 text-sm sm:flex-col sm:gap-1 sm:text-left">
        <li>
          <a
            :href="site.links.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="text-txt-secondary hover:text-txt-primary flex min-h-11 items-center transition-colors sm:min-h-0"
          >
            LinkedIn
          </a>
        </li>
        <li>
          <a
            :href="site.links.github"
            target="_blank"
            rel="noopener noreferrer"
            class="text-txt-secondary hover:text-txt-primary flex min-h-11 items-center transition-colors sm:min-h-0"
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
