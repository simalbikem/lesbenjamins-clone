<script setup lang="ts">
/** Atom: native select with typed options. */
export interface SelectOption {
  value: string
  label: string
}

withDefaults(defineProps<{ id?: string; options: SelectOption[]; invalid?: boolean; label?: string }>(), {
  id: undefined,
  invalid: false,
  label: undefined,
})
const model = defineModel<string>({ default: '' })
</script>

<template>
  <select :id="id" v-model="model" class="app-select" :class="{ 'app-select--invalid': invalid }" :aria-label="label">
    <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
  </select>
</template>

<style scoped>
.app-select {
  width: 100%; padding: 12px 36px 12px 14px; font: inherit; font-size: 13px; border: 1px solid var(--color-border);
  background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") no-repeat right 12px center;
  appearance: none; border-radius: 0; cursor: pointer;
}
.app-select:focus { outline: none; border-color: var(--color-accent); }
.app-select--invalid { border-color: var(--color-sale); }
</style>
