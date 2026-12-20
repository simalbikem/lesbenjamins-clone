<script setup lang="ts">
/**
 * Organism: rating summary and review list for a product.
 * Reviews are user data and come from Firestore (see stores/reviews.ts).
 */
const props = defineProps<{ productId: string; rating: number; reviewCount: number }>()

const reviews = useReviewsStore()
const auth = useAuthStore()
const ui = useUiStore()

onMounted(() => {
  void reviews.fetchForProduct(props.productId)
})

const list = computed(() => reviews.byProduct[props.productId] ?? [])

function writeReview(): void {
  if (!auth.isLoggedIn) {
    ui.openModal('login')
    return
  }
  ui.openReview(props.productId)
}
</script>

<template>
  <div class="reviews">
    <div class="reviews__summary">
      <AppHeading :level="2" size="md">Reviews</AppHeading>
      <div class="reviews__score">
        <span class="reviews__number">{{ rating.toFixed(1) }}</span>
        <AppRating :value="rating" :count="reviewCount" :size="16" />
      </div>
      <AppButton variant="secondary" size="sm" @click="writeReview">Write a review</AppButton>
    </div>
    <ClientOnly>
      <div v-if="reviews.loading" class="reviews__loading"><AppSpinner /></div>
      <p v-else-if="list.length === 0" class="reviews__empty">No reviews from customers yet. Be the first to write one.</p>
      <ul v-else class="reviews__list">
        <li v-for="review in list" :key="review.id" class="reviews__item">
          <AppRating :value="review.rating" />
          <p class="reviews__title">{{ review.title }}</p>
          <p class="reviews__body">{{ review.body }}</p>
          <p class="reviews__meta">{{ review.authorName }} · {{ review.createdAt.slice(0, 10) }}</p>
        </li>
      </ul>
    </ClientOnly>
  </div>
</template>

<style scoped>
.reviews { display: grid; grid-template-columns: 1fr; gap: var(--space-6); border-top: 1px solid var(--color-border); padding-top: var(--space-8); }
.reviews__summary { display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-3); }
.reviews__score { display: flex; align-items: center; gap: var(--space-3); }
.reviews__number { font-size: 32px; font-weight: 700; }
.reviews__empty { color: var(--color-muted); font-size: 14px; }
.reviews__list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
.reviews__item { padding: var(--space-4) 0; border-bottom: 1px solid var(--color-border); }
.reviews__title { margin: var(--space-2) 0 var(--space-1); font-weight: 700; font-size: 14px; }
.reviews__body { margin: 0; font-size: 14px; line-height: 1.6; }
.reviews__meta { margin: var(--space-2) 0 0; font-size: 12px; color: var(--color-muted); }
@media (min-width: 1024px) {
  .reviews { grid-template-columns: 280px 1fr; }
}
</style>
