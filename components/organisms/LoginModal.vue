<script setup lang="ts">
/** Organism: login modal opened when a guest tries to use an account feature. */
const ui = useUiStore()
const toast = useToast()

function onSuccess(): void {
  ui.closeModal()
  toast.success('Tekrar hoş geldin!')
}
</script>

<template>
  <BaseModal :open="ui.activeModal === 'login'" title="Giriş yap" @close="ui.closeModal()">
    <LoginForm @success="onSuccess" />
    <AppDivider class="login-modal__divider">veya</AppDivider>
    <AppButton to="/account/register" variant="secondary" block @click="ui.closeModal()">Hesap oluştur</AppButton>
  </BaseModal>
</template>

<style scoped>
.login-modal__divider { margin: var(--space-6) 0; }
</style>
