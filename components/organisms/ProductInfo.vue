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
    sizeError.value = 'Please select a size.'
    return
  }
  cart.add(props.product, variant.value, quantity.value)
  toast.success(`${props.product.name} added to cart`)
  ui.openDrawer('mini-cart')
}

function toggleFavorite(): void {
  const added = favorites.toggle(props.product.id)
  toast.info(added ? 'Added to wishlist' : 'Removed from wishlist')
}
</script>

<template>
  <div class="info">
    <div class="info__head">
      <AppHeading :level="1" size="md">{{ product.name }}</AppHeading>
      <ProductPrice :price="product.price" :compare-at-price="product.compareAtPrice" :currency="product.currency" />
      <a href="#reviews" class="info__rating"><AppRating :value="product.rating" :count="product.reviewCount" /></a>
    </div>
    <ColorSelector v-model="color" :colors="colors" />
    <SizeSelector v-model="size" :options="sizeOptions" :error="sizeError" />
    <p v-if="lowStock" class="info__stock">Only {{ lowStock }} left in stock</p>
    <div class="info__buy">
      <QuantitySelector v-model="quantity" :max="variant?.stock || 10" />
      <AppButton block :disabled="soldOut" @click="addToCart">{{ soldOut ? 'Sold out' : 'Add to cart' }}</AppButton>
      <ClientOnly>
        <AppIconButton :label="favorites.has(product.id) ? 'Remove from wishlist' : 'Add to wishlist'" class="info__fav" @click="toggleFavorite">
          <AppIcon :name="favorites.has(product.id) ? 'heart-filled' : 'heart'" />
        </AppIconButton>
      </ClientOnly>
    </div>
    <div class="info__details">
      <AccordionItem title="Description" open>
        <p>{{ product.description }}</p>
      </AccordionItem>
      <AccordionItem title="Size & fit">
        <p>Model is 185 cm and wears size L. For a regular fit, take your usual size.</p>
      </AccordionItem>
      <AccordionItem title="Shipping & returns">
        <p>Free delivery on orders over €100. Returns accepted within 14 days.</p>
        <NuxtLink to="/policies/refund-policy" class="info__link">Return & refund policy</NuxtLink>
      </AccordionItem>
    </div>
  </div>
</template>

<style scoped>
.info { display: flex; flex-direction: column; gap: var(--space-6); }
.info__head { display: flex; flex-direction: column; gap: var(--space-2); }
.info__stock { margin: 0; font-size: 12px; color: var(--color-sale); }
.info__buy { display: grid; grid-template-columns: auto 1fr auto; gap: var(--space-2); align-items: stretch; }
.info__fav { height: 100%; border: 1px solid var(--color-border); }
.info__link { text-decoration: underline; }
</style>
