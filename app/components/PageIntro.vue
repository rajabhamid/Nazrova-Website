<script setup lang="ts">
const props = defineProps<{ title: string; lede?: string; crumb?: string; label?: string }>()

// A closing full stop becomes the orange recording light
const titleMain = computed(() => (props.title.endsWith('.') ? props.title.slice(0, -1) : props.title))
const titleDot = computed(() => props.title.endsWith('.'))
</script>

<template>
  <header class="intro">
    <div class="container">
      <nav v-if="crumb" class="intro__crumbs" aria-label="Breadcrumb">
        <NuxtLink to="/">Home</NuxtLink>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{{ crumb }}</span>
      </nav>
      <p v-if="label" class="label intro__label">{{ label }}</p>
      <h1>{{ titleMain }}<span v-if="titleDot" class="dot">.</span></h1>
      <p v-if="lede" class="lede intro__lede">{{ lede }}</p>
      <slot />
    </div>
  </header>
</template>

<style scoped>
.intro {
  padding-block: clamp(2.5rem, 1.5rem + 4vw, 5rem) clamp(2.5rem, 1.5rem + 3vw, 4rem);
  border-bottom: 1px solid var(--line);
}
.intro h1 {
  font-size: var(--fs-hero);
  line-height: 1.04;
  letter-spacing: -0.04em;
  font-weight: 700;
  max-width: 20ch;
}
.intro__label {
  margin-bottom: 1.1rem;
}
.intro__lede {
  margin-top: 1.4rem;
}
.intro__crumbs {
  display: flex;
  gap: 0.5rem;
  font-size: var(--fs-sm);
  color: var(--steel);
  margin-bottom: 1.5rem;
}
.intro__crumbs a {
  color: var(--steel);
}
</style>
