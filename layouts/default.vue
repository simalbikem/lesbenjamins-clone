<!-- Template: storefront layout. Places the header, footer and global overlays around the page. -->
<template>
  <div class="layout layout--default">
    <SiteHeader />
    <main class="layout__main">
      <slot />
    </main>
    <SiteFooter />
    <MobileMenu />
    <MiniCart />
    <SearchOverlay />
    <QuickViewModal />
    <LoginModal />
    <ReviewModal />
    <ToastContainer />
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.layout__main { flex: 1; }
</style>
