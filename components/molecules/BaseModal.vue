<script setup lang="ts">
/** Molecule: centered dialog with backdrop. Controlled by the "open" prop. */
const props = withDefaults(defineProps<{ open: boolean; title: string; width?: string }>(), { width: '480px' })
const emit = defineEmits<{ close: [] }>()
const titleId = useId()

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  (open) => {
    if (import.meta.server) return
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) window.addEventListener('keydown', onKeydown)
    else window.removeEventListener('keydown', onKeydown)
  },
)
onBeforeUnmount(() => {
  if (import.meta.client) {
    window.removeEventListener('keydown', onKeydown)
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="open" class="modal" @click.self="emit('close')">
        <div class="modal__panel" role="dialog" aria-modal="true" :aria-labelledby="titleId" :style="{ maxWidth: width }">
          <header class="modal__header">
            <h2 :id="titleId" class="modal__title">{{ title }}</h2>
            <AppIconButton label="Close" @click="emit('close')"><AppIcon name="close" /></AppIconButton>
          </header>
          <div class="modal__body"><slot /></div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal { position: fixed; inset: 0; z-index: 100; display: flex; align-items: center; justify-content: center; padding: var(--space-4); background: rgba(0, 0, 0, 0.45); }
.modal__panel { width: 100%; max-height: 90vh; overflow: auto; background: #fff; }
.modal__header { display: flex; justify-content: space-between; align-items: center; padding: var(--space-4) var(--space-4) 0 var(--space-6); }
.modal__title { margin: 0; font-size: 14px; text-transform: uppercase; letter-spacing: 0.12em; }
.modal__body { padding: var(--space-4) var(--space-6) var(--space-6); }
.modal-enter-active, .modal-leave-active { transition: opacity 0.2s; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
</style>
