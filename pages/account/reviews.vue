<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Yorumlarım', description: 'Yazdığınız yorumlar.', robots: 'noindex' })

const reviews = useReviewsStore()
const error = ref<string | null>(null)

async function load(): Promise<void> {
  error.value = null
  try {
    await reviews.fetchMine()
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Yorumlarınız yüklenemedi.'
  }
}
onMounted(load)
</script>

<template>
  <section class="my-reviews">
    <AppHeading :level="1" size="md">Yorumlarım</AppHeading>
    <div v-if="reviews.loading" class="my-reviews__loading"><AppSpinner /></div>
    <ErrorState v-else-if="error" :message="error" @retry="load" />
    <EmptyState v-else-if="reviews.mine.length === 0" title="Henüz yorum yok" text="Satın aldığın ürünler hakkındaki düşüncelerini paylaş." />
    <ul v-else class="my-reviews__list">
      <li v-for="review in reviews.mine" :key="review.id" class="my-reviews__item">
        <AppRating :value="review.rating" />
        <p class="my-reviews__title">{{ review.title }}</p>
        <p class="my-reviews__body">{{ review.body }}</p>
        <p class="my-reviews__meta">
          {{ review.createdAt.slice(0, 10) }} ·
          <NuxtLink :to="`/products/${review.productId}`" class="my-reviews__link">Ürünü görüntüle</NuxtLink>
        </p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.my-reviews { display: flex; flex-direction: column; gap: var(--space-6); }
.my-reviews__loading { display: flex; justify-content: center; padding: var(--space-8); }
.my-reviews__list { list-style: none; margin: 0; padding: 0; }
.my-reviews__item { padding: var(--space-4) 0; border-bottom: 1px solid var(--color-border); }
.my-reviews__title { margin: var(--space-2) 0 var(--space-1); font-weight: 700; font-size: 14px; }
.my-reviews__body { margin: 0; font-size: 14px; line-height: 1.6; }
.my-reviews__meta { margin: var(--space-2) 0 0; font-size: 14px; color: var(--color-muted); }
.my-reviews__link { text-decoration: underline; }
</style>
