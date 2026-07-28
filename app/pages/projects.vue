<script setup lang="ts">
import type { Category } from "#shared/types/project";
import { categoryFilters, projects } from "~/data/projects";
import { site } from "~/data/site";

useSeo({
  title: `Projects — ${site.name}`,
  description:
    "Selected work across broadcast graphics, realtime web platforms and interactive installations.",
});

/**
 * Local component state. There is no cross-component consumer of the active
 * filter, so a store would add indirection without adding anything.
 */
const activeFilter = ref<Category | "all">("all");

const visibleProjects = computed(() =>
  activeFilter.value === "all"
    ? projects
    : projects.filter((project) => project.categories.includes(activeFilter.value as Category)),
);
</script>

<template>
  <div class="mx-auto max-w-6xl px-6">
    <section class="py-16 lg:py-24">
      <h1 class="font-display text-4xl leading-tight font-semibold tracking-tight sm:text-6xl">
        Projects
      </h1>
      <p class="text-txt-secondary mt-5 max-w-2xl text-lg leading-relaxed">
        Selected work across broadcast graphics, realtime web platforms and interactive
        installations.
      </p>

      <div class="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        <BasePill
          v-for="filter in categoryFilters"
          :key="filter.value"
          :label="filter.label"
          interactive
          :active="activeFilter === filter.value"
          @click="activeFilter = filter.value"
        />
      </div>
    </section>

    <div class="flex flex-col gap-24 pb-16">
      <ProjectRow
        v-for="(project, index) in visibleProjects"
        :key="project.slug"
        :project="project"
        :reversed="index % 2 === 1"
      />
    </div>

    <BaseSection class="border-hairline border-t py-16">
      <p class="text-txt-secondary max-w-2xl leading-relaxed">
        Want detail I can't put on a public page, architecture decisions (totally my decisions), how
        a pipeline was wired (totally not my tech-lead's direction), what broke on show day (okay
        that would be actually me).
      </p>
      <NuxtLink
        to="/contact"
        class="text-txt-primary hover:text-accent mt-4 inline-flex items-center gap-1 font-medium transition-colors"
      >
        Get in touch
        <span aria-hidden="true">→</span>
      </NuxtLink>
    </BaseSection>
  </div>
</template>
