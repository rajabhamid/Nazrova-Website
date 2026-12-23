<script setup lang="ts">
import { products, isAccessory, getProduct, getCategory, getBrand } from '~/data/products'

const route = useRoute()
const product = computed(() => getProduct(String(route.params.slug)))

if (!product.value) {
  throw createError({ statusCode: 404, statusMessage: 'Camera not found', fatal: true })
}

const p = product.value!
const category = getCategory(p.category)
const brand = getBrand(p.brand)
const accessory = isAccessory(p)
const kind = accessory ? 'product' : p.category === 'recorder' ? 'recorder' : 'camera'
const { productMessage } = useWhatsApp()

// Same type from the same brand first, then the same type from other brands
const related = computed(() => {
  const others = products.filter((x) => x.slug !== p.slug && isAccessory(x) === accessory)
  const sameBrand = others.filter((x) => x.category === p.category && x.brand === p.brand)
  const otherBrands = others.filter((x) => x.category === p.category && x.brand !== p.brand)
  const similar = others.filter((x) => x.category !== p.category && x.bestFor.some((b) => p.bestFor.includes(b)))
  return [...sameBrand, ...otherBrands, ...similar].slice(0, 3)
})

useSeoMeta({
  title: p.name,
  description: `${p.summary} ${p.keySpecs.join(', ')}. Contact Nazrova on WhatsApp for price and installation.`,
  ogTitle: `${p.name} | Nazrova`,
  ogImage: p.imageRemote
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: p.name,
        description: p.summary,
        image: p.imageRemote,
        model: p.model,
        brand: p.brand ? { '@type': 'Brand', name: p.brand } : undefined,
        category: category?.label
      })
    }
  ]
})
</script>

<template>
  <div v-if="product">
    <!-- Dark top band, like the page intros: corners close in and the product settles into focus -->
    <section class="detail on-dark" data-hero>
      <span class="detail__corner detail__corner--tl" aria-hidden="true" />
      <span class="detail__corner detail__corner--tr" aria-hidden="true" />
      <div class="container">
        <nav class="crumbs" aria-label="Breadcrumb">
          <NuxtLink to="/">Home</NuxtLink>
          <span aria-hidden="true">/</span>
          <NuxtLink to="/products">Products</NuxtLink>
          <span aria-hidden="true">/</span>
          <template v-if="!accessory">
            <NuxtLink :to="{ path: '/products', query: { brand: brand?.id } }">{{ p.brand }}</NuxtLink>
            <span aria-hidden="true">/</span>
          </template>
          <NuxtLink :to="{ path: '/products', query: { ...(accessory ? {} : { brand: brand?.id }), category: p.category } }">{{ category?.label }}</NuxtLink>
        </nav>

        <div class="detail__grid">
          <div class="detail__media">
            <ProductFrame :product="p" :alt="p.name" eager />
          </div>

          <div class="detail__info">
            <p class="detail__cat">{{ p.brand }} {{ p.series }}, {{ p.placement.toLowerCase() }}</p>
            <h1>{{ p.name }}</h1>
            <p class="detail__model">Model {{ p.model }}</p>
            <p class="detail__summary">{{ p.summary }}</p>

            <ul class="detail__key">
              <li v-for="s in p.keySpecs" :key="s"><UiIcon name="check" :size="18" />{{ s }}</li>
            </ul>

            <div class="detail__buy">
              <p class="detail__price">{{ accessory ? 'Price on request' : 'Price on request, including installation' }}</p>
              <WaButton :message="productMessage(p.name)" label="Contact us on WhatsApp" block />
              <p class="detail__note">
                {{ accessory ? 'We reply with price and stock.' : 'We reply with price, stock and the earliest installation date.' }} No obligation.
              </p>
            </div>

            <div class="detail__best">
              <span>Best for</span>
              <ul>
                <li v-for="b in p.bestFor" :key="b">{{ b }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-sm specs-wrap">
      <div class="container specs__grid">
        <div class="prose">
          <h2>About this {{ kind }}</h2>
          <p v-for="(d, i) in p.description" :key="i">{{ d }}</p>

          <h3>Features</h3>
          <ul class="ticks">
            <li v-for="f in p.features" :key="f"><UiIcon name="check" :size="18" />{{ f }}</li>
          </ul>

          <template v-if="p.inTheBox?.length">
            <h3>In the box</h3>
            <ul class="plain">
              <li v-for="b in p.inTheBox" :key="b">{{ b }}</li>
            </ul>
          </template>
        </div>

        <div>
          <h2>Specifications</h2>
          <div class="table-wrap">
            <table class="specs">
              <tbody>
                <tr v-for="s in p.specs" :key="s.label">
                  <th scope="row">{{ s.label }}</th>
                  <td>{{ s.value }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="specs__note">
            {{ p.brand ? `Specifications from ${p.brand}’s published product information.` : 'Specifications from the supplier.' }}
            {{ accessory ? 'Versions can vary by region' : `${p.brand} offers lens, housing and regional variants of many models` }},
            so we confirm the exact version in your quotation.
          </p>
        </div>
      </div>
    </section>

    <section v-if="related.length" class="section related" aria-labelledby="related-title">
      <div class="container">
        <h2 id="related-title" class="related__title">You might also consider</h2>
        <div class="related__grid">
          <ProductCard v-for="r in related" :key="r.slug" :product="r" />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.detail {
  padding-block: 1.75rem clamp(3rem, 2rem + 4vw, 5rem);
}

.crumbs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-size: var(--fs-sm);
  color: var(--steel);
  margin-bottom: 1.75rem;
}
.crumbs a {
  color: var(--steel);
}

.detail__grid {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 2.5rem clamp(2rem, 1rem + 4vw, 5rem);
  align-items: start;
}

.detail__media {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  overflow: hidden;
  aspect-ratio: 4 / 3;
}

.detail__cat {
  font-size: var(--fs-label);
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--slate);
}

