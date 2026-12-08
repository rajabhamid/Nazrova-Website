<script setup lang="ts">
import { products, categories, activeCategories, type CategoryId } from '~/data/products'

useSeoMeta({
  title: 'Tiandy cameras and recorders',
  description:
    'Tiandy dome, turret, bullet, PTZ, Wi-Fi and 4G solar cameras and PoE recorders, supplied and installed by Nazrova. Contact us on WhatsApp for price and installation.'
})

const route = useRoute()
const router = useRouter()

const validIds = categories.map((c) => c.id)
const initial = String(route.query.category ?? 'all')
const active = ref<CategoryId | 'all'>(validIds.includes(initial as CategoryId) ? (initial as CategoryId) : 'all')
const query = ref(String(route.query.q ?? ''))

watch(
  () => route.query.category,
  (c) => {
    const v = String(c ?? 'all')
    active.value = validIds.includes(v as CategoryId) ? (v as CategoryId) : 'all'
  }
)

watch([active, query], ([c, q]) => {
  router.replace({
    query: {
      ...(c !== 'all' ? { category: c } : {}),
      ...(q.trim() ? { q: q.trim() } : {})
    }
  })
})

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return products.filter((p) => {
    if (active.value !== 'all' && p.category !== active.value) return false
    if (!q) return true
    const hay = [p.name, p.summary, ...p.keySpecs, ...p.bestFor, ...p.features].join(' ').toLowerCase()
    return q.split(/\s+/).every((w) => hay.includes(w))
  })
})

const activeCategory = computed(() => categories.find((c) => c.id === active.value))

function countFor(id: CategoryId | 'all') {
  return id === 'all' ? products.length : products.filter((p) => p.category === id).length
}

function clearFilters() {
  active.value = 'all'
  query.value = ''
}
</script>

<template>
  <div>
    <PageIntro
      crumb="Products"
      title="Tiandy cameras and recorders"
      lede="Nazrova supplies and installs Tiandy security cameras, with phone app setup and after-sales support. Prices depend on your layout and cabling, so tap a camera to ask us on WhatsApp. Need a model that is not listed? Ask us and we will source it from the wider Tiandy range."
    />

    <section class="catalog">
      <div class="container">
        <div class="filters">
          <div class="filters__cats" role="group" aria-label="Filter by category">
            <button type="button" class="chip" :aria-pressed="active === 'all'" @click="active = 'all'">
              All <span>{{ countFor('all') }}</span>
            </button>
            <button
              v-for="c in activeCategories"
              :key="c.id"
              type="button"
              class="chip"
              :aria-pressed="active === c.id"
              @click="active = c.id"
            >
              {{ c.label }} <span>{{ countFor(c.id) }}</span>
            </button>
          </div>

          <label class="search">
            <span class="visually-hidden">Search cameras</span>
            <UiIcon name="search" :size="20" />
            <input v-model="query" type="search" placeholder="Search, e.g. 4K, solar, zoom" autocomplete="off" />
          </label>
        </div>

        <p class="catalog__status" aria-live="polite">
          <template v-if="activeCategory">
            <strong>{{ activeCategory.label }}.</strong> {{ activeCategory.description }}
          </template>
          <template v-else>Showing all {{ filtered.length }} products.</template>
          <template v-if="query.trim()"> {{ filtered.length }} {{ filtered.length === 1 ? 'match' : 'matches' }} for “{{ query.trim() }}”.</template>
        </p>

        <div v-if="filtered.length" class="catalog__grid">
          <ProductCard v-for="p in filtered" :key="p.slug" :product="p" />
        </div>

        <div v-else class="empty">
          <h2>No cameras match “{{ query.trim() }}”.</h2>
          <p>Try a shorter search or a different category. If you can describe what you need, we can recommend one.</p>
          <div class="empty__actions">
            <button type="button" class="btn btn--outline" @click="clearFilters">Clear filters</button>
            <WaButton :message="`Hi Nazrova, I'm looking for a camera: ${query.trim()}`" label="Describe it on WhatsApp" />
          </div>
        </div>
      </div>
    </section>

    <section class="section guide" aria-labelledby="guide-title">
      <div class="container guide__grid">
        <div>
          <h2 id="guide-title">Which camera type fits where?</h2>
          <p class="lede guide__lede">A quick guide. During the site survey we match each position to the right camera.</p>
        </div>
        <dl class="guide__list">
          <div v-for="c in activeCategories" :key="c.id" class="guide__row">
            <dt>
              <NuxtLink :to="{ path: '/products', query: { category: c.id } }">{{ c.label }}</NuxtLink>
            </dt>
            <dd>{{ c.description }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <CtaSign
      title="Can't decide between two cameras?"
      text="Tell us where the camera will go and what you want to see. We will recommend one, explain why and send a price."
      message="Hi Nazrova, can you help me choose the right camera?"
    />
  </div>
</template>

<style scoped>
.catalog {
  padding-block: 2rem var(--section);
}

.filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 1.5rem;
  padding-bottom: 1.25rem;
}

