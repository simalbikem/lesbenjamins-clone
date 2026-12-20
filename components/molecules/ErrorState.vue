<script setup lang="ts">
/** Molecule: error message with a retry button for failed data loads. */
withDefaults(defineProps<{ message?: string }>(), { message: 'Something went wrong while loading this content.' })
defineEmits<{ retry: [] }>()
</script>

<template>
  <div class="error-state" role="alert">
    <p class="error-state__text">{{ message }}</p>
    <AppButton variant="secondary" @click="$emit('retry')">Try again</AppButton>
  </div>
</template>

<style scoped>
.error-state { display: flex; flex-direction: column; align-items: center; gap: var(--space-4); padding: 64px var(--space-4); text-align: center; }
.error-state__text { margin: 0; color: var(--color-muted); }
</style>