.detail__model {
  margin-top: 0.5rem;
  font-size: var(--fs-sm);
  color: var(--steel);
  font-variant-numeric: tabular-nums;
}

.detail__info h1 {
  margin-top: 0.4rem;
  font-size: clamp(1.875rem, 1.4rem + 1.8vw, 2.75rem);
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.detail__summary {
  margin-top: 1rem;
  font-size: var(--fs-md);
  line-height: 1.45;
  color: var(--steel);
}

.detail__key {
  list-style: none;
  padding: 0;
  margin: 1.5rem 0 0;
  display: grid;
  gap: 0.5rem;
  font-weight: 500;
}
.detail__key li {
  display: flex;
  gap: 0.6rem;
  align-items: center;
}
.detail__key svg {
  color: var(--slate);
  flex: none;
}

.detail__buy {
  margin-top: 1.75rem;
  padding: 1.5rem;
  background: var(--fog);
  border: 0;
  border-radius: var(--radius-lg);
}
.detail__price {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--fs-lg);
  line-height: 1.15;
  margin-bottom: 1rem;
}
.detail__note {
  margin-top: 0.8rem;
  font-size: var(--fs-sm);
  color: var(--steel);
}

.detail__best {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem;
  margin-top: 1.5rem;
  font-size: 0.9375rem;
}
.detail__best > span {
  font-weight: 600;
}
.detail__best ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  list-style: none;
  padding: 0;
  margin: 0;
}
.detail__best li {
  padding: 0.25rem 0.65rem;
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  background: var(--paper);
}

.specs-wrap {
  background: var(--paper);
  padding-block: clamp(3.5rem, 2.5rem + 4vw, 6rem);
}

.specs__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 3rem clamp(2rem, 1rem + 5vw, 6rem);
}

.specs__grid h2 {
  font-size: var(--fs-xl);
  margin-bottom: 1.25rem;
}
.prose h3 {
  margin: 2rem 0 0.8rem;
  font-family: var(--font-body);
  font-size: 1.0625rem;
  font-weight: 600;
}
.prose p {
  color: var(--ink-2);
}

.ticks,
.plain {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.5rem;
}
.ticks li {
  display: grid;
  grid-template-columns: 18px 1fr;
  gap: 0.6rem;
}
.ticks svg {
  margin-top: 0.2rem;
  color: var(--slate);
}
.plain li {
  padding-left: 1rem;
  position: relative;
}
.plain li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.7em;
  width: 6px;
  height: 2px;
  background: var(--ink);
}

