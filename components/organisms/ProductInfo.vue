<script setup lang="ts">
/** Organism: product title, price, variant pickers, add to cart and details. */
import type { Product } from '~/types'

const props = defineProps<{ product: Product }>()

const cart = useCartStore()
const favorites = useFavoritesStore()
const ui = useUiStore()
const toast = useToast()

const colors = computed(() => [...new Set(props.product.variants.map((v) => v.color))])
const color = ref(colors.value[0] ?? '')
const size = ref('')
const quantity = ref(1)
const sizeError = ref<string | null>(null)

const sizeOptions = computed(() =>
  props.product.variants.filter((v) => v.color === color.value).map((v) => ({ size: v.size, available: v.stock > 0 })),
)
const variant = computed(() => props.product.variants.find((v) => v.color === color.value && v.size === size.value))
const soldOut = computed(() => props.product.variants.every((v) => v.stock === 0))
const genderLabel = computed(() => ({ men: 'Erkek', women: 'Kadın', kids: 'Çocuk', unisex: 'Unisex' })[props.product.gender])
const lowStock = computed(() => (variant.value && variant.value.stock > 0 && variant.value.stock <= 3 ? variant.value.stock : 0))

watch(color, () => {
  size.value = ''
})
watch(size, () => {
  sizeError.value = null
  quantity.value = 1
})

function addToCart(): void {
  if (!variant.value) {
    sizeError.value = 'Lütfen bir beden seçin.'
    return
  }
  cart.add(props.product, variant.value, quantity.value)
  toast.success(`${props.product.name} sepete eklendi`)
  ui.openDrawer('mini-cart')
}

function toggleFavorite(): void {
  const added = favorites.toggle(props.product.id)
  toast.info(added ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı')
}
</script>

<template>
  <div class="info">
    <div class="info__head">
      <p class="info__kind">{{ genderLabel }} / {{ color }}</p>
      <AppHeading :level="1" size="lg" class="info__name">{{ product.name }}</AppHeading>
      <p class="info__brand" lang="en">{{ product.brandName }}</p>
      <ProductPrice show-discount class="info__price" :price="product.price" :compare-at-price="product.compareAtPrice" :currency="product.currency" />
      <a href="#reviews" class="info__rating"><AppRating :value="product.rating" :count="product.reviewCount" /></a>
    </div>
    <ColorSelector v-model="color" :colors="colors" />
    <p class="info__sku">Ürün kodu: LB-{{ product.id.toUpperCase() }}</p>
    <SizeSelector v-model="size" :options="sizeOptions" :error="sizeError" />
    <p v-if="soldOut" class="info__stock info__stock--low">Tükendi</p>
    <p v-else-if="lowStock" class="info__stock info__stock--low">Stokta yalnızca {{ lowStock }} adet kaldı</p>
    <p v-else class="info__stock">Stokta, kargoya hazır.</p>
    <div class="info__buy">
      <QuantitySelector v-model="quantity" :max="variant?.stock || 10" class="info__qty" />
      <AppButton block size="lg" :disabled="soldOut" @click="addToCart">{{ soldOut ? 'Tükendi' : 'Sepete ekle' }}</AppButton>
      <ClientOnly>
        <AppIconButton :label="favorites.has(product.id) ? 'Favorilerden çıkar' : 'Favorilere ekle'" class="info__fav" @click="toggleFavorite">
          <AppIcon :name="favorites.has(product.id) ? 'heart-filled' : 'heart'" />
        </AppIconButton>
      </ClientOnly>
    </div>
    <div class="info__details">
      <AccordionItem title="Açıklama" open>
        <p>{{ product.description }}</p>
      </AccordionItem>
      <AccordionItem title="Beden ve kalıp">
        <p>Model 185 cm boyunda ve L beden giyiyor. Normal kalıp için her zamanki bedeninizi seçin.</p>
      </AccordionItem>
      <AccordionItem title="Kargo ve iade">
        <p>5.000 TL üzeri siparişlerde ücretsiz kargo. 14 gün içinde iade kabul edilir.</p>
        <NuxtLink to="/policies/refund-policy" class="info__link">İade ve geri ödeme politikası</NuxtLink>
      </AccordionItem>
    </div>
  </div>
</template>

<style scoped>
.info { display: flex; flex-direction: column; gap: 20px; }
.info__head { display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-2); }
.info__kind { margin: 0; font-size: 16px; color: #444; }
.info__name { text-transform: uppercase; font-weight: 400; }
.info__brand { margin: var(--space-1) 0 var(--space-4); font-size: 18px; text-transform: uppercase; color: #5c5c5c; }
.info__price { font-size: 19px; }
.info__sku { margin: 0; font-size: 13px; color: var(--color-muted); }
.info__stock { margin: 0; padding-bottom: 14px; border-bottom: 5px solid var(--color-success); font-size: 16px; color: var(--color-success); }
.info__stock--low { color: var(--color-sale); border-color: var(--color-sale); }
.info__buy { display: grid; grid-template-columns: 1fr 64px; gap: 28px var(--space-4); align-items: stretch; }
.info__qty { grid-column: 1 / -1; justify-self: start; }
.info__buy .info__fav { width: 100%; height: 100%; border: 1px solid var(--color-accent); border-radius: var(--radius); }
.info__link { text-decoration: underline; }
</style>
