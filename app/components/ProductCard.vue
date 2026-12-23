<script setup lang="ts">
/**
 * Product card used on the products page, the home page and "You might also consider".
 * Top: a light photo tile with the brand badge and product type. Body: model code, a short
 * title, three key specs. Foot: a WhatsApp price request and a link to the details.
 */
import type { Product } from '~/data/products'
import { getCategory } from '~/data/products'

const props = defineProps<{ product: Product }>()
const { productMessage } = useWhatsApp()

const category = computed(() => {
  const c = getCategory(props.product.category)
  return c?.tag ?? c?.label
})
const to = computed(() => `/products/${props.product.slug}`)

// "Hikvision DS-2CD1343G2-LIU 4MP Smart Hybrid Light Turret" becomes
// code "DS-2CD1343G2-LIU" and title "4MP Smart Hybrid Light Turret"
const parts = computed(() => {
  const p = props.product
  const rest = p.brand && p.name.startsWith(p.brand + ' ') ? p.name.slice(p.brand.length + 1) : p.name
  const [first = '', ...others] = rest.split(' ')
  const looksLikeCode = /\d/.test(first) && /[A-Z]/.test(first) && others.length > 0
  return looksLikeCode ? { code: first, title: others.join(' ') } : { code: p.model, title: rest }
})
</script>

<template>
  <!-- The card's sections are direct children so they can share row heights with
       neighbouring cards (CSS subgrid): every row of cards lines up section by section. -->
  <article class="card">
    <NuxtLink :to="to" class="card__media" tabindex="-1" aria-hidden="true">
      <span class="card__chips">
        <span v-if="product.brand" class="card__brand">{{ product.brand }}</span>
        <span class="card__type">{{ category }}</span>
      </span>
      <span class="card__photo">
        <ProductFrame :product="product" />
      </span>
    </NuxtLink>

    <p class="card__code">{{ parts.code }}</p>

    <h3 class="card__title">
      <NuxtLink :to="to"><span class="visually-hidden">{{ product.brand }} {{ parts.code }} </span>{{ parts.title }}</NuxtLink>
    </h3>

    <ul class="card__specs">
      <li v-for="s in product.keySpecs" :key="s"><UiIcon name="check" :size="16" />{{ s }}</li>
    </ul>

    <div class="card__foot">
      <WaButton
        :message="productMessage(product.name)"
        label="Get price"
        size="sm"
        class="card__price"
        :aria-label="`Ask for the price of ${product.name} on WhatsApp (opens in a new tab)`"
      />
      <NuxtLink :to="to" class="card__more">
        Details<span class="visually-hidden"> of {{ product.name }}</span>
      </NuxtLink>
    </div>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  background: #fff;
  border: 1px solid #e1e7ed;
  border-radius: 20px;
  box-shadow: 0 1px 2px rgba(18, 20, 23, 0.04);
  transition:
    transform 0.35s var(--ease-out),
    box-shadow 0.35s var(--ease-out),
    border-color 0.25s ease;
}
@media (hover: hover) {
  .card:hover {
    transform: translateY(-4px);
    border-color: #d3dce4;
    box-shadow:
      0 1px 2px rgba(18, 20, 23, 0.04),
      0 28px 48px -28px rgba(18, 20, 23, 0.35);
  }
}

/* Cards share row heights with their neighbours, so sections line up across a row */
@supports (grid-template-rows: subgrid) {
  .card {
    display: grid;
    grid-row: span 5;
    grid-template-rows: subgrid;
    /* the card's contents never make it wider than its slot in the grid */
    grid-template-columns: minmax(0, 1fr);
    row-gap: 0;
  }
}

