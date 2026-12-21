<script setup lang="ts">
definePageMeta({ middleware: ['cart-not-empty', 'checkout-step'] })

const checkout = useCheckoutStore()
const toast = useToast()

const form = ref({ name: '', number: '', expiry: '', cvc: '' })
const { errors, touch, validate } = useFormValidation(form, {
  name: [rules.required()],
  number: [rules.required(), rules.pattern(/^\d{16}$/, 'Kart numarası 16 haneli olmalıdır.')],
  expiry: [rules.required(), rules.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/, 'AA/YY biçimini kullanın.'), (v) => !isExpired(v) || 'Bu kartın süresi dolmuş.'],
  cvc: [rules.required(), rules.pattern(/^\d{3,4}$/, 'CVC 3 veya 4 haneli olmalıdır.')],
})

function isExpired(value: string): boolean {
  const match = /^(\d{2})\/(\d{2})$/.exec(value)
  if (!match) return false
  const end = new Date(2000 + Number(match[2]), Number(match[1]), 1)
  return end <= new Date()
}

/** Shows the card number in groups of four while typing. */
const displayNumber = computed({
  get: () => form.value.number.replace(/(\d{4})(?=\d)/g, '$1 '),
  set: (v: string) => { form.value.number = v.replace(/\D/g, '').slice(0, 16) },
})
const displayExpiry = computed({
  get: () => form.value.expiry,
  set: (v: string) => {
    const digits = v.replace(/\D/g, '').slice(0, 4)
    form.value.expiry = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
  },
})

async function pay(): Promise<void> {
  if (!validate()) return
  try {
    const order = await checkout.placeOrder()
    await navigateTo({ path: '/checkout/success', query: { order: order.id } })
  } catch (error) {
    toast.error(error instanceof Error ? error.message : 'Ödeme başarısız.')
  }
}
</script>

<template>
  <section class="step">
    <AppHeading :level="1" size="sm">Ödeme</AppHeading>
    <p class="step__notice">Bu bir simülasyondur. Gerçek kart bilgisi girmeyin. 4242 4242 4242 4242, ileri bir tarih ve herhangi bir CVC deneyin.</p>
    <form class="step__form" novalidate @submit.prevent="pay">
      <FormField label="Kart üzerindeki isim" for-id="card-name" :error="errors.name" required>
        <AppInput id="card-name" v-model="form.name" autocomplete="cc-name" :invalid="!!errors.name" @blur="touch('name')" />
      </FormField>
      <FormField label="Kart numarası" for-id="card-number" :error="errors.number" required>
        <AppInput id="card-number" v-model="displayNumber" autocomplete="cc-number" placeholder="1234 5678 9012 3456" :invalid="!!errors.number" @blur="touch('number')" />
      </FormField>
      <div class="step__row">
        <FormField label="Son kullanma" for-id="card-expiry" :error="errors.expiry" required>
          <AppInput id="card-expiry" v-model="displayExpiry" autocomplete="cc-exp" placeholder="AA/YY" :invalid="!!errors.expiry" @blur="touch('expiry')" />
        </FormField>
        <FormField label="CVC" for-id="card-cvc" :error="errors.cvc" required>
          <AppInput id="card-cvc" v-model="form.cvc" autocomplete="cc-csc" placeholder="123" :invalid="!!errors.cvc" @blur="touch('cvc')" />
        </FormField>
      </div>
      <div class="step__nav">
        <AppButton to="/checkout/shipping" variant="link">Geri</AppButton>
        <AppButton type="submit" size="lg" :loading="checkout.placing">Şimdi öde</AppButton>
      </div>
    </form>
  </section>
</template>

<style scoped>
.step { display: flex; flex-direction: column; gap: var(--space-6); }
.step__notice { margin: 0; padding: var(--space-3) var(--space-4); background: #fff7e0; font-size: 14px; }
.step__form { display: flex; flex-direction: column; gap: var(--space-4); }
.step__row { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-3); }
.step__nav { display: flex; justify-content: space-between; align-items: center; padding-top: var(--space-6); border-top: 1px solid var(--color-border); }
</style>
