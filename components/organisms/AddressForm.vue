<script setup lang="ts">
/** Organism: address form with validation. Emits the cleaned address on submit. */
import type { Address } from '~/types'
import type { AddressInput } from '~/stores/addresses'

const props = withDefaults(defineProps<{ initial?: Address | null; submitLabel?: string; loading?: boolean }>(), {
  initial: null,
  submitLabel: 'Adresi kaydet',
  loading: false,
})
const emit = defineEmits<{ submit: [address: AddressInput]; cancel: [] }>()

function fromAddress(a: Address | null) {
  return {
    title: a?.title ?? 'Ev',
    fullName: a?.fullName ?? '',
    phone: a?.phone ?? '',
    line1: a?.line1 ?? '',
    line2: a?.line2 ?? '',
    city: a?.city ?? '',
    district: a?.district ?? '',
    postalCode: a?.postalCode ?? '',
    country: a?.country ?? 'Türkiye',
  }
}

const form = ref(fromAddress(props.initial))
const isDefault = ref(props.initial?.isDefault ?? false)
watch(() => props.initial, (a) => {
  form.value = fromAddress(a)
  isDefault.value = a?.isDefault ?? false
  reset()
})

const { errors, touch, validate, reset } = useFormValidation(form, {
  title: [rules.required()],
  fullName: [rules.required()],
  phone: [rules.required(), rules.pattern(/^\+?\d{10,13}$/, 'Geçerli bir telefon numarası girin.')],
  line1: [rules.required()],
  city: [rules.required()],
  district: [rules.required()],
  postalCode: [rules.required(), rules.pattern(/^\d{5}$/, 'Posta kodu 5 haneli olmalıdır.')],
  country: [rules.required()],
})

const countries = [
  { value: 'Türkiye', label: 'Türkiye' },
  { value: 'Germany', label: 'Almanya' },
  { value: 'France', label: 'Fransa' },
  { value: 'United Kingdom', label: 'Birleşik Krallık' },
]

function submit(): void {
  if (!validate()) return
  const f = form.value
  emit('submit', {
    title: f.title.trim(),
    fullName: f.fullName.trim(),
    phone: f.phone.replace(/\s/g, ''),
    line1: f.line1.trim(),
    line2: f.line2.trim() || null,
    city: f.city.trim(),
    district: f.district.trim(),
    postalCode: f.postalCode.trim(),
    country: f.country,
    isDefault: isDefault.value,
  })
}
</script>

<template>
  <form class="address-form" novalidate @submit.prevent="submit">
    <div class="address-form__row">
      <FormField label="Adres başlığı" for-id="addr-title" :error="errors.title" required>
        <AppInput id="addr-title" v-model="form.title" placeholder="Ev, İş..." :invalid="!!errors.title" @blur="touch('title')" />
      </FormField>
      <FormField label="Ad soyad" for-id="addr-name" :error="errors.fullName" required>
        <AppInput id="addr-name" v-model="form.fullName" autocomplete="name" :invalid="!!errors.fullName" @blur="touch('fullName')" />
      </FormField>
    </div>
    <FormField label="Telefon" for-id="addr-phone" :error="errors.phone" required>
      <AppInput id="addr-phone" v-model="form.phone" type="tel" autocomplete="tel" placeholder="+90 5xx xxx xx xx" :invalid="!!errors.phone" @blur="touch('phone')" />
    </FormField>
    <FormField label="Adres" for-id="addr-line1" :error="errors.line1" required>
      <AppInput id="addr-line1" v-model="form.line1" autocomplete="address-line1" :invalid="!!errors.line1" @blur="touch('line1')" />
    </FormField>
    <FormField label="Apartman, daire (isteğe bağlı)" for-id="addr-line2">
      <AppInput id="addr-line2" v-model="form.line2" autocomplete="address-line2" />
    </FormField>
    <div class="address-form__row">
      <FormField label="İl" for-id="addr-city" :error="errors.city" required>
        <AppInput id="addr-city" v-model="form.city" autocomplete="address-level1" :invalid="!!errors.city" @blur="touch('city')" />
      </FormField>
      <FormField label="İlçe" for-id="addr-district" :error="errors.district" required>
        <AppInput id="addr-district" v-model="form.district" autocomplete="address-level2" :invalid="!!errors.district" @blur="touch('district')" />
      </FormField>
    </div>
    <div class="address-form__row">
      <FormField label="Posta kodu" for-id="addr-zip" :error="errors.postalCode" required>
        <AppInput id="addr-zip" v-model="form.postalCode" autocomplete="postal-code" :invalid="!!errors.postalCode" @blur="touch('postalCode')" />
      </FormField>
      <FormField label="Ülke" for-id="addr-country" :error="errors.country" required>
        <AppSelect id="addr-country" v-model="form.country" :options="countries" />
      </FormField>
    </div>
    <AppCheckbox v-model="isDefault">Varsayılan adres olarak kullan</AppCheckbox>
    <div class="address-form__actions">
      <AppButton type="submit" :loading="loading">{{ submitLabel }}</AppButton>
      <AppButton variant="ghost" @click="emit('cancel')">Vazgeç</AppButton>
    </div>
  </form>
</template>

<style scoped>
.address-form { display: flex; flex-direction: column; gap: var(--space-4); }
.address-form__row { display: grid; grid-template-columns: 1fr; gap: var(--space-4); }
.address-form__actions { display: flex; gap: var(--space-3); }
@media (min-width: 768px) {
  .address-form__row { grid-template-columns: 1fr 1fr; }
}
</style>
