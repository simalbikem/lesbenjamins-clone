<script setup lang="ts">
/** Organism: order summary box used on cart and checkout pages. */
const props = withDefaults(defineProps<{ shippingCost?: number | null; showItems?: boolean }>(), {
  shippingCost: null,
  showItems: true,
})
const cart = useCartStore()
const total = computed(() => cart.subtotal + (props.shippingCost ?? 0))
</script>

<template>
  <section class="summary" aria-label="Order summary">
    <AppHeading :level="2" size="sm">Order summary</AppHeading>
    <div v-if="showItems" class="summary__items">
      <CartItemRow v-for="item in cart.items" :key="item.variantId" :item="item" compact :editable="false" />
    </div>
    <dl class="summary__lines">
      <div class="summary__line"><dt>Subtotal</dt><dd><AppPrice :amount="cart.subtotal" /></dd></div>
      <div class="summary__line">
        <dt>Shipping</dt>
        <dd>
          <span v-if="shippingCost === null" class="summary__muted">Calculated at next step</span>
          <span v-else-if="shippingCost === 0">Free</span>
          <AppPrice v-else :amount="shippingCost" />
        </dd>
      </div>
      <div class="summary__line summary__line--total"><dt>Total</dt><dd><AppPrice :amount="total" /></dd></div>
    </dl>
    <slot />
  </section>
</template>

<style scoped>
.summary { padding: var(--space-6); background: #f7f7f7; display: flex; flex-direction: column; gap: var(--space-4); }
.summary__lines { margin: 0; display: flex; flex-direction: column; gap: var(--space-2); font-size: 13px; }
.summary__line { display: flex; justify-content: space-between; }
.summary__line dd { margin: 0; }
.summary__line--total { padding-top: var(--space-3); border-top: 1px solid var(--color-border); font-weight: 700; text-transform: uppercase; }
.summary__muted { color: var(--color-muted); }
</style>
