<script setup lang="ts">
/** Molecule: row of color swatches with the selected color name. */
defineProps<{ colors: string[] }>()
const selected = defineModel<string>({ default: '' })
</script>

<template>
  <div class="color-selector">
    <p class="color-selector__label"><strong>Color:</strong> {{ selected }}</p>
    <div class="color-selector__row">
      <AppColorSwatch
        v-for="color in colors"
        :key="color"
        :color="color"
        :selected="selected === color"
        @select="selected = color"
      />
    </div>
  </div>
</template>

<style scoped>
.color-selector__label { margin: 0 0 var(--space-2); font-size: 16px; }
.color-selector__row { display: flex; gap: var(--space-4); padding: 4px; }
</style>
