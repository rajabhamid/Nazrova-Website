<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error?.statusCode === 404)

useSeoMeta({ title: is404.value ? 'Page not found' : 'Something went wrong' })

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <NuxtLayout>
    <section class="err on-dark" data-hero>
      <div class="container">
        <p class="err__code">{{ error?.statusCode }}</p>
        <h1>{{ is404 ? 'This page is off camera.' : 'Something went wrong on our side.' }}</h1>
        <p class="lede err__lede">
          {{
            is404
              ? 'The page you are looking for has moved or no longer exists. Try the products page, or ask us on WhatsApp.'
              : 'Reload the page in a moment. If it keeps happening, message us on WhatsApp and we will help.'
          }}
        </p>
        <div class="err__actions">
          <button type="button" class="btn btn--light" @click="goHome">Go to the home page</button>
          <NuxtLink to="/products" class="btn btn--outline">Browse products</NuxtLink>
          <WaButton variant="light" />
        </div>
      </div>
    </section>
  </NuxtLayout>
</template>

<style scoped>
.err {
  padding-block: clamp(4rem, 3rem + 6vw, 9rem);
}
.err__code {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.25rem;
  color: var(--steel);
}
.err h1 {
  margin-top: 0.5rem;
  font-size: var(--fs-hero);
  line-height: 1.06;
  letter-spacing: -0.035em;
  max-width: 14ch;
}
.err__lede {
  margin-top: 1.25rem;
}
.err__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2rem;
}

/* Dark like every page intro */
.err {
  background-color: var(--night);
  background-image: radial-gradient(50% 70% at 80% 100%, var(--ir-glow), transparent 70%);
  color: #fff;
}
.err h1 {
  color: #fff;
}
.err__code {
  color: var(--signal);
}
.err__lede {
  color: var(--on-night-muted);
}
</style>
