<script setup lang="ts">
import { products, brands, categories, accessories, activeCategories, isAccessory, getCategory, type CategoryId, type Product } from '~/data/products'

useSeoMeta({
  title: 'Hikvision, Dahua and Tiandy cameras and recorders',
  description:
    'Security cameras and recorders from Hikvision, Dahua and Tiandy: dome, turret, bullet, PTZ, 4G and solar cameras and PoE recorders, supplied and installed by Nazrova. Ask us on WhatsApp for price and installation.'
})

const route = useRoute()
const router = useRouter()

type BrandFilter = string // a brand id, or 'all'
const brandIds = brands.map((b) => b.id)
const categoryIds: CategoryId[] = [...categories, ...accessories].map((c) => c.id)

const brandOf = (p: Product) => (p.brand ?? '').toLowerCase()
const parseBrand = (v: unknown): BrandFilter => (brandIds.includes(String(v)) ? String(v) : 'all')
const parseCategory = (v: unknown): CategoryId | 'all' =>
  categoryIds.includes(String(v) as CategoryId) ? (String(v) as CategoryId) : 'all'

const PAGE_SIZE = 12

const brand = ref<BrandFilter>('all')
const category = ref<CategoryId | 'all'>('all')
const query = ref('')
const page = ref(1)

// The page is pre-rendered without filters, so read them from the address once in the browser.
function applyRoute() {
  brand.value = parseBrand(route.query.brand)
  category.value = parseCategory(route.query.category)
  // accessory sections are not split by brand
  if (activeAccessory.value) brand.value = 'all'
  query.value = String(route.query.q ?? '')
  page.value = Math.max(1, Number.parseInt(String(route.query.page ?? '1'), 10) || 1)
}
onMounted(applyRoute)
watch(() => route.query, applyRoute)

watch([brand, category, query, page], ([b, c, q, n]) => {
  router.replace({
    query: {
      ...(b !== 'all' ? { brand: b } : {}),
      ...(c !== 'all' ? { category: c } : {}),
      ...(q.trim() ? { q: q.trim() } : {}),
      ...(n > 1 ? { page: String(n) } : {})
    }
  })
})

/** Brand totals cover cameras and recorders; accessories are counted in their own sections */
function count(b: BrandFilter, c: CategoryId | 'all') {
  return products.filter(
    (p) => (b === 'all' || brandOf(p) === b) && (c === 'all' ? !isAccessory(p) : p.category === c)
  ).length
}

/** Product types that a brand actually has, in the usual order */
function typesFor(b: BrandFilter) {
  return activeCategories.filter((c) => count(b, c.id) > 0)
}

const brandNav = computed(() => [
  { id: 'all', name: 'All brands', count: count('all', 'all') },
  ...brands.map((b) => ({ id: b.id, name: b.name, count: count(b.id, 'all') }))
])

const filtered = computed(() => {
  const words = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const matches = products.filter((p) => {
    if (brand.value !== 'all' && brandOf(p) !== brand.value) return false
    if (category.value !== 'all' && p.category !== category.value) return false
    // accessories show in their own sections, and in any search
    if (!words.length) return category.value !== 'all' || !isAccessory(p)
    const hay = [getCategory(p.category)?.label, p.brand, p.model, p.series, p.name, p.summary, ...p.keySpecs, ...p.bestFor, ...p.features]
      .join(' ')
      .toLowerCase()
    return words.every((w) => hay.includes(w))
  })
  if (!words.length) return matches
  // products whose name or type contains the exact search come first
  const phrase = words.join(' ')
  const exact = (p: Product) => `${p.name} ${getCategory(p.category)?.label}`.toLowerCase().includes(phrase)
  return [...matches.filter(exact), ...matches.filter((p) => !exact(p))]
})

const pages = computed(() => Math.max(1, Math.ceil(filtered.value.length / PAGE_SIZE)))
const currentPage = computed(() => Math.min(page.value, pages.value))
const visible = computed(() => filtered.value.slice((currentPage.value - 1) * PAGE_SIZE, currentPage.value * PAGE_SIZE))
const range = computed(() => ({
  from: filtered.value.length ? (currentPage.value - 1) * PAGE_SIZE + 1 : 0,
  to: Math.min(currentPage.value * PAGE_SIZE, filtered.value.length)
}))

/** An accessory section without products shows a WhatsApp enquiry instead of an empty list */
const enquireOnly = computed(
  () => !!activeAccessory.value && !query.value.trim() && count('all', activeAccessory.value.id) === 0
)

