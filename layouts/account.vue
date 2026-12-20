<!-- Template: account area with header, account side menu and footer. -->
<template>
  <div class="layout layout--account">
    <SiteHeader />
    <div class="layout__body">
      <aside class="layout__nav">
        <AccountNav />
      </aside>
      <main class="layout__main">
        <slot />
      </main>
    </div>
    <SiteFooter />
    <MobileMenu />
    <MiniCart />
    <SearchOverlay />
    <AddressModal />
    <ReviewModal />
    <ToastContainer />
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.layout__body { flex: 1; display: grid; grid-template-columns: 1fr; gap: var(--space-6); padding: var(--space-6) var(--space-4); max-width: var(--container); width: 100%; margin: 0 auto; }
@media (min-width: 768px) {
  .layout__body { grid-template-columns: 220px 1fr; }
}
</style>
