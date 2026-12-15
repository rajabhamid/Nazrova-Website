<script setup lang="ts">
/**
 * Shows a product photo with graceful fallbacks:
 * 1. tidied, centred copy made by `npm run images`, 2. your own photo, 3. the maker's online photo,
 * 4. neutral illustration.
 */
import type { Product } from '~/data/products'
import autoImages from '~/data/product-images-auto.json'
import localImages from '~/data/product-images.json'

const props = withDefaults(defineProps<{ product: Product; alt?: string; eager?: boolean }>(), {
  alt: '',
  eager: false
})

// Prefix the site's base path (e.g. /Nazrova-Website/ on GitHub Pages) to local image paths
const base = useRuntimeConfig().app.baseURL.replace(/\/$/, '')
const withBase = (path: string) => (path.startsWith('/') && !path.startsWith('//') ? base + path : path)

const sources = computed(() =>
  (
    [
      (autoImages as Record<string, string>)[props.product.slug],
      (localImages as Record<string, string>)[props.product.slug],
      props.product.imageRemote,
      props.product.fallback
    ].filter(Boolean) as string[]
  ).map(withBase)
)

const index = ref(0)
const el = ref<HTMLImageElement | null>(null)
const src = computed(() => sources.value[Math.min(index.value, sources.value.length - 1)])
const isFallback = computed(() => src.value === withBase(props.product.fallback))

function next() {
  if (index.value < sources.value.length - 1) index.value++
}

// An image can fail before hydration attaches the error listener, so check once on mount.
onMounted(() => {
  const img = el.value
  if (img && img.complete && img.naturalWidth === 0) next()
})
</script>

<template>
  <img
    ref="el"
    :src="src"
    :alt="alt"
    :class="['pimg', { 'pimg--fallback': isFallback }]"
    width="500"
    height="500"
    :loading="eager ? 'eager' : 'lazy'"
    decoding="async"
    referrerpolicy="no-referrer"
    @error="next"
  />
</template>

<style scoped>
.pimg {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  padding: 6%;
  /* A photo's white background takes on the colour of the panel behind it, so no white box shows */
  mix-blend-mode: multiply;
}
.pimg--fallback {
  object-fit: cover;
  padding: 0;
  mix-blend-mode: normal;
}
</style>
