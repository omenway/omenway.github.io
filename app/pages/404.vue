<script setup lang="ts">
import { site } from "~/data/site";

/**
 * A real route, not the error handler.
 *
 * GitHub Pages serves 404.html for every unmatched URL, and Nitro will not write
 * output for a route that returns a 404 status — so the error page cannot be
 * prerendered directly. This page renders the same UI with a 200, gets built to
 * 404/index.html, and scripts/fix-404.mjs moves it into place as 404.html.
 *
 * app/error.vue still handles genuine runtime errors; both share ErrorState.
 */
definePageMeta({ layout: false });

useHead({
  title: `Page not found — ${site.name}`,
  meta: [{ name: "robots", content: "noindex" }],
});
</script>

<template>
  <LayoutErrorState
    :code="404"
    heading="Page not found"
    body="That URL does not exist. It may have been renamed, or the link that brought you here may be out of date."
  />
</template>
