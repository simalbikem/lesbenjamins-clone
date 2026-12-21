<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Siparişlerim', description: 'Sipariş geçmişiniz.', robots: 'noindex' })

const orders = useOrdersStore()
const error = ref<string | null>(null)

async function load(): Promise<void> {
  error.value = null
  try {
    await orders.fetchAll()
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Siparişleriniz yüklenemedi.'
  }
}
onMounted(load)
</script>

<template>
  <section class="orders">
    <AppHeading :level="1" size="md">Siparişlerim</AppHeading>
    <div v-if="orders.loading" class="orders__skeleton">
      <AppSkeleton v-for="n in 3" :key="n" height="72px" />
    </div>
    <ErrorState v-else-if="error" :message="error" @retry="load" />
    <EmptyState v-else-if="orders.items.length === 0" title="Henüz sipariş yok" text="Bir sipariş verdiğinde burada görünecek." action-label="Alışverişe başla" action-to="/collections/all" />
    <table v-else class="orders__table">
      <thead>
        <tr><th>Sipariş</th><th>Tarih</th><th>Durum</th><th>Toplam</th><th><span class="visually-hidden">Detay</span></th></tr>
      </thead>
      <tbody>
        <tr v-for="order in orders.items" :key="order.id">
          <td>#{{ order.id.slice(0, 8).toUpperCase() }}</td>
          <td>{{ order.createdAt.slice(0, 10) }}</td>
          <td><OrderStatusBadge :status="order.status" /></td>
          <td><AppPrice :amount="order.total" /></td>
          <td><NuxtLink :to="`/account/orders/${order.id}`" class="orders__link">Görüntüle</NuxtLink></td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<style scoped>
.orders { display: flex; flex-direction: column; gap: var(--space-6); }
.orders__skeleton { display: flex; flex-direction: column; gap: var(--space-2); }
.orders__table { width: 100%; border-collapse: collapse; font-size: 14px; }
.orders__table th { text-align: left; font-size: 14px; color: var(--color-muted); padding: var(--space-2) var(--space-2) var(--space-2) 0; border-bottom: 1px solid var(--color-border); }
.orders__table td { padding: var(--space-4) var(--space-2) var(--space-4) 0; border-bottom: 1px solid var(--color-border); }
.orders__link { text-decoration: underline; }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
@media (max-width: 600px) {
  .orders__table th:nth-child(2), .orders__table td:nth-child(2) { display: none; }
}
</style>
