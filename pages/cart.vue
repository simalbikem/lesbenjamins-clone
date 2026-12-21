<script setup lang="ts">
import { FREE_SHIPPING_THRESHOLD } from '~/stores/cart'

useSeoMeta({ title: 'Sepet', description: 'Alışveriş sepetiniz.', robots: 'noindex' })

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
    <AppHeading :level="1" size="lg">Sepet</AppHeading>
    <div v-if="!cart.hydrated" class="cart-page__loading"><AppSpinner /></div>
    <EmptyState
      v-else-if="cart.isEmpty"
      title="Sepetin boş"
      text="Henüz bir şey eklemedin gibi görünüyor."
      action-label="Alışverişe devam et"
      action-to="/collections/all"
    />
    <div v-else class="cart-page__grid">
      <section aria-label="Sepetteki ürünler">
        <p class="cart-page__shipping">
          <template v-if="cart.remainingForFreeShipping > 0">
            Ücretsiz kargo için <AppPrice :amount="cart.remainingForFreeShipping" /> daha harca ({{ FREE_SHIPPING_THRESHOLD.toLocaleString('tr-TR') }} TL üzeri).
          </template>
          <template v-else>Siparişin ücretsiz kargo için uygun.</template>
        </p>
        <CartItemRow
          v-for="item in cart.items"
          :key="item.variantId"
          :item="item"
          @update:quantity="cart.updateQuantity(item.variantId, $event)"
          @remove="cart.remove(item.variantId)"
        />
        <AppButton to="/collections/all" variant="link" class="cart-page__continue">Alışverişe devam et</AppButton>
      </section>
      <CheckoutSummary :show-items="false">
        <AppButton block size="lg" @click="checkout">Ödemeye geç</AppButton>
        <p v-if="!auth.isLoggedIn" class="cart-page__hint">Önce giriş yapman istenecek.</p>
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
