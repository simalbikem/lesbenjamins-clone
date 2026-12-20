<script setup lang="ts">
/** Molecule: one line in the cart or mini cart. */
import type { CartItem } from '~/types'

const props = withDefaults(defineProps<{ item: CartItem; compact?: boolean; editable?: boolean }>(), {
  compact: false,
  editable: true,
})
const emit = defineEmits<{ 'update:quantity': [quantity: number]; remove: [] }>()

const quantity = computed({
  get: () => props.item.quantity,
  set: (value: number) => emit('update:quantity', value),
})
</script>

<template>
  <article class="cart-item" :class="{ 'cart-item--compact': compact }">
    <NuxtLink :to="`/products/${item.slug}`" class="cart-item__image">
      <AppImage :src="item.image.url" :alt="item.image.alt" />
    </NuxtLink>
    <div class="cart-item__info">
      <NuxtLink :to="`/products/${item.slug}`" class="cart-item__name">{{ item.name }}</NuxtLink>
      <p class="cart-item__meta">{{ item.color }} / {{ item.size }}</p>
      <AppPrice :amount="item.unitPrice * item.quantity" />
      <div v-if="editable" class="cart-item__actions">
        <QuantitySelector v-model="quantity" size="sm" />
        <AppButton variant="link" size="sm" @click="emit('remove')">Remove</AppButton>
      </div>
      <p v-else class="cart-item__meta">Qty: {{ item.quantity }}</p>
    </div>
  </article>
</template>

<style scoped>
.cart-item { display: grid; grid-template-columns: 96px 1fr; gap: var(--space-4); padding: var(--space-4) 0; border-bottom: 1px solid var(--color-border); }
.cart-item--compact { grid-template-columns: 72px 1fr; }
.cart-item__info { display: flex; flex-direction: column; gap: var(--space-1); }
.cart-item__name { font-size: 13px; font-weight: 600; text-transform: uppercase; }
.cart-item__meta { margin: 0; font-size: 12px; color: var(--color-muted); }
.cart-item__actions { display: flex; align-items: center; gap: var(--space-4); margin-top: var(--space-2); }
</style>
