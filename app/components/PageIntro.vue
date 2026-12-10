<script setup lang="ts">
/**
 * Dark page intro used at the top of every inner page, matching the home hero:
 * viewfinder corners close in, the title pulls into focus and a closing full stop
 * becomes the orange recording light. `crumbs` adds steps between Home and the page.
 */
const props = defineProps<{
  title: string
  lede?: string
  crumb?: string
  crumbs?: { label: string; to: string }[]
  label?: string
}>()

const titleMain = computed(() => (props.title.endsWith('.') ? props.title.slice(0, -1) : props.title))
const titleDot = computed(() => props.title.endsWith('.'))
</script>

<template>
  <header class="intro on-dark" data-hero>
    <span class="intro__corner intro__corner--tl" aria-hidden="true" />
    <span class="intro__corner intro__corner--tr" aria-hidden="true" />
    <span class="intro__corner intro__corner--bl" aria-hidden="true" />
    <span class="intro__corner intro__corner--br" aria-hidden="true" />

    <div class="container intro__inner">
      <nav v-if="crumb" class="intro__crumbs" aria-label="Breadcrumb">
        <NuxtLink to="/">Home</NuxtLink>
        <template v-for="c in crumbs" :key="c.to">
          <span aria-hidden="true">/</span>
          <NuxtLink :to="c.to">{{ c.label }}</NuxtLink>
        </template>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{{ crumb }}</span>
      </nav>
      <p v-if="label" class="label intro__label">{{ label }}</p>
      <h1 class="intro__title">{{ titleMain }}<span v-if="titleDot" class="rec-dot intro__dot" aria-hidden="true" /></h1>
      <p v-if="lede" class="intro__lede">{{ lede }}</p>
      <div v-if="$slots.default" class="intro__extra">
        <slot />
      </div>
    </div>
  </header>
</template>

<style scoped>
.intro {
  position: relative;
  overflow: hidden;
  background-color: var(--night);
  background-image: radial-gradient(50% 80% at 85% 100%, var(--ir-glow), transparent 70%);
  color: #fff;
}

.intro__inner {
  position: relative;
  padding-block: clamp(2.5rem, 1.5rem + 4vw, 5rem) clamp(3rem, 2rem + 4vw, 5.5rem);
}

/* Viewfinder corners, as on the home hero */
.intro__corner {
  --size: clamp(22px, 2.6vw, 40px);
  --off: clamp(10px, 1.4vw, 22px);
  position: absolute;
  width: var(--size);
  height: var(--size);
  border: 2px solid rgba(255, 255, 255, 0.26);
  pointer-events: none;
  animation: corner-in 0.9s var(--ease-out) both;
}
.intro__corner--tl {
  top: var(--off);
  left: var(--off);
  border-right: 0;
  border-bottom: 0;
  border-top-left-radius: 10px;
  --dx: -14px;
  --dy: -14px;
}
.intro__corner--tr {
  top: var(--off);
  right: var(--off);
  border-left: 0;
  border-bottom: 0;
  border-top-right-radius: 10px;
  --dx: 14px;
  --dy: -14px;
}
.intro__corner--bl {
  bottom: var(--off);
  left: var(--off);
  border-right: 0;
  border-top: 0;
  border-bottom-left-radius: 10px;
  --dx: -14px;
  --dy: 14px;
}
.intro__corner--br {
  bottom: var(--off);
  right: var(--off);
  border-left: 0;
  border-top: 0;
  border-bottom-right-radius: 10px;
  --dx: 14px;
  --dy: 14px;
}
@keyframes corner-in {
  from {
    opacity: 0;
    transform: translate(var(--dx), var(--dy));
  }
}

.intro__crumbs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-size: var(--fs-sm);
  color: var(--on-night-muted);
  margin-bottom: 1.5rem;
  animation: rise 0.7s var(--ease-out) 0.05s both;
}
.intro__crumbs a {
  color: var(--on-night-muted);
  text-underline-offset: 3px;
}
.intro__crumbs a:hover {
  color: #fff;
}
.intro__crumbs [aria-current] {
  color: #fff;
}

.intro__label {
  margin-bottom: 1.1rem;
  animation: rise 0.7s var(--ease-out) 0.1s both;
}

.intro__title {
  font-size: var(--fs-hero);
  line-height: 1.04;
  letter-spacing: -0.035em;
  font-weight: 800;
  max-width: 20ch;
  color: #fff;
  animation: focus-in 1.1s var(--ease-lens) 0.15s both;
}
.intro__dot {
  animation:
    rec-on 0.6s linear 0.9s both,
    rec-glow 2.8s ease-in-out 1.6s infinite;
}

.intro__lede {
  margin-top: 1.4rem;
  max-width: 44rem;
  font-size: var(--fs-md);
  line-height: 1.6;
  color: var(--on-night-muted);
  animation: rise 0.9s var(--ease-out) 0.45s both;
}

.intro__extra {
  margin-top: 2rem;
  animation: rise 0.9s var(--ease-out) 0.55s both;
}

@keyframes focus-in {
  from {
    opacity: 0;
    filter: blur(14px);
    transform: scale(1.03);
  }
  55% {
    opacity: 1;
  }
  to {
    opacity: 1;
    filter: blur(0);
    transform: none;
  }
}
@keyframes rise {
  from {
    opacity: 0;
    filter: blur(5px);
    transform: translateY(12px);
  }
}
@keyframes rec-on {
  0% {
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  40% {
    opacity: 0.15;
  }
  60%,
  100% {
    opacity: 1;
  }
}
@keyframes rec-glow {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(245, 134, 42, 0);
  }
  50% {
    box-shadow: 0 0 0.4em 0.04em rgba(245, 134, 42, 0.55);
  }
}
</style>
