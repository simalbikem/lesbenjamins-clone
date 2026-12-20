<script setup lang="ts">
/** Molecule: minus / value / plus control with limits. */
const props = withDefaults(defineProps<{ min?: number; max?: number; size?: 'sm' | 'md' }>(), {
  min: 1,
  max: 10,
  size: 'md',
})
const quantity = defineModel<number>({ default: 1 })

function change(step: number): void {
  quantity.value = Math.min(props.max, Math.max(props.min, quantity.value + step))
}
</script>

<template>
  <div class="qty" :class="`qty--${size}`">
    <AppIconButton label="Decrease quantity" :disabled="quantity <= min" @click="change(-1)">
      <AppIcon name="minus" :size="14" />
    </AppIconButton>
    <span class="qty__value" aria-live="polite">{{ quantity }}</span>
    <AppIconButton label="Increase quantity" :disabled="quantity >= max" @click="change(1)">
      <AppIcon name="plus" :size="14" />
    </AppIconButton>
  </div>
</template>

<style scoped>
.qty { display: inline-flex; align-items: center; border: 1px solid #b5b5b5; }
.qty__value { min-width: 28px; text-align: center; font-size: 16px; }
.qty--md { height: 50px; }
.qty--sm :deep(.app-icon-button) { width: 30px; height: 30px; }
</style>
