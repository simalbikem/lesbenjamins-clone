<script setup lang="ts">
/** Atom: lazy loaded image with fixed aspect ratio to avoid layout shift. */
withDefaults(defineProps<{ src: string; alt: string; ratio?: string; eager?: boolean }>(), {
  ratio: '3 / 4',
  eager: false,
})
</script>

<template>
  <span class="app-image" :style="{ aspectRatio: ratio }">
    <img :src="src" :alt="alt" :loading="eager ? 'eager' : 'lazy'" decoding="async" class="app-image__img">
  </span>
</template>

<style scoped>
.app-image { display: block; overflow: hidden; background: #f3f3f3; }
.app-image__img { width: 100%; height: 100%; object-fit: cover; }
</style>
