<script setup lang="ts">
definePageMeta({ middleware: ['cart-not-empty', 'checkout-step'] })

const addresses = useAddressesStore()
const checkout = useCheckoutStore()
const ui = useUiStore()
const toast = useToast()
const error = ref<string | null>(null)

onMounted(async () => {
  try {
    await addresses.fetch()
    checkout.address ??= addresses.defaultAddress
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Could not load your addresses.'
  }
})

function addNew(): void {
  addresses.editing = null
  ui.openModal('address')
}
function edit(id: string): void {
  addresses.editing = addresses.items.find((a) => a.id === id) ?? null
  ui.openModal('address')
}
function onSaved(id: string): void {
  checkout.address = addresses.items.find((a) => a.id === id) ?? checkout.address
}
async function next(): Promise<void> {
  if (!checkout.address) {
    toast.error('Please choose a delivery address.')
    return
  }
  await navigateTo('/checkout/shipping')
}
</script>

<template>
  <section class="step">
    <AppHeading :level="1" size="sm">Delivery address</AppHeading>
    <div v-if="addresses.loading" class="step__loading"><AppSpinner /></div>
    <ErrorState v-else-if="error" :message="error" @retry="addresses.fetch()" />
    <template v-else>
      <p v-if="addresses.items.length === 0" class="step__empty">You have no saved addresses yet.</p>
      <div class="step__list">
        <AddressCard
          v-for="address in addresses.items"
          :key="address.id"
          :address="address"
          selectable
          :selected="checkout.address?.id === address.id"
          @select="checkout.address = address"
          @edit="edit(address.id)"
          @remove="addresses.remove(address.id)"
        />
      </div>
      <AppButton variant="secondary" @click="addNew"><AppIcon name="plus" :size="14" /> Add new address</AppButton>
      <div class="step__nav">
        <AppButton to="/cart" variant="link">Back to cart</AppButton>
        <AppButton size="lg" @click="next">Continue to shipping</AppButton>
      </div>
    </template>
    <AddressModal @saved="onSaved" />
  </section>
</template>

<style scoped>
.step { display: flex; flex-direction: column; gap: var(--space-6); }
.step__loading { display: flex; justify-content: center; padding: var(--space-8); }
.step__empty { margin: 0; color: var(--color-muted); font-size: 14px; }
.step__list { display: grid; grid-template-columns: 1fr; gap: var(--space-3); }
.step__nav { display: flex; justify-content: space-between; align-items: center; padding-top: var(--space-6); border-top: 1px solid var(--color-border); }
@media (min-width: 768px) {
  .step__list { grid-template-columns: 1fr 1fr; }
}
</style>
