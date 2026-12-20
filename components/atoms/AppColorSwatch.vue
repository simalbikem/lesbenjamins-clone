<script setup lang="ts">
/** Atom: round color swatch button. */
const props = withDefaults(defineProps<{ color: string; selected?: boolean; disabled?: boolean }>(), {
  selected: false,
  disabled: false,
})
defineEmits<{ select: [] }>()

const COLOR_MAP: Record<string, string> = {
  black: '#111111', white: '#ffffff', ecru: '#efe9dc', navy: '#1f2a44', olive: '#6b6b3a',
  burgundy: '#6d1f2c', sand: '#d8c6a4', grey: '#9a9a9a',
}
const hex = computed(() => COLOR_MAP[props.color.toLowerCase()] ?? '#cccccc')
</script>

<template>
  <button
    type="button"
    class="app-swatch"
    :class="{ 'app-swatch--selected': selected }"
    :style="{ '--swatch': hex }"
    :disabled="disabled"
    :aria-label="color"
    :aria-pressed="selected"
    :title="color"
    @click="$emit('select')"
  />
</template>

<style scoped>
.app-swatch {
  width: 24px; height: 24px; border-radius: 50%; background: var(--swatch); border: 1px solid var(--color-border);
  cursor: pointer; padding: 0; outline-offset: 2px;
}
.app-swatch--selected { outline: 1px solid var(--color-accent); }
.app-swatch:disabled { opacity: 0.35; cursor: not-allowed; }
</style>
