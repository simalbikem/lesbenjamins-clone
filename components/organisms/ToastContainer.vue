<script setup lang="ts">
/** Organism: stack of toasts in the corner of the screen. */
const ui = useUiStore()
</script>

<template>
  <div class="toast-container" aria-live="polite">
    <TransitionGroup name="toast">
      <ToastMessage v-for="toast in ui.toasts" :key="toast.id" :toast="toast" @dismiss="ui.dismissToast" />
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-container { position: fixed; right: var(--space-4); bottom: var(--space-4); z-index: 200; display: flex; flex-direction: column; gap: var(--space-2); }
.toast-enter-active, .toast-leave-active { transition: opacity 0.2s, transform 0.2s; }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateY(8px); }
</style>