.table-wrap {
  overflow-x: auto;
}
.specs {
  width: 100%;
  border-collapse: collapse;
  border-top: 2px solid var(--ink);
  font-size: 0.975rem;
}
.specs th,
.specs td {
  text-align: left;
  vertical-align: top;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--line);
}
.specs th {
  width: 38%;
  padding-right: 1rem;
  font-weight: 600;
}
.specs td {
  color: var(--ink-2);
}
.specs__note {
  margin-top: 1rem;
  font-size: var(--fs-sm);
  color: var(--steel);
}
.specs__note a {
  color: var(--ink);
  text-underline-offset: 3px;
}

.related__title {
  font-size: var(--fs-xl);
  margin-bottom: 2rem;
}
.related__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

/* Long model codes and button labels may wrap instead of pushing the column wider */
.detail__info h1,
.detail__model {
  overflow-wrap: break-word;
}
.detail__buy .btn {
  white-space: normal;
  text-align: center;
}

/* Tablets and phones in landscape: photo and details side by side, both columns equal */
@media (max-width: 960px) {
  .detail__grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 2rem;
  }
  .specs__grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .related__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
/* Phones in portrait: one column, photo on top */
@media (max-width: 719px) {
  .detail__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 560px) {
  .related__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
/* Small phones: slimmer panel padding so the button keeps a comfortable width */
@media (max-width: 400px) {
  .detail__buy {
    padding: 1.1rem;
  }
  .detail__buy .btn {
    padding-inline: 0.9rem;
  }
  .specs th {
    width: 42%;
  }
}
/* Touch screens: a bigger tap area on the breadcrumb links without moving the layout */
@media (pointer: coarse) {
  .crumbs a {
    display: inline-block;
    padding-block: 0.6rem;
    margin-block: -0.6rem;
  }
}

/* ---------- Dark top band (matches the page intros) ---------- */
.detail {
  position: relative;
  overflow: hidden;
  background-color: var(--night);
  background-image: radial-gradient(45% 70% at 30% 60%, var(--ir-glow), transparent 70%);
  color: #fff;
}
.detail__corner {
  --size: clamp(22px, 2.6vw, 40px);
  --off: clamp(10px, 1.4vw, 22px);
  position: absolute;
  top: var(--off);
  width: var(--size);
  height: var(--size);
  border: 2px solid rgba(255, 255, 255, 0.26);
  border-bottom: 0;
  pointer-events: none;
  animation: corner-in 0.9s var(--ease-out) both;
}
.detail__corner--tl {
  left: var(--off);
  border-right: 0;
  border-top-left-radius: 10px;
  --dx: -14px;
}
.detail__corner--tr {
  right: var(--off);
  border-left: 0;
  border-top-right-radius: 10px;
  --dx: 14px;
}
@keyframes corner-in {
  from {
    opacity: 0;
    transform: translate(var(--dx), -14px);
  }
}
.detail__media {
  border-color: var(--night-line);
  box-shadow: 0 40px 80px -40px rgba(0, 0, 0, 0.7);
  animation: settle 1s var(--ease-out) 0.1s both;
}
.detail__info {
  animation: settle 1s var(--ease-out) 0.25s both;
}
@keyframes settle {
  from {
    opacity: 0;
    filter: blur(8px);
    transform: translateY(16px);
  }
}
.crumbs,
.crumbs a {
  color: var(--on-night-muted);
}
.crumbs a {
  text-underline-offset: 3px;
}
.crumbs a:hover {
  color: #fff;
}
.detail__cat {
  color: var(--ir);
}
.detail__info h1 {
  color: #fff;
  font-weight: 800;
}
.detail__model,
.detail__summary {
  color: var(--on-night-muted);
}
.detail__key,
.detail__best {
  color: var(--on-night);
}
.detail__key svg {
  color: var(--ir);
}
/* the action panel stays light so it stands out on the dark band */
.detail__buy {
  background: #fff;
  color: var(--ink);
}
.detail__best li {
  border-color: var(--night-line);
  background: var(--night-2);
}
</style>
