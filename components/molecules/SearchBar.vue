<script setup lang="ts">
/** Molecule: search input with submit and clear buttons. */
withDefaults(defineProps<{ placeholder?: string; autofocus?: boolean }>(), {
  placeholder: 'Search products',
  autofocus: false,
})
const query = defineModel<string>({ default: '' })
const emit = defineEmits<{ submit: [query: string]; clear: [] }>()

function onSubmit(): void {
  if (query.value.trim()) emit('submit', query.value.trim())
}
function onClear(): void {
  query.value = ''
  emit('clear')
}
</script>

<template>
  <form class="search-bar" role="search" @submit.prevent="onSubmit">
    <AppIcon name="search" class="search-bar__icon" />
    <AppInput
      id="search-input"
      v-model="query"
      type="search"
      :placeholder="placeholder"
      autocomplete="off"
      class="search-bar__input"
    />
    <AppButton v-if="query" variant="link" size="sm" @click="onClear">Clear</AppButton>
  </form>
</template>

<style scoped>
.search-bar { display: flex; align-items: center; gap: var(--space-3); border-bottom: 1px solid var(--color-accent); padding: var(--space-2) 0; }
.search-bar__input { border: 0; padding-left: 0; font-size: 18px; }
.search-bar__input:focus { border: 0; }
</style>
