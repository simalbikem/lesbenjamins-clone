<script setup lang="ts">
/** Molecule: colored label for an order status. */
import type { OrderStatus } from '~/types'

const props = defineProps<{ status: OrderStatus }>()
const variant = computed(() => (props.status === 'cancelled' ? 'muted' : props.status === 'delivered' ? 'default' : 'new'))
</script>

<template>
  <AppBadge :variant="variant">{{ status }}</AppBadge>
</template>
