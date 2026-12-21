<script setup lang="ts">
/** Organism: add or edit address modal, used in checkout and in the account area. */
import type { AddressInput } from '~/stores/addresses'

const ui = useUiStore()
const addresses = useAddressesStore()
const toast = useToast()
const saving = ref(false)
const emit = defineEmits<{ saved: [id: string] }>()

async function onSubmit(input: AddressInput): Promise<void> {
  saving.value = true
  try {
    const saved = await addresses.save(input, addresses.editing?.id)
    toast.success(addresses.editing ? 'Adres güncellendi' : 'Adres eklendi')
    emit('saved', saved.id)
    close()
  } catch (error) {
    toast.error(error instanceof Error ? error.message : 'Adres kaydedilemedi.')
  } finally {
    saving.value = false
  }
}

function close(): void {
  addresses.editing = null
  ui.closeModal()
}
</script>

<template>
  <BaseModal :open="ui.activeModal === 'address'" :title="addresses.editing ? 'Adresi düzenle' : 'Yeni adres ekle'" width="640px" @close="close">
    <AddressForm :initial="addresses.editing" :loading="saving" @submit="onSubmit" @cancel="close" />
  </BaseModal>
</template>