const resultsEl = ref<HTMLElement | null>(null)
function goToPage(n: number) {
  page.value = n
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  resultsEl.value?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

const activeBrand = computed(() => brands.find((b) => b.id === brand.value))
const activeCategory = computed(() => categories.find((c) => c.id === category.value))

const activeAccessory = computed(() => accessories.find((a) => a.id === category.value))

const heading = computed(() => {
  if (activeAccessory.value) return activeAccessory.value.label
  const b = activeBrand.value?.name ?? 'All brands'
  return activeCategory.value ? `${b}: ${activeCategory.value.label}` : b
})
const description = computed(
  () =>
    activeAccessory.value?.description ??
    activeCategory.value?.description ??
    activeBrand.value?.description ??
    'Cameras and recorders from Hikvision, Dahua and Tiandy. Choose a brand on the left, or search by model, feature or place.'
)

function pickBrand(id: BrandFilter) {
  brand.value = id
  category.value = 'all'
  page.value = 1
}
function pickType(id: CategoryId | 'all') {
  category.value = category.value === id ? 'all' : id
  page.value = 1
}
function pickAccessory(id: CategoryId) {
  brand.value = 'all'
  category.value = id
  query.value = ''
  page.value = 1
}
function clearFilters() {
  brand.value = 'all'
  category.value = 'all'
  query.value = ''
  page.value = 1
}
</script>

<template>
  <div>
    <PageIntro
      crumb="Products"
      title="Cameras and recorders from the brands you trust."
      lede="We supply and install Hikvision, Dahua and Tiandy systems, set them up on your phone and support them afterwards. Prices depend on your layout and cabling, so tap a product to ask us on WhatsApp. Need a model that is not listed? We can source it."
    />

    <section class="catalog">
      <div class="container catalog__layout">
        <!-- Side menu: search, then each brand opens to show its product types -->
        <aside class="side" aria-label="Browse products">
          <div class="side__inner">
            <label class="search">
              <span class="visually-hidden">Search products</span>
              <UiIcon name="search" :size="20" />
              <input
                v-model="query"
                type="search"
                placeholder="Search model or feature"
                autocomplete="off"
                @input="page = 1"
              />
            </label>

            <nav class="brands" aria-label="Brands and accessories">
              <p class="side__title">Brands</p>
              <ul class="brands__list">
                <li v-for="b in brandNav" :key="b.id" class="brand" :class="{ 'is-open': brand === b.id && !activeAccessory }">
                  <button
                    type="button"
                    class="brand__btn"
                    :aria-pressed="brand === b.id && category === 'all'"
                    :aria-expanded="brand === b.id && !activeAccessory"
                    @click="pickBrand(b.id)"
                  >
                    <span class="brand__name">{{ b.name }}</span>
                    <span class="brand__count">{{ b.count }}</span>
                    <UiIcon name="chevron" :size="16" class="brand__chev" />
                  </button>
                  <ul v-if="brand === b.id && !activeAccessory" class="types">
                    <li v-for="c in typesFor(b.id)" :key="c.id">
                      <button type="button" class="type" :aria-pressed="category === c.id" @click="pickType(c.id)">
                        {{ c.label }} <span>{{ count(b.id, c.id) }}</span>
                      </button>
                    </li>
                  </ul>
                </li>
              </ul>

              <p id="accessories-title" class="side__title side__title--accessories">Accessories</p>
              <ul class="brands__list" aria-labelledby="accessories-title">
                <li v-for="a in accessories" :key="a.id" class="brand" :class="{ 'is-open': category === a.id }">
                  <button type="button" class="brand__btn" :aria-pressed="category === a.id" @click="pickAccessory(a.id)">
                    <span class="brand__name">{{ a.label }}</span>
                    <span v-if="count('all', a.id)" class="brand__count">{{ count('all', a.id) }}</span>
                  </button>
                </li>
              </ul>
            </nav>

            <div class="side__help">
              <p>Looking for something else? We source other models from all three brands.</p>
              <WaButton message="Hi Nazrova, I'm looking for a camera model that isn't on your website." label="Ask on WhatsApp" size="sm" variant="outline" />
            </div>
          </div>
        </aside>

        <div ref="resultsEl" class="results">
          <div class="results__head">
            <div>
              <h2 class="results__title">{{ heading }}</h2>
              <p class="results__desc">{{ description }}</p>
            </div>
            <p v-if="!enquireOnly" class="results__count" aria-live="polite">
              <template v-if="pages > 1">{{ range.from }}–{{ range.to }} of </template>{{ filtered.length }}
              {{ filtered.length === 1 ? 'product' : 'products' }}<template v-if="query.trim()"> for “{{ query.trim() }}”</template>
            </p>
          </div>

          <template v-if="filtered.length">
            <div class="results__grid">
              <ProductCard v-for="p in visible" :key="p.slug" :product="p" />
            </div>
            <UiPagination
              class="results__pager"
              :page="currentPage"
              :pages="pages"
              label="Product pages"
              @update:page="goToPage"
            />
          </template>

          <!-- Accessory section with no products listed yet -->
          <div v-else-if="enquireOnly && activeAccessory" class="empty">
            <h3>Ask us for options and prices</h3>
            <p>Tell us what you need and how much of it, and we will reply with what is available and the price.</p>
            <div class="empty__actions">
              <WaButton :message="activeAccessory.message" label="Ask on WhatsApp" />
            </div>
          </div>

          <div v-else class="empty">
            <h3>Nothing matches “{{ query.trim() }}” here.</h3>
            <p>Try a shorter search, another brand or all brands. If you can describe what you need, we can recommend a camera.</p>
            <div class="empty__actions">
              <button type="button" class="btn btn--outline" @click="clearFilters">Show all products</button>
              <WaButton :message="`Hi Nazrova, I'm looking for a camera: ${query.trim()}`" label="Describe it on WhatsApp" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section guide" aria-labelledby="guide-title">
      <div class="container guide__grid">
        <div>
          <h2 id="guide-title" v-reveal>Which camera type fits where?</h2>
          <p v-reveal="100" class="lede guide__lede">A quick guide. During the site survey we match each position to the right camera and brand.</p>
        </div>
        <dl v-reveal="150" class="guide__list">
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
      text="Tell us where the camera will go and what you want to see. We will recommend a model from Hikvision, Dahua or Tiandy, explain why and send a price."
      message="Hi Nazrova, can you help me choose the right camera?"
    />
  </div>
</template>

<style scoped>
.catalog {
  padding-block: clamp(2rem, 1.5rem + 2vw, 3.5rem) var(--section);
  background: var(--fog);
}

.catalog__layout {
  display: grid;
  grid-template-columns: 17.5rem minmax(0, 1fr);
  gap: 2rem clamp(1.5rem, 0.5rem + 2.5vw, 3rem);
  align-items: start;
}

/* ---------- side menu ---------- */
.side__inner {
  position: sticky;
  top: calc(var(--header-h) + 1.25rem);
  display: grid;
  gap: 1.25rem;
}

.search {
  position: relative;
  display: flex;
  align-items: center;
}
.search svg {
  position: absolute;
  left: 0.9rem;
  color: var(--steel);
  pointer-events: none;
}
.search input {
  width: 100%;
  min-height: 50px;
  padding: 0.6rem 0.9rem 0.6rem 2.75rem;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: #fff;
  font-size: 1rem;
  box-shadow: 0 1px 2px rgba(18, 20, 23, 0.04);
}
.search input:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 1px;
}

