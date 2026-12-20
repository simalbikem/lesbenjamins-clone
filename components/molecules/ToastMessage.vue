<script setup lang="ts">
/** Molecule: single notification. */
import type { Toast } from '~/types'

defineProps<{ toast: Toast }>()
defineEmits<{ dismiss: [id: number] }>()
</script>

<template>
  <div class="toast" :class="`toast--${toast.type}`" role="status">
    <AppIcon :name="toast.type === 'error' ? 'close' : 'check'" :size="16" />
    <span class="toast__text">{{ toast.message }}</span>
    <AppIconButton label="Dismiss" @click="$emit('dismiss', toast.id)">
      <AppIcon name="close" :size="14" />
    </AppIconButton>
  </div>
</template>

<style scoped>
.toast { display: flex; align-items: center; gap: var(--space-3); min-width: 280px; max-width: 380px; padding: var(--space-2) var(--space-2) var(--space-2) var(--space-4); background: var(--color-accent); color: #fff; font-size: 13px; box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15); }
.toast--error { background: var(--color-sale); }
.toast__text { flex: 1; }
</style>
