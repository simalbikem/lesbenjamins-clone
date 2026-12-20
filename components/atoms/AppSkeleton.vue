<script setup lang="ts">
/** Atom: shimmering placeholder block for loading states. */
withDefaults(defineProps<{ width?: string; height?: string; ratio?: string }>(), {
  width: '100%',
  height: '16px',
  ratio: undefined,
})
</script>

<template>
  <span
    class="app-skeleton"
    aria-hidden="true"
    :style="{ width, height: ratio ? 'auto' : height, aspectRatio: ratio }"
  />
</template>

<style scoped>
.app-skeleton {
  display: block; background: linear-gradient(90deg, #f0f0f0 25%, #e6e6e6 50%, #f0f0f0 75%);
  background-size: 200% 100%; animation: shimmer 1.2s infinite;
}
@keyframes shimmer { to { background-position: -200% 0; } }
</style>
