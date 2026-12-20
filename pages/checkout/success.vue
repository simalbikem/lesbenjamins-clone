<script setup lang="ts">
const route = useRoute()
const orders = useOrdersStore()
const orderId = computed(() => (typeof route.query.order === 'string' ? route.query.order : ''))
const failed = ref(false)

onMounted(async () => {
  if (!orderId.value) return navigateTo('/')
  try {
    await orders.fetchOne(orderId.value)
  } catch {
    failed.value = true
  }
})
</script>

<template>
  <section class="success">
    <AppIcon name="check" :size="40" />
    <AppHeading :level="1" size="lg">Thank you for your order</AppHeading>
    <p class="success__text">Order number <strong>#{{ orderId.slice(0, 8).toUpperCase() }}</strong>. A confirmation would be sent to your e-mail (simulated).</p>
    <AppSpinner v-if="orders.loading" />
    <ErrorState v-else-if="failed" message="We could not load the order details." @retry="orders.fetchOne(orderId)" />
    <div v-else-if="orders.current" class="success__box">
      <CartItemRow v-for="item in orders.current.items" :key="item.variantId" :item="item" compact :editable="false" />
      <dl class="success__totals">
        <div><dt>Shipping</dt><dd><AppPrice :amount="orders.current.shippingCost" /></dd></div>
        <div><dt>Total</dt><dd><AppPrice :amount="orders.current.total" /></dd></div>
      </dl>
    </div>
    <div class="success__actions">
      <AppButton :to="`/account/orders/${orderId}`" variant="secondary">View order</AppButton>
      <AppButton to="/collections/all">Continue shopping</AppButton>
    </div>
  </section>
</template>

<style scoped>
.success { display: flex; flex-direction: column; align-items: center; gap: var(--space-4); text-align: center; padding: var(--space-8) 0; }
.success__text { margin: 0; color: #333; }
.success__box { width: 100%; max-width: 520px; text-align: left; }
.success__totals { margin: var(--space-4) 0 0; display: flex; flex-direction: column; gap: var(--space-2); font-size: 14px; }
.success__totals div { display: flex; justify-content: space-between; }
.success__totals dd { margin: 0; font-weight: 700; }
.success__actions { display: flex; gap: var(--space-3); }
</style>