.filters__cats {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 42px;
  padding: 0.45rem 0.9rem;
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  background: var(--paper);
  font-weight: 500;
  cursor: pointer;
}
.chip span {
  font-size: var(--fs-sm);
  color: var(--steel);
  font-variant-numeric: tabular-nums;
}
.chip:hover {
  border-color: var(--ink);
}
.chip[aria-pressed='true'] {
  background: var(--night);
  border-color: var(--night);
  color: #fff;
}
.chip[aria-pressed='true'] span {
  color: var(--mist);
}

.search {
  position: relative;
  display: flex;
  align-items: center;
  flex: 0 1 22rem;
  min-width: 16rem;
}
.search svg {
  position: absolute;
  left: 0.85rem;
  color: var(--steel);
  pointer-events: none;
}
.search input {
  width: 100%;
  min-height: 46px;
  padding: 0.6rem 0.9rem 0.6rem 2.6rem;
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  background: var(--paper);
}
.search input:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 1px;
}

.catalog__status {
  color: var(--steel);
  margin-bottom: 1.75rem;
  min-height: 1.6em;
}
.catalog__status strong {
  color: var(--ink);
}

.catalog__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 270px), 1fr));
  gap: 1.25rem;
}

.empty {
  padding: 3rem 0;
  max-width: 38rem;
}
.empty h2 {
  font-size: var(--fs-xl);
}
.empty p {
  margin-top: 0.8rem;
  color: var(--steel);
}
.empty__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.guide {
  background: var(--paper);
}
.guide__grid {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 2rem clamp(2rem, 1rem + 5vw, 6rem);
}
.guide__lede {
  margin-top: 1.25rem;
}
.guide__list {
  margin: 0;
  border-top: 2px solid var(--ink);
}
.guide__row {
  display: grid;
  grid-template-columns: 12rem 1fr;
  gap: 1rem;
  padding: 1rem 0;
  border-bottom: 1px solid var(--line);
}
.guide__row dt {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--fs-md);
  line-height: 1.2;
}
.guide__row dt a {
  text-decoration: none;
}
.guide__row dt a:hover {
  text-decoration: underline;
  text-decoration-color: var(--signal);
  text-decoration-thickness: 2px;
}
.guide__row dd {
  margin: 0;
  color: var(--steel);
}

@media (max-width: 860px) {
  .guide__grid {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 560px) {
  .guide__row {
    grid-template-columns: 1fr;
    gap: 0.25rem;
  }
  .search {
    flex-basis: 100%;
  }
  .filters__cats {
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
    margin-inline: calc(var(--gutter) * -1);
    padding: 2px var(--gutter);
    width: calc(100% + var(--gutter) * 2);
  }
  .filters__cats::-webkit-scrollbar {
    display: none;
  }
  .chip {
    flex: none;
  }
}
</style>
