<script setup lang="ts">
import type { Project } from "#shared/types/project";

const props = withDefaults(
  defineProps<{
    project: Project;
    reversed?: boolean;
  }>(),
  { reversed: false },
);

const leadMedia = computed(() => props.project.media[0] ?? null);
const extraMedia = computed(() => props.project.media.slice(1));
const linkIsInternal = computed(() => props.project.link?.href.startsWith("/") ?? false);
</script>

<template>
  <!-- grid-cols-1 (minmax(0, 1fr)) rather than the implicit auto column: an
       aspect-ratio placeholder's content-based minimum would otherwise widen the
       track past the viewport on narrow phones. -->
  <article
    class="grid grid-cols-1 gap-8 lg:gap-14"
    :class="[
      // Centring text against a stack of several clips leaves it floating
      // mid-column, far from the heading's natural reading position.
      extraMedia.length > 0 ? 'items-start' : 'items-center',
      // A text-only credit takes the full row instead of leaving an empty half.
      leadMedia ? 'lg:grid-cols-2' : 'max-w-3xl',
      reversed ? 'lg:[&>*:first-child]:order-2' : '',
      project.signature ? 'border-accent bg-accent-soft rounded-2xl border p-6 sm:p-10' : '',
    ]"
  >
    <div class="flex flex-col gap-4">
      <p
        v-if="project.signature"
        class="bg-surface text-accent w-fit rounded-full px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] uppercase"
      >
        Signature project
      </p>

      <div class="flex items-center gap-3">
        <h3 class="font-display text-2xl leading-tight font-semibold sm:text-3xl">
          {{ project.title }}
        </h3>
        <BasePill v-if="project.year" :label="String(project.year)" />
      </div>

      <p
        v-if="project.kicker"
        class="text-accent font-mono text-[11px] tracking-[0.14em] uppercase"
      >
        {{ project.kicker }}
      </p>

      <p v-if="project.role" class="text-txt-primary">
        <span class="font-medium">My role:</span> {{ project.role }}
      </p>

      <p v-if="project.description" class="text-txt-secondary leading-relaxed">
        {{ project.description }}
      </p>

      <ul class="flex flex-wrap gap-1.5">
        <li v-for="item in project.tags" :key="item">
          <BasePill :label="item" />
        </li>
      </ul>

      <p
        v-if="project.systemFocus"
        class="text-txt-secondary border-hairline border-l-2 pl-4 text-sm italic"
      >
        <span class="text-txt-primary font-medium not-italic">System focus:</span>
        {{ project.systemFocus }}
      </p>

      <!-- A site path (a case study) stays in the tab; anything else opens a new one. -->
      <NuxtLink
        v-if="project.link"
        :to="project.link.href"
        :target="linkIsInternal ? undefined : '_blank'"
        :rel="linkIsInternal ? undefined : 'noopener noreferrer'"
        class="text-txt-primary hover:text-accent inline-flex w-fit items-center gap-1 font-medium transition-colors"
      >
        {{ project.link.label }}
        <span aria-hidden="true">→</span>
      </NuxtLink>
    </div>

    <div v-if="leadMedia" class="flex flex-col gap-3">
      <ProjectMediaSlot :media="leadMedia" />

      <!-- Two per row; an odd last slot spans the full width rather than sitting
           in half a row. -->
      <div
        v-if="extraMedia.length > 0"
        class="grid gap-3 sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2"
      >
        <ProjectMediaSlot
          v-for="(media, index) in extraMedia"
          :key="`${project.slug}-media-${index}`"
          :media="media"
        />
      </div>
    </div>
  </article>
</template>
