<script setup lang="ts">
import { projectsByDiscipline } from "~/data/projects";
import { site } from "~/data/site";

useSeo({
  title: `Work — ${site.name}`,
  description:
    "Live broadcast and event production credits grouped by discipline: screen direction, observing and replay, producing, graphics and technical operations, creative and software.",
});
</script>

<template>
  <div class="mx-auto max-w-6xl px-6">
    <section class="py-16 lg:py-24">
      <h1 class="font-display text-4xl leading-tight font-semibold tracking-tight sm:text-6xl">
        Work
      </h1>
      <p class="text-txt-secondary mt-5 max-w-2xl text-lg leading-relaxed">
        Credits across live broadcast and event production, grouped by the seat I worked, with the
        software I've built along the way at the end.
      </p>
    </section>

    <div class="flex flex-col gap-24 pb-16">
      <BaseSection
        v-for="group in projectsByDiscipline"
        :id="group.value"
        :key="group.value"
        class="scroll-mt-20"
      >
        <h2
          class="font-display border-hairline mb-12 border-b pb-4 text-xl font-semibold tracking-tight sm:text-2xl"
        >
          {{ group.label }}
        </h2>

        <div class="flex flex-col gap-24">
          <ProjectRow
            v-for="(project, index) in group.projects"
            :key="project.slug"
            :project="project"
            :reversed="index % 2 === 1"
          />
        </div>
      </BaseSection>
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