.brands {
  background: var(--night);
  color: #fff;
  border-radius: 16px;
  padding: 0.75rem;
}
.side__title {
  padding: 0.5rem 0.75rem 0.6rem;
  font-size: var(--fs-sm);
  font-weight: 600;
  color: var(--on-night-muted);
}
.side__title--accessories {
  margin-top: 0.6rem;
  padding-top: 1rem;
  border-top: 1px solid var(--night-line);
}
.brands__list,
.types {
  list-style: none;
  margin: 0;
  padding: 0;
}
.brands__list {
  display: grid;
  gap: 0.2rem;
}

.brand__btn {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 46px;
  padding: 0.55rem 0.75rem;
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--on-night);
  font-family: var(--font-body);
  font-size: 1.0625rem;
  font-weight: 650;
  text-align: left;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}
.brand__btn:hover {
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
}
.brand.is-open .brand__btn {
  background: rgba(255, 255, 255, 0.09);
  color: #fff;
}
.brand__name {
  flex: 1;
}
.brand__count {
  font-size: var(--fs-sm);
  font-weight: 500;
  color: var(--on-night-muted);
  font-variant-numeric: tabular-nums;
}
.brand__chev {
  color: var(--on-night-muted);
  transition: transform 0.3s var(--ease-out);
}
.brand.is-open .brand__chev {
  transform: rotate(180deg);
}
/* the selected brand gets the orange recording light */
.brand.is-open .brand__name::before {
  content: '';
  display: inline-block;
  width: 7px;
  height: 7px;
  margin: 0 0.55rem 0.12em 0;
  border-radius: 50%;
  background: var(--signal);
}

