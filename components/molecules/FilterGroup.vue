<script setup lang="ts">
/** Molecule: collapsible list of checkbox options for one filter (size, color...). */
const props = withDefaults(defineProps<{ title: string; options: string[]; labels?: Record<string, string>; initiallyOpen?: boolean }>(), {
  labels: () => ({}),
  initiallyOpen: true,
})
const selected = defineModel<string[]>({ default: () => [] })
const open = ref(props.initiallyOpen)

function toggle(option: string, checked: boolean): void {
  selected.value = checked ? [...selected.value, option] : selected.value.filter((o) => o !== option)
}
</script>

<template>
  <div class="filter-group">
    <button type="button" class="filter-group__toggle" :aria-expanded="open" @click="open = !open">
      <span>{{ title }}<span v-if="selected.length"> ({{ selected.length }})</span></span>
      <AppIcon :name="open ? 'minus' : 'plus'" :size="14" />
    </button>
    <ul v-show="open" class="filter-group__list">
      <li v-for="option in options" :key="option">
        <AppCheckbox
          :model-value="selected.includes(option)"
          @update:model-value="toggle(option, $event)"
        >{{ labels[option] ?? option }}</AppCheckbox>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.filter-group { border-bottom: 1px solid var(--color-border); }
.filter-group__toggle { display: flex; justify-content: space-between; align-items: center; width: 100%; padding: var(--space-4) 0; border: 0; background: none; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer; }
.filter-group__list { list-style: none; margin: 0; padding: 0 0 var(--space-4); display: flex; flex-direction: column; gap: var(--space-2); }
</style>
