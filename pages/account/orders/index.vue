<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'My orders', description: 'Your order history.', robots: 'noindex' })

const orders = useOrdersStore()
const error = ref<string | null>(null)

async function load(): Promise<void> {
  error.value = null
  try {
    await orders.fetchAll()
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Could not load your orders.'
  }
}
onMounted(load)
</script>

<template>
  <section class="orders">
    <AppHeading :level="1" size="md">My orders</AppHeading>
    <div v-if="orders.loading" class="orders__skeleton">
      <AppSkeleton v-for="n in 3" :key="n" height="72px" />
    </div>
    <ErrorState v-else-if="error" :message="error" @retry="load" />
    <EmptyState v-else-if="orders.items.length === 0" title="No orders yet" text="When you place an order it will show up here." action-label="Start shopping" action-to="/collections/all" />
    <table v-else class="orders__table">
      <thead>
        <tr><th>Order</th><th>Date</th><th>Status</th><th>Total</th><th><span class="visually-hidden">Details</span></th></tr>
      </thead>
      <tbody>
        <tr v-for="order in orders.items" :key="order.id">
          <td>#{{ order.id.slice(0, 8).toUpperCase() }}</td>
          <td>{{ order.createdAt.slice(0, 10) }}</td>
          <td><OrderStatusBadge :status="order.status" /></td>
          <td><AppPrice :amount="order.total" /></td>
          <td><NuxtLink :to="`/account/orders/${order.id}`" class="orders__link">View</NuxtLink></td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<style scoped>
.orders { display: flex; flex-direction: column; gap: var(--space-6); }
.orders__skeleton { display: flex; flex-direction: column; gap: var(--space-2); }
.orders__table { width: 100%; border-collapse: collapse; font-size: 13px; }
.orders__table th { text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--color-muted); padding: var(--space-2) var(--space-2) var(--space-2) 0; border-bottom: 1px solid var(--color-border); }
.orders__table td { padding: var(--space-4) var(--space-2) var(--space-4) 0; border-bottom: 1px solid var(--color-border); }
.orders__link { text-decoration: underline; }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
@media (max-width: 600px) {
  .orders__table th:nth-child(2), .orders__table td:nth-child(2) { display: none; }
}
</style>
