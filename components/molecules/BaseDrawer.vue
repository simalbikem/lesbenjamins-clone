<script setup lang="ts">
/** Molecule: side panel (mini cart, mobile menu, filters). Controlled by "open". */
const props = withDefaults(defineProps<{ open: boolean; title: string; side?: 'left' | 'right'; width?: string }>(), {
  side: 'right',
  width: '420px',
})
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
    <Transition :name="`drawer-${side}`">
      <div v-if="open" class="drawer" :class="`drawer--${side}`" @click.self="emit('close')">
        <aside class="drawer__panel" role="dialog" aria-modal="true" :aria-labelledby="titleId" :style="{ maxWidth: width }">
          <header class="drawer__header">
            <h2 :id="titleId" class="drawer__title">{{ title }}</h2>
            <AppIconButton label="Close" @click="emit('close')"><AppIcon name="close" /></AppIconButton>
          </header>
          <div class="drawer__body"><slot /></div>
          <footer v-if="$slots.footer" class="drawer__footer"><slot name="footer" /></footer>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer { position: fixed; inset: 0; z-index: 90; display: flex; background: rgba(0, 0, 0, 0.4); }
.drawer--right { justify-content: flex-end; }
.drawer__panel { display: flex; flex-direction: column; width: 100%; height: 100%; background: #fff; }
.drawer__header { display: flex; justify-content: space-between; align-items: center; padding: var(--space-3) var(--space-3) var(--space-3) var(--space-6); border-bottom: 1px solid var(--color-border); }
.drawer__title { margin: 0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.12em; }
.drawer__body { flex: 1; overflow-y: auto; padding: 0 var(--space-6); }
.drawer__footer { padding: var(--space-4) var(--space-6); border-top: 1px solid var(--color-border); }
.drawer-right-enter-active, .drawer-right-leave-active, .drawer-left-enter-active, .drawer-left-leave-active { transition: opacity 0.25s; }
.drawer-right-enter-active .drawer__panel, .drawer-right-leave-active .drawer__panel, .drawer-left-enter-active .drawer__panel, .drawer-left-leave-active .drawer__panel { transition: transform 0.25s ease; }
.drawer-right-enter-from, .drawer-right-leave-to, .drawer-left-enter-from, .drawer-left-leave-to { opacity: 0; }
.drawer-right-enter-from .drawer__panel, .drawer-right-leave-to .drawer__panel { transform: translateX(100%); }
.drawer-left-enter-from .drawer__panel, .drawer-left-leave-to .drawer__panel { transform: translateX(-100%); }
</style>
