<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Adreslerim', description: 'Kayıtlı adresleriniz.', robots: 'noindex' })

const addresses = useAddressesStore()
const ui = useUiStore()
const toast = useToast()
const error = ref<string | null>(null)

async function load(): Promise<void> {
  error.value = null
  try {
    await addresses.fetch()
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Adresleriniz yüklenemedi.'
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
    toast.info('Adres silindi')
  } catch (e) {
    toast.error(e instanceof Error ? e.message : 'Adres silinemedi.')
  }
}
</script>

<template>
  <section class="addresses">
    <div class="addresses__head">
      <AppHeading :level="1" size="md">Adreslerim</AppHeading>
      <AppButton variant="secondary" size="sm" @click="addNew"><AppIcon name="plus" :size="14" /> Adres ekle</AppButton>
    </div>
    <div v-if="addresses.loading" class="addresses__grid">
      <AppSkeleton v-for="n in 2" :key="n" height="160px" />
    </div>
    <ErrorState v-else-if="error" :message="error" @retry="load" />
    <EmptyState v-else-if="addresses.items.length === 0" title="Kayıtlı adres yok" text="Daha hızlı ödeme için bir adres ekle." />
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
