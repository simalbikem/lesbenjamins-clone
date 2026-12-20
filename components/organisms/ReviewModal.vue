<script setup lang="ts">
/** Organism: write a review for the product the shopper is looking at. */
const props = defineProps<{ productId?: string }>()

const ui = useUiStore()
const reviews = useReviewsStore()
const toast = useToast()
const route = useRoute()

const rating = ref(0)
const form = ref({ title: '', body: '', rating: '' })
watch(rating, (value) => { form.value.rating = value ? String(value) : '' })
const { errors, touch, validate, reset } = useFormValidation(form, {
  rating: [rules.required('Please choose a rating.')],
  title: [rules.required()],
  body: [rules.required(), rules.minLength(20, 'Please write at least 20 characters.')],
})
const saving = ref(false)

/** The product comes from the prop or from the current product page. */
const productId = computed(() => props.productId ?? ui.reviewProductId)

async function submit(): Promise<void> {
  if (!validate() || !productId.value) return
  saving.value = true
  try {
    await reviews.add({ productId: productId.value, rating: rating.value, title: form.value.title.trim(), body: form.value.body.trim() })
    toast.success('Thanks for your review!')
    close()
  } catch (error) {
    toast.error(error instanceof Error ? error.message : 'Could not save the review.')
  } finally {
    saving.value = false
  }
}

function close(): void {
  rating.value = 0
  form.value = { title: '', body: '', rating: '' }
  reset()
  ui.closeModal()
}

watch(() => route.path, () => {
  if (ui.activeModal === 'review') close()
})
</script>

<template>
  <BaseModal :open="ui.activeModal === 'review'" title="Write a review" @close="close">
    <form class="review-form" novalidate @submit.prevent="submit">
      <fieldset class="review-form__stars">
        <legend class="review-form__legend">Your rating</legend>
        <button
          v-for="n in 5"
          :key="n"
          type="button"
          class="review-form__star"
          :class="{ 'review-form__star--on': n <= rating }"
          :aria-label="`${n} star${n > 1 ? 's' : ''}`"
          :aria-pressed="n === rating"
          @click="rating = n"
        >★</button>
        <p v-if="errors.rating" class="review-form__error" role="alert">{{ errors.rating }}</p>
      </fieldset>
      <FormField label="Title" for-id="review-title" :error="errors.title" required>
        <AppInput id="review-title" v-model="form.title" :invalid="!!errors.title" @blur="touch('title')" />
      </FormField>
      <FormField label="Review" for-id="review-body" :error="errors.body" required>
        <textarea id="review-body" v-model="form.body" class="review-form__textarea" rows="5" @blur="touch('body')" />
      </FormField>
      <AppButton type="submit" :loading="saving">Submit review</AppButton>
    </form>
  </BaseModal>
</template>

<style scoped>
.review-form { display: flex; flex-direction: column; gap: var(--space-4); }
.review-form__stars { border: 0; padding: 0; margin: 0; }
.review-form__legend { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: var(--space-2); }
.review-form__star { border: 0; background: none; font-size: 28px; color: #d0d0d0; cursor: pointer; padding: 0 2px; }
.review-form__star--on { color: var(--color-accent); }
.review-form__error { margin: var(--space-1) 0 0; font-size: 12px; color: var(--color-sale); }
.review-form__textarea { width: 100%; padding: 12px 14px; font: inherit; font-size: 14px; border: 1px solid var(--color-border); resize: vertical; }
</style>
