<script setup lang="ts">
/** Molecule: colored label for an order status. */
import type { OrderStatus } from '~/types'

const props = defineProps<{ status: OrderStatus }>()
const variant = computed(() => (props.status === 'cancelled' ? 'muted' : props.status === 'delivered' ? 'default' : 'new'))
const LABELS: Record<OrderStatus, string> = {
  pending: 'Beklemede', paid: 'Ödendi', shipped: 'Kargoya verildi', delivered: 'Teslim edildi', cancelled: 'İptal edildi',
}
</script>

<template>
  <AppBadge :variant="variant">{{ LABELS[status] }}</AppBadge>
</template>
