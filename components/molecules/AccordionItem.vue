<script setup lang="ts">
/** Molecule: expandable section, used for product details and FAQ. */
const props = withDefaults(defineProps<{ title: string; open?: boolean }>(), { open: false })
const isOpen = ref(props.open)
const id = useId()
</script>

<template>
  <div class="accordion">
    <button
      type="button"
      class="accordion__header"
      :aria-expanded="isOpen"
      :aria-controls="id"
      @click="isOpen = !isOpen"
    >
      <span>{{ title }}</span>
      <AppIcon :name="isOpen ? 'minus' : 'plus'" :size="14" />
    </button>
    <div v-show="isOpen" :id="id" class="accordion__body">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.accordion { border-bottom: 1px solid var(--color-border); }
.accordion__header { display: flex; justify-content: space-between; align-items: center; width: 100%; padding: var(--space-4) 0; border: 0; background: none; font: inherit; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; cursor: pointer; text-align: left; }
.accordion__body { padding: 0 0 var(--space-4); font-size: 13px; line-height: 1.6; color: #333; }
</style>
