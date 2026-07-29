<script setup lang="ts">
import { site } from "~/data/site";

const { theme, toggle } = useTheme();
</script>

<template>
  <header
    class="border-hairline bg-page/85 sticky top-0 z-50 border-b backdrop-blur-md"
  >
    <div
      class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-6 sm:px-6"
    >
      <NuxtLink
        to="/"
        class="font-display text-txt-primary flex min-h-11 shrink-0 items-center text-sm font-semibold tracking-tight whitespace-nowrap sm:text-base"
      >
        {{ site.name }}
      </NuxtLink>

      <div class="flex items-center gap-0.5 sm:gap-1">
        <nav aria-label="Primary">
          <ul class="flex items-center gap-0.5 sm:gap-1">
            <li v-for="item in site.nav" :key="item.to">
              <NuxtLink
                :to="item.to"
                class="text-txt-secondary hover:text-txt-primary flex min-h-11 items-center rounded-full px-2 text-[13px] transition-colors sm:px-3 sm:text-sm"
                active-class="text-txt-primary"
              >
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          class="text-txt-secondary hover:text-txt-primary hover:border-hairline-strong border-hairline ms-0.5 flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors sm:ms-1 sm:size-9"
          :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
          :aria-pressed="theme === 'dark'"
          @click="toggle"
        >
          <!-- Sun shows in dark mode (click for light); moon in light mode. -->
          <svg
            v-if="theme === 'dark'"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-4"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path
              d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
            />
          </svg>
          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-4"
            aria-hidden="true"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>
