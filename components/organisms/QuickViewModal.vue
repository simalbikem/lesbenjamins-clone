<script setup lang="ts">
/** Organism: modal with a short product preview and add to cart. */
const ui = useUiStore()
const cart = useCartStore()
const toast = useToast()

const product = computed(() => ui.quickViewProduct)
const color = ref('')
const size = ref('')
const sizeError = ref<string | null>(null)

watch(product, (p) => {
  color.value = p?.variants[0]?.color ?? ''
  size.value = ''
  sizeError.value = null
})

const colors = computed(() => [...new Set(product.value?.variants.map((v) => v.color) ?? [])])
const sizeOptions = computed(() =>
  (product.value?.variants ?? [])
    .filter((v) => v.color === color.value)
    .map((v) => ({ size: v.size, available: v.stock > 0 })),
)

function addToCart(): void {
  const p = product.value
  const variant = p?.variants.find((v) => v.color === color.value && v.size === size.value)
  if (!p || !variant) {
    sizeError.value = 'Lütfen bir beden seçin.'
    return
  }
  cart.add(p, variant)
  toast.success(`${p.name} sepete eklendi`)
  ui.openDrawer('mini-cart')
}
</script>

<template>
  <BaseModal :open="ui.activeModal === 'quick-view' && !!product" :title="product?.name ?? ''" width="860px" @close="ui.closeModal()">
    <div v-if="product" class="quick-view">
      <AppImage v-if="product.images[0]" :src="product.images[0].url" :alt="product.images[0].alt" />
      <div class="quick-view__info">
        <ProductPrice :price="product.price" :compare-at-price="product.compareAtPrice" />
        <AppRating :value="product.rating" :count="product.reviewCount" />
        <ColorSelector v-model="color" :colors="colors" />
        <SizeSelector v-model="size" :options="sizeOptions" :error="sizeError" />
        <AppButton block @click="addToCart">Sepete ekle</AppButton>
        <AppButton :to="`/products/${product.slug}`" variant="link" @click="ui.closeModal()">Tüm detayları gör</AppButton>
      </div>
    </div>
  </BaseModal>
</template>

<style scoped>
.quick-view { display: grid; grid-template-columns: 1fr; gap: var(--space-6); }
.quick-view__info { display: flex; flex-direction: column; gap: var(--space-4); }
@media (min-width: 768px) {
  .quick-view { grid-template-columns: 1fr 1fr; }
}
</style>
