<script setup lang="ts">
/** Molecule: shows one address with optional select, edit and delete actions. */
import type { Address } from '~/types'

withDefaults(defineProps<{ address: Address; selectable?: boolean; selected?: boolean; actions?: boolean }>(), {
  selectable: false,
  selected: false,
  actions: true,
})
defineEmits<{ select: []; edit: []; remove: [] }>()
</script>

<template>
  <div class="address-card" :class="{ 'address-card--selected': selected, 'address-card--selectable': selectable }" @click="selectable && $emit('select')">
    <div class="address-card__head">
      <strong>{{ address.title }}</strong>
      <AppBadge v-if="address.isDefault" variant="new">Default</AppBadge>
      <AppIcon v-if="selected" name="check" class="address-card__check" />
    </div>
    <p class="address-card__text">
      {{ address.fullName }}<br>
      {{ address.line1 }}<template v-if="address.line2">, {{ address.line2 }}</template><br>
      {{ address.postalCode }} {{ address.district }} / {{ address.city }}, {{ address.country }}<br>
      {{ address.phone }}
    </p>
    <div v-if="actions" class="address-card__actions">
      <AppButton variant="link" size="sm" @click.stop="$emit('edit')">Edit</AppButton>
      <AppButton variant="link" size="sm" @click.stop="$emit('remove')">Delete</AppButton>
    </div>
  </div>
</template>

<style scoped>
.address-card { padding: var(--space-4); border: 1px solid var(--color-border); display: flex; flex-direction: column; gap: var(--space-2); }
.address-card--selectable { cursor: pointer; }
.address-card--selected { border-color: var(--color-accent); }
.address-card__head { display: flex; align-items: center; gap: var(--space-2); font-size: 13px; text-transform: uppercase; letter-spacing: 0.06em; }
.address-card__check { margin-left: auto; }
.address-card__text { margin: 0; font-size: 13px; line-height: 1.6; color: #333; }
.address-card__actions { display: flex; gap: var(--space-4); }
</style>
