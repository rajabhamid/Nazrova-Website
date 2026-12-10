<script setup lang="ts">
const route = useRoute()
const open = ref(false)
const scrolled = ref(false)

const links = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About us' },
  { to: '/contact', label: 'Contact us' }
]

function isActive(to: string) {
  return to === '/' ? route.path === '/' : route.path.startsWith(to)
}

/* Every page opens on a dark band (the home hero or a page intro marked data-hero).
   The header starts dark over it and turns light once it has scrolled away. */
const overHero = ref(true)

function onScroll() {
  scrolled.value = window.scrollY > 8
  const hero = document.querySelector('[data-hero]')
  overHero.value = hero ? hero.getBoundingClientRect().bottom > 76 : false
}

const dark = computed(() => overHero.value && !open.value)

// Measure again once a new page has replaced the old one (pages fade out, then in)
useNuxtApp().hook('page:finish', () => {
  if (import.meta.client) nextTick(onScroll)
})

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') open.value = false
}

watch(
  () => route.fullPath,
  () => {
    open.value = false
    nextTick(onScroll)
  }
)

watch(open, (v) => {
  if (import.meta.client) document.documentElement.style.overflow = v ? 'hidden' : ''
})

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <header class="header" :class="{ 'header--scrolled': (scrolled || open) && !dark, 'header--dark': dark }">
    <div class="container header__bar">
      <NuxtLink to="/" class="header__brand" aria-label="Nazrova home">
        <NazrovaLogo variant="wordmark" :inverse="dark" />
      </NuxtLink>

      <nav class="header__nav" aria-label="Main">
        <NuxtLink
          v-for="l in links"
          :key="l.to"
          :to="l.to"
          class="header__link"
          :class="{ 'is-active': isActive(l.to) }"
          :aria-current="isActive(l.to) ? 'page' : undefined"
        >
          {{ l.label }}
        </NuxtLink>
      </nav>

      <div class="header__cta">
        <WaButton size="sm" :variant="dark ? 'light' : 'primary'" />
      </div>

      <button
        class="header__toggle"
        type="button"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        @click="open = !open"
      >
        <UiIcon :name="open ? 'close' : 'menu'" :size="26" />
        <span class="visually-hidden">{{ open ? 'Close menu' : 'Open menu' }}</span>
      </button>
    </div>

    <Transition name="menu">
      <div v-if="open" id="mobile-menu" class="mobile">
        <nav class="container mobile__nav" aria-label="Mobile">
          <NuxtLink
            v-for="l in links"
            :key="l.to"
            :to="l.to"
            class="mobile__link"
            :class="{ 'is-active': isActive(l.to) }"
          >
            {{ l.label }}
          </NuxtLink>
          <NuxtLink to="/privacy-policy" class="mobile__link mobile__link--small">Privacy policy</NuxtLink>
          <WaButton block class="mobile__cta" />
        </nav>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid transparent;
  transition: border-color 0.2s ease;
  padding-top: env(safe-area-inset-top, 0px);
}
/* Frosted background sits on its own layer: a backdrop-filter on the header itself
   would trap the full-screen mobile menu (position: fixed) inside the header bar. */
.header::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: rgba(255, 255, 255, 0.97);
  backdrop-filter: saturate(1.4) blur(10px);
}
.header::before {
  transition: background-color 0.35s ease;
}
.header--scrolled {
  border-bottom-color: var(--line);
}

/* Dark state over the home hero */
.header--dark {
  border-bottom-color: var(--night);
}
.header--dark::before {
  background: var(--night);
}
.header--dark .header__link {
  color: var(--on-night-muted);
}
.header--dark .header__link:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}
.header--dark .header__link.is-active {
  color: #fff;
}
.header--dark .header__toggle {
  color: #fff;
}
.header--dark :focus-visible {
  outline-color: var(--mist);
}

.header__bar {
  height: var(--header-h);
  display: flex;
  align-items: center;
  gap: 2rem;
}

.header__brand {
  text-decoration: none;
  margin-right: auto;
  --logo-h: 23px; /* NAZROVA wordmark with the orange dot, the primary logo */
}

.header__nav {
  display: flex;
  gap: 0.25rem;
}

.header__link {
  position: relative;
  padding: 0.55rem 0.9rem;
  font-weight: 500;
  font-size: 0.9875rem;
  text-decoration: none;
  color: var(--graphite);
  border-radius: var(--radius-sm);
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}
.header__link:hover {
  background: var(--fog);
  color: var(--ink);
}
.header__link.is-active {
  color: var(--ink);
  font-weight: 600;
}
/* the recording light marks the current page */
.header__link.is-active::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 0.05rem;
  width: 6px;
  height: 6px;
  margin-left: -3px;
  border-radius: 50%;
  background: var(--signal);
}

.header__toggle {
  display: none;
  width: 48px;
  height: 48px;
  align-items: center;
  justify-content: center;
  border: 0;
  background: transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.mobile {
  position: fixed;
  inset: calc(var(--header-h) + env(safe-area-inset-top, 0px)) 0 0 0;
  background: var(--white);
  overflow-y: auto;
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
.mobile__nav {
  display: flex;
  flex-direction: column;
  padding-block: 1.5rem 2.5rem;
}
.mobile__link {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 1.875rem;
  line-height: 1.2;
  letter-spacing: -0.025em;
  padding-block: 0.6rem;
  text-decoration: none;
  border-bottom: 1px solid var(--line);
}
.mobile__link.is-active::after {
  content: '';
  display: inline-block;
  width: 0.28em;
  height: 0.28em;
  margin-left: 0.12em;
  border-radius: 50%;
  background: var(--signal);
  vertical-align: 0.62em;
}
.mobile__link--small {
  font-family: var(--font-body);
  font-size: 1.0625rem;
  font-weight: 500;
  color: var(--steel);
  border-bottom: 0;
  padding-top: 1.25rem;
}
.mobile__cta {
  margin-top: 1.5rem;
}

.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}
.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 900px) {
  .header__brand {
    --logo-h: 20px;
  }
  .header__nav,
  .header__cta {
    display: none;
  }
  .header__toggle {
    display: inline-flex;
  }
}
</style>
