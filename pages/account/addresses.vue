<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Addresses', description: 'Your saved addresses.', robots: 'noindex' })

const addresses = useAddressesStore()
const ui = useUiStore()
const toast = useToast()
const error = ref<string | null>(null)

async function load(): Promise<void> {
  error.value = null
  try {
    await addresses.fetch()
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Could not load your addresses.'
  }
}
onMounted(load)

function addNew(): void {
  addresses.editing = null
  ui.openModal('address')
}
function edit(id: string): void {
  addresses.editing = addresses.items.find((a) => a.id === id) ?? null
  ui.openModal('address')
}
async function remove(id: string): Promise<void> {
  try {
    await addresses.remove(id)
    toast.info('Address deleted')
  } catch (e) {
    toast.error(e instanceof Error ? e.message : 'Could not delete the address.')
  }
}
</script>

<template>
  <section class="addresses">
    <div class="addresses__head">
      <AppHeading :level="1" size="md">Addresses</AppHeading>
      <AppButton variant="secondary" size="sm" @click="addNew"><AppIcon name="plus" :size="14" /> Add address</AppButton>
    </div>
    <div v-if="addresses.loading" class="addresses__grid">
      <AppSkeleton v-for="n in 2" :key="n" height="160px" />
    </div>
    <ErrorState v-else-if="error" :message="error" @retry="load" />
    <EmptyState v-else-if="addresses.items.length === 0" title="No saved addresses" text="Add an address to check out faster." />
    <div v-else class="addresses__grid">
      <AddressCard v-for="address in addresses.items" :key="address.id" :address="address" @edit="edit(address.id)" @remove="remove(address.id)" />
    </div>
  </section>
</template>

<style scoped>
.addresses { display: flex; flex-direction: column; gap: var(--space-6); }
.addresses__head { display: flex; justify-content: space-between; align-items: center; }
.addresses__grid { display: grid; grid-template-columns: 1fr; gap: var(--space-3); }
@media (min-width: 768px) {
  .addresses__grid { grid-template-columns: 1fr 1fr; }
}
</style>
