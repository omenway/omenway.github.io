<script setup lang="ts">
withDefaults(
  defineProps<{
    eyebrow?: string;
    as?: string;
  }>(),
  { eyebrow: "", as: "section" },
);
</script>

<template>
  <component :is="as" class="reveal">
    <p
      v-if="eyebrow"
      class="text-txt-muted mb-6 font-mono text-xs tracking-[0.14em] uppercase"
    >
      {{ eyebrow }}
    </p>
    <slot />
  </component>
</template>
