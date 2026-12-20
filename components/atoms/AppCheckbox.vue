<script setup lang="ts">
/** Atom: checkbox with label slot. */
withDefaults(defineProps<{ id?: string; disabled?: boolean }>(), { id: undefined, disabled: false })
const model = defineModel<boolean>({ default: false })
</script>

<template>
  <label class="app-checkbox" :class="{ 'app-checkbox--disabled': disabled }">
    <input :id="id" v-model="model" type="checkbox" class="app-checkbox__input" :disabled="disabled">
    <span class="app-checkbox__box" aria-hidden="true" />
    <span class="app-checkbox__label"><slot /></span>
  </label>
</template>

<style scoped>
.app-checkbox { display: inline-flex; align-items: center; gap: var(--space-2); cursor: pointer; font-size: 13px; }
.app-checkbox__input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.app-checkbox__box { width: 16px; height: 16px; border: 1px solid var(--color-accent); display: inline-block; }
.app-checkbox__input:checked + .app-checkbox__box { background: var(--color-accent); box-shadow: inset 0 0 0 3px #fff; }
.app-checkbox__input:focus-visible + .app-checkbox__box { outline: 2px solid var(--color-accent); outline-offset: 2px; }
.app-checkbox--disabled { opacity: 0.5; cursor: not-allowed; }
</style>