.types {
  display: grid;
  gap: 0.1rem;
  padding: 0.35rem 0 0.5rem 1.1rem;
  margin-left: 0.85rem;
  border-left: 1px solid var(--night-line);
  animation: types-in 0.35s var(--ease-out);
}
@keyframes types-in {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
}
.type {
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  min-height: 40px;
  padding: 0.45rem 0.7rem;
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--on-night-muted);
  font-family: var(--font-body);
  font-size: 0.9375rem;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
}
.type span {
  font-variant-numeric: tabular-nums;
}
.type:hover {
  color: #fff;
}
.type[aria-pressed='true'] {
  background: #fff;
  color: var(--ink);
  font-weight: 650;
}

.brands :focus-visible {
  outline: 2px solid var(--mist);
  outline-offset: 1px;
}

.side__help {
  padding: 1.1rem 1.1rem 1.2rem;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: #fff;
  font-size: 0.9375rem;
  color: var(--steel);
}
.side__help p {
  margin-bottom: 0.85rem;
}

/* ---------- results ---------- */
.results__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.75rem 2rem;
  margin-bottom: 1.5rem;
}
.results__title {
  font-size: var(--fs-xl);
  line-height: 1.15;
}
.results__desc {
  margin-top: 0.45rem;
  color: var(--steel);
  max-width: 40rem;
}
.results__count {
  font-size: var(--fs-sm);
  font-weight: 600;
  color: var(--steel);
  white-space: nowrap;
}

.results {
  scroll-margin-top: calc(var(--header-h) + 1rem);
}
.results__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
  gap: 1.25rem;
}
.results__pager {
  margin-top: clamp(2rem, 1.5rem + 2vw, 3rem);
}

.empty {
  padding: clamp(1.25rem, 0.5rem + 4vw, 2.5rem);
  border: 1px dashed #c9d4de;
  border-radius: 16px;
  background: #fff;
  max-width: 40rem;
}
.empty h3 {
  font-size: var(--fs-lg);
  overflow-wrap: anywhere;
}
.empty p {
  margin-top: 0.6rem;
  color: var(--steel);
}
.empty__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

/* ---------- type guide ---------- */
.guide {
  background: var(--white);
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
  padding: 1.1rem 0;
  border-bottom: 1px solid var(--line);
}
.guide__row dt {
  font-weight: 700;
  font-size: var(--fs-md);
  line-height: 1.3;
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

/* Tablets and phones: the side menu sits above the results as a compact row of
   brand chips, with the chosen brand's product types underneath */
@media (max-width: 960px) {
  .catalog__layout {
    grid-template-columns: minmax(0, 1fr);
  }
  .side__inner {
    position: static;
    gap: 0.9rem;
  }
  .side__help {
    display: none;
  }
  .brands {
    padding: 0.6rem;
    border-radius: 14px;
  }
  .side__title {
    display: none;
  }
  .side__title--accessories {
    display: block;
    padding: 0.7rem 0.4rem 0.5rem;
  }
  .brands__list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
  }
  .brand {
    display: contents;
  }
  .brand__btn {
    width: auto;
    min-height: 42px;
    gap: 0.45rem;
    padding: 0.45rem 0.8rem;
    font-size: 0.9375rem;
  }
  .brand__chev {
    display: none;
  }
  .types {
    order: 10;
    flex-basis: 100%;
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem;
    margin: 0.3rem 0 0;
    padding: 0.55rem 0 0;
    border-left: 0;
    border-top: 1px solid var(--night-line);
  }
  .type {
    width: auto;
    min-height: 38px;
    gap: 0.45rem;
    padding: 0.4rem 0.75rem;
    border: 1px solid var(--night-line);
    font-size: 0.875rem;
  }
  .guide__grid {
    grid-template-columns: minmax(0, 1fr);
  }
  /* a long search term in the count line wraps instead of widening the page */
  .results__count {
    white-space: normal;
    overflow-wrap: anywhere;
  }
}
@media (max-width: 560px) {
  .guide__row {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.25rem;
  }
  /* empty-search buttons go full width and may wrap on small phones */
  .empty__actions > * {
    flex: 1 1 100%;
    white-space: normal;
    text-align: center;
  }
}
</style>
