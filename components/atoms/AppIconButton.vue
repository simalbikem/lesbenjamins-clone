<script setup lang="ts">
/** Atom: square button that holds an icon (passed through the slot) and an accessible label. */
withDefaults(defineProps<{ label: string; count?: number; disabled?: boolean }>(), { count: undefined, disabled: false })
defineEmits<{ click: [event: MouseEvent] }>()
</script>

<template>
  <button type="button" class="app-icon-button" :aria-label="label" :disabled="disabled" @click="$emit('click', $event)">
    <slot />
    <span v-if="count" class="app-icon-button__count">{{ count }}</span>
  </button>
</template>

<style scoped>
.app-icon-button {
  position: relative; display: inline-flex; align-items: center; justify-content: center;
  width: 40px; height: 40px; border: 0; background: transparent; cursor: pointer; color: inherit;
}
.app-icon-button:disabled { opacity: 0.35; cursor: not-allowed; }
.app-icon-button__count {
  position: absolute; top: 4px; right: 2px; min-width: 16px; height: 16px; padding: 0 4px;
  border-radius: 8px; background: var(--color-accent); color: #fff; font-size: 10px; line-height: 16px;
}
</style>
