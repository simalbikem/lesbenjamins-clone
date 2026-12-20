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
    toast.success(addresses.editing ? 'Address updated' : 'Address added')
    emit('saved', saved.id)
    close()
  } catch (error) {
    toast.error(error instanceof Error ? error.message : 'Could not save the address.')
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
  <BaseModal :open="ui.activeModal === 'address'" :title="addresses.editing ? 'Edit address' : 'Add new address'" width="640px" @close="close">
    <AddressForm :initial="addresses.editing" :loading="saving" @submit="onSubmit" @cancel="close" />
  </BaseModal>
</template>
