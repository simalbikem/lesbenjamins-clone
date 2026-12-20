<script setup lang="ts">
/** Atom: uppercase heading with a configurable level. */
withDefaults(defineProps<{ level?: 1 | 2 | 3 | 4; size?: 'sm' | 'md' | 'lg' | 'xl' }>(), { level: 2, size: 'md' })
</script>

<template>
  <component :is="`h${level}`" class="app-heading" :class="`app-heading--${size}`"><slot /></component>
</template>

<style scoped>
.app-heading { margin: 0; font-family: var(--font-heading); font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; }
.app-heading--sm { font-size: 13px; }
.app-heading--md { font-size: 18px; }
.app-heading--lg { font-size: 26px; }
.app-heading--xl { font-size: clamp(28px, 5vw, 48px); }
</style>
