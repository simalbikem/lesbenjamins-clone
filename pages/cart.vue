<script setup lang="ts">
import { FREE_SHIPPING_THRESHOLD } from '~/stores/cart'

useSeoMeta({ title: 'Cart', description: 'Your shopping cart.', robots: 'noindex' })

const cart = useCartStore()
const auth = useAuthStore()
const ui = useUiStore()
onMounted(() => cart.load())

async function checkout(): Promise<void> {
  if (!auth.isLoggedIn) {
    ui.openModal('login')
    return
  }
  await navigateTo('/checkout/address')
}
</script>

<template>
  <div class="cart-page">
    <AppHeading :level="1" size="lg">Cart</AppHeading>
    <div v-if="!cart.hydrated" class="cart-page__loading"><AppSpinner /></div>
    <EmptyState
      v-else-if="cart.isEmpty"
      title="Your cart is empty"
      text="Looks like you have not added anything yet."
      action-label="Continue shopping"
      action-to="/collections/all"
    />
    <div v-else class="cart-page__grid">
      <section aria-label="Cart items">
        <p class="cart-page__shipping">
          <template v-if="cart.remainingForFreeShipping > 0">
            Spend <AppPrice :amount="cart.remainingForFreeShipping" /> more for free delivery (over €{{ FREE_SHIPPING_THRESHOLD }}).
          </template>
          <template v-else>Your order qualifies for free delivery.</template>
        </p>
        <CartItemRow
          v-for="item in cart.items"
          :key="item.variantId"
          :item="item"
          @update:quantity="cart.updateQuantity(item.variantId, $event)"
          @remove="cart.remove(item.variantId)"
        />
        <AppButton to="/collections/all" variant="link" class="cart-page__continue">Continue shopping</AppButton>
      </section>
      <CheckoutSummary :show-items="false">
        <AppButton block size="lg" @click="checkout">Checkout</AppButton>
        <p v-if="!auth.isLoggedIn" class="cart-page__hint">You will be asked to sign in first.</p>
      </CheckoutSummary>
    </div>
  </div>
</template>

<style scoped>
.cart-page { max-width: 1200px; margin: 0 auto; padding: var(--space-6) var(--space-4) 0; display: flex; flex-direction: column; gap: var(--space-6); }
.cart-page__loading { display: flex; justify-content: center; padding: 64px; }
.cart-page__grid { display: grid; grid-template-columns: 1fr; gap: var(--space-8); align-items: start; }
.cart-page__shipping { margin: 0; padding: var(--space-3) var(--space-4); background: #f7f7f7; font-size: 14px; }
.cart-page__continue { margin-top: var(--space-4); }
.cart-page__hint { margin: 0; font-size: 14px; color: var(--color-muted); text-align: center; }
@media (min-width: 1024px) {
  .cart-page__grid { grid-template-columns: 1fr 380px; }
}
</style>
