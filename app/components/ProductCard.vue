<script setup lang="ts">
import type { Product } from '~/data/products'
import { getCategory } from '~/data/products'

const props = defineProps<{ product: Product }>()
const { productMessage } = useWhatsApp()
const category = computed(() => getCategory(props.product.category)?.label)
</script>

<template>
  <!-- The card's sections are direct children so they can share row heights with
       neighbouring cards (CSS subgrid): every row of cards lines up section by section. -->
  <article class="card">
    <NuxtLink :to="`/products/${product.slug}`" class="card__media" tabindex="-1" aria-hidden="true">
      <ProductFrame :product="product" />
    </NuxtLink>
    <p class="card__cat">{{ category }} <span>{{ product.placement }}</span></p>
    <p class="card__model">{{ product.brand }} {{ product.model }}</p>
    <h3 class="card__title">
      <NuxtLink :to="`/products/${product.slug}`">{{ product.name }}</NuxtLink>
    </h3>
    <p class="card__summary">{{ product.summary }}</p>
    <ul class="card__specs">
      <li v-for="s in product.keySpecs" :key="s">{{ s }}</li>
    </ul>
    <div class="card__actions">
      <WaButton :message="productMessage(product.name)" label="Contact us on WhatsApp" size="sm" block />
      <NuxtLink :to="`/products/${product.slug}`" class="card__more">
        View details<span class="visually-hidden"> of {{ product.name }}</span>
      </NuxtLink>
    </div>
  </article>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  background: var(--paper);
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid var(--line);
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}
.card:hover {
  border-color: #b9c6d2;
  box-shadow: 0 14px 32px -22px rgba(26, 29, 33, 0.35);
}

.card__media {
  display: block;
  background: #fff;
  aspect-ratio: 4 / 3;
  border-bottom: 1px solid var(--line);
}

.card > :not(.card__media) {
  margin-inline: 1.25rem;
}

/* Cards share row heights with their neighbours, so sections line up across a row */
@supports (grid-template-rows: subgrid) {
  .card {
    display: grid;
    grid-row: span 7;
    grid-template-rows: subgrid;
    row-gap: 0;
  }
}

.card__cat {
  padding-top: 1.25rem;
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: var(--fs-label);
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--slate);
}
.card__cat span {
  font-weight: 500;
  color: var(--graphite);
}

.card__model {
  margin-top: 0.15rem;
  font-size: var(--fs-sm);
  color: var(--steel);
  font-variant-numeric: tabular-nums;
}

.card__title {
  margin-top: 0.35rem;
  font-size: 1.1875rem;
  line-height: 1.25;
  letter-spacing: -0.02em;
}
.card__title a {
  text-decoration: none;
}
.card__title a:hover {
  text-decoration: underline;
  text-decoration-color: var(--signal);
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

.card__summary {
  margin-top: 0.6rem;
  color: var(--steel);
  font-size: 0.975rem;
}

.card__specs {
  list-style: none;
  align-self: start;
  margin-top: 1rem;
  margin-bottom: 1.25rem;
  padding: 0;
  display: grid;
  gap: 0;
  font-size: 0.9375rem;
}
.card__specs li {
  padding: 0.45rem 0;
  border-top: 1px solid var(--line);
}
.card__specs li:last-child {
  border-bottom: 1px solid var(--line);
}

.card__actions {
  margin-top: auto;
  align-self: end;
  padding-bottom: 1.35rem;
  display: grid;
  gap: 0.6rem;
  justify-items: center;
}

@media (max-width: 560px) {
  .card__media {
    aspect-ratio: 16 / 10;
  }
}

.card__more {
  font-weight: 600;
  font-size: 0.9375rem;
  padding: 0.35rem 0.5rem;
  text-underline-offset: 5px;
  text-decoration-thickness: 2px;
  text-decoration-color: var(--signal);
}
.card__more:hover {
  text-decoration-color: currentColor;
}
</style>
