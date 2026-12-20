<script setup lang="ts">
/** Organism: black strip at the very top with rotating messages and arrows. */
const messages = [
  { text: 'Free delivery on all orders over €100', link: '/policies/shipping-policy' },
  { text: 'Winter Sale: up to 40% off', link: '/sale' },
  { text: 'Easy returns within 14 days', link: '/policies/refund-policy' },
]
const index = ref(0)
const current = computed(() => messages[index.value] ?? { text: '', link: '/' })
let timer: ReturnType<typeof setInterval> | undefined

function go(step: number): void {
  index.value = (index.value + step + messages.length) % messages.length
}
onMounted(() => {
  timer = setInterval(() => go(1), 5000)
})
onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <div class="announcement">
    <AppIconButton label="Previous message" @click="go(-1)"><AppIcon name="chevron-left" :size="18" /></AppIconButton>
    <NuxtLink :to="current.link" class="announcement__link">{{ current.text }}</NuxtLink>
    <AppIconButton label="Next message" @click="go(1)"><AppIcon name="chevron-right" :size="18" /></AppIconButton>
  </div>
</template>

<style scoped>
.announcement { display: flex; align-items: center; justify-content: center; height: 40px; background: var(--color-accent); color: #fff; }
.announcement__link { width: min(420px, 74vw); text-align: center; font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
</style>
