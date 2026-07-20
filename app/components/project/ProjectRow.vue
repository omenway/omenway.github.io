<script setup lang="ts">
import type { Project } from "#shared/types/project";

const props = withDefaults(
  defineProps<{
    project: Project;
    reversed?: boolean;
  }>(),
  { reversed: false },
);

/**
 * The two 480x270 assets are never shown full-bleed — at row width they would
 * be upscaled roughly 3x and visibly soft. Framing them smaller keeps every
 * image below its native resolution.
 */
const isLowResolution = computed(
  () => !!props.project.image && props.project.image.width < 1000,
);
</script>

<template>
  <article
    class="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
    :class="reversed ? 'lg:[&>*:first-child]:order-2' : ''"
  >
    <div class="flex flex-col gap-4">
      <div class="flex items-center gap-3">
        <h3 class="font-display text-2xl leading-tight font-semibold sm:text-3xl">
          {{ project.title }}
        </h3>
        <BasePill :label="String(project.year)" />
      </div>

      <p class="text-accent font-mono text-[11px] tracking-[0.14em] uppercase">
        {{ project.kicker }}
      </p>

      <p class="text-txt-secondary leading-relaxed">
        {{ project.description }}
      </p>

      <ul class="flex flex-wrap gap-1.5">
        <li v-for="item in project.stack" :key="item">
          <BasePill :label="item" />
        </li>
      </ul>

      <p class="text-txt-secondary border-hairline border-l-2 pl-4 text-sm italic">
        <span class="text-txt-primary font-medium not-italic">System focus:</span>
        {{ project.systemFocus }}
      </p>

      <a
        v-if="project.link"
        :href="project.link.href"
        target="_blank"
        rel="noopener noreferrer"
        class="text-txt-primary hover:text-accent inline-flex w-fit items-center gap-1 font-medium transition-colors"
      >
        {{ project.link.label }}
        <span aria-hidden="true">→</span>
      </a>
      <p v-else class="text-txt-muted font-mono text-xs">
        Internal project — no public link.
      </p>
    </div>

    <div v-if="project.image" :class="isLowResolution ? 'lg:px-12' : ''">
      <img
        :src="project.image.src"
        :alt="project.image.alt"
        :width="project.image.width"
        :height="project.image.height"
        loading="lazy"
        decoding="async"
        class="border-hairline bg-page w-full rounded-xl border object-cover shadow-sm"
      />
    </div>

    <!-- Arena: typographic panel rather than an empty image slot. -->
    <div
      v-else
      class="border-hairline bg-surface flex aspect-video items-center justify-center rounded-xl border"
    >
      <ul class="flex flex-col items-center gap-2">
        <li
          v-for="item in project.stack.slice(0, 4)"
          :key="item"
          class="font-display text-txt-muted text-xl font-medium"
        >
          {{ item }}
        </li>
      </ul>
    </div>
  </article>
</template>
