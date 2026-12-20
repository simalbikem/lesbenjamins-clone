<script setup lang="ts">
import { SHIPPING_OPTIONS } from '~/stores/checkout'
import { FREE_SHIPPING_THRESHOLD } from '~/stores/cart'

definePageMeta({ middleware: ['cart-not-empty', 'checkout-step'] })

const checkout = useCheckoutStore()
const cart = useCartStore()
const method = ref<string>(checkout.shippingMethod ?? 'standard')
watch(method, (value) => {
  const option = SHIPPING_OPTIONS.find((o) => o.method === value)
  if (option) checkout.shippingMethod = option.method
}, { immediate: true })

function priceFor(price: number, method: string): number {
  return method === 'standard' && cart.subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : price
}
</script>

<template>
  <section class="step">
    <AppHeading :level="1" size="sm">Shipping method</AppHeading>
    <div v-if="checkout.address" class="step__address">
      <span>Ship to: {{ checkout.address.fullName }}, {{ checkout.address.line1 }}, {{ checkout.address.city }}</span>
      <NuxtLink to="/checkout/address" class="step__change">Change</NuxtLink>
    </div>
    <div class="step__options" role="radiogroup" aria-label="Shipping method">
      <label v-for="option in SHIPPING_OPTIONS" :key="option.method" class="step__option" :class="{ 'step__option--active': method === option.method }">
        <AppRadio v-model="method" :value="option.method" name="shipping">
          <span class="step__label">{{ option.label }}</span>
          <span class="step__days">{{ option.days }}</span>
        </AppRadio>
        <span v-if="priceFor(option.price, option.method) === 0" class="step__price">Free</span>
        <AppPrice v-else :amount="option.price" class="step__price" />
      </label>
    </div>
    <div class="step__nav">
      <AppButton to="/checkout/address" variant="link">Back</AppButton>
      <AppButton size="lg" to="/checkout/payment">Continue to payment</AppButton>
    </div>
  </section>
</template>

<style scoped>
.step { display: flex; flex-direction: column; gap: var(--space-6); }
.step__address { display: flex; justify-content: space-between; gap: var(--space-4); padding: var(--space-3) var(--space-4); border: 1px solid var(--color-border); font-size: 13px; }
.step__change { text-decoration: underline; }
.step__options { display: flex; flex-direction: column; gap: var(--space-3); }
.step__option { display: flex; justify-content: space-between; align-items: center; padding: var(--space-4); border: 1px solid var(--color-border); cursor: pointer; }
.step__option--active { border-color: var(--color-accent); }
.step__label { display: block; font-weight: 600; }
.step__days { display: block; font-size: 12px; color: var(--color-muted); }
.step__price { font-size: 13px; }
.step__nav { display: flex; justify-content: space-between; align-items: center; padding-top: var(--space-6); border-top: 1px solid var(--color-border); }
</style>
