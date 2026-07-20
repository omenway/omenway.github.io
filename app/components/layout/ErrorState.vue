<script setup lang="ts">
withDefaults(
  defineProps<{
    code: number;
    heading: string;
    body: string;
  }>(),
  {},
);
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <LayoutSiteHeader />

    <main class="mx-auto flex w-full max-w-6xl flex-1 items-center px-6 py-24">
      <div class="flex flex-col gap-6">
        <p class="text-accent font-mono text-sm tracking-[0.14em]">{{ code }}</p>

        <h1
          class="font-display max-w-2xl text-4xl leading-tight font-semibold tracking-tight sm:text-5xl"
        >
          {{ heading }}
        </h1>

        <p class="text-txt-secondary max-w-lg leading-relaxed">{{ body }}</p>

        <div class="flex flex-wrap gap-3 pt-2">
          <NuxtLink
            to="/"
            class="bg-txt-primary text-surface inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
          >
            Back home
            <span aria-hidden="true">→</span>
          </NuxtLink>
          <NuxtLink
            to="/projects"
            class="border-hairline hover:border-hairline-strong inline-flex items-center rounded-full border px-5 py-2.5 text-sm font-medium transition-colors"
          >
            View projects
          </NuxtLink>
        </div>
      </div>
    </main>

    <LayoutSiteFooter />
  </div>
</template>
