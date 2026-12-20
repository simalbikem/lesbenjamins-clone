<script setup lang="ts">
/** Parent route of the checkout steps. Child pages render inside <NuxtPage />. */
import type { CheckoutStep } from '~/types'

// layout: false because this page fills the checkout layout's named slots itself.
// The template wraps NuxtLayout in a div: the page transition needs one element root.
definePageMeta({ layout: false, middleware: 'auth' })
useSeoMeta({ title: 'Checkout', description: 'Complete your order.', robots: 'noindex' })

const route = useRoute()
const checkout = useCheckoutStore()

const steps: CheckoutStep[] = [
  { key: 'address', label: 'Address', to: '/checkout/address' },
  { key: 'shipping', label: 'Shipping', to: '/checkout/shipping' },
  { key: 'payment', label: 'Payment', to: '/checkout/payment' },
]
const current = computed(() => route.path.split('/').pop() ?? 'address')
const isSuccess = computed(() => current.value === 'success')
</script>

<template>
  <div class="checkout-page">
    <NuxtLayout name="checkout">
      <template v-if="!isSuccess" #steps>
        <StepIndicator :steps="steps" :current="current" />
      </template>
      <NuxtPage />
      <template v-if="!isSuccess" #summary>
        <CheckoutSummary :shipping-cost="checkout.shippingCost" />
      </template>
    </NuxtLayout>
  </div>
</template>
