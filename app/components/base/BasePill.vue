<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string;
    /** Renders as a <button> when true, a static <span> otherwise. */
    interactive?: boolean;
    active?: boolean;
  }>(),
  { interactive: false, active: false },
);
</script>

<template>
  <component
    :is="interactive ? 'button' : 'span'"
    :type="interactive ? 'button' : undefined"
    :aria-pressed="interactive ? active : undefined"
    class="inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs whitespace-nowrap transition-colors"
    :class="[
      active
        ? 'border-accent bg-accent-soft text-accent'
        : 'border-hairline text-txt-secondary',
      interactive && !active ? 'hover:border-hairline-strong hover:text-txt-primary' : '',
      interactive ? 'cursor-pointer' : '',
    ]"
  >
    {{ label }}
  </component>
</template>
