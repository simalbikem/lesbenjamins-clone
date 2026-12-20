<script setup lang="ts">
/** Molecule: message shown when a list or page has nothing to show. */
withDefaults(defineProps<{ title: string; text?: string; actionLabel?: string; actionTo?: string }>(), {
  text: undefined,
  actionLabel: undefined,
  actionTo: undefined,
})
</script>

<template>
  <div class="empty-state">
    <AppHeading :level="2" size="md">{{ title }}</AppHeading>
    <p v-if="text" class="empty-state__text">{{ text }}</p>
    <AppButton v-if="actionLabel && actionTo" :to="actionTo" variant="primary">{{ actionLabel }}</AppButton>
    <slot />
  </div>
</template>

<style scoped>
.empty-state { display: flex; flex-direction: column; align-items: center; gap: var(--space-4); padding: 64px var(--space-4); text-align: center; }
.empty-state__text { margin: 0; color: var(--color-muted); max-width: 420px; }
</style>
