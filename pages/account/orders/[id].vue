<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Sipariş detayı', description: 'Sipariş detayı.', robots: 'noindex' })

const route = useRoute()
const orders = useOrdersStore()
const toast = useToast()
const id = computed(() => String(route.params.id))
const error = ref<string | null>(null)

async function load(): Promise<void> {
  error.value = null
  try {
    await orders.fetchOne(id.value)
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Sipariş yüklenemedi.'
  }
}
onMounted(load)

async function cancel(): Promise<void> {
  try {
    await orders.cancel(id.value)
    toast.info('Sipariş iptal edildi')
  } catch (e) {
    toast.error(e instanceof Error ? e.message : 'Sipariş iptal edilemedi.')
  }
}
</script>

<template>
  <section class="order">
    <BreadcrumbNav :items="[{ label: 'Siparişlerim', to: '/account/orders' }, { label: `#${id.slice(0, 8).toUpperCase()}` }]" />
    <div v-if="orders.loading" class="order__loading"><AppSpinner /></div>
    <ErrorState v-else-if="error" :message="error" @retry="load" />
    <EmptyState v-else-if="!orders.current" title="Sipariş bulunamadı" action-label="Siparişlere dön" action-to="/account/orders" />
    <template v-else>
      <div class="order__head">
        <AppHeading :level="1" size="md">Sipariş #{{ id.slice(0, 8).toUpperCase() }}</AppHeading>
        <OrderStatusBadge :status="orders.current.status" />
      </div>
      <p class="order__date">{{ orders.current.createdAt.slice(0, 10) }} tarihinde verildi · {{ orders.current.shippingMethod === 'express' ? 'Hızlı' : 'Standart' }} teslimat</p>
      <div class="order__grid">
        <div>
          <CartItemRow v-for="item in orders.current.items" :key="item.variantId" :item="item" :editable="false" />
        </div>
        <div class="order__side">
          <AddressCard :address="orders.current.shippingAddress" :actions="false" />
          <dl class="order__totals">
            <div><dt>Ara toplam</dt><dd><AppPrice :amount="orders.current.subtotal" /></dd></div>
            <div><dt>Kargo</dt><dd><AppPrice :amount="orders.current.shippingCost" /></dd></div>
            <div class="order__total"><dt>Toplam</dt><dd><AppPrice :amount="orders.current.total" /></dd></div>
          </dl>
          <AppButton v-if="orders.current.status === 'paid' || orders.current.status === 'pending'" variant="secondary" block @click="cancel">Siparişi iptal et</AppButton>
        </div>
      </div>
    </template>
  </section>
</template>

<style scoped>
.order { display: flex; flex-direction: column; gap: var(--space-4); }
.order__loading { display: flex; justify-content: center; padding: var(--space-8); }
.order__head { display: flex; align-items: center; gap: var(--space-3); }
.order__date { margin: 0; font-size: 14px; color: var(--color-muted); }
.order__grid { display: grid; grid-template-columns: 1fr; gap: var(--space-6); }
.order__side { display: flex; flex-direction: column; gap: var(--space-4); }
.order__totals { margin: 0; display: flex; flex-direction: column; gap: var(--space-2); font-size: 14px; }
.order__totals div { display: flex; justify-content: space-between; }
.order__totals dd { margin: 0; }
.order__total { font-weight: 700; padding-top: var(--space-2); border-top: 1px solid var(--color-border); }
@media (min-width: 1024px) {
  .order__grid { grid-template-columns: 1fr 320px; }
}
</style>
