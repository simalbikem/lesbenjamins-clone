<script setup lang="ts">
/** Atom: removable chip, used for active filters. */
withDefaults(defineProps<{ removable?: boolean }>(), { removable: false })
defineEmits<{ remove: [] }>()
</script>

<template>
  <span class="app-tag">
    <slot />
    <button v-if="removable" type="button" class="app-tag__remove" aria-label="Remove" @click="$emit('remove')">×</button>
  </span>
</template>

<style scoped>
.app-tag { display: inline-flex; align-items: center; gap: var(--space-2); padding: 4px 10px; border: 1px solid var(--color-border); font-size: 14px; }
.app-tag__remove { border: 0; background: none; cursor: pointer; font-size: 16px; line-height: 1; padding: 0; }
</style>
