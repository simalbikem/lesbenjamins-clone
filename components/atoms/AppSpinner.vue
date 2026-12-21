<script setup lang="ts">
/** Atom: loading spinner. */
withDefaults(defineProps<{ size?: number; label?: string }>(), { size: 24, label: 'Yükleniyor' })
</script>

<template>
  <span class="app-spinner" role="status" :style="{ width: `${size}px`, height: `${size}px` }">
    <span class="visually-hidden">{{ label }}</span>
  </span>
</template>

<style scoped>
.app-spinner {
  display: inline-block; border: 2px solid var(--color-border); border-top-color: var(--color-accent);
  border-radius: 50%; animation: spin 0.8s linear infinite;
}
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
