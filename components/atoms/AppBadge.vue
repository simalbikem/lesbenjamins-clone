<script setup lang="ts">
/** Atom: small label such as "New", "Sale" or "Sold out". */
withDefaults(defineProps<{ variant?: 'default' | 'sale' | 'new' | 'muted' }>(), { variant: 'default' })
</script>

<template>
  <span class="app-badge" :class="`app-badge--${variant}`"><slot /></span>
</template>

<style scoped>
.app-badge {
  display: inline-block; padding: 3px 8px; font-size: 10px; font-weight: 700;
  text-transform: uppercase; letter-spacing: 0.1em; background: var(--color-accent); color: #fff;
}
.app-badge--sale { background: var(--color-sale); }
.app-badge--new { background: #fff; color: var(--color-accent); border: 1px solid var(--color-accent); }
.app-badge--muted { background: #ececec; color: var(--color-muted); }
</style>
