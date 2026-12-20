<script setup lang="ts">
/** Atom: button with variants. Renders a NuxtLink when "to" is set. */
const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost' | 'link'
    size?: 'sm' | 'md' | 'lg'
    type?: 'button' | 'submit' | 'reset'
    to?: string
    block?: boolean
    loading?: boolean
    disabled?: boolean
  }>(),
  { variant: 'primary', size: 'md', type: 'button', to: undefined, block: false, loading: false, disabled: false },
)

defineEmits<{ click: [event: MouseEvent] }>()

const classes = computed(() => [
  'app-button',
  `app-button--${props.variant}`,
  `app-button--${props.size}`,
  { 'app-button--block': props.block, 'app-button--loading': props.loading },
])
</script>

<template>
  <NuxtLink v-if="to" :to="to" :class="classes">
    <slot />
  </NuxtLink>
  <button
    v-else
    :type="type"
    :class="classes"
    :disabled="disabled || loading"
    :aria-busy="loading"
    @click="$emit('click', $event)"
  >
    <span v-if="loading" class="app-button__spinner" aria-hidden="true" />
    <span class="app-button__label"><slot /></span>
  </button>
</template>

<style scoped>
.app-button {
  display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2);
  border: 1px solid var(--color-accent); font: inherit; font-size: 12px; font-weight: 600;
  text-transform: uppercase; letter-spacing: 0.12em; cursor: pointer;
  transition: background 0.15s, color 0.15s, opacity 0.15s;
}
.app-button--sm { padding: 8px 16px; }
.app-button--md { padding: 12px 24px; }
.app-button--lg { padding: 16px 32px; font-size: 13px; }
.app-button--primary { background: var(--color-accent); color: #fff; }
.app-button--primary:hover:not(:disabled) { background: #333; }
.app-button--secondary { background: transparent; color: var(--color-accent); }
.app-button--secondary:hover:not(:disabled) { background: var(--color-accent); color: #fff; }
.app-button--ghost { background: transparent; border-color: transparent; color: var(--color-text); }
.app-button--link { background: none; border: 0; padding: 0; text-decoration: underline; text-underline-offset: 3px; }
.app-button--block { display: flex; width: 100%; }
.app-button:disabled { opacity: 0.5; cursor: not-allowed; }
.app-button__spinner {
  width: 14px; height: 14px; border: 2px solid currentColor; border-right-color: transparent;
  border-radius: 50%; animation: spin 0.7s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
</style>
