<script setup lang="ts">
/** Organism: right drawer showing cart lines, free shipping progress and checkout links. */
import { FREE_SHIPPING_THRESHOLD } from '~/stores/cart'

const cart = useCartStore()
const ui = useUiStore()
const progress = computed(() => Math.min(100, (cart.subtotal / FREE_SHIPPING_THRESHOLD) * 100))
</script>

<template>
  <BaseDrawer :open="ui.activeDrawer === 'mini-cart'" :title="`Sepet (${cart.count})`" @close="ui.closeDrawer()">
    <div v-if="cart.isEmpty">
      <EmptyState title="Sepetin boş" text="Beğendiğin bir ürün ekle." action-label="Alışverişe devam et" action-to="/collections/all" />
    </div>
    <template v-else>
      <div class="mini-cart__shipping">
        <p v-if="cart.remainingForFreeShipping > 0">
          Ücretsiz kargo için <AppPrice :amount="cart.remainingForFreeShipping" /> daha ekle.
        </p>
        <p v-else>Kargon ücretsiz!</p>
        <div class="mini-cart__bar"><span :style="{ width: `${progress}%` }" /></div>
      </div>
      <CartItemRow
        v-for="item in cart.items"
        :key="item.variantId"
        :item="item"
        compact
        @update:quantity="cart.updateQuantity(item.variantId, $event)"
        @remove="cart.remove(item.variantId)"
      />
    </template>
    <template v-if="!cart.isEmpty" #footer>
      <div class="mini-cart__total">
        <span>Ara toplam</span>
        <AppPrice :amount="cart.subtotal" />
      </div>
      <p class="mini-cart__note">Kargo ve vergiler ödeme adımında hesaplanır.</p>
      <div class="mini-cart__actions">
        <AppButton to="/cart" variant="secondary" block @click="ui.closeDrawer()">Sepete git</AppButton>
        <AppButton to="/checkout/address" block @click="ui.closeDrawer()">Ödemeye geç</AppButton>
      </div>
    </template>
  </BaseDrawer>
</template>

<style scoped>
.mini-cart__shipping { padding: var(--space-4) 0; font-size: 14px; }
.mini-cart__shipping p { margin: 0 0 var(--space-2); }
.mini-cart__bar { height: 3px; background: var(--color-border); }
.mini-cart__bar span { display: block; height: 100%; background: var(--color-accent); transition: width 0.3s; }
.mini-cart__total { display: flex; justify-content: space-between; font-weight: 700; font-size: 14px; }
.mini-cart__note { margin: var(--space-2) 0 var(--space-4); font-size: 14px; color: var(--color-muted); }
.mini-cart__actions { display: grid; gap: var(--space-2); }
</style>
