<script setup lang="ts">
/** Atom: radio button. v-model holds the selected value of the group. */
defineProps<{ value: string; name: string; disabled?: boolean }>()
const model = defineModel<string>({ default: '' })
</script>

<template>
  <label class="app-radio">
    <input v-model="model" type="radio" class="app-radio__input" :name="name" :value="value" :disabled="disabled">
    <span class="app-radio__dot" aria-hidden="true" />
    <span class="app-radio__label"><slot /></span>
  </label>
</template>

<style scoped>
.app-radio { display: inline-flex; align-items: center; gap: var(--space-2); cursor: pointer; font-size: 13px; }
.app-radio__input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.app-radio__dot { width: 16px; height: 16px; border: 1px solid var(--color-accent); border-radius: 50%; }
.app-radio__input:checked + .app-radio__dot { background: var(--color-accent); box-shadow: inset 0 0 0 3px #fff; }
.app-radio__input:focus-visible + .app-radio__dot { outline: 2px solid var(--color-accent); outline-offset: 2px; }
</style>
