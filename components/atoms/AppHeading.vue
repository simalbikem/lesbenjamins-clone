<script setup lang="ts">
/** Atom: heading with a configurable level. */
withDefaults(defineProps<{ level?: 1 | 2 | 3 | 4; size?: 'sm' | 'md' | 'lg' | 'xl' }>(), { level: 2, size: 'md' })
</script>

<template>
  <component :is="`h${level}`" class="app-heading" :class="`app-heading--${size}`"><slot /></component>
</template>

<style scoped>
.app-heading { margin: 0; font-family: var(--font-heading); font-weight: 500; letter-spacing: -0.015em; line-height: 1.15; }
.app-heading--sm { font-size: 17px; }
.app-heading--md { font-size: 26px; }
.app-heading--lg { font-size: 34px; }
.app-heading--xl { font-size: clamp(34px, 4.4vw, 52px); }
</style>
