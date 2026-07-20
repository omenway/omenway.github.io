<script setup lang="ts">
import type { Project } from "#shared/types/project";

defineProps<{ project: Project }>();
</script>

<template>
  <article
    class="border-hairline bg-surface hover:border-hairline-strong group flex flex-col overflow-hidden rounded-xl border transition-colors"
  >
    <div class="bg-page aspect-video overflow-hidden">
      <img
        v-if="project.image"
        :src="project.image.src"
        :alt="project.image.alt"
        :width="project.image.width"
        :height="project.image.height"
        loading="lazy"
        decoding="async"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />
      <!-- No image is a designed state, not a missing one. -->
      <div
        v-else
        class="border-hairline flex h-full w-full items-center justify-center border-b"
      >
        <span
          class="text-txt-muted font-mono text-[10px] tracking-[0.18em] uppercase"
        >
          {{ project.year }}
        </span>
      </div>
    </div>

    <div class="flex flex-1 flex-col gap-3 p-5">
      <p class="text-accent font-mono text-[10px] tracking-[0.14em] uppercase">
        {{ project.kicker }}
      </p>

      <h3 class="font-display text-lg leading-snug font-semibold">
        {{ project.title }}
      </h3>

      <p class="text-txt-secondary flex-1 text-sm leading-relaxed">
        {{ project.description }}
      </p>

      <ul class="flex flex-wrap gap-1.5 pt-1">
        <li v-for="item in project.stack.slice(0, 4)" :key="item">
          <BasePill :label="item" />
        </li>
      </ul>

      <a
        v-if="project.link"
        :href="project.link.href"
        target="_blank"
        rel="noopener noreferrer"
        class="text-txt-primary hover:text-accent mt-1 inline-flex items-center gap-1 text-sm font-medium transition-colors"
      >
        {{ project.link.label }}
        <span aria-hidden="true">→</span>
      </a>
    </div>
  </article>
</template>
