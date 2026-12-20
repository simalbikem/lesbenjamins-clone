<script setup lang="ts">
/** Atom: small label such as "New", "Sale" or "Sold out". */
withDefaults(defineProps<{ variant?: 'default' | 'sale' | 'new' | 'muted' }>(), { variant: 'default' })
</script>

<template>
  <span class="app-badge" :class="`app-badge--${variant}`"><slot /></span>
</template>

<style scoped>
.app-badge { display: inline-block; padding: 3px 8px; font-size: 13px; font-weight: 600; background: var(--color-accent); color: #fff; }
/* Card labels are quiet grey text; the light backing keeps them readable on dark photos. */
.app-badge--sale, .app-badge--new, .app-badge--muted { padding: 1px 7px; background: rgba(255, 255, 255, 0.82); color: #5c5c5c; font-weight: 400; }
</style>
