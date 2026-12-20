<script setup lang="ts">
/** Atom: text input bound with v-model. */
withDefaults(
  defineProps<{
    id?: string
    type?: 'text' | 'email' | 'password' | 'tel' | 'search' | 'number'
    placeholder?: string
    autocomplete?: string
    invalid?: boolean
    disabled?: boolean
  }>(),
  { id: undefined, type: 'text', placeholder: '', autocomplete: undefined, invalid: false, disabled: false },
)

const model = defineModel<string>({ default: '' })
defineEmits<{ blur: [event: FocusEvent] }>()
</script>

<template>
  <input
    :id="id"
    v-model="model"
    class="app-input"
    :class="{ 'app-input--invalid': invalid }"
    :type="type"
    :placeholder="placeholder"
    :autocomplete="autocomplete"
    :disabled="disabled"
    :aria-invalid="invalid"
    @blur="$emit('blur', $event)"
  >
</template>

<style scoped>
.app-input {
  width: 100%; padding: 12px 14px; font: inherit; font-size: 14px; color: var(--color-text);
  border: 1px solid var(--color-border); background: #fff; border-radius: 0; outline: none;
}
.app-input:focus { border-color: var(--color-accent); }
.app-input--invalid { border-color: var(--color-sale); }
.app-input:disabled { background: #f6f6f6; }
</style>
