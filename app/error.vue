<script setup lang="ts">
import type { NuxtError } from "#app";
import { site } from "~/data/site";

const props = defineProps<{ error: NuxtError }>();

const isNotFound = computed(() => props.error?.statusCode === 404);

const heading = computed(() =>
  isNotFound.value ? "Page not found" : "Something went wrong",
);

const body = computed(() =>
  isNotFound.value
    ? "That URL does not exist. It may have been renamed, or the link that brought you here may be out of date."
    : "An unexpected error occurred. Try again, or head back to the homepage.",
);

useHead({
  title: `${heading.value} — ${site.name}`,
  meta: [{ name: "robots", content: "noindex" }],
});
</script>

<template>
  <LayoutErrorState
    :code="error?.statusCode ?? 500"
    :heading="heading"
    :body="body"
  />
</template>
