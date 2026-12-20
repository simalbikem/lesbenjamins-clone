<script setup lang="ts">
// Catch-all route: any unknown path becomes a 404 handled by error.vue.
const route = useRoute()
throw createError({
  statusCode: 404,
  statusMessage: `Page not found: ${route.path}`,
  fatal: true,
})
</script>

<template>
  <div />
</template>