/* ---------- photo tile ---------- */
.card__media {
  position: relative;
  display: block;
  margin: 8px;
  border-radius: 14px;
  /* product photos blend into this colour (see ProductFrame and ProductImage) */
  --photo-bg: #eef2f5;
  background: var(--photo-bg);
  overflow: hidden;
  text-decoration: none;
}
/* Brand badge and product type sit over the top of the photo */
.card__chips {
  position: absolute;
  z-index: 2;
  top: 0.7rem;
  left: 0.7rem;
  right: 0.7rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  pointer-events: none;
}
.card__brand {
  display: inline-flex;
  align-items: center;
  min-height: 26px;
  padding: 0.2rem 0.7rem;
  border-radius: 999px;
  background: var(--night);
  color: #fff;
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.01em;
}
.card__type {
  margin-left: auto;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--graphite);
  text-align: right;
}
.card__photo {
  position: relative;
  display: block;
  aspect-ratio: 4 / 3;
  min-height: 0;
}
.card__photo > * {
  position: absolute;
  inset: 0;
}
/* Photos on white backgrounds blend into the grey tile, so every card looks the same.
   The frame gets the tile colour so the blend has something to mix with. */
.card__photo :deep(.frame) {
  background: #eef2f5;
}
.card__photo :deep(img) {
  mix-blend-mode: multiply;
}
/* the model code is already in the card body, so the photo's hover tag is not needed */
.card__photo :deep(.frame__tag) {
  display: none;
}

/* ---------- body ---------- */
.card > :not(.card__media) {
  margin-inline: 1.2rem;
}

.card__code {
  padding-top: 0.6rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--slate);
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}

.card__title {
  margin-top: 0.3rem;
  font-size: 1.125rem;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.02em;
}
.card__title a {
  text-decoration: none;
}
/* The whole card opens the product: the title link stretches over the card.
   The buttons in the foot sit above it so they keep their own actions. */
.card__title a::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: 20px;
}
.card:hover .card__title a {
  text-decoration: underline;
  text-decoration-color: var(--signal);
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

.card__specs {
  list-style: none;
  align-self: start;
  margin-top: 0.9rem;
  margin-bottom: 1.1rem;
  padding: 0;
  display: grid;
  gap: 0.45rem;
  font-size: 0.9rem;
  line-height: 1.4;
  color: var(--graphite);
}
.card__specs li {
  display: grid;
  grid-template-columns: 16px 1fr;
  gap: 0.5rem;
  align-items: start;
}
.card__specs svg {
  margin-top: 0.15rem;
  color: var(--slate);
}

/* ---------- foot ---------- */
.card__foot {
  position: relative;
  z-index: 2;
  align-self: end;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.9rem 0 1.1rem;
  border-top: 1px solid #e8edf1;
}
.card__price {
  flex: 1;
}
.card__more {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  padding: 0.45rem 0.9rem;
  border: 1px solid #c9d4de;
  border-radius: var(--radius-md);
  font-size: 0.9375rem;
  font-weight: 600;
  text-decoration: none;
  color: var(--ink);
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;
}
.card__more:hover {
  border-color: var(--ink);
  background: var(--fog);
}

/* The photo reacts when anywhere on the card is hovered or one of its links has
   keyboard or click focus. Only the photo inside changes: the card itself keeps its
   size and place in the grid. */
@media (hover: hover) {
  .card:hover :deep(.frame__img) {
    transform: scale(1.06);
  }
  .card:hover :deep(.frame__corners) {
    inset: 24% 16% 10%;
    opacity: 1;
  }
}
.card:focus-within :deep(.frame__img) {
  transform: scale(1.06);
}
.card:focus-within :deep(.frame__corners) {
  inset: 24% 16% 10%;
  opacity: 1;
}
@media (prefers-reduced-motion: reduce) {
  .card,
  .card:hover {
    transform: none;
  }
  .card:hover :deep(.frame__img),
  .card:focus-within :deep(.frame__img) {
    transform: none;
  }
}

@media (max-width: 560px) {
  .card__photo {
    aspect-ratio: 16 / 10;
  }
}
/* Very narrow phones (e.g. a folded Galaxy Fold): the two buttons stack, full width */
@media (max-width: 330px) {
  .card > :not(.card__media) {
    margin-inline: 1rem;
  }
  .card__foot {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
