<script setup lang="ts">
import { site } from "~/data/site";
</script>

<template>
  <header
    class="border-hairline bg-page/85 sticky top-0 z-50 border-b backdrop-blur-md"
  >
    <div
      class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6"
    >
      <NuxtLink
        to="/"
        class="font-display text-txt-primary shrink-0 text-sm font-semibold tracking-tight whitespace-nowrap sm:text-base"
      >
        {{ site.name }}
      </NuxtLink>

      <nav aria-label="Primary">
        <ul class="flex items-center gap-1">
          <li v-for="item in site.nav" :key="item.to">
            <NuxtLink
              :to="item.to"
              class="text-txt-secondary hover:text-txt-primary rounded-full px-3 py-2 text-sm transition-colors"
              active-class="text-txt-primary"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
