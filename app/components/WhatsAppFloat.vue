<script setup lang="ts">
const { link } = useWhatsApp()
const route = useRoute()

/* On the home page the hero already has a WhatsApp button, so the floating one
   waits until the hero has scrolled away (it would otherwise cover the camera demo). */
const shown = ref(route.path !== '/')

function onScroll() {
  if (route.path !== '/') {
    shown.value = true
    return
  }
  const hero = document.querySelector('.hero')
  shown.value = hero ? hero.getBoundingClientRect().bottom < window.innerHeight * 0.35 : true
}

watch(
  () => route.path,
  () => nextTick(onScroll)
)

// Measure again once a new page has replaced the old one (pages fade out, then in)
useNuxtApp().hook('page:finish', () => {
  if (import.meta.client) nextTick(onScroll)
})

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <a
    :href="link('Hi Nazrova, I would like some advice on CCTV cameras.')"
    class="wa-float"
    :class="{ 'is-hidden': !shown }"
    :tabindex="shown ? undefined : -1"
    :aria-hidden="shown ? undefined : 'true'"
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
    transform 0.35s var(--ease-out),
    opacity 0.25s ease,
    background-color 0.15s ease;
}
.wa-float:hover {
  transform: scale(1.06);
  background: var(--ink);
}
.wa-float.is-hidden {
  opacity: 0;
  transform: scale(0.6) translateY(20px);
  pointer-events: none;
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
