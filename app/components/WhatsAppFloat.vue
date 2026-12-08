<script setup lang="ts">
const { link } = useWhatsApp()
</script>

<template>
  <a
    :href="link('Hi Nazrova, I would like some advice on CCTV cameras.')"
    class="wa-float"
    target="_blank"
    rel="noopener"
    aria-label="Chat with Nazrova on WhatsApp (opens in a new tab)"
  >
    <UiIcon name="whatsapp" :size="30" />
  </a>
</template>

<style scoped>
.wa-float {
  position: fixed;
  right: max(1.25rem, env(safe-area-inset-right, 0px));
  bottom: calc(1.25rem + env(safe-area-inset-bottom, 0px));
  z-index: 40;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--night);
  color: #fff;
  /* thin light ring keeps the Night button visible over dark sections too */
  box-shadow:
    0 0 0 2px rgba(255, 255, 255, 0.9),
    0 8px 22px rgba(18, 20, 23, 0.3);
  transition:
    transform 0.15s ease,
    background-color 0.15s ease;
}
.wa-float:hover {
  transform: scale(1.06);
  background: var(--ink);
}
/* small Signal Orange "live" dot, like the recording light in the logo */
.wa-float::after {
  content: '';
  position: absolute;
  top: 9px;
  right: 9px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--signal);
  box-shadow: 0 0 0 2px var(--night);
}
</style>
