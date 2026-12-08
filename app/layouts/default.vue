<script setup lang="ts">
const route = useRoute()
</script>

<template>
  <div class="shell">
    <a href="#main" class="skip-link">Skip to content</a>
    <AppHeader />
    <main id="main" class="shell__main">
      <slot />
    </main>
    <AppFooter />
    <WhatsAppFloat v-if="route.path !== '/contact'" />
  </div>
</template>

<style scoped>
.shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.shell__main {
  flex: 1;
}
</style>
